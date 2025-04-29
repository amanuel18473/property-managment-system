"use client";

export const MapTab = () => {
  return (
      <div className="w-full max-w-4xl aspect-[21/9]">
        <iframe
          className="rounded-xl w-full h-full"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.7752690011102!2d38.770632777524085!3d8.992815468034154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85e6bbbc2be7%3A0x1a52d24a784b596f!2zU2VtYXkgVG93ZXIgfCDhiLDhiJvhi60g4Ymz4YuI4Yit!5e0!3m2!1sen!2set!4v1745831824974!5m2!1sen!2set"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        ></iframe>
      </div>
  );
};
