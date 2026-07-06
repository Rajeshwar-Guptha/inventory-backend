import { useState } from "react";

function FilterPanel({ onFilter }) {

    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [type, setType] = useState("ALL");

    const handleFilter = () => {

        onFilter({
            from,
            to,
            type
        });

    };

    return (

        <div style={{ marginTop: "20px", marginBottom: "20px" }}>

            <label>From </label>

            <input
                type="date"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
            />

            <label style={{ marginLeft: "15px" }}>To </label>

            <input
                type="date"
                value={to}
                onChange={(e) => setTo(e.target.value)}
            />

            <label style={{ marginLeft: "15px" }}>Movement Type </label>

            <select
                value={type}
                onChange={(e) => setType(e.target.value)}
            >
                <option value="ALL">All</option>
                <option value="IN">IN</option>
                <option value="OUT">OUT</option>
            </select>

            <button
                style={{ marginLeft: "15px" }}
                onClick={handleFilter} className="btn btn-success ms-2"
            >
                Apply
            </button>

        </div>

    );

}

export default FilterPanel;