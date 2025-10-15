import { useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import type { UserType } from "./type";
import { api } from "../utils/axios";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userData, setUserData] = useState<UserType | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleCurrentUser = async () => {
    try {
      const res = await api.get("/private/get_curr_user");
      if (!res.data.success) {
        return;
      }
      const { id, email, firstname, lastname } = res.data.data;
      setUserData({ user_id: id, email, firstname, lastname });
    } catch (err) {
      console.log(err);
    } finally {
      // setUserData({
      //   email: "ansariali.developer@gmail.com",
      //   user_id: 1,
      //   firstname: "Ali",
      //   lastname: "Ansari",
      // });
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    handleCurrentUser();
  }, []);

  const value = {
    userData,
    isLoaded,
    setUserData,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
