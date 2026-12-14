import axios from 'axios';

type SportmicroResponse = any; // Define response type based on actual data structure

const SPORTMICRO_API_URL = 'https://rugby.sportmicro.com';

export const fetchSeasons = async (): Promise<SportmicroResponse> => {
  try {
    const response = await axios.get(`${SPORTMICRO_API_URL}/seasons`);
    return response.data;
  } catch (error) {
    console.error('Error fetching seasons:', error);
    throw error;
  }
};