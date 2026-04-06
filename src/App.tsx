
import { useZorvynContextState } from './context/useZorvynContextState';
import SummaryCards from './allCards/SummaryCards';
import ChartsCards from './allCards/ChartsCards';
import TransactionsCards from './allCards/TransactionsCards';
import HeaderCards from './allCards/HeaderCards';
import InsightsCards from './allCards/InsightsCards';



function App() {

  const { darkMode } = useZorvynContextState();

  return (
    <>
    
      <main className={`${darkMode ? "dark" : ""} min-h-screen  flex justify-center items-center bg-[var(--color-bg)] text-[var(--color-text)]`}>

        <div className=' w-full max-w-[1450px] pr-0 sm:px-5'>

          <HeaderCards />

          <SummaryCards />

          <ChartsCards />

          <TransactionsCards />

          <InsightsCards />

        </div >
      </main >

    </>
  )
}

export default App
