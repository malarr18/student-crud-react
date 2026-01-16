function StudentList({ students, deleteStudent, editStudent }) {
  return (
    <ul>
      {students.map((student, index) => (
        <li key={index}>
          {student}
          <button onClick={() => editStudent(index)}>Edit</button>
          <button onClick={() => deleteStudent(index)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}

export default StudentList
