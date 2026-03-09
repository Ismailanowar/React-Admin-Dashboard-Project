import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Dashboard from "../features/dashboard/Dashboard";
import ProtectedRoute from "../components/ProtectedRoute";
import NotFound from "../pages/NotFound";
import Profile from "../features/dashboard/Profile";
import Settings from "../features/dashboard/Settings";
import Members from "../features/dashboard/members/Members";
import AddMember from "../features/dashboard/members/AddMember";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
    ],
  },
  {
     path: "/dashboard",
  element: <DashboardLayout />,
  children: [
    { index: true, element: <Dashboard /> },
    { path: "profile", element: <Profile /> },
    { path: "settings", element: <Settings /> },
    { path: "members", element: <Members /> },
    { path: "members/add", element: <AddMember /> }
    ]
  }
]);