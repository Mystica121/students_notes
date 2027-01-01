import { useEffect, useState } from "react"
import axios from 'axios'

const Students = () => {

    const URL = "http://localhost:5000/students"
    const [students, setStudents] = useState([])

    // function to fetch data
    const fetchStudents = async () => {
        const response = await axios.get(URL)
        setStudents(response.data)
    }

    useEffect(() => {
        fetchStudents()
    }, [])

    // function to delete
    const deleteStudents = async (id) => {
        const confirmed = window.confirm(`Are you sure to delete this student?`)
        if (!confirmed) return
        await axios.delete(`${URL}/${id}`)
        fetchStudents()
    }

    return (
        <div>
            <h4>List of all students available in database</h4>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>NAMES</th>
                        <th>EMAIL</th>
                        <th>PASSWORD</th>
                        <th>ACTIONS</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((stud) => (
                        <tr key={stud.id}>
                            <td>{stud.id}</td>
                            <td>{stud.full_names}</td>
                            <td>{stud.email}</td>
                            <td>{stud.password}</td>
                            <td>
                                <button onClick={() => deleteStudents(stud.id)}>Delete</button>
                                <button >Update</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Students