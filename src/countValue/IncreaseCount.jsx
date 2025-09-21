import { useContext } from "react"
import { CountContext } from "../context/Context"
function IncreaseCount(){
    const {count , setCount} = useContext(CountContext)
    return (
        <>
        <button onClick={() => setCount(count + 1)} >increase</button>
        </>
    )
}

export default IncreaseCount