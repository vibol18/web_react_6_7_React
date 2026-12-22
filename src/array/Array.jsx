import { useState } from "react";
import Navbar from "../comonent/Navbar";

function Array() {
    const [name,setName] = useState([
        'Satya',"Hour","Visal","Khemrak"
    ])
    console.log(name);
    
  return (
    <div>
        <Navbar/>
        <table border={1}>
            {name.map(n=>(
                <tr>
                <td>{n}</td>
                </tr>
            ))}
        </table>
    </div>
  )
}

export default Array