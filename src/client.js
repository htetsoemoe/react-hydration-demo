// Client-side hydration

import React from "react"
import { hydrateRoot } from "react-dom/client"
import App from "./App.js"

// Hydrate the server-render HTML
// This is where hydration happens — React attaches event listeners and reuses the existing HTML.
hydrateRoot(document.getElementById("root"), React.createElement(App))