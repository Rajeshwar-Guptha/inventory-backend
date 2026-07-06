import { useState } from "react";
import UploadSection from "./components/UploadSection";
import MovementTable from "./components/MovementTable";
import FilterPanel from "./components/FilterPanel";
import PieChartComponent from "./components/PieChartComponent";
import LineChartComponent from "./components/LineChartComponent";

function App() {

    const [movements, setMovements] = useState([]);
    const [filteredMovements, setFilteredMovements] = useState([]);

    const handleUploadSuccess = (data) => {
        setMovements(data);
        setFilteredMovements(data);
    };

    const handleFilter = ({ from, to, type }) => {

        let filtered = [...movements];

        if (type !== "ALL") {
            filtered = filtered.filter(
                movement => movement.movementType === type
            );
        }

        if (from) {
            filtered = filtered.filter(
                movement => movement.timestamp.substring(0, 10) >= from
            );
        }

        if (to) {
            filtered = filtered.filter(
                movement => movement.timestamp.substring(0, 10) <= to
            );
        }

        setFilteredMovements(filtered);
    };

    return (

        <div className="container mt-4">

            <h1 className="text-center text-primary mb-4">
                Inventory Movement Dashboard
            </h1>

            <UploadSection onUploadSuccess={handleUploadSuccess} />

            <FilterPanel onFilter={handleFilter} />

            <h3 className="text-center mt-3">
                Total Records : {filteredMovements.length}
            </h3>

            <div className="card mt-4">
                <div className="card-body">

                    <MovementTable
                        movements={filteredMovements}
                    />

                </div>
            </div>

            <h4 className="mt-5 text-center">
                Inventory Distribution
            </h4>

            <div className="d-flex justify-content-center mt-3">

                <PieChartComponent
                    movements={filteredMovements}
                />

            </div>

            <h4 className="mt-5 text-center">
                Inventory Movement Trend
            </h4>

            <div className="d-flex justify-content-center mt-3">

                <LineChartComponent
                    movements={filteredMovements}
                />

            </div>

        </div>

    );
}

export default App;