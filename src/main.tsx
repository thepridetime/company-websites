
  // @ts-ignore react-dom/client types are not installed in this project.
  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  // @ts-ignore CSS module declarations are not installed in this project.
  import "./styles/index.css";

  // Guard against Chrome extensions / translators mutating React-managed DOM nodes (React #17256)
  if (typeof Node === "function" && Node.prototype) {
    const origRemoveChild = Node.prototype.removeChild;
    Node.prototype.removeChild = function <T extends Node>(child: T): T {
      if (child.parentNode !== this) {
        return child;
      }
      return origRemoveChild.apply(this, arguments as unknown as [Node]) as T;
    };
    const origInsertBefore = Node.prototype.insertBefore;
    Node.prototype.insertBefore = function <T extends Node>(newNode: T, refNode: Node | null): T {
      if (refNode && refNode.parentNode !== this) {
        return newNode;
      }
      return origInsertBefore.apply(this, arguments as unknown as [Node, Node | null]) as T;
    };
  }

  createRoot(document.getElementById("root")!).render(<App />);

  // Register Progressive Web App service worker in production; unregister any stale SW on localhost
  if ("serviceWorker" in navigator) {
    const isLocalhost =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    if (isLocalhost) {
      navigator.serviceWorker.getRegistrations().then((regs) => {
        regs.forEach((reg) => reg.unregister());
      });
      if ("caches" in window) {
        caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
      }
    } else if (import.meta.env.PROD) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/sw.js")
          .then((reg) => console.log("The Pride Times PWA ServiceWorker active:", reg.scope))
          .catch((err) => console.warn("PWA ServiceWorker registration notice:", err));
      });
    }
  }
  