import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./AppLayout/Layout";
import { Home } from "./pages/Home";
import { Error } from "./pages/Error";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { useAuthContext } from "./context/AuthContext";

function App() {
  const { isLoaded } = useAuthContext();

  if (!isLoaded) return <div>Loading..</div>;

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <Error />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    },
  ]);

  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
