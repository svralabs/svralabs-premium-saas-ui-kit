// src/hooks/useAuth.js
export function useAuth() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);
    try {
      // ponytail: auth logic, replace with real API call
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, error, login };
}


export default useAuth;
