import { useState, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";


const Chat = lazy(() =>
  import("chat/ChatApp").catch(() => ({
    default: () => (
      <div style={{ padding: 20, color: "orange" }}>
        Chat App Offline
        <br />
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    ),
  }))
);

const Email = lazy(() =>
  import("email/EmailApp").catch(() => ({
    default: () => (
      <div style={{ padding: 20, color: "orange" }}>
        Email App Offline
        <br />
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    ),
  }))
);

export default function App() {
  const [theme, setTheme] = useState("light");

  const toggle = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    window.dispatchEvent(new CustomEvent("theme", { detail: newTheme }));
  };

  return (
    <BrowserRouter>
      <div className={`app ${theme}`}>
        <Header title="Micro-Frontend Host" />
        <nav>
          <Link to="/chat">Chat</Link> | <Link to="/email">Email</Link>
          <button onClick={toggle}>Toggle Theme ({theme})</button>
        </nav>

        <ErrorBoundary>
          <Suspense fallback={<div>Loading Micro-App...</div>}>
            <Routes>
              <Route path="/chat" element={<Chat />} />
              <Route path="/email" element={<Email />} />
              <Route path="/" element={<p>Select Chat or Email</p>} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </div>
    </BrowserRouter>
  );
}
