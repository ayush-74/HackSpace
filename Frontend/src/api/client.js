import axios from 'axios';

// Spring Boot Backend
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

// .NET Logger Backend
export const LOGGER_API_URL =
  import.meta.env.VITE_LOGGER_API_URL || 'http://localhost:5131';


// Main API client
const client = axios.create({
  baseURL: API_BASE_URL,
});


// Separate client for logger API
// (prevents interceptor recursion)
const loggerClient = axios.create({
  baseURL: LOGGER_API_URL,
});



client.interceptors.request.use((config) => {

  const token = localStorage.getItem('algotracker_token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }


  // Get user details
  const user = JSON.parse(
    localStorage.getItem('algotracker_user') || '{}'
  );


  // Call logger ONLY if user is logged in
  // if (token && user.id) {

  //   loggerClient.post('/api/log', {

  //     userId: user.id,

  //     email: user.email,

  //     api:
  //       `${config.method?.toUpperCase()} ${API_BASE_URL}${config.url}`,

  //     timestamp: new Date().toISOString()

  //   })
  //   .catch((error) => {

  //     console.error(
  //       "Logger API Error:",
  //       error.response?.data || error.message
  //     );

  //   });

  // }


  return config;

});



client.interceptors.response.use(

  (response) => response,


  (error) => {

    if (error.response?.status === 401) {

      localStorage.removeItem('algotracker_token');

      localStorage.removeItem('algotracker_user');


      if (!window.location.pathname.startsWith('/auth')) {

        window.location.href = '/auth';

      }

    }


    return Promise.reject(error);

  }

);



export default client;