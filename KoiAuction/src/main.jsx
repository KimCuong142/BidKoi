import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById("root")).render(
  <>
    <App />
    <ToastContainer />
  </>
);

// Cleanup: unregister any existing service workers and clear caches so assets update during development
if ("serviceWorker" in navigator) {
  // Unregister existing service workers
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    if (registrations.length > 0) {
      console.log("Unregistering existing Service Workers...");
      registrations.forEach((reg) => {
        reg.unregister().then((ok) => {
          console.log("Service Worker unregistered:", reg.scope, ok);
        });
      });
    } else {
      console.log("No Service Workers registered.");
    }
  });

  // Clear caches created by service worker (if any)
  if (window.caches) {
    caches.keys().then((names) => {
      names.forEach((name) => {
        caches.delete(name).then((deleted) => {
          if (deleted) console.log("Cleared cache:", name);
        });
      });
    });
  }

  // Re-register firebase service worker (only if you want it) — comment out during debugging
  navigator.serviceWorker
    .register("/firebase-messaging-sw.js")
    .then((registration) => {
      console.log(
        "Service Worker đã đăng ký thành công với scope:",
        registration.scope
      );
    })
    .catch((error) => {
      console.error("Đăng ký Service Worker thất bại:", error);
    });
}
