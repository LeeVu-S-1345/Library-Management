import ReaderRoute from "./ReaderRoute";

import Login from "../../pages/common/Login/Login";
import SignUp from "../../pages/readers/SignUp/SignUp";
import Dashboard from "../../pages/readers/Dashboard/Dashboard";
import ReaderBooks from "../../pages/readers/Books/ReaderBooks";
import ReaderBookDetail from "../../pages/readers/Books/ReaderBookDetail";
import ReaderBorrowed from "../../pages/readers/Books/ReaderBorrowed";
import ReaderHistory from "../../pages/readers/Books/ReaderHistory";
import ChangePassword from "../../pages/readers/ChangePassword/ChangePassword";
import ReaderProfile from "../../pages/readers/Profile/ReaderProfile";

export const readerRoutes = [
    {
        path: "/login",
        element: (
            <ReaderRoute>
                <Login/>
            </ReaderRoute>
        )
    },
    {
        path: "/",
        element: (
            <ReaderRoute>
                <Dashboard/>
            </ReaderRoute>
        )
    },
    {
        path: "/signup",
        element: (
            <ReaderRoute>
                <SignUp/>
            </ReaderRoute>
        )
    },
    {
        path: "/books",
        element: (
            <ReaderRoute>
                <ReaderBooks/>
            </ReaderRoute>
        )
    },
    {
        path: "/books/details",
        element: (
            <ReaderRoute>
                <ReaderBookDetail/>
            </ReaderRoute>
        )
    },
    {
        path: "/borrowed",
        element: (
            <ReaderRoute>
                <ReaderBorrowed/>
            </ReaderRoute>
        )
    },
    {
        path: "/history",
        element: (
            <ReaderRoute>
                <ReaderHistory/>
            </ReaderRoute>
        )
    },
    {
        path: "/profile",
        element: (
            <ReaderRoute>
                <ReaderProfile/>
            </ReaderRoute>
        )
    },
    {
        path: "/change-password",
        element: (
            <ReaderRoute>
                <ChangePassword/>
            </ReaderRoute>
        )
    },
];