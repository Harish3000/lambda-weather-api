import { APIGatewayProxyHandler } from 'aws-lambda';
import { getWeather } from '../../services/weatherService';

export const main: APIGatewayProxyHandler = async (event) => {

  const city = event.queryStringParameters?.city;


  if (!city) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'City not passed. Please pass city name as parameter in URL' }),
    };
  }

  try {
    const apiKey = process.env.OPENWEATHER_API_KEY || '';
    const weatherData = await getWeather(city, apiKey);

    return {
      statusCode: 200,
      body: JSON.stringify(weatherData),
    };

  } catch (error) {

    if (error.message === 'CITY_NOT_FOUND') {
      return {
        statusCode: 404,
        body: JSON.stringify({ message: `City : '${city}' not available or not found` }),
      };
    }

    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Internal Server Error' }),
    };
  }
};