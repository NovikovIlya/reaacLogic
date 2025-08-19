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
        состояние: {count}
        <br></br>
       состояние с умножением на два: {countTwo}
        <br></br>
        
        переменная: {countTrhree}
        <br></br>
         реф: {countRef.current}
      </div>
     <button className='' onClick={()=>setCount(s=>s+1)}>Запуск рендеринга и добавления к состояния</button>
     <br></br>
     <button onClick={()=>fn()}>Запуск функции которая добавляет к обычной переменой и добавляет к рефу</button>
    </>
  )
}

export default App
