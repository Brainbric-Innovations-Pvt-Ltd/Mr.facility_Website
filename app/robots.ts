import type { MetadataRoute } from "next";

// Owner, 2 Dec: the public website — search engines (Google, Bing …) may list it; AI crawlers / agents
// may not read or copy it. proxy.ts also refuses those agents (403), for bots that ignore this file.
const AI_AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-Web",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "GoogleOther",
  "PerplexityBot",
  "Perplexity-User",
  "Bytespider",
  "Amazonbot",
  "Applebot-Extended",
  "meta-externalagent",
  "meta-externalfetcher",
  "FacebookBot",
  "cohere-ai",
  "cohere-training-data-crawler",
  "Diffbot",
  "YouBot",
  "ImagesiftBot",
  "Omgilibot",
  "Timpibot",
  "AI2Bot",
  "PanguBot",
  "DuckAssistBot",
  "MistralAI-User",
  "img2dataset",
  "Crawl4AI",
  "FirecrawlAgent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_AGENTS, disallow: "/" },
      // the form / CMS proxy routes are not pages
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ],
  };
}
