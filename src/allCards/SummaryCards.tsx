
import IconComp from '../components/IconComp'
import CardComp from '../components/CardComp'
import { balanceIcon, expenseIcon, incomeIcon } from '../data/icon'
import { useZorvynContextState } from '../context/useZorvynContextState'

const SummaryCards = () => {

    const { income, expenses, balance, } = useZorvynContextState();

    return (
        <section className='grid grid-cols md:grid-cols-3 gap-1 md:gap-2 lg:gap-3 xl:gap-5'>
            <CardComp className='cursor-pointer '>

                <div className='balanceIncomeExpenseClass'>

                    <span className=' spanBalanceIncomeExpenseClass'>
                        <IconComp className='text-orange-500 border-r-[5px] border-l-[5px] border-b-[5px] border-t-gray-500 border-r-orange-500 border-l-orange-500 border-b-orange-500 iconCircleClass'>
                            {balanceIcon}</IconComp>
                        Total Balance:
                    </span>
                    <span className='text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold'>
                        ₹{balance}
                    </span>
                </div>

            </CardComp>

            <CardComp className='cursor-pointer '>

                <div className='balanceIncomeExpenseClass'>

                    <span className=' spanBalanceIncomeExpenseClass'>
                        <IconComp className='text-green-500 border-r-[1px] border-l-[5px] border-b-[5px] border-t-gray-500 border-r-gray-500 border-l-green-500 border-b-green-500 iconCircleClass'>{incomeIcon}</IconComp>
                        Income:
                    </span>
                    <span className='text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold'>
                        ₹{income}
                    </span>
                </div>

            </CardComp>

            <CardComp className='cursor-pointer '>

                <div className='balanceIncomeExpenseClass'>

                    <span className=' spanBalanceIncomeExpenseClass'>
                        <IconComp className='text-red-500 border-r-[1px] border-l-[5px] border-b-[5px] border-t-gray-500 border-r-gray-500 border-l-red-500 border-b-red-500 iconCircleClass'>{expenseIcon}</IconComp>
                        Expenses:
                    </span>
                    <span className='text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold'>
                        ₹{expenses}
                    </span>
                </div>

            </CardComp>

        </section>
    )
}

export default SummaryCards
