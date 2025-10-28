const http = require('http')
const fs = require('fs')
const path = require('path')

const PORT = Number(process.env.PORT) || 5000
const HOST = process.env.HOST || '127.0.0.1'
const swaggerPath = path.join(__dirname, 'swagger.json')
const swaggerDocument = JSON.parse(fs.readFileSync(swaggerPath, 'utf8'))

const sendJson = (res, statusCode, payload) => {
  const body = JSON.stringify(payload)
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  })
  res.end(body)
}

const sendHtml = (res, statusCode, html) => {
  res.writeHead(statusCode, {
    'Content-Type': 'text/html; charset=utf-8',
  })
  res.end(html)
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    })
    res.end()
    return
  }

  if (req.method === 'GET' && req.url === '/swagger.json') {
    sendJson(res, 200, swaggerDocument)
    return
  }

  if (req.method === 'GET' && req.url === '/api-docs') {
    sendHtml(
      res,
      200,
      `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Greeting Service API Docs</title>
    <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
    <script>
      window.onload = () => {
        SwaggerUIBundle({
          url: '/swagger.json',
          dom_id: '#swagger-ui'
        })
      }
    </script>
  </body>
</html>`
    )
    return
  }

  if (req.method === 'POST' && req.url === '/api/greet') {
    let body = ''

    req.on('data', (chunk) => {
      body += chunk.toString()
      if (body.length > 1e6) {
        req.destroy()
      }
    })

    req.on('end', () => {
      let parsed = {}

      if (body.length > 0) {
        try {
          parsed = JSON.parse(body)
        } catch (error) {
          sendJson(res, 400, { error: 'Invalid JSON body.' })
          return
        }
      }

      const { name, age } = parsed

      if (typeof name !== 'string' || !name.trim()) {
        sendJson(res, 400, { error: 'Name is required.' })
        return
      }

      const numericAge = Number(age)
      if (Number.isNaN(numericAge) || numericAge < 0) {
        sendJson(res, 400, { error: 'Age must be a valid non-negative number.' })
        return
      }

      let message = `Hello ${name.trim()}`
      if (numericAge > 25) {
        message += ' you are old!'
      }

      sendJson(res, 200, { message })
    })

    return
  }

  sendJson(res, 404, { error: 'Not found.' })
})

server.listen(PORT, HOST, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend service listening on http://${HOST}:${PORT}`)
})

server.on('error', (error) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start backend service', error)
})
