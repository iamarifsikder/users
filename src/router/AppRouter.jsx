import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Users from "../pages/Users";
import HomeLayout from "../components/layout/HomeLayout";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout />,
        errorElement: <h1>404 Error</h1>,
        children: [
            {
                index: true,
                element: <Home />,
                loader: async () => {
                    try {
                        const response = await fetch("http://localhost:3000/users/get-all");
                        const data = await response.json();
                        return data;
                    } catch (error) {
                        console.log(error);
                        return [];
                    }
                },
            },
            {
                path: "/users/:id",
                element: <Users />,
                loader: async ({ params }) => {
                    try {
                        const response = await fetch(`http://localhost:3000/users/get-one/${params.id}`);
                        return await response.json();
                    } catch (error) {
                        console.log(error);
                        return [];
                    }
                },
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