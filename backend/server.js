const express = require('express')
const pool = require('./db')
const cors = require('cors')
const app = express()
const PORT = 5000

app.use(express.json())

app.use(cors())

// endpoint for retrieving all students

app.get('/students',async(req,res)=>{
    const [data] = await pool.query("SELECT * FROM users")
    res.status(200).json(data)

})

// endpoint to retrieve student by id

app.get('/students/:id',async(req,res)=>{
    const {id} = req.params
    const [result] = await pool.query("SELECT * FROM users WHERE id=?",[id])
    res.status(200).json(result)
    
})


app.listen(PORT,()=>{
    console.log(`the server is running at http://localhost:5000`)
})

