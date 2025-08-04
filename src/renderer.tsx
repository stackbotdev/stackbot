import "@cloudscape-design/global-styles/index.css";
import "@xterm/xterm/css/xterm.css";
import { createRoot } from "react-dom/client";
import App from "./renderer/App";

const domNode = document.getElementById("root")!;
const root = createRoot(domNode);
root.render(<App />);
