import express from 'express'

const app = express()

app.get('/start', (req, res) => {
  res.json({ message: 'hello world' })
})

app.get("/startv2",(req,res)=>{
     res.json({ message: 'hello world v2' })
})

export default app
