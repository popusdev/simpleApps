import { useEffect, useState } from 'react'
import CharCounter from './components/CharCounter.jsx'
import Calculator from './components/Calculator.jsx'
import './App.css'

function App() {
  const [page, setPage] = useState("")

  return (
    <>
    {page === "" && <div className='center'>
      <div className="box">
        <div className='pagebutton' onClick={() => setPage("counter")}>simple counter</div>
        <div className='pagebutton' onClick={() => setPage("calculator")}>simple calculator</div>
        <div className='pagebutton'></div>
        <div className='pagebutton'></div>
      </div>
    </div>}

    {page === "counter" && <CharCounter setPage={setPage} />}
    {page === "calculator" && <Calculator setPage={setPage} />}
    </>
  )
}

export default App
