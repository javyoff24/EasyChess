import React from "react";
import ReactDOM from "react-dom/client";
import {HashRouter} from "react-router-dom";
import App from "./App";
import "./index.css";

const telegram = (window as any).Telegram?.WebApp;
telegram?.ready();
telegram?.expand();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);
