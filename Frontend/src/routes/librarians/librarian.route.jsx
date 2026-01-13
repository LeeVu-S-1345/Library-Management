import LibrarianRoute from "./LibrarianRoute";

import Login from "../../pages/common/Login/Login";
import Dashboard from "../../pages/librarians/Dashboard/Dashboard";
import ManageBooks from "../../pages/librarians/ManageBooks/ManageBooks";
import ManageReaders from "../../pages/librarians/ManageReaders/ManageReaders";
import Borrowings from "../../pages/librarians/Borrowings/Borrowings";
import ReaderHistory from "../../pages/librarians/ReaderHistory/ReaderHistory";
import WeeklySchedule from "../../pages/librarians/WorkSchedule/WorkSchedule";

export const librarianRoutes = [
    {
        path: "/librarian/login",
        element: (
            <LibrarianRoute>
                <Login/>
            </LibrarianRoute>
        )
    },
    {
        path: "/librarian/dashboard",
        element: (
            <LibrarianRoute>
                <Dashboard/>
            </LibrarianRoute>
        )
    },
    {
        path: "/librarian/books",
        element: (
            <LibrarianRoute>
                <ManageBooks/>
            </LibrarianRoute>
        )
    },
    {
        path: "/librarian/readers",
        element: (
            <LibrarianRoute>
                <ManageReaders/>
            </LibrarianRoute>
        )
    },
    {
        path: "/librarian/borrowings",
        element: (
            <LibrarianRoute>
                <Borrowings/>
            </LibrarianRoute>
        )
    },
    {
        path: "/librarian/readers-history",
        element: (
            <LibrarianRoute>
                <ReaderHistory/>
            </LibrarianRoute>
        )
    },
    {
        path: "/librarian/schedule",
        element: (
            <LibrarianRoute>
                <WeeklySchedule/>
            </LibrarianRoute>
        )
    },
]