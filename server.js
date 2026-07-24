const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

// Strictly set dev to false if we are not on a local machine
const dev = process.env.NODE_ENV === 'development'
const hostname = '0.0.0.0'
const port = process.env.PORT || 3000
const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

console.log(`🚀 Starting server in ${dev ? 'DEVELOPMENT' : 'PRODUCTION'} mode on port ${port}...`)
if (process.env.NODE_ENV && process.env.NODE_ENV !== 'production' && process.env.NODE_ENV !== 'development') {
  console.warn(`⚠️ Non-standard NODE_ENV detected: "${process.env.NODE_ENV}". Defaulting to production behavior.`)
}

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('❌ Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('Internal Server Error')
    }
  })
    .once('error', (err) => {
      console.error('❌ Server startup error:', err)
      process.exit(1)
    })
    .listen(port, () => {
      console.log(`✅ Server is ready at http://${hostname}:${port}`)
    })
}).catch((err) => {
  console.error('❌ Failed to prepare Next.js app:', err)
  // Don't exit immediately, try to keep the process alive for logs if possible
  setTimeout(() => process.exit(1), 5000)
})
