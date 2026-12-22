import { useState } from "react";

function Array() {
    const [name,setName] = useState([
        'Satya',"Hour","Visal","Khemrak"
    ])
    console.log(name);
    
  return (
    <div>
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