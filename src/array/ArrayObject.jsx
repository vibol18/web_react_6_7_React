import { useState } from "react";
import  "./Style.css";
function ArrayObject({search=""}) {
    const [id,setId] = useState(0)
    const [name,setName] =useState("")
    const[age,setAge] = useState(0)
    const[gender,setGender] = useState("")
     const [users,setUser] = useState([
        {id:1,name:"Satya",age:20,gender:"female"},
        {id:2,name:"Visal",age:43,gender:"male"},
        {id:3,name:"hour",age:12,gender:"Male"}
    ])
    function handleSubmit(e){
        e.preventDefault();
        const newUser ={
            id:id,
            name:name,
            gender:gender,
            age:age
        }
        //spread operator
        setUser([...users,newUser])
        
    }
    //array Object
    
    const filterUser = users.filter(u=>{
        const query = search.toLowerCase();
        return(
            u.name.includes(query)||
            u.gender.includes(query)
        )
    })
    function handleDelete(userId){
        setUser((prev)=>prev.filter((u)=>u.id !== userId));
    }
  return (
    <div style={{paddingTop:"100px"}}>
        <form action="" style={{
            backgroundColor:"wheat",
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
            <input type="text" placeholder="Enter Name" onChange={(e)=>setName(e.target.value)}/>
            <input type="text" placeholder="Enter Age" onChange={(e)=>setAge(e.target.value)}/>
            <input type="text" placeholder="Enter Gender" onChange={(e)=>setGender(e.target.value)}/>
            <button type="submit" className="submit">Add Now</button>
        </form>
        <table border={1} style={{width:'50%',margin:"auto"}}>
            <thead>
                <tr style={{
                    backgroundColor:"black"
                }}>
                    <th style={{color:"white"}}>ID</th>
                    <th style={{color:"white"}}>NAME</th>
                    <th style={{color:"white"}}>Age</th>
                    <th style={{color:"white"}}>Gender</th>
                    <th style={{color:"white"}}>Action</th>
                </tr>
            </thead>
            <tbody>
                {filterUser.map(u=>(
                    <tr>
                        <td >{u.id}</td>
                        <td>{u.name}</td>
                        <td>{u.age}</td>
                        <td>{u.gender}</td>
                        <td><button  onClick={()=>handleDelete(u.id)}>Delete</button></td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}

export default ArrayObject