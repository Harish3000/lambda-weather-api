import axios from 'axios';

interface WeatherResponse {
  city: string;
  temperature: number;
  description: string;
  humidity: number;
  timestamp: string;
}

export const getWeather = async (city: string, apiKey: string): Promise<WeatherResponse> => {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await axios.get(url);
    const data = response.data;

    return {
      city: data.name,
      temperature: data.main.temp,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      throw new Error('CITY_NOT_FOUND');
    }
    throw new Error('API_ERROR');
  }
};