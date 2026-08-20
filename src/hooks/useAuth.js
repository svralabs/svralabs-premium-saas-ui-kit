// src/hooks/useAuth.js
import { useState, useEffect } from 'react';

export default function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ponytail: auth state persistence, add when backend ready
    setLoading(false);
  }, []);

  return { user, loading };
}
