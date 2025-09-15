import {
  createContext,
  useContext,
  useState,
  useEffect,
  Dispatch,
  SetStateAction,
  ReactNode,
} from "react";
// import { useNavigate } from "react-router-dom";

interface User {
  name: string;
  email: string;
  role: string;
  status: string;
  [key: string]: any;
}

interface UserContextType {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
  logout: () => void;
}


export const UserContext = createContext<UserContextType>({
  user: null,
  setUser: () => {},
  logout: () => {},
});

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("s2p_user");
    return stored ? JSON.parse(stored) : null;
  });
    // Check if user authentication state is persisted in localStorage
    // If user state is lost on reload, ensure that localStorage is being set correctly
    // and that the user object is being properly serialized and deserialized.

  useEffect(() => {
    if (user) {
      localStorage.setItem("s2p_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("s2p_user");
    }
  }, [user]);

  const logout = () => {
    // Redirect to home page first, then clear user state
    if (typeof window !== "undefined" && window.location) {
      window.location.href = "/";
        // Removed setTimeout to avoid artificial delay
        setUser(null);
    } else {
      setUser(null);
    }
  };

  return (
    <UserContext.Provider value={{ user, setUser, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
