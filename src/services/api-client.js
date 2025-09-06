import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://library-manager-api-alpha.vercel.app/api/v1",
});

export default apiClient;
