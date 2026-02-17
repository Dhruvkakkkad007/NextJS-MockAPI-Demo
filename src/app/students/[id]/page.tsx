import React from 'react'

async function StudentIDPage({params}:{params:Promise<{id:string}>})
{
  const {id} = await params;
  const api = `https://688309e621fa24876a9c5c06.mockapi.io/Student/${id}`  
  const res = await fetch(api);
  const student = await res.json();
  
  return (
    <>
      <div className="student-detail">
        <h1>Student Details</h1>
        <p><strong>ID:</strong> {student.id}</p>
        <p><strong>Name:</strong> {student.StudentName}</p>
        <p><strong>Email:</strong> {student.Email}</p>
        <img src={student.StudentImage} alt={student.name} width="500" />
      </div>
    </>
  )
}

export default StudentIDPage