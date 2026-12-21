import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import "./index.css";
import App from "./App.jsx";
import { restoreSession } from "./redux/authSlice";

// Restore the authentication session when the application starts
store.dispatch(restoreSession());

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      {/* Disable navigation transitions to prevent redirect conflicts during logout */}
      <BrowserRouter useTransitions={false}>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
