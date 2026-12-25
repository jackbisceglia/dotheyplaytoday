import { ApiUrl } from "@dtpt/core/lib/config/api";

import { hint } from "./auth/hint.js";
import { paths } from "./paths.js";
import { RuntimeClient } from "./platform.js";

declare global {
  var dtptEarlyReads: Map<string, Promise<Response>> | undefined;
}

const apiUrl = RuntimeClient.runSync(ApiUrl);
const urls = [
  "/api/auth/get-session",
  "/api/user",
  "/api/user/subscription",
  "/api/user/events",
].map((path) => `${apiUrl}${path}`);

// Private reads that an inline script on /home starts while the app downloads.
// `fetch` gives each response to the first request for its URL, and only then.
export const earlyReads = {
  script: `try{if(location.pathname==="${paths.home}"&&localStorage.getItem("${hint.key}")==="1"){const reads=globalThis.dtptEarlyReads=new Map();for(const url of ${JSON.stringify(urls)}){const read=fetch(url,{credentials:"include"});read.catch(()=>{});reads.set(url,read)}}}catch{}`,
  fetch: (input: RequestInfo | URL, init?: RequestInit) => {
    const reads = globalThis.dtptEarlyReads;
    const url = input instanceof Request ? input.url : input.toString();

    // A write can change the account or what it saved.
    if (init?.method !== "GET") reads?.clear();

    const read = reads?.get(url);
    reads?.delete(url);

    const send = () => fetch(input, init);
    if (!read) return send();

    // An early 401 may predate a sign-in from another tab.
    return read.then(
      (response) => (response.ok && !init?.signal?.aborted ? response : send()),
      send,
    );
  },
} as const;
