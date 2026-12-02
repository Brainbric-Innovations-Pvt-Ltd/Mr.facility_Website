// proxy.ts (Next.js 16: replaces middleware.ts)
//
// Owner, 2 Dec: security — the public website stays open to people and to search engines (Google, Bing),
// but AI crawlers / agents and site-copying tools get 403 on every page, bundle and image, so the site
// can't be fed to an AI or copied wholesale. robots.txt (app/robots.ts) says the same to polite bots.

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Owner, 2 Dec: security — AI crawlers / agents and site-copying tools get nothing (403): no page, no
// JavaScript bundle, no image. Normal browsers are never affected. (The list is repeated in each app's
// proxy: Next advises no shared imports here.) Cloudflare's "Block AI bots" does the same at the edge.
const AI_BOTS = /GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-Web|Claude-User|Claude-SearchBot|anthropic-ai|CCBot|Google-Extended|GoogleOther|PerplexityBot|Perplexity-User|Bytespider|Amazonbot|Applebot-Extended|meta-externalagent|meta-externalfetcher|FacebookBot|cohere-ai|cohere-training-data-crawler|Diffbot|YouBot|ImagesiftBot|Omgili|Timpibot|AI2Bot|Ai2Bot-Dolma|PanguBot|Kangaroo Bot|DuckAssistBot|MistralAI-User|Webzio|iaskspider|ICC-Crawler|img2dataset|Brightbot|Velenpublicwebcrawler|SemrushBot-OCOB|Crawl4AI|FirecrawlAgent/i;
const COPY_TOOLS = /Scrapy|HTTrack|SiteSucker|WebCopier|WebZIP|Teleport|Offline Explorer|WebReaper|Wget|curl\/|python-requests|python-urllib|aiohttp|httpx|Go-http-client|node-fetch|axios\/|undici|libwww-perl|Java\/|HeadlessChrome|PhantomJS|Puppeteer|Playwright|Selenium|Nutch|Apache-HttpClient/i;
function isBlockedAgent(ua: string | null, page = true): boolean {
  // pages only: no browser name = a script (Next's image optimiser may fetch files without one)
  if (!ua) return page;
  return AI_BOTS.test(ua) || COPY_TOOLS.test(ua);
}
function blockedAnswer() {
  return new NextResponse("Automated access is not allowed.", {
    status: 403,
    headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex, nofollow, noai, noimageai", "Cache-Control": "no-store" },
  });
}

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/robots.txt") return NextResponse.next();
  const { pathname } = request.nextUrl;
  const isFile = pathname.startsWith("/_next/") || /\.[a-z0-9]{2,5}$/i.test(pathname);
  if (isBlockedAgent(request.headers.get("user-agent"), !isFile)) return blockedAnswer();
  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
