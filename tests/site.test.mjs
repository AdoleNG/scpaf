import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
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
  ["/blog/hydroxyurea-access-benue-nasarawa/", "500 children"],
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
  assert.match(html, /Safe water and hydration with sickle cell disease/);
  assert.doesNotMatch(html, /sicklecellfoundation\.com|Sickle Cell Foundation Nigeria/i);
});

test("the approved home cards sit alongside the existing brand images", async () => {
  const html = await render("/");
  for (const image of ["/images/home-hero.png", "/images/panel-about-bg.png", "/images/panel-scd-bg.png"]) {
    assert.ok(html.includes(image), image);
  }
  assert.ok(html.includes("Stories, on your terms."));
  const { posts } = await server.ssrLoadModule("/src/siteContent.js");
  assert.ok(html.includes(`href="/blog/${posts[0].slug}/"`));
  const about = await render("/about/about-us");
  for (const image of ["/images/about-hero.png", "/images/scpaf-image2.png", "/images/scpaf-meeting.png"]) {
    assert.ok(about.includes(image), image);
  }
});

test("all six articles open directly, acknowledge their report author and cite clinical guidance", async () => {
  const { resourceArticles } = await server.ssrLoadModule("/src/siteContent.js");
  assert.equal(resourceArticles.length, 6);
  assert.equal(new Set(resourceArticles.map((article) => article.slug)).size, 6);
  for (const article of resourceArticles) {
    const html = await render(`/warriors/resources/${article.slug}`);
    assert.ok(html.includes(article.title), article.slug);
    assert.ok(html.includes("Elizabeth Elachi"), article.slug);
    assert.ok(html.includes(article.references[0][1]), article.slug);
    assert.doesNotMatch(html, /sicklecellfoundation\.com|Sickle Cell Foundation Nigeria/i);
  }
});

test("the ongoing project is separate from planned work and has a PDF brief", async () => {
  const html = await render("/our-work");
  assert.ok(html.includes('id="ongoing-projects"'));
  assert.ok(html.includes('id="benue-assessment"'));
  const project = html.match(/<article[^>]*id="continuity-of-sickle-cell-care"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  assert.ok(project);
  assert.ok(project.includes("Hydroxyurea Access Program (HAP)"));
  assert.deepEqual([...project.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(match => match[1]), ["Northern Nigeria faces a catastrophic hemoglobinopathy crisis. Nigeria now accounts for \nover 1.5 million children under 15 living with sickle cell disease (SCD)—the largest national \nchildhood SCD burden worldwide—placing enormous pressure on families and health services. \nAn estimated ~150,000 babies are born with SCD in Nigeria each year, sustaining a high \npediatric caseload and urgent need for lifelong care.","Conflict, communal violence, and repeated displacement in parts of northern Nigeria (including \nBenue and neighboring states have disrupted routine health services, immunization, and \nchronic-care continuity, worsening outcomes for children with chronic blood disorders. The \nrecent Lancet Commission documents how conflict-driven service breakdowns cause most \nexcess deaths through indirect health system collapse. A field study of IDP camps in Benue \nshows that insecurity, distance, and cost double or triple access barriers for people with chronic \nconditions.","This project will provide monthly hydroxyurea and an integrated package of clinical, \npreventive, and community services for 500 children with SCD and transfusion-dependent \nbeta-thalassemia in Benue and Nasarawa for 12 months."]);
  assert.ok(html.includes('href="/projects/scpaf-continuity-of-sickle-cell-care.pdf"'));
  assert.doesNotMatch(html, /gogreen/i);
  const pdf = await readFile(new URL("../public/projects/scpaf-continuity-of-sickle-cell-care.pdf", import.meta.url));
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
});
