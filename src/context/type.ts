import type { Dispatch, SetStateAction } from "react";

export interface UserType {
  user_id: number;
  email: string;
  firstname: string;
  lastname: string;
}

export interface ContextType {
  userData: UserType | null;
  isLoaded: boolean;
  setUserData: Dispatch<SetStateAction<UserType | null>>;
}
