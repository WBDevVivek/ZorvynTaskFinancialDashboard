
import CardComp from "../components/CardComp"
import { useZorvynContextState } from "../context/useZorvynContextState";

const InsightsCards = () => {

    const {
        highestSpendCat,
        highestSpendAmount,
        expenseInsight } = useZorvynContextState();

    return (
        <footer className='grid grid-cols  '>
            <CardComp className='cordCompPadding'>
                <div className='flex flex-col gap-4'>
                    <h2 className="text-xl mb-2  font-bold ">Insights</h2>

                    <p>
                        Overall Highest spending category&nbsp;:-&nbsp;&nbsp;
                        <span className="text-lg capitalize font-bold text-blue-600">
                            {highestSpendCat}
                        </span>
                        {" "}with amount&nbsp;:-&nbsp;&nbsp;
                        <span className="text-lg capitalize font-bold text-green-600">
                            ₹{highestSpendAmount}
                        </span>
                    </p>

                    <p className={` capitalize font-bold ${(expenseInsight.includes("decreased")) ? "text-green-600" : (expenseInsight.includes("same")) ? "text-amber-300" : "text-red-600"} `}>{expenseInsight}</p>
                </div>
            </CardComp>
        </footer>
    )
}

export default InsightsCards
