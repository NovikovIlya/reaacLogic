import { useRef, useState, } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(1)

  const countTwo = 2 * count

  let  countTrhree = 2

  const countRef = useRef(1)

  const fn = ()=>{
    countTrhree = countTrhree * 2
    countRef.current = countRef.current * 2
    console.log('countTrhree',countTrhree)
  }

  return (
    <>
      <div>
        {count}
        <br></br>
        {countTwo}
        <br></br>
        {countTrhree}
        <br></br>
        {countRef.current}
      </div>
     <button onClick={()=>setCount(s=>s+1)}>sss</button>
     <br></br>
     <button onClick={()=>fn()}>sss1</button>
    </>
  )
}

export default App
