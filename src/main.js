import { StrictMode } from 'react'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.js'

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
  navigator.serviceWorker
  .register("/serviceworker.js")
  .then((registration) => {
  console.log("Service Worker registered:", registration.scope);
  })
  .catch((error) => {
  console.log("Service Worker registration failed:", error);
  });
  });
  }
  
createRoot(document.getElementById('root')).render(
  createElement(StrictMode, null, createElement(App)),
)

