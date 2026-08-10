import { createContext, useContext, useEffect, useState } from 'react';
import { AuthAPI, UserAPI } from '../api/endpoints';

const AuthContext = createContext(null);

const TOKEN_KEY = 'algotracker_token';
const USER_KEY = 'algotracker_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // UserResponseDto: {id, name, email, role, isPremium}
  const [initializing, setInitializing] = useState(true);

  const persistUser = (u) => {
    setUser(u);
    if (u) localStorage.setItem(USER_KEY, JSON.stringify(u));
    else localStorage.removeItem(USER_KEY);
  };

  // Re-fetch the current user from the backend (e.g. after a Premium purchase or profile edit).
  const refreshUser = async () => {
    if (!user?.id) return null;
    const { data } = await UserAPI.getById(user.id);
    persistUser(data);
    return data;
  };

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) {
        setInitializing(false);
        return;
      }
      const cached = localStorage.getItem(USER_KEY);
      let cachedUser = null;
      if (cached) {
        try {
          cachedUser = JSON.parse(cached);
          setUser(cachedUser);
        } catch {
          /* ignore corrupt cache */
        }
      }
      setInitializing(false);

      // Refresh in the background so a stale isPremium/role from a previous session
      // doesn't linger after a page reload.
      if (cachedUser?.id) {
        try {
          const { data } = await UserAPI.getById(cachedUser.id);
          persistUser(data);
        } catch {
          /* token may be expired/invalid — the axios interceptor will handle a 401 */
        }
      }
    };
    init();
  }, []);

  const login = async (email, password) => {
    const { data } = await AuthAPI.login({ email, password });
    localStorage.setItem(TOKEN_KEY, data.token);

    try {
      const { data: profile } = await UserAPI.getById(data.userId);
      persistUser(profile);
      return profile;
    } catch (err) {
      // The login itself succeeded (we have a valid token) — this failure is in the
      // follow-up profile fetch. Surface a distinct message so it isn't mistaken for
      // bad credentials (common cause: a CORS/Spring Security misconfiguration
      // blocking authenticated GET requests — see SecurityConfig's .cors(...) wiring).
      console.error('Login succeeded but fetching the user profile failed:', err);
      err.isProfileFetchError = true;
      throw err;
    }
  };

  const register = async (name, email, password) => {
    await AuthAPI.register({ name, email, password });
    // Backend's /register only returns a confirmation string, so log in right after
    // to get a token + the newly created user's id.
    return login(email, password);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    persistUser(null);
    window.location.href = '/auth';
  };

  const updateProfile = async (data) => {
    const { data: updated } = await UserAPI.update(user.id, data);
    persistUser(updated);
    return updated;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        initializing,
        isAuthenticated: !!localStorage.getItem(TOKEN_KEY),
        isAdmin: user?.role === 'ADMIN',
        isPremium: !!user?.isPremium,
        login,
        register,
        logout,
        updateProfile,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
