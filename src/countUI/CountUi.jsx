import { useContext } from "react"
import { CountContext } from "../context/Context"
function CountUi() {

    const { count, setCount } = useContext(CountContext)

    return (
        <>
        
        <p>{count}</p>
           
        </>
    )
}

export default CountUi