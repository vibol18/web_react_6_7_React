import { useState } from "react";
import  "./Style.css";
function ArrayObject() {

    const [id,setId] = useState(0)
    const [name,setName] =useState("")
    const[age,setAge] = useState(0)
    const[gender,setGender] = useState("")

    function handleSubmit(e){
        e.preventDefault();
        console.log(id);
        

    }
    //array Object


    const [users,setUser] = useState([
        {id:1,name:"Satya",age:20,gender:"female"},
        {id:2,name:"Visal",age:43,gender:"male"},
        {id:3,name:"hour",age:12,gender:"Male"}
    ])
    const addUser = ()=>{
        const newUser ={
            id:4,
            name:"Menghong",
            gender:"male",
            age:18
        }
        setUser([...users,newUser])
    }
  return (
    <div>
        <form action="" style={{
            backgroundColor:"white",
            display:"flex",
            flexDirection:"column",
            width:"400px",
            padding:"30px",
            gap:"30px",
            margin:"auto",
            marginBottom:"20px",
            borderRadius:"10px",
            boxShadow:"5px 5px 5px green"
        }} onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter Id" onChange={(e)=>setId(e.target.value)}/>
            <input type="text" placeholder="Enter Name"/>
            <input type="text" placeholder="Enter Age"/>
            <input type="text" placeholder="Enter Gender"/>
            <button type="submit" className="submit">Add Now</button>
        </form>
        <table border={1} style={{width:'100%'}}>
            <thead>
                <tr style={{
                    backgroundColor:"black"
                }}>
                    <th>ID</th>
                    <th>NAME</th>
                    <th>Age</th>
                    <th>Gender</th>
                </tr>
            </thead>
            <tbody>
                {users.map(u=>(
                    <tr>
                        <td>{u.id}</td>
                        <td>{u.name}</td>
                        <td>{u.age}</td>
                        <td>{u.gender}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        <button onClick={addUser}>Add</button>
    </div>
  )
}

export default ArrayObject