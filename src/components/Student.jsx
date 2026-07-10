import { useState,useEffect } from "react";
import axios from "axios";    
function student(){
    const[student,setStudent]=useState([]);
    const[id,setId]=useState("");
    const[name,setName]=useState("");
    const[age,setAge]=useState("");
    useEffect(()=>{
        getStudent();
    },[])
    function getStudent(){
        axios.get("http://localhost:3000/student")
        .then((response)=>{
            setStudent(response.data);})
            .catch((error)=>{
                console.log("data not found");
            })
        }
        function addStudent(){
            axios.post("http://localhost:3000/student",{
                
                name:name,
                age:age
            }).then(()=>{
                getStudent();
    
                setName("");
                setAge(""); 
            }) 
        }
        function editStudent(student){
           setId(student.id);
        setName(student.name);
            setAge(student.age);
        }
        function updateStudent(){
             axios.put(`http://localhost:3000/student/${id}`,
        {
            id:id,
            name:name,
            age:age
        }).then(()=>{
            getStudent("");
            setId("");
            setName("");
            setAge("");
        }).catch((error)=>{
            console.log("data not updated");
        })}
          function deleteStudent(){
            axios.delete(`http://localhost:3000/student/${id}`)
            .then(()=>{
                getStudent();
            }) .catch((error)=>{
                console.log(error);
            })
          }
             

        
        return(
            <div style ={{ textAlign: "center"}}>
                <h1>Crud Oprations</h1>
            <div>
            <label>Name:</label>
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)}placeholder="Enter Name"/>
            </div>
            <br></br>
           <div>
            <label>Age:</label>
            <input type="text" value={age} onChange={(e)=>setAge(e.target.value)}placeholder="Enter Age"/>
            </div>
             
            <br></br>
            <button onClick={addStudent}> Add data</button>
            <button onClick={updateStudent}> Update data</button>
            
            <br></br>
            <table border="1" align="center" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {student.map((item)=>(
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.age}</td>
                        
                            <td><button onClick={()=>editStudent(item)}>edit</button></td>
                            <td><button onClick={()=>deleteStudent(item)}>delete</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            </div>
        )
    }
    export default student
