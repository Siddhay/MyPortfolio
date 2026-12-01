import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import V1 from "./versions/V1.jsx";
import V2 from "./versions/V2.jsx";
import V3 from "./versions/V3.jsx";
import V4 from "./versions/V4.jsx";
import V5 from "./versions/V5.jsx";
import V6 from "./versions/V6.jsx";
import V7 from "./versions/V7.jsx";

// The 3D version pulls in three.js, so it is loaded only when shown.
const V8 = lazy(() => import("./versions/V8.jsx"));

// Pick a design with ?v=1 … ?v=8. The latest version is the default.
const VERSIONS = { 1: V1, 2: V2, 3: V3, 4: V4, 5: V5, 6: V6, 7: V7, 8: V8 };
const v = new URLSearchParams(window.location.search).get("v");
const App = VERSIONS[v] || V8;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Suspense fallback={<div style={{ position: "fixed", inset: 0, background: "#EAF2FD" }} />}>
      <App />
    </Suspense>
  </React.StrictMode>
);
