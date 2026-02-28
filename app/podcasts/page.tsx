// Add your media sources
const MEDIA_CONTENTS = [
  {
    id: "spotify-episode",
    type: "spotify",
    spotifyId: "0Z59Tc0Cw9B8LLN4SBWsLV",
    title: "Latest Podcast Episode on Spotify",
    description: "Tune in to our latest conversation on Spotify.",
  },
  {
    id: "youtube-playlist",
    type: "youtube_playlist",
    playlistId: "PLFEcRDf9uErbluqOhFcQsOXRUvRnBZ15N",
    title: "The Disagreement (this agreement) Sessions – Full Playlist",
    description: "Watch all our podcast episodes on YouTube.",
  },
];

function MediaEmbed({ item }: { item: any }) {
  if (item.type === "youtube_video") {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-xl bg-[var(--surface)]">
        <iframe
          src={`https://www.youtube.com/embed/${item.videoId}?rel=0`}
          title={item.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    );
  }

  if (item.type === "youtube_playlist") {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-xl bg-[var(--surface)]">
        <iframe
          src={`https://www.youtube.com/embed/videoseries?list=${item.playlistId}`}
          title={item.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    );
  }

  if (item.type === "spotify") {
    return (
      <div className="w-full overflow-hidden rounded-xl bg-[var(--surface)]">
        <iframe
          style={{ borderRadius: "12px" }}
          src={`https://open.spotify.com/embed/episode/${item.spotifyId}?utm_source=generator`}
          width="100%"
          height="352"
          frameBorder="0"
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </div>
    );
  }

  return null;
}

export default function PodcastsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold text-[var(--foreground)] sm:text-5xl">
          The Disagreement (this agreement) Sessions
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--foreground)]/70">
          Weekly 30-minute interviews with faith, community & industry leaders
          discussing &quot;Mindset vs. Material.&quot; Professional, minimalist
          studio audio for high impact.
        </p>
        <a
          href="https://www.youtube.com/@agreementpodcast"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-[var(--border)] px-6 py-3 font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)]/5"
        >
          Subscribe on YouTube
        </a>
      </div>

      <div className="mt-16 space-y-16">
        {MEDIA_CONTENTS.map((item) => (
          <section key={item.id} className="scroll-mt-24">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
                {item.title}
              </h2>
              <p className="mt-2 text-[var(--foreground)]/70">
                {item.description}
              </p>
              <div className="mt-6">
                <MediaEmbed item={item} />
              </div>
            </div>
          </section>
        ))}
      </div>

      <p className="mt-12 text-center text-sm text-[var(--foreground)]/50">
        Discover more content at{" "}
        <a
          href="https://www.youtube.com/@agreementpodcast"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent)] hover:underline"
        >
          YouTube @agreementpodcast
        </a>
        .
      </p>
    </div>
  );
}
