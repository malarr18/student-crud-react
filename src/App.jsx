import './App.css'
import { useState, useEffect } from 'react'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'

function App() {
  // Load students from localStorage on first load
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students")
    return savedStudents ? JSON.parse(savedStudents) : []
  })

  const [editIndex, setEditIndex] = useState(null)
  const [editName, setEditName] = useState("")

  // Save students to localStorage whenever students change
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students))
  }, [students])

  function addStudent(name) {
    setStudents([...students, name])
  }

  function deleteStudent(index) {
    const newList = students.filter((_, i) => i !== index)
    setStudents(newList)
  }

  function editStudent(index) {
    setEditIndex(index)
    setEditName(students[index])
  }

  function updateStudent() {
    if (editName.trim() === "") return

    const updatedList = [...students]
    updatedList[editIndex] = editName
    setStudents(updatedList)

    setEditIndex(null)
    setEditName("")
  }

  return (
    <div className="container">
      <h1>Student CRUD App</h1>

      <StudentForm addStudent={addStudent} />

      {editIndex !== null && (
        <div style={{ marginBottom: "15px" }}>
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <button onClick={updateStudent}>Update</button>
        </div>
      )}

      <StudentList
        students={students}
        deleteStudent={deleteStudent}
        editStudent={editStudent}
      />
    </div>
  )
}

export default App
