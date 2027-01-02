import { siteConfig } from "../content/siteConfig";
import { contentDates, latestVideoUpdate } from "../content/dates";
import {
  getAllTopicVideos,
  getVideoArchivePath,
  getVideosForTopic,
  pageCountForVideos,
  videoTopics,
} from "../content/videos";

function paginationPaths(basePath, pageCount) {
  return Array.from(
    { length: Math.max(0, pageCount - 1) },
    (_, index) => `${basePath}/page/${index + 2}`,
  );
}

function videoArchiveEntry(path, modified = contentDates.videos.modified) {
  return {
    path,
    priority: 0.6,
    changeFrequency: "monthly",
    lastModified: new Date(modified),
  };
}

export default function sitemap() {
  const libraryModified = latestVideoUpdate(videoTopics.flatMap((topic) => topic.sections));
  return [
    { path: "", priority: 1, changeFrequency: "weekly" },
    ...videoTopics.map((topic) => ({
      path: topic.sourcePath,
      priority: 0.9,
      changeFrequency: "monthly",
      lastModified: new Date(latestVideoUpdate(topic.sections, contentDates.topics.modified)),
    })),
    {
      path: "/articles/news-investigator",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: new Date(contentDates.newsInvestigator.modified),
    },
    {
      path: "/articles/agentic-soc-enterprise-ai",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: new Date(contentDates.agenticSoc.modified),
    },
    {
      path: "/articles/ai-job-search",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: new Date(contentDates.aiJobSearch.modified),
    },
    {
      path: "/articles/ai-job-search/examples/experienced-professional",
      priority: 0.6,
      changeFrequency: "monthly",
      lastModified: new Date(contentDates.aiJobSearch.modified),
    },
    {
      path: "/articles/ai-job-search/examples/early-career",
      priority: 0.6,
      changeFrequency: "monthly",
      lastModified: new Date(contentDates.aiJobSearch.modified),
    },
    {
      path: "/articles/ai-job-search/examples/career-changer-weak-match",
      priority: 0.6,
      changeFrequency: "monthly",
      lastModified: new Date(contentDates.aiJobSearch.modified),
    },
    {
      path: "/articles/ai-job-search/examples/broad-generalist",
      priority: 0.6,
      changeFrequency: "monthly",
      lastModified: new Date(contentDates.aiJobSearch.modified),
    },
    {
      path: "/articles/ai-job-search/examples/local-small-employer",
      priority: 0.6,
      changeFrequency: "monthly",
      lastModified: new Date(contentDates.aiJobSearch.modified),
    },
    {
      path: "/videos",
      priority: 0.7,
      changeFrequency: "weekly",
      lastModified: new Date(libraryModified),
    },
    ...paginationPaths("/videos", pageCountForVideos(getAllTopicVideos())).map((path) => ({
      path,
      priority: 0.5,
      changeFrequency: "weekly",
      lastModified: new Date(libraryModified),
    })),
    ...videoTopics.flatMap((topic) => {
      const path = getVideoArchivePath(topic);
      const modified = latestVideoUpdate(topic.sections);
      const pageCount = pageCountForVideos(getVideosForTopic(topic));
      return [
        videoArchiveEntry(path, modified),
        ...paginationPaths(path, pageCount).map((page) => videoArchiveEntry(page, modified)),
        ...topic.sections.map((section) =>
          videoArchiveEntry(getVideoArchivePath(topic, section), section.modified),
        ),
      ];
    }),
    {
      path: "/clarity-before-tools",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: new Date(contentDates.operatingPrinciples.modified),
    },
    {
      path: "/judgment-over-generation",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: new Date(contentDates.operatingPrinciples.modified),
    },
    {
      path: "/bottlenecks-over-use-cases",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: new Date(contentDates.operatingPrinciples.modified),
    },
    {
      path: "/quality-over-speed",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: new Date(contentDates.operatingPrinciples.modified),
    },
    {
      path: "/systems-that-hold-up",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: new Date(contentDates.operatingPrinciples.modified),
    },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/links", priority: 0.8, changeFrequency: "monthly" },
    {
      path: "/privacy",
      priority: 0.3,
      changeFrequency: "yearly",
      lastModified: new Date("2026-12-31"),
    },
  ].map(({ path, priority, changeFrequency, lastModified }) => ({
    url: `${siteConfig.siteUrl}${path}`,
    priority,
    changeFrequency,
    ...(lastModified ? { lastModified } : {}),
  }));
}

