import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
export default App;
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)
  let myObj = {
    username: 'John',
    age: 30

  }

  return (
    <>
      <h1 className="bg-green-400 text-black rounded-xl p-4 m-4 mb-4 ">Rahul</h1>
      <Card username = "Rahul" />
      <Card username="code"/>
      <Card username="Yadav"/>
    </>
  );
}
   
  // export default App;
  