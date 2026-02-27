import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import HomeLayout from "../components/layout/HomeLayout";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout />,
        errorElement: <h1>404 Error</h1>,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "/login",
                element: <Login />
            },
            {
                path: "/register",
                element: <Register />
            }
        ]
    }
])