import { createReadStream, cpSync, existsSync, mkdirSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repositoryRoot = fileURLToPath(new URL('.', import.meta.url));
const gameDirectory = realpathSync(join(repositoryRoot, 'game'));
const defaultPort = 8080;

const contentTypes: Readonly<Record<string, string>> = Object.freeze({
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
});

const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function parsePort(args: string[]): number {
  const flagIndex = args.findIndex((argument) => argument === '--port' || argument.startsWith('--port='));
  const flag = flagIndex === -1 ? undefined : args[flagIndex];
  const fromFlag = flag?.startsWith('--port=') ? flag.slice('--port='.length) : flag === '--port' ? args[flagIndex + 1] : undefined;
  const candidate = fromFlag ?? process.env.PORT ?? String(defaultPort);
  const port = Number(candidate);
  return Number.isInteger(port) && port >= 0 && port <= 65535 ? port : defaultPort;
}

function isInsideGame(filePath: string): boolean {
  const pathFromRoot = relative(gameDirectory, filePath);
  return pathFromRoot === '' || (pathFromRoot !== '..' && !pathFromRoot.startsWith(`..${sep}`) && !pathFromRoot.startsWith(sep));
}

function reply(response: import('node:http').ServerResponse, status: number, body: string): void {
  response.writeHead(status, {
    'content-type': 'text/plain; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
  });
  response.end(body);
}

function serveGame(): void {
  const server = createServer((request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.setHeader('allow', 'GET, HEAD');
      reply(response, 405, 'method not allowed\n');
      return;
    }

    let pathname: string;
    try {
      pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
    } catch {
      reply(response, 400, 'bad request\n');
      return;
    }
    if (pathname.includes('\0')) {
      reply(response, 400, 'bad request\n');
      return;
    }

    const relativeRequest = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const candidate = resolve(gameDirectory, relativeRequest);
    if (!isInsideGame(candidate)) {
      reply(response, 403, 'forbidden\n');
      return;
    }

    let filePath: string;
    let fileSize: number;
    try {
      filePath = realpathSync(candidate);
      if (!isInsideGame(filePath)) {
        reply(response, 403, 'forbidden\n');
        return;
      }
      const file = statSync(filePath);
      if (!file.isFile()) throw new Error('not a regular file');
      fileSize = file.size;
    } catch {
      reply(response, 404, 'not found\n');
      return;
    }

    response.writeHead(200, {
      'content-type': contentTypes[extname(filePath).toLowerCase()] ?? 'application/octet-stream',
      'content-length': fileSize,
      'cache-control': 'no-store',
    });
    if (request.method === 'HEAD') {
      response.end();
      return;
    }
    const stream = createReadStream(filePath);
    stream.on('error', () => response.destroy());
    stream.pipe(response);
  });

  const port = parsePort(process.argv.slice(2));
  server.once('error', (error) => {
    console.error(`MART EMPIRE server could not start: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  });
  server.listen(port, '127.0.0.1', () => {
    const address = server.address();
    const actualPort = typeof address === 'object' && address !== null ? address.port : port;
    console.log(`MART EMPIRE server listening at http://127.0.0.1:${actualPort}/ (serving game/)`);
  });
  const stop = () => server.close(() => process.exit(0));
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
}

function packageGame(): void {
  const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
  const outputGame = join(outputDirectory, 'game');
  const outputScreenshots = join(outputDirectory, 'screenshots');

  mkdirSync(outputDirectory, { recursive: true });
  rmSync(outputGame, { recursive: true, force: true });
  rmSync(outputScreenshots, { recursive: true, force: true });
  rmSync(join(outputDirectory, 'dossier.json'), { force: true });
  cpSync(gameDirectory, outputGame, { recursive: true });
  mkdirSync(outputScreenshots, { recursive: true });
  const sourceScreenshots = join(repositoryRoot, 'screenshots');
  if (existsSync(sourceScreenshots)) cpSync(sourceScreenshots, outputScreenshots, { recursive: true });

  try {
    const dossier = buildDossier(outputDirectory, dossierCaps);
    writeFileSync(join(outputDirectory, 'dossier.json'), dossier);
  } catch (error) {
    console.error(`MART EMPIRE package failed: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
    return;
  }
  console.log(`MART EMPIRE packaged game, screenshots, and dossier in ${outputDirectory}`);
}

const argumentsList = process.argv.slice(2);
const serverRequested = argumentsList.includes('--serve') || argumentsList.some((argument) => argument === '--port' || argument.startsWith('--port=')) || process.env.PORT !== undefined;
const packageRequested = argumentsList.includes('--package') || process.env.MAKEFUN_OUTPUT_DIR !== undefined;

if (serverRequested && !packageRequested) serveGame();
else packageGame();
