import express from 'express'
import {config} from 'dotenv'
import pg from 'pg'

config()

const app = express()
app.use(express.json())
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
})

app.get('/', (req, res) => {
  res.send('Hola mundo!!')
})

app.get('/ping', async (req, res) => {
  const result =await pool.query('SELECT NOW()')
  return res.json(result.rows[0])
})

app.listen(3000, () => {
  console.log('Server is running on port http://localhost:3000')
})