import axios from 'axios';

import { useQuery } from '@tanstack/react-query';

const BASE_URL = 'https://localhost:7295/api/admin';

export const fetchData = async (endpoint, method = 'GET', data = null) => {

  try {

    const headers = { Accept: 'application/json', 'Content-Type': 'application/json' };

    const response = await axios({

      url: `${BASE_URL}/${endpoint}`,

      method,

      headers,

      data,

    });

    return response.data;

  } catch (error) {

    console.error(error);

    throw error;

  }

};