import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./global.css";
import App from "./App.jsx";
import ContactsProvider from "./contexts/ContactsProvider.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ContactsProvider>
      <App />
    </ContactsProvider>
  </StrictMode>
);
