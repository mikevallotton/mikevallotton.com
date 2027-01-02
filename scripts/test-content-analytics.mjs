import assert from "node:assert/strict";
import { test } from "node:test";
import { observeContent } from "../components/contentAnalytics.js";

test("content actions use explicit labels and stop when detached", () => {
  const events = [];
  const handlers = new Map();
  const doc = {
    addEventListener: (name, fn, capture) => handlers.set(name, { fn, capture }),
    removeEventListener(name, fn, capture) {
      assert.deepEqual(handlers.get(name), { fn, capture });
      handlers.delete(name);
    },
  };
  const stop = observeContent(doc, (...args) => events.push(args));
  const click = (mvEvent, mvContent, defaultPrevented = false) => handlers.get("click").fn({
    defaultPrevented,
    target: { closest: () => ({ dataset: { mvEvent, mvContent }, textContent: "ignored" }) },
  });
  click("mv_prompt_download", "ai-job-search");
  click("mv_prompt_download", "news-investigator");
  click("mv_linkedin_contact", "about");
  click("mv_prompt_download", "other");
  click("mv_linkedin_contact", "about", true);
  click("unknown", "about");
  const toggle = handlers.get("toggle");
  assert.equal(toggle.capture, true);
  const target = { tagName: "DETAILS", open: true, dataset: { mvTranscript: "published-video" } };
  toggle.fn({ target });
  toggle.fn({ target: { ...target, open: false } });
  toggle.fn({ target: { ...target, dataset: {} } });
  toggle.fn({ target: { ...target, dataset: { mvTranscript: "https://bad.example" } } });
  assert.deepEqual(events, [
    ["mv_prompt_download", { content_id: "ai-job-search" }],
    ["mv_prompt_download", { content_id: "news-investigator" }],
    ["mv_linkedin_contact", { content_id: "about" }],
    ["mv_transcript_open", { content_id: "published-video" }],
  ]);
  stop();
  assert.equal(handlers.size, 0);
});
