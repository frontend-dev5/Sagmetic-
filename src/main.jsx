import "./App.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import App from "./App.jsx";
import { getImage } from "./utils/images";

window.getImage = getImage;

createRoot(document.getElementById("root")).render(
  <App />
);