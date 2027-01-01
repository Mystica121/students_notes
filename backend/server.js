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

//endpoint for adding a new student

app.post('/students', async (req, res) => {
    const {full_names, email,password } = req.body
    const [result] = await pool.query(
        "INSERT INTO users (full_names, email, password) VALUES (?, ?, ?)",
        [full_names, email, password]
    )
    res.status(201).json({ message: `student added successfully`, id: result.insertId })
})



//endpoint for updating a student

app.put('/students/:id', async (req, res) => {
    const { id } = req.params
    const { name, email } = req.body

    const [result] = await pool.query(
        "UPDATE users SET name = ?, email = ? WHERE id = ?",
        [name, email, id]
    )

    if (result.affectedRows === 0) {
        res.status(404).json({ message: "Student not found" })
    }

    res.status(200).json({ message: `student updated successfully` })
})

//endpoint for deleting a student

app.delete('/students/:id', async (req, res) => {
    const { id } = req.params
    const [result] = await pool.query("DELETE FROM users WHERE id=?", [id])
    if (result.affectedRows === 0) {
        
        res.status(404).json({ message: "Student not found" })

    }
    res.status(200).json({ message: "Student deleted" })
})

//endpoint for retrieving all courses

app.get('/courses', async (req, res) => {
    const [data] = await pool.query("SELECT * FROM courses")
    res.status(200).json(data)
})

//endpoint for retrieving course by id

app.get('/courses/:id', async (req, res) => {
    const { id } = req.params
    const [result] = await pool.query("SELECT * FROM courses WHERE id=?", [id])
    if (result.length === 0){
        res.status(404).json({ message: "Course not found" })
    }
    res.status(200).json(result[0])

})

//endpoint for adding a new course

app.post('/courses', async (req, res) => {
    const { id, name, code } = req.body
    const [result] = await pool.query(
        "INSERT INTO courses (id, name, code) VALUES (?, ?, ?)",
        [id, name, code]
    )
    res.status(201).json({ message: "Course added" })
})

//


app.listen(PORT,()=>{
    console.log(`the server is running at http://localhost:500`)
})
 


