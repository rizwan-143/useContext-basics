import CountProvider from "./context/CounterContext"
import CountUi from "./countUI/CountUi"
import IncreaseCount from "./countValue/IncreaseCount"

function App(){
  return (
    <>
    
    <CountProvider>

      <CountUi/>
      <IncreaseCount/>
    </CountProvider>
    
    </>
  )
}

export default App