import { useState } from "react";
//rfce
function LoginPage() {
  const [message,setMessage] = useState("")
  const [userName,setUsername] = useState("")
  const [password,setPassword] = useState("")
  function handleSubmit  (e) {
    e.preventDefault();
    if(!userName || !password){
      setMessage("Login Field")
    }else{
      setMessage("login Success")
    }
    console.log(userName);
    console.log(password);

    
  }
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" onChange={(e)=>setUsername(e.target.value)}/>
        <input type="text" placeholder="Password" onChange={(e)=>setPassword(e.target.value)}/>
        <button type="submit">Login</button>
      </form>
      {message && <>{message}</>}
    </div>
  )
}
export default LoginPage