import { useState } from "react";

function MovementTable({ movements }) {

    const [currentPage, setCurrentPage] = useState(1);

    const recordsPerPage = 10;

    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;

    const currentRecords = movements.slice(firstIndex, lastIndex);

    const totalPages = Math.ceil(movements.length / recordsPerPage);

    return (
        <div style={{ marginTop: "20px" }}>

            <table border="1" cellPadding="8" cellSpacing="0" width="100%">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Date/Time</th>
                        <th>SKU</th>
                        <th>Movement Type</th>
                        <th>Quantity</th>
                        <th>Warehouse</th>
                    </tr>
                </thead>

                <tbody>

                    {currentRecords.map((movement) => (

                        <tr key={movement.id}>
                            <td>{movement.id}</td>
                            <td>{movement.timestamp}</td>
                            <td>{movement.sku}</td>
                            <td>{movement.movementType}</td>
                            <td>{movement.quantity}</td>
                            <td>{movement.warehouse}</td>
                        </tr>

                    ))}

                </tbody>

            </table>

            <div style={{ marginTop: "20px" }}>

                <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                >
                    Previous
                </button>

                <span style={{ margin: "0 15px" }}>
                    Page {currentPage} of {totalPages}
                </span>

                <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                >
                    Next
                </button>

            </div>

        </div>
    );

}

export default MovementTable;