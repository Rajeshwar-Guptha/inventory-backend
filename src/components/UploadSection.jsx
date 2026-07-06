import { useState } from "react";
import api from "../services/api";

function UploadSection({ onUploadSuccess }) {

    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");

    const generateSHA256 = async (selectedFile) => {

        const buffer = await selectedFile.arrayBuffer();
        const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);

        const hashArray = Array.from(new Uint8Array(hashBuffer));

        return hashArray
            .map(b => b.toString(16).padStart(2, "0"))
            .join("");
    };

    const handleUpload = async () => {

        if (!file) {
            alert("Please select a JSON file");
            return;
        }

        try {

            const sha256 = await generateSHA256(file);

            const formData = new FormData();
            formData.append("file", file);
            formData.append("sha256", sha256);

            await api.post("/verify-file", formData);

const response = await api.get("/movements");

setMessage("SHA-256 validation successful. File uploaded.");

onUploadSuccess(response.data);

        } catch (error) {

            setMessage("SHA validation failed.");

        }

    };

    return (
        <div>

            <h3>Upload Inventory JSON</h3>

            <input
                type="file"
                accept=".json"
                onChange={(e) => setFile(e.target.files[0])}
            />

            <button onClick={handleUpload} className="btn btn-primary">
                Upload
            </button>
            

            <p>{message}</p>

        </div>
    );

}

export default UploadSection;