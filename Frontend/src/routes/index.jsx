// src/routes/index.jsx
import { createBrowserRouter } from "react-router-dom";
import { readerRoutes } from "./readers/reader.route.jsx";
import { librarianRoutes } from "./librarians/librarian.route.jsx";
import { managerRoutes } from "./managers/manager.route.jsx";

export const router = createBrowserRouter([
  ...readerRoutes,
  ...librarianRoutes,
  ...managerRoutes,
]);
