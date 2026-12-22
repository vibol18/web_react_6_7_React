import React, { useState } from 'react'
import "./Navbar.css"
function Navbar() {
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
    </nav>
  )
}

export default Navbar