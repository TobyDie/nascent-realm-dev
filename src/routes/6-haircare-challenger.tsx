import { createFileRoute } from "@tanstack/react-router";
import pageHtml from "@/features/haircare-challenger-v6/page.html?raw";

/* /6-haircare-challenger is an exact clone of the Webflow MOF page
   hairqare.co/haircare-challenger, served byte-for-byte like /34 so it matches
   exactly. It bypasses the React shell: its own Webflow CSS and webflow.js would
   clash with the app's Tailwind styles. CSS, JS and fonts live in
   public/6-haircare-challenger-assets/; images are on R2 at pub.hairqare.co/MOF/.
   Tracking inside page.html mirrors /34 (glow standard); start date, countdown
   and promo label come from Cloudflare Zaraz. */

export const Route = createFileRoute("/6-haircare-challenger")({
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
  if (typeof window !== "undefined") window.location.replace("/6-haircare-challenger");
  return null;
}
