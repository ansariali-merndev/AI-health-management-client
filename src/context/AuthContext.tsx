import { createContext, useContext } from "react";
import type { ContextType } from "./type";

const defaultValue = {
  userData: null,
  isLoaded: false,
  setUserData: () => {},
};

export const AuthContext = createContext<ContextType>(defaultValue);

export const useAuthContext = () => useContext(AuthContext);
