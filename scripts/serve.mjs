// Static HTTP server for a folder (the design prototype). Used by figma-diff.mjs.
// HTTP, not file://: WebKit blocks self-hosted fonts there. Clean URLs: /case-study → case-study.html.
import http from 'node:http'
import path from 'node:path'
import { readFile } from 'node:fs/promises'

const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
}

export async function serve(dir) {
  const root = path.resolve(dir)
  const server = http.createServer(async (req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    let file = path.join(root, pathname.replace(/\/$/, '/index.html'))
    try {
      if (!file.startsWith(root + path.sep)) throw new Error('outside root')
      const body = await readFile(file).catch((err) => {
        if (path.extname(file)) throw err
        file += '.html'
        return readFile(file)
      })
      res.writeHead(200, {
        'content-type': types[path.extname(file)] ?? 'application/octet-stream',
      })
      res.end(body)
    } catch {
      res.writeHead(404).end()
    }
  })
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
  return { url: `http://127.0.0.1:${server.address().port}`, close: () => server.close() }
}
