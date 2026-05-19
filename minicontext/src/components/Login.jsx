import React,{useState,useContext} from 'react'
import UserContext from '../context/UserContext'

function Login() {
    const [username ,SetUsername] = useState('')
    const[password,setPassword] = useState('')

    const {setUser} = useContext(UserContext)
    const handleSubmit = (e) => {
        e.preventDefault()
        setUser({username,password})

    }
  return (
    <div>
        <h2>Login Page</h2>
        <input type="text"
        value={username}
        onChange={(e) => SetUsername(e.target.value)}
         placeholder='username' 
         />
         {" "}
        <input type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)} placeholder='password' />
        <button onClick={handleSubmit}>Login</button>
    </div>
  )
}

export default Login 