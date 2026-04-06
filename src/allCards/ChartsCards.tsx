
import {
    LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from "recharts";
import CardComp from "../components/CardComp"
import { useZorvynContextState } from "../context/useZorvynContextState";


const ChartsCards = () => {
    
    const { lineChartData, COLORS, pieChartData } = useZorvynContextState();
    
    return (
        <section className='grid grid-cols md:grid-cols-2 gap-2'>

            {/* Line Chart----------------- */}
            <CardComp className='cordCompPadding'>
                <div className='flex mb-3 font-bold'>Balance Trend (Line Chart)</div>

                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={lineChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="balance" stroke="#8884d8" />
                    </LineChart>
                </ResponsiveContainer>


            </CardComp>

            {/* Line Chart----------------- */}
            
            {/* Pie Chart----------------- */}

            <CardComp className='cordCompPadding'>
                <div className='flex mb-3 font-bold'>Spending Breakdown (Pie Chart)</div>

                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={pieChartData}
                            dataKey="value"
                            nameKey="name"
                            outerRadius={100}
                            label
                        >
                            {
                                pieChartData.map((_, index) => (

                                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                ))
                            }
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>

                </ResponsiveContainer>

            </CardComp>
            {/* Pie Chart----------------- */}

        </section>
    )
}

export default ChartsCards
