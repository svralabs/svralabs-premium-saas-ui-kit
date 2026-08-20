import { useState, useEffect } from 'react';

const useApi = (url, method = 'GET', body = null) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async (attempt = 1) => {
      setIsLoading(true);
      setIsError(false);

      try {
        const headers = {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        };

        const options = {
          method,
          headers,
          body: body ? JSON.stringify(body) : null,
        };

        const response = await fetch(url, options);

        if (!response.ok) {
          if (response.status >= 500 && attempt < 3) {
            await new Promise(resolve => setTimeout(resolve, 1000));
            return fetchData(attempt + 1);
          }
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const json = await response.json();
        setData(json);
      } catch (err) {
        setIsError(true);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [url, method, body]);

  return { data, isLoading, isError, error };
};

export default useApi;
