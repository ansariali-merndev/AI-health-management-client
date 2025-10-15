import { Navigate, Outlet } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { useAuthContext } from "../context/AuthContext";

export const Layout = () => {
  const { userData, isLoaded } = useAuthContext();

  if (!isLoaded) {
    return <></>;
  }

  if (!userData) {
    return <Navigate to={"/login"} />;
  }

  return (
    <>
      <Header />
      <main className="container mx-auto px-4">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
