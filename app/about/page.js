import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "../../content/siteConfig";
import { principles } from "../../content/principles";
import Breadcrumbs from "../../components/Breadcrumbs";
import PrinciplesGrid from "../../components/PrinciplesGrid";
import VideoTranscript from "../../components/VideoTranscript";
import { evidenceSources } from "../../content/evidence";
import { getIntroductionVideo, getVideoBySlug } from "../../content/videos";
import { withPageSocial } from "../../content/metadata";

export const metadata = withPageSocial({
  title: {
    absolute: "About Mike Vallotton | CTO and Technology Leader",
  },
  description:
    "Meet Mike Vallotton, software engineer and CTO at Sagepath Reply. Watch his introduction and explore his AI workshops, speaking and advisory work.",
  alternates: {
    canonical: "/about",
  },
});

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteConfig.siteUrl}/#person`,
  name: siteConfig.name,
  url: `${siteConfig.siteUrl}/about`,
  image: `${siteConfig.siteUrl}/headshot.jpg`,
  jobTitle: "Chief Technology Officer",
  worksFor: {
    "@type": "Organization",
    name: "Sagepath Reply",
    url: siteConfig.urls.sagepath,
  },
  sameAs: [
    siteConfig.urls.linkedin,
    siteConfig.urls.youtube,
    siteConfig.urls.tiktok,
    siteConfig.urls.x,
  ].filter(Boolean),
  knowsAbout: [
    "Artificial intelligence",
    "AI-enabled workflows",
    "Organizational AI adoption",
    "Enterprise architecture",
    "Digital experience",
    "Software engineering",
    "Technology strategy",
  ],
};

