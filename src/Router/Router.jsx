import {
  createBrowserRouter,
} from "react-router-dom";
import Home from "../pages/HomePages/Home";
import MainLayout from "../Layout/MainLayout";
const Router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        path: '/',
        element: <Home></Home>
      },
    ]
  },
]);

export default Router;