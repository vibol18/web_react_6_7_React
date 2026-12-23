import React, { useState } from 'react'
import "./Navbar.css"
function Navbar({search,setSearch,text}) {
    const [navbar,setnavBar] = useState([
        'Home','About','Contact','Blog','Tets'
    ])
  return (
    <nav >
        <ul className='menu'>
            {navbar.map(n=>(
                <li><a >{n}</a></li>
            ))}
        </ul>

        <input type="text" placeholder='Search Somthing' onChange={(e)=>setSearch(e.target.value)} value={search}/>
        <p>{text}</p>
    </nav>
  )
}

export default Navbar