import axios from 'axios';

type PositionParams = {
  latitude: number;
  longitude: number;
};

export const getUserInfo = async ({ latitude, longitude }: PositionParams) => {
  const apiKey = process.env.NEXT_PUBLIC_OPENCAGE_API_KEY;
  const urlPosition = `https://api.opencagedata.com/geocode/v1/json?q=${latitude}+${longitude}`;

  const { data } = await axios.get(urlPosition, {
    params: {
      key: apiKey,
      language: 'en',
    },
  });

  return data;
};
