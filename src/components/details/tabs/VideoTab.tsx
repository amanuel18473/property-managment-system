"use client";

interface VideoTabProps {
  videoUrl: string;
}

export const VideoTab = ({ videoUrl }: VideoTabProps) => {
  // If no video URL is provided, show a placeholder or message
  if (!videoUrl) {
    return (
      <div className="w-full aspect-[16/6] flex items-center justify-center bg-gray-100 rounded-xl">
        <p className="text-gray-500">No video available</p>
      </div>
    );
  }

  // Extract video ID from YouTube URL if it's a full URL
  const getVideoId = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : url;
  };

  const videoId = getVideoId(videoUrl);
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;

  return (
    <div className="w-full aspect-[16/6]">
      <iframe
        className="rounded-xl w-full h-full"
        src={embedUrl}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
    </div>
  );
};
