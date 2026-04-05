import axios from "axios";

const BASE_URL = "https://yvs-backend-1.onrender.com/";

export const summarizeVideo = async (url) => {
  const response = await axios.post(`${BASE_URL}/summarize`, {
    url: url,
    includeTranscript: true
  });

  return response.data;
};