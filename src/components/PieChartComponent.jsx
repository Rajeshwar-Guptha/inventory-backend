import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function PieChartComponent({ movements }) {

    const inQuantity = movements
        .filter(item => item.movementType === "IN")
        .reduce((sum, item) => sum + item.quantity, 0);

    const outQuantity = movements
        .filter(item => item.movementType === "OUT")
        .reduce((sum, item) => sum + item.quantity, 0);

    const data = [
        {
            name: "IN",
            value: inQuantity
        },
        {
            name: "OUT",
            value: outQuantity
        }
    ];

    const COLORS = ["#4CAF50", "#F44336"];

    return (

        <PieChart width={450} height={300}>

            <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
            >

                {
                    data.map((entry, index) => (

                        <Cell
                            key={index}
                            fill={COLORS[index]}
                        />

                    ))
                }

            </Pie>

            <Tooltip />

            <Legend />

        </PieChart>

    );

}

export default PieChartComponent;