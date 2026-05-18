import { createContext, useContext, useEffect, useState } from 'react';
import { loginUser, registerUser, logoutUser } from '../api/auth';
import { setAccessToken } from '../api/axios';
import { useToast } from '../hooks/useToast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, updateAccessToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  useEffect(() => {
    if (accessToken) {
      setAccessToken(accessToken);
    }
  }, [accessToken]);

  const signIn = async (payload) => {
    setLoading(true);
    try {
      const { accessToken: token, user: authenticated } = await loginUser(payload);
      updateAccessToken(token);
      setUser(authenticated);
      toast.success('Logged in successfully');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (payload) => {
    setLoading(true);
    try {
      await registerUser(payload);
      toast.success('Account created successfully');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    await logoutUser();
    setUser(null);
    updateAccessToken(null);
    toast.success('Logged out');
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);
