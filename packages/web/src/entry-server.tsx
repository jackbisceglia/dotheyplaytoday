import { renderToStream } from "@solidjs/web";
import manifest from "virtual:solid-manifest";

import App from "./App.jsx";
import Document from "./Document.jsx";

export function render() {
  return renderToStream(
    () => (
      <Document>
        <App />
      </Document>
    ),
    { manifest },
  );
}
