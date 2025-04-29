"use client";

export const VideoTab = () => {
  return (
      <div className="w-full max-w-4xl aspect-[21/9]">
        <iframe
          className="rounded-xl w-full h-full"
          src="https://www.youtube.com/embed/L3wKzyIN1yk"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>
  );
};
