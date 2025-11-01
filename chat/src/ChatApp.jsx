import { useState, useEffect, lazy, Suspense } from "react";


const RemoteButton = lazy(() =>
  import("host/Button").catch(() => ({
    default: () => <button style={localButtonStyle}>Send (Local)</button>,
  }))
);

const RemoteHeader = lazy(() =>
  import("host/Header").catch(() => ({
    default: () => <h1 style={localHeaderStyle}>Chat App</h1>,
  }))
);


const localButtonStyle = {
  padding: "10px 16px",
  background: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "14px",
};

const localHeaderStyle = {
  fontSize: "24px",
  marginBottom: "16px",
  fontWeight: "600",
};

export default function ChatApp() {
  const [msg, setMsg] = useState("");
  const [list, setList] = useState(["Hi!", "How are you?"]);
  const [theme, setTheme] = useState("light");
  const [isHostAvailable, setIsHostAvailable] = useState(false);


  useEffect(() => {
    const checkHost = async () => {
      try {
        await import("host/Button");
        setIsHostAvailable(true);
      } catch {
        setIsHostAvailable(false);
      }
    };
    checkHost();
  }, []);


  useEffect(() => {
    const handler = (e) => setTheme(e.detail);
    window.addEventListener("theme", handler);
    return () => window.removeEventListener("theme", handler);
  }, []);

  const send = () => {
    if (msg.trim()) {
      setList([...list, msg]);
      setMsg("");
    }
  };

  const Button = isHostAvailable ? RemoteButton : "div"; // Will be replaced in render
  const Header = isHostAvailable ? RemoteHeader : "div";

  return (
    <div
      className={`chat-app ${theme}`}
      style={{ padding: 20, fontFamily: "system-ui, sans-serif" }}
    >
      <Suspense fallback={<div>Loading UI...</div>}>
    
        {isHostAvailable ? (
          <>
            <RemoteHeader title="Chat Micro-Frontend" />
            <RemoteButton onClick={send}>Send</RemoteButton>
          </>
        ) : (
          <>
            <h1 style={localHeaderStyle}>Chat Micro-Frontend</h1>
            <button style={localButtonStyle} onClick={send}>
              Send
            </button>
          </>
        )}

      
        <div
          style={{
            height: "200px",
            overflowY: "auto",
            border: "1px solid #ccc",
            borderRadius: "6px",
            padding: 10,
            margin: "16px 0",
            background: "#f9f9f9",
          }}
        >
          {list.map((m, i) => (
            <div
              key={i}
              style={{
                margin: "6px 0",
                padding: "8px",
                background: "#e9ecef",
                borderRadius: "4px",
                fontSize: "14px",
              }}
            >
              {m}
            </div>
          ))}
        </div>

       
        <input
          type="text"
          placeholder="Type a message..."
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && send()}
          style={{
            width: "100%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            fontSize: "14px",
            marginBottom: "10px",
          }}
        />

        <div
          style={{
            marginTop: 20,
            fontSize: "12px",
            color: "#666",
            textAlign: "center",
          }}
        >
          Mode:{" "}
          {isHostAvailable
            ? "Connected to Host"
            : "Standalone (Host not running)"}
        </div>
      </Suspense>
    </div>
  );
}
