import React from "react";
import { useRoutes, Navigate } from "react-router-dom";
import DashboardHome from "../pages/DashboardHome";
import DashboardLayout from "../layout/DashboardLayout";
import AuthLayout from "../layout/AuthLayout";
import NotFound from "../pages/NotFount";
import Login from "../pages/Login";
import AuthGuard from "../guards/AuthGuard";
import GuestGuard from "../guards/GuestGuard";
import Register from "../pages/Register";

export default function Router() {
    return useRoutes([
        // --------------------------------
        // AUTH ROUTES
        // --------------------------------
        {
            path: "/auth",
            element: (
                <GuestGuard>
                    <AuthLayout />
                </GuestGuard>
            ),
            children: [
                {
                    index: true,
                    element: <Navigate to="/auth/login" replace />,
                },
                {
                    path: "login",
                    element: <Login />,
                },
                {
                    path: "register",
                    element: <Register />
                },
                {
                    path: "forgot-password",
                    element: <div>Forgot Password Page</div>,
                },
            ],
        },
        // --------------------------------
        // DASHBOARD ROUTES
        // --------------------------------

        {
            path: "/dashboard",
            element: (
                <AuthGuard>
                    <DashboardLayout />
                </AuthGuard>
            ),
            children: [
                {
                    index: true,
                    element: <Navigate to="/dashboard/home" replace />,
                },
                {
                    path: "home",
                    element: <DashboardHome />,
                },
            ],
        },

        // --------------------------------
        // MAIN ROUTES
        // --------------------------------
        {
            path: "/",
            element: <Navigate to="/dashboard/home" replace />,
        },

        {
            path: "/404",
            element: <NotFound />,
        },

        {
            path: "*",
            element: <Navigate to="/404" replace />,
        },
    ]);
}
