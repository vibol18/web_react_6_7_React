
import { useState } from "react";
import ArrayObject from "./array/ArrayObject";
import Navbar from "./comonent/Navbar";
function App(){
  const [search,setSearch] = useState("")
  const[text,SetText] = useState("Dara")
  return (
    <div>
      <Navbar search={search} setSearch={setSearch} text={text}/>
      <ArrayObject search={search}/>
    </div>
  )
}

export default App