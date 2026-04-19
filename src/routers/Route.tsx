import type { RouteObject } from "react-router-dom";
import Home from "../components/pages/Home";
import Login from "../components/pages/Login";
import PropsDrillingExample from "../examples/PropsDrilling";
import Menu from "../components/pages/Menu/Menu";

const routes: RouteObject[] = [
    {
        path: "/",
        element: <Home/>,
    },
    {
        path: "/login",
        element: <Login/>,
    },
    {
        path: "/props-drilling",
        element: <PropsDrillingExample />,
    },
    {
        path: "/menu",
        element: <Menu />,
    },
];

export default routes;