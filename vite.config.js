import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path, { dirname } from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'contact-api',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/api/contacts.csv' && req.method === 'GET') {
            const csvPath = path.resolve('contacts.csv')
            if (!fs.existsSync(csvPath)) {
              res.statusCode = 404
              res.end('Not found')
              return
            }
            res.statusCode = 200
            res.setHeader('Content-Type', 'text/csv')
            res.end(fs.readFileSync(csvPath, 'utf8'))
            return
          }
          if (req.url === '/api/contact' && req.method === 'POST') {
            let body = ''
            req.on('data', chunk => { body += chunk })
            req.on('end', () => {
              try {
                const data = JSON.parse(body)
                const csvPath = path.resolve('contacts.csv')
                if (!fs.existsSync(csvPath)) {
                  fs.writeFileSync(csvPath, 'Date,Engagement Type,Name,Email,Organisation,Message\n')
                }
                const cleanQuotes = (str) => String(str || '').replace(/"/g, '""');
                const row = `"${new Date().toISOString()}","${cleanQuotes(data.engage)}","${cleanQuotes(data.name)}","${cleanQuotes(data.email)}","${cleanQuotes(data.org)}","${cleanQuotes(data.message)}"\n`
                fs.appendFileSync(csvPath, row)
                res.statusCode = 200
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ success: true }))
              } catch (e) {
                res.statusCode = 500
                res.end(JSON.stringify({ error: e.message }))
              }
            })
            return
          }
          next()
        })
      }
    }
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})

