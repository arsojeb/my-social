import { useEffect, useState } from "react";

// Simple emoji icons for platforms
const icons = {
  LinkedIn: "🔗",
  Instagram: "📸",
  GitHub: "💻",
  Portfolio: "🌐",
  Facebook: "📘",
};

export default function Main() {
  const [links, setLinks] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | error | success

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch("/data.json", {
          signal: controller.signal,
        });

        if (!res.ok) throw new Error("Failed to load links");

        const data = await res.json();
        if (!Array.isArray(data)) throw new Error("Invalid data");

        // Normalize links: add https:// if missing
        const normalized = data.map((item) => ({
          ...item,
          link: item.link.startsWith("http")
            ? item.link
            : `https://${item.link}`,
        }));

        setLinks(normalized);
        setStatus("success");
      } catch (err) {
        if (err.name !== "AbortError") setStatus("error");
      }
    })();

    return () => controller.abort();
  }, []);

  return (
    <main
      style={{
        minHeight: "100svh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "clamp(12px, 4vw, 24px)",
        background: "linear-gradient(160deg, #1e3c72, #2a5298)",
        fontFamily: "'Poppins', system-ui, sans-serif",
      }}
    >
      {status !== "success" ? (
        <p
          style={{
            color: status === "error" ? "#ff6b6b" : "#fff",
            fontSize: "clamp(13px, 3.5vw, 15px)",
            textAlign: "center",
          }}
        >
          {status === "loading" ? "Loading…" : "Something went wrong"}
        </p>
      ) : (
        <section
          style={{
            width: "100%",
            maxWidth: "clamp(320px, 90vw, 420px)",
            background: "rgba(255,255,255,0.96)",
            borderRadius: "clamp(16px, 4vw, 22px)",
            padding: "clamp(18px, 5vw, 32px)",
            textAlign: "center",
            boxShadow: "0 20px 45px rgba(0,0,0,0.28)",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(20px, 5vw, 28px)",
              fontWeight: 600,
              marginBottom: "6px",
            }}
          >
            Abdur Rahman
          </h1>

          <p
            style={{
              fontSize: "clamp(12px, 3.5vw, 14px)",
              color: "#666",
              marginBottom: "clamp(16px, 5vw, 24px)",
            }}
          >
            Connect with me
          </p>

          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "clamp(10px, 3vw, 14px)",
            }}
          >
            {links.map(({ id, name, link }) => (
              <li key={id || name}>
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    padding: "clamp(12px, 3.5vw, 14px)",
                    borderRadius: "14px",
                    fontSize: "clamp(13px, 3.5vw, 15px)",
                    fontWeight: 500,
                    color: "#fff",
                    background:
                      "linear-gradient(135deg, #667eea, #764ba2)",
                    textDecoration: "none",
                    boxShadow: "0 8px 18px rgba(0,0,0,0.18)",
                    transition: "transform 0.15s ease, box-shadow 0.15s ease",
                  }}
                  onPointerDown={(e) =>
                    (e.currentTarget.style.transform = "scale(0.96)")
                  }
                  onPointerUp={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 12px 24px rgba(0,0,0,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 8px 18px rgba(0,0,0,0.18)";
                  }}
                >
                  <span>{icons[name] || "🔗"}</span>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
