import express from 'express'

const app = express()

app.get('/start', (req, res) => {
  res.json({ message: 'hello world' })
})

export default app
