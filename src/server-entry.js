// Server-side rendering entry
// This file will be imported by your server.js to render HTML on the server.

import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App.js";

export function render() {
    const html = renderToString(React.createElement(App));
    return html;
}
