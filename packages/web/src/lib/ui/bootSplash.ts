import { hint } from "../auth/hint.js";
import { paths } from "../paths.js";

// Long enough that a load which shows no splash today, such as a slow phone on
// cable, has hydrated first.
const delayMs = 700;

// The server HTML for /home holds a hidden splash. This inline script shows it
// to a visitor who was signed in last time if the app is still downloading
// after the delay; `takeOver` hands it to the hydrated app.
export const bootSplash = {
  script: `try{if(location.pathname==="${paths.home}"&&localStorage.getItem("${hint.key}")==="1"){const d=document.documentElement.dataset;d.splashTimer=setTimeout(()=>{d.splashShownAt=Date.now()},${delayMs.toString()})}}catch{}`,
  /** Returns when the splash appeared, or undefined if it never did. */
  takeOver: () => {
    const { dataset } = document.documentElement;
    const shownAt = dataset.splashShownAt;
    clearTimeout(Number(dataset.splashTimer));
    delete dataset.splashTimer;
    delete dataset.splashShownAt;
    return shownAt === undefined ? undefined : Number(shownAt);
  },
} as const;
