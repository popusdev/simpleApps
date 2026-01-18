import { useState } from "react"

function CharCounter({setPage}){
  const [value, setValue] = useState("")

  return (
    <>
    <div className="center">
      <div className='container'>
        <button onClick={() => setPage("")}>go back</button>
        <h1>simple char counter</h1>
        <input 
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)} />
        {value.length ? <div>{value.length}</div> : <div>none</div>}
      </div>
    </div>  
    </>
  )
}

export default CharCounter