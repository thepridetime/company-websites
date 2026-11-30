import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";

/* Subscription wall shown 10 seconds after an article opens.
   - Appears on every visit to the article, including after the reader
     comes back from the subscribe or sign-in pages without subscribing.
   - No close, skip or "maybe later" control.
   - Pressing Escape leaves the article and returns the reader to the home page.
   - The article behind is fully obscured (dark, blurred overlay).
   - Premium members never see it.
   - The timer starts as soon as the article mounts; it does not wait for
     the account check to finish.
   - Shows no prices. */

export function ReadingPromptPopup(_props?: { delayMs?: number }) {
  // Subscription limitation removed: all readers have unlimited article access without paywalls
  return null;
}
