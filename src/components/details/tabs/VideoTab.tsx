"use client";

import Script from "next/script";

interface VideoTabProps {
  videoUrl: string;
}

export const VideoTab = ({ videoUrl }: VideoTabProps) => {
  if (!videoUrl) {
    return (
      <div className="flex h-[400px] w-full items-center justify-center rounded-none bg-gray-100 sm:rounded-xl">
        <p className="text-gray-500">No video available</p>
      </div>
    );
  }

  // --- YouTube ---
  const getYoutubeVideoId = (url: string) => {
    if (!url) return null;
    // Updated regex to include YouTube Shorts
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const youtubeVideoId = getYoutubeVideoId(videoUrl);

  if (youtubeVideoId) {
    const embedUrl = `https://www.youtube-nocookie.com/embed/${youtubeVideoId}`;
    return (
      <div className="-mx-3 w-full sm:mx-0">
        <div className="h-[400px] w-full">
          <iframe
            className="h-full w-full rounded-none sm:rounded-xl"
            src={embedUrl}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    );
  }

  // --- TikTok ---
  const getTiktokVideoId = (url: string) => {
    if (!url) return null;
    // Improved regex to handle various TikTok URL formats, including those with usernames
    const match = url.match(/tiktok\.com\/(?:@[\w.-]+\/)?video\/(\d+)/);
    return match ? match[1] : null;
  };

  const tiktokVideoId = getTiktokVideoId(videoUrl);

  if (tiktokVideoId) {
    return (
      <div className="flex w-full justify-center">
        <blockquote
          className="tiktok-embed"
          cite={videoUrl}
          data-video-id={tiktokVideoId}
          style={{ maxWidth: "605px", minWidth: "325px" }}
        >
          <section>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={videoUrl}
            >
              Loading TikTok...
            </a>
          </section>
        </blockquote>
        <Script async src="https://www.tiktok.com/embed.js" />
      </div>
    );
  }

  // Fallback for no match
  return (
    <div className="flex h-[400px] w-full items-center justify-center rounded-none bg-gray-100 sm:rounded-xl">
      <p className="text-gray-500">Unsupported video URL</p>
    </div>
  );
};
