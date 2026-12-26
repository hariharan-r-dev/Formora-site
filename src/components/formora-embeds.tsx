"use client";

import { useEffect } from "react";
import { FORM_URL, OPEN } from "@/components/waitlist";

const look = { label: "Join waitlist", color: "#142d6f", textColor: "#ffffff" };

// The app's own embeds, with the code its Share page gives: a side tab that waits until the page
// is scrolled, and a slider for this site's "Join waitlist" buttons.
const embeds: Record<string, string>[] = [
  { formora: "sidetab", position: "right", scroll: "400" },
  { formora: "slider", trigger: `.${OPEN}` },
];

export default function FormoraEmbeds() {
  useEffect(() => {
    // Added once: the script draws the tab on the page itself, and it stays between pages.
    for (const settings of embeds) {
      const id = `formora-${settings.formora}`;
      if (document.getElementById(id)) continue;
      const script = document.createElement("script");
      script.id = id;
      script.src = `${new URL(FORM_URL).origin}/embed.js`;
      script.async = true;
      Object.assign(script.dataset, { ...look, ...settings, form: FORM_URL });
      document.body.appendChild(script);
    }
  }, []);

  return null;
}
