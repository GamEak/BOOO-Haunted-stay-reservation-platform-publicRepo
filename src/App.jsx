import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./views/Home";
import { Destinations } from "./views/Destinations";
import { Echoes } from "./views/Echoes";
import { Support } from "./views/Support";
import { Login } from "./components/Login";

const router=createBrowserRouter([{
    path: "/",
    element: <Navbar />,
    errorElement:
    (
        <div>
            <h3>404-Page not found</h3>
        </div>
    ),
    children: [
        {
            path: "/",
            element: <Home />
        },
        {
            path: "/destinations",
            element: <Destinations />
        },
        {
            path: "/echoes",
            element: <Echoes />
        },
        {
            path: "/support",
            element: <Support />
        },

        // User Login
        {
            path: "/login",
            element: <Login />
        }
    ]
}])

export function App(){return <RouterProvider router={router} />}
