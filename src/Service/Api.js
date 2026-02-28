import axios from "axios";

const API = "http://localhost:8080/api";

const axiosInstance = axios.create({
    baseURL: API,
    withCredentials: true
});


// Download Excel ✅
export const downloadExcel = async () => {

    const response = await axiosInstance.get(
        "/csv/download/excel",       // ← updated endpoint
        { responseType: "blob" }
    );

    const url = window.URL.createObjectURL(response.data);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "csv_data.xlsx"); // ← .xlsx not .csv

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.URL.revokeObjectURL(url); // free memory
};


// Upload CSV (unchanged)
export const uploadCsv = async (file) => {

    if (!file.name.endsWith(".csv")) {
        throw new Error(`${file.name} is not a CSV file`);
    }

    const formData = new FormData();
    formData.append("file", file);

    return axiosInstance.post(
        "/csv/upload",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    );
};