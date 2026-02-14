const React = require("react");

function App({ initialData = [] } = {}) {
  return (
    <div
      style={{
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
        padding: 24,
      }}
    >
      <h1 style={{ marginTop: 0 }}>Products (SSR)</h1>
      <p style={{ color: "#555" }}>
        This list was fetched on the server, injected into HTML, then hydrated on
        the client.
      </p>

      <ul style={{ paddingLeft: 18 }}>
        {initialData.length ? (
          initialData.map((p) => (
            <li key={p.id} style={{ marginBottom: 12 }}>
              <strong>{p.name}</strong>
              <div style={{ color: "#444" }}>{p.description}</div>
            </li>
          ))
        ) : (
          <li>No products</li>
        )}
      </ul>
    </div>
  );
}

module.exports = App;