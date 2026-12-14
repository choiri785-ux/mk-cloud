
import axios from "axios";

const api = axios.create({
    baseURL: "https://mk-cloud-production-53c1f320.up.railway.app"
});

export default api;
