import React from'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

function Myapp(){
  return(
    <div>
      <h1>Rahul</h1>
    </div>  )
}
// const reactElement = {
//   type: "a",
//   props: {
//     href: "https://google.com",
//     target: "_blank",
//   },
//   children: "Click me to visit google",
// }; 
const react1 = 'chai aur react'

const reactElement = React.createElement(
  "a",
  { href: "https://google.com", target: "_blank" },
  "Click me to visit google",
   react1
);


const anotherElement = (
  <a href= 'https://google.com' target='_blank'>visit google</a>
)

ReactDOM.createRoot(document.getElementById('root')).render(
    reactElement
)
