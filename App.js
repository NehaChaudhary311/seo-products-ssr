const React = require("react");

function App({ initialData = [] } = {}) {
  return React.createElement(
    "div",
    { style: { fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial", padding: 24 } },
    React.createElement("h1", { style: { marginTop: 0 } }, "Products (SSR)"),
    React.createElement(
      "p",
      { style: { color: "#555" } },
      "This list was fetched on the server, injected into HTML, then hydrated on the client."
    ),
    React.createElement(
      "ul",
      { style: { paddingLeft: 18 } },
      ...(initialData.length
        ? initialData.map((p) =>
            React.createElement(
              "li",
              { key: p.id, style: { marginBottom: 12 } },
              React.createElement("strong", null, p.name),
              React.createElement("div", { style: { color: "#444" } }, p.description)
            )
          )
        : [React.createElement("li", { key: "empty" }, "No products")])
    )
  );
}

module.exports = App;