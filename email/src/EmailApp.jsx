import { useState, useEffect, lazy, Suspense } from "react";


const RemoteButton = lazy(() =>
  import("host/Button").catch(() => ({
    default: () => <button>Send (Local)</button>,
  }))
);
const RemoteHeader = lazy(() =>
  import("host/Header").catch(() => ({ default: () => <h1>Email App</h1> }))
);


const LocalButton = ({ children, onClick }) => (
  <button
    style={{
      padding: "10px 16px",
      background: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
    }}
    onClick={onClick}
  >
    {children}
  </button>
);

const LocalHeader = ({ title }) => (
  <h1 style={{ fontSize: "24px", marginBottom: "16px" }}>{title}</h1>
);

export default function EmailApp() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [list, setList] = useState([
    { subject: "Welcome", body: "Thanks for joining!" },
  ]);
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
    if (subject && body) {
      setList([...list, { subject, body }]);
      setSubject("");
      setBody("");
    }
  };

  const Button = isHostAvailable ? RemoteButton : LocalButton;
  const Header = isHostAvailable ? RemoteHeader : LocalHeader;

  return (
    <div className={`email-app ${theme}`} style={{ padding: 20 }}>
      <Suspense fallback={<div>Loading UI...</div>}>
        <Header title="Email Micro-Frontend" />
        <div style={{ marginBottom: 20 }}>
          {list.map((e, i) => (
            <div
              key={i}
              style={{ borderBottom: "1px solid #eee", padding: "10px 0" }}
            >
              <strong>{e.subject}</strong>
              <p>{e.body}</p>
            </div>
          ))}
        </div>
        <input
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={{
            width: "100%",
            padding: 10,
            marginBottom: 8,
            border: "1px solid #ccc",
            borderRadius: 4,
          }}
        />
        <textarea
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          style={{
            width: "100%",
            height: 80,
            padding: 10,
            marginBottom: 10,
            border: "1px solid #ccc",
            borderRadius: 4,
          }}
        />
        <Button onClick={send}>Send Email</Button>
      </Suspense>

   
      <div style={{ marginTop: 20, fontSize: "12px", color: "#666" }}>
        Mode:{" "}
        {isHostAvailable
          ? "Connected to Host"
          : "Standalone (Host not running)"}
      </div>
    </div>
  );
}
