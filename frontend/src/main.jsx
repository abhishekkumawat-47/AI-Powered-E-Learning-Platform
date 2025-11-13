import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { UserContextProvider } from "./context/UserContext.jsx";
import App from "./App.jsx";
import { CourseContextProvider } from "./context/CourseContext.jsx";

export const server = "http://localhost:3000"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserContextProvider>
      <CourseContextProvider>
      <App />
      </CourseContextProvider>
    </UserContextProvider>
  </StrictMode>
);
