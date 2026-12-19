import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router-dom";
import { createServer } from "vite";

let server;
let routes;
before(async () => {
  process.env.VITE_SUPABASE_URL = "https://example.invalid";
  process.env.VITE_SUPABASE_ANON_KEY = "local-test-only";
  server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom" });
  routes = (await server.ssrLoadModule("/src/router/AppRouter.jsx")).default;
});
after(async () => await server?.close());

async function render(pathname) {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(`https://example.invalid${pathname}`));
  const router = createStaticRouter(handler.dataRoutes, context);
  return renderToStaticMarkup(createElement(StaticRouterProvider, { router, context, hydrate: false }));
}

const pages = [
  ["/", "Serving with Care and Compassion"],
  ["/our-work", "Planned · January 2027"],
  ["/warriors/resources", "Caregivers"],
  ["/resources", "Sickle cell resources"],
  ["/stories", "No interviews have been published yet."],
  ["/blog", "Nigeria takes a step toward a more reliable blood supply"],
  ["/blog/nigeria-sickle-cell-blood-care", "not a dedicated sickle cell allocation"],
  ["/contact", "Uwuhe Aber Mall"],
  ["/not-a-page", "That page isn’t here."],
  ["/blog/not-a-post", "That page isn’t here."],
  ["/warriors/resources/not-a-resource", "That page isn’t here."],
];
for (const [path, phrase] of pages) test(`${path} renders from its direct URL`, async () => {
  const html = await render(path);
  assert.ok(html.includes(phrase));
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1);
});

test("donation and social links use the approved URLs", async () => {
  const html = await render("/sponsors/donate");
  assert.match(html, /href="https:\/\/www\.globalgiving\.org\/fundraisers\/88992\/"[^>]*>Donate on GlobalGiving/);
  assert.ok(html.includes('href="https://www.facebook.com/profile.php?id=61593812712846"'));
  assert.doesNotMatch(html, /paystack|<input/i);
});

test("resource links and deep-link destinations are present", async () => {
  const html = await render("/warriors/resources");
  for (const id of ["public", "caregivers", "warriors", "donors"]) {
    assert.ok(html.includes(`href="#${id}"`));
    assert.ok(html.includes(`id="${id}"`));
  }
  assert.match(html, /SCPAF articles for this audience are in preparation/);
  assert.doesNotMatch(html, /sicklecellfoundation\.com|Sickle Cell Foundation Nigeria/i);
});

test("the approved home cards sit alongside the existing brand images", async () => {
  const html = await render("/");
  for (const image of ["/images/home-hero.png", "/images/panel-about-bg.png", "/images/panel-scd-bg.png"]) {
    assert.ok(html.includes(image), image);
  }
  assert.ok(html.includes("Stories, on your terms."));
  assert.ok(html.includes('href="/blog/nigeria-sickle-cell-blood-care"'));
  const about = await render("/about/about-us");
  for (const image of ["/images/about-hero.png", "/images/scpaf-image2.png", "/images/scpaf-meeting.png"]) {
    assert.ok(about.includes(image), image);
  }
});
