import app from './app.js'
import { fileURLToPath } from 'url'

const PORT = process.env.PORT || 3000

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
  })
}
