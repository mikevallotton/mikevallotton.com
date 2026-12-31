// Only explicit, public content labels are eligible. Never forward DOM text or URLs.
const clickLabels = {
  mv_prompt_download: ["ai-job-search", "news-investigator"],
  mv_linkedin_contact: ["about"],
};

export function observeContent(doc, send) {
  function click(event) {
    const link = event.target.closest?.("a[data-mv-event]");
    if (!link || event.defaultPrevented) return;
    const { mvEvent, mvContent } = link.dataset;
    if (Object.hasOwn(clickLabels, mvEvent) && clickLabels[mvEvent].includes(mvContent)) {
      send(mvEvent, { content_id: mvContent });
    }
  }

  function toggle({ target }) {
    const slug = target.dataset?.mvTranscript;
    if (target.tagName === "DETAILS" && target.open && slug && /^[a-z0-9-]{1,100}$/.test(slug)) {
      send("mv_transcript_open", { content_id: slug });
    }
  }

  doc.addEventListener("click", click);
  // A details toggle does not bubble. Capture also covers keyboard activation.
  doc.addEventListener("toggle", toggle, true);
  return () => {
    doc.removeEventListener("click", click);
    doc.removeEventListener("toggle", toggle, true);
  };
}
