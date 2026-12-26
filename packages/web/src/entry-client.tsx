import { hydrate } from "@solidjs/web";

import App from "./App.jsx";
import Document from "./Document.jsx";

hydrate(
  () => (
    <Document>
      <App />
    </Document>
  ),
  document,
);
