import { createFileRoute } from "@tanstack/react-router";
import pageHtml from "@/features/me-waitlist-thank-you-v6/page.html?raw";

/* /6-me-waitlist-thank-you is an exact clone of the Webflow page hairqare.co/2-me-waitlist-thank-you,
   served byte-for-byte like /34 and /6-haircare-challenger so it matches exactly.
   It bypasses the React shell: its own Webflow CSS and webflow.js would clash with
   the app's Tailwind styles. CSS, JS, fonts and SVG icons live in
   public/6-me-waitlist-thank-you-assets/; other images are on R2 (pub.hairqare.co).
   Tracking inside page.html mirrors /34 (glow standard). */

export const Route = createFileRoute("/6-me-waitlist-thank-you")({
  server: {
    handlers: {
      GET: () =>
        new Response(pageHtml, {
          headers: {
            "content-type": "text/html; charset=utf-8",
            "cache-control": "no-cache, must-revalidate, max-age=0",
          },
        }),
    },
  },
  // Client-side navigation can't render a static page; hand off to a full load.
  component: FullPageLoad,
});

function FullPageLoad() {
  if (typeof window !== "undefined") window.location.replace("/6-me-waitlist-thank-you");
  return null;
}
