function Calculator({setPage}) {

    return (
        <>
            <div className="center">
                <div className="container">
                    <button onClick={() => setPage("")}>go back</button>
                </div>
            </div>
        </>
    )
}

export default Calculator