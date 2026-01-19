import { useState } from "react"

function DiceRolling({ setPage }) {
    const [dice, setDice] = useState(0)
    const [rolling, setRolling] = useState(false)

    const rollDice = () => { 
        let intervalId = setInterval(() => {
            setDice(Math.floor(Math.random() * 6) + 1)
        }, 50)
        const result = Math.floor(Math.random() * 6) + 1
        setDice(result)

        setTimeout(() => {
            clearInterval(intervalId)
            setDice(`you rolled a ${result}`)
        }, 3000)
    }

    return (
        <>
            <div className="center">
                <div className="container">
                    <button onClick={() => setPage("")}>go back</button>
                    <button onClick={rollDice}>roll the dice</button>
                    {rolling !== 0 ? <div>{dice}</div> : <div>Roll the dice!</div>}
                </div>
            </div>
        </>
    )
}

export default DiceRolling