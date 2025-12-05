export async function GET() {
  try {
    const API_KEY = "AIzaSyDyx38MOY5tb1-2HmkkVr6oVQkemNy3jAw";

    // Search for shorts
    const searchResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoDuration=short&maxResults=20&order=viewCount&q=shorts&key=${API_KEY}`,
    );

    if (!searchResponse.ok) {
      throw new Error("YouTube API request failed");
    }

    const searchData = await searchResponse.json();

    const shorts = searchData.items.map((item) => ({
      id: item.id.videoId,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.high.url,
      channelTitle: item.snippet.channelTitle,
      publishedAt: item.snippet.publishedAt,
      url: `https://www.youtube.com/shorts/${item.id.videoId}`,
      embedUrl: `https://www.youtube.com/embed/${item.id.videoId}`,
    }));

    return Response.json({ shorts });
  } catch (error) {
    console.error("YouTube API error:", error);
    return Response.json(
      { error: "Failed to fetch YouTube Shorts" },
      { status: 500 },
    );
  }
}
