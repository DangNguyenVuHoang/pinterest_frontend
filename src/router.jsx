import { createBrowserRouter } from "react-router-dom";

import AppLayout from "./components/AppLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ImageDetail from "./pages/ImageDetail";
import Profile from "./pages/Profile";
import CreateImage from "./pages/CreateImage";
import EditProfile from "./pages/EditProfile";
import Search from "./pages/Search";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "search", element: <Search /> },
      { path: "images/:id", element: <ImageDetail /> },
      { path: "profile", element: <Profile /> },
      { path: "create", element: <CreateImage /> },
      { path: "edit-profile", element: <EditProfile /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
    ],
  },
]);
