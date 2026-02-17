'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

function StudentPage() {
    const router = useRouter()
    const [data,setdata] = useState<any>([])
    const [loading,setloading] = useState<boolean>(true)

    const fetchData = async () => {
        try {
            setloading(true);
            const res = await fetch('https://688309e621fa24876a9c5c06.mockapi.io/Student')
            const data = await res.json()
            setdata(data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setloading(false);
        }
    }

    useEffect(()=>{
        fetchData();
    },[])


    return (
        <>
            {loading && <p>Loading data ...</p>}
            {!loading && data.length === 0 && <p>No students found</p>}
            
            {data.length > 0 && (
            <table className="table">
                <thead>
                    <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Name</th>
                        <th scope="col">Avatar</th>
                        <th scope="col">Email</th>
                        <th scope="col">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((student: any) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.StudentName}</td>
                              <td><img src={student.StudentImage} alt={student.name} width="50" /></td>
                            <td>{student.Email}</td>
                            <td><button onClick={()=>{
                                    router.push(`/students/${student.id}`)
                            }}>View More</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            )}
        </>
    )
}

export default StudentPage