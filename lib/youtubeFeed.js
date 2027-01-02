import { unstable_cache } from "next/cache";
import { getLatestCatalogVideo } from "../content/videos";
import { parseLatestYouTubeVideo } from "./youtubeFeedParser";

export const youtubeChannelId = "UClpM4lSPVu8v9rcQzxKbdrg";
export const youtubeFeedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${youtubeChannelId}`;
export const youtubeFeedRevalidateSeconds = 3600;

async function fetchLatestYouTubeVideo() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(youtubeFeedUrl, {
      headers: {
        "User-Agent": "mikevallotton.com latest content",
      },
      next: { revalidate: youtubeFeedRevalidateSeconds },
      signal: controller.signal,
    });

    if (!response.ok) return null;

    return parseLatestYouTubeVideo(await response.text());
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

const getCachedFeedVideo = unstable_cache(
  fetchLatestYouTubeVideo,
  ["latest-youtube-video", youtubeChannelId],
  {
    revalidate: youtubeFeedRevalidateSeconds,
    tags: ["latest-youtube-video"],
  },
);

export async function getLatestYouTubeVideo() {
  const video = await getCachedFeedVideo();
  return video ?? getLatestCatalogVideo();
}
