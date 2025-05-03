import React from "react";

export default function MachineryDetailPage({
  about,
  feauture,
  gallery,
  maps,
  video,
}: {
  about: React.ReactNode;
  feauture: React.ReactNode;
  gallery: React.ReactNode;
  maps: React.ReactNode;
  video: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <div className="flex flex-col items-center justify-center">
        <div className="w-full max-w-2xl">
          <div className="flex flex-col items-center justify-center gap-4 py-10">
            <div className="flex flex-col items-center justify-center gap-4">
              <h1 className="text-4xl font-bold">About</h1>
              {about}
            </div>
            <div className="flex flex-col items-center justify-center gap-4">
              <h1 className="text-4xl font-bold">Feature</h1>
              {feauture}
            </div>
            <div className="flex flex-col items-center justify-center gap-4">
              <h1 className="text-4xl font-bold">Gallery</h1>
              {gallery}
            </div>
            <div className="flex flex-col items-center justify-center gap-4">
              <h1 className="text-4xl font-bold">Maps</h1>
              {maps}
            </div>
            <div className="flex flex-col items-center justify-center gap-4">
              <h1 className="text-4xl font-bold">Video</h1>
              {video}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
