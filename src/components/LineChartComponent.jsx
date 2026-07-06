import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

function LineChartComponent({ movements }) {

    const groupedData = {};

    movements.forEach((item) => {

        const date = item.timestamp.substring(0, 10);

        if (!groupedData[date]) {
            groupedData[date] = {
                date,
                IN: 0,
                OUT: 0
            };
        }

        groupedData[date][item.movementType] += item.quantity;

    });

    const chartData = Object.values(groupedData);

    return (

        <LineChart
            width={900}
            height={350}
            data={chartData}
        >

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="date" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Line
                type="monotone"
                dataKey="IN"
            />

            <Line
                type="monotone"
                dataKey="OUT"
            />

        </LineChart>

    );

}

export default LineChartComponent;