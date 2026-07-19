import axios from "axios";

const API_URL = "https://app-tithi-calculator.onrender.com/api/panchang";

export const getPanchang = async (formData) => {
  const response = await axios.post(
    API_URL,
    formData
  );

  return response.data;
};