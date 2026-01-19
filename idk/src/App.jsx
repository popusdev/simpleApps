import { useEffect, useState } from 'react'
import CharCounter from './components/CharCounter.jsx'
import Calculator from './components/Calculator.jsx'
import DiceRolling from './components/DiceRolling.jsx'
import './App.css'

function App() {
  const [page, setPage] = useState("")

  return (
    <>
    {page === "" && <div className='center'>
      <div className="box">
        <div className='pagebutton' onClick={() => setPage("counter")}>simple char counter</div>
        <div className='pagebutton' onClick={() => setPage("calculator")}>simple calculator</div>
        <div className='pagebutton' onClick={() => setPage("dice")}>simple dice rolling</div>
        <div className='pagebutton'>simple password validator</div>
      </div>
    </div>}

    {page === "counter" && <CharCounter setPage={setPage} />}
    {page === "calculator" && <Calculator setPage={setPage} />}
    {page === "dice" && <DiceRolling setPage={setPage} />}
    </>
  )
}

export default App
