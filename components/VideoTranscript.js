export default function VideoTranscript({ video }) {
  const { transcript: text, transcriptNote: note, title, slug } = video;
  if (!text) return null;

  const paragraphs = text
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <details className="video-archive__transcript" data-mv-transcript={slug}>
      <summary>
        Read transcript<span className="sr-only"> for “{title}”</span>
      </summary>
      <div>
        <p className="video-archive__transcript-note">Lightly edited for clarity.</p>
        {note ? <p className="video-archive__transcript-note">{note}</p> : null}
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </details>
  );
}