export default function AboutPage() {
  const introduction = getIntroductionVideo({ includeTranscript: true });
  const porsche = getVideoBySlug("teaching-at-porsche");

  return (
    <div className="about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Breadcrumbs current="About" path="/about" />
      <section className="about-hero">
        <div className="about-hero__copy">
          <p className="eyebrow text-library-walnut">Engineer / CTO / Translator</p>
          <h1>About Mike Vallotton</h1>
          <p className="about-hero__lead">
            I’ve spent more than 30 years building software for people.
            What excites me now is how much you can build without people like me.
          </p>
          <p className="about-hero__bio text-library-muted">
            As Chief Technology Officer at Sagepath Reply, I spend much of my
            time translating between executives, delivery teams, engineers
            and, increasingly, AI systems.
          </p>
          <p className="mt-4 max-w-prose">
            If AI helps us do so much more, how do we make sure our lives
            actually get better?
          </p>
          <div className="about-introduction">
            <a
              className="btn about-video-link"
              href={introduction.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Watch ${introduction.title} on YouTube, ${introduction.duration} (opens in a new tab)`}
            >
              <svg aria-hidden="true" viewBox="0 0 14 16" width="13" height="13">
                <path d="M1 0L14 8 1 16Z" />
              </svg>
              {introduction.title}
              <span className="about-introduction__duration">{introduction.duration} ↗</span>
            </a>
            <VideoTranscript video={introduction} />
          </div>
          <nav className="intro-links" aria-label="About Mike">
            <a href="#teaching-and-speaking">Teaching and speaking <span aria-hidden="true">↓</span></a>
            <a href="#work-with-me">Work with me <span aria-hidden="true">↓</span></a>
          </nav>
        </div>
        <div className="about-portrait">
          <div className="about-portrait__orbit" aria-hidden="true" />
          <Image
            src="/headshot.jpg"
            alt="Mike Vallotton"
            width={640}
            height={640}
            priority
            className="about-portrait__image"
          />
          <span className="about-portrait__caption">Three decades in technology</span>
        </div>
      </section>

      <section className="about-section about-teaching" id="teaching-and-speaking" tabIndex={-1}>
        <div>
          <div className="eyebrow">Workshops and talks</div>
          <h2>Teaching and speaking</h2>
          <p>
            I teach and speak about how people build AI fluency, how teams put
            AI agents to work and how AI changes the way customers find and
            interact with companies.
          </p>
          <p>
            In one workshop, more than 80 business users built and deployed
            applications with Cursor in about four hours. The client’s IT team
            had already worked out what data each app could access and what
            checks it had to pass. That let people focus on a problem they
            understood better than I did.
          </p>
          <div className="about-teaching__actions">
            <a
              className="btn about-video-link"
              href={evidenceSources.cursorWorkshop.href}
              target="_blank"
              rel="noreferrer"
              aria-label="Watch the workshop recap on YouTube (opens in a new tab)"
            >
              Watch the workshop recap <span aria-hidden="true">↗</span>
            </a>
            <a className="intro-link" href="#work-with-me">Work with me <span aria-hidden="true">↓</span></a>
          </div>
          <div className="about-teaching__links">
            <a href={porsche.url} target="_blank" rel="noreferrer" aria-label="Teaching at Porsche on YouTube (opens in a new tab)">
              {porsche.title} <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://sagepath-reply.com/blog/news/gartner-marketing-symposium-2026/"
              target="_blank"
              rel="noreferrer"
              aria-label="Gartner CMO Boardroom at the 2026 Marketing Symposium (opens in a new tab)"
            >
              Gartner CMO Boardroom <span aria-hidden="true">↗</span>
            </a>
            <Link href="/ai-fundamentals" className="topic-destination-link">
              AI Fundamentals <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="about-teaching__photo">
          <Image
            src="/images/mike-vallotton-teaching-ai-workshop.jpg"
            alt="Mike Vallotton teaching an AI workshop."
            fill
            sizes="(min-width: 841px) 44vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="about-cta panel" id="work-with-me" tabIndex={-1}>
        <h2>Work with me</h2>
        <div className="about-cta__options">
          <div>
            <h3>Enterprise work</h3>
            <p>
              I work with large organizations on technology strategy, software
              architecture and AI adoption through my role at Sagepath Reply.
            </p>
            <a
              href={siteConfig.urls.sagepath}
              target="_blank"
              rel="noreferrer"
              aria-label="Work with Sagepath Reply (opens in a new tab)"
              className="btn btn-primary no-underline"
            >
              Work with Sagepath Reply
            </a>
          </div>
          <div>
            <h3>Speaking, workshops and advisory</h3>
            <p>
              If you’re planning a talk or workshop, tell me about your audience.
              I also advise a select number of small businesses independently.
            </p>
            <a
              href={siteConfig.urls.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Contact me on LinkedIn (opens in a new tab)"
              className="btn btn-secondary no-underline"
              data-mv-event="mv_linkedin_contact"
              data-mv-content="about"
            >
              Contact me on LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section className="about-section about-section--photo">
        <div>
          <h2 className="mb-5 text-4xl font-semibold tracking-tight md:text-5xl">My role</h2>
          <p>
            I started working in technology in 1996, first in database administration
            and software development, then in enterprise consulting and architecture.
            I joined Sagepath Reply as an architect in 2013 and became CTO in 2021.
          </p>
          <p>
            Today my work spans enterprise software architecture, digital
            customer experiences and technology strategy. At the 2026 Gartner
            Marketing Symposium/Xpo, I helped lead a CMO Boardroom roundtable
            on how AI is changing marketing and the way people discover companies.
          </p>
        </div>
        <div className="about-section__art">
          <Image
            src="/images/mike-vallotton-gartner-cmo-boardroom-2026.jpg"
            alt="Mike Vallotton beside the CMO Boardroom session sign at the 2026 Gartner Marketing Symposium/Xpo."
            fill
            sizes="(min-width: 841px) 48vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="about-section about-section--dark">
        <h2>How I think</h2>
        <div className="about-section__body space-y-4">
          <p>
            You can leave an AI workshop excited on Friday and be back to your
            old habits by Monday.
          </p>
          <p>
            That’s why I suggest starting with a problem you know well and
            encounter often. You know what a good result looks like, you can
            spot mistakes and you’ll get another chance to try it.
          </p>
          <p>
            For a team, AI governance starts with deciding what information an
            agent can use, which decisions need a person’s judgment and who’s
            responsible for the outcome.
          </p>
          <p>
            If AI helps a team finish a week’s work by Thursday, what happens
            to Friday? Filling it with more work is a management decision,
            even if nobody remembers making it.
          </p>
          <Link href="/videos" className="inline-block border-b-2 border-library-brassText font-semibold text-library-paper no-underline">
            Browse videos <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="about-section about-section--principles">
        <h2 className="text-2xl font-semibold tracking-tight">How I operate</h2>
        <PrinciplesGrid items={principles} />
      </section>

      <section className="space-y-4 pt-10">
        <h2 className="text-2xl font-semibold tracking-tight">Editorial approach</h2>
        <p className="text-library-muted max-w-prose">
          This site reflects my professional experience, analysis, and point of
          view. I use external evidence to support important factual claims while
          remaining responsible for the conclusions and practical guidance I draw
          from it. Sources do not necessarily endorse those conclusions. I update
          articles when the evidence or the technology changes materially.
        </p>
        <p className="text-sm text-library-muted max-w-prose">
          To suggest a correction, connect with me through{" "}
          <a href={siteConfig.urls.linkedin} target="_blank" rel="noreferrer" aria-label="Mike Vallotton on LinkedIn (opens in a new tab)">
            LinkedIn
          </a>
          .
        </p>
      </section>
    </div>
  );
}
