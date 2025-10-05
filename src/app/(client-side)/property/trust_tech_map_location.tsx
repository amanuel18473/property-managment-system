import React from "react";
const lat = 8.993384502463352;
  const lng = 38.77527516526525;

function TrustMap({mapurl,lati,longi}:{mapurl?:string,lati?:number,longi?:number}) {
  
  return (
    <div className="flex flex-col px-1 w-full rounded-xl mb-2 mt-10">
        <h3 className="text-xl font-semibold">where to locate us?</h3>
      <div>
        <iframe
        className="rounded-xl h-80"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={mapurl?mapurl:`https://www.google.com/maps?q=${lati?lati:lat},${longi?longi:lng}&z=15&output=embed`}
        ></iframe>
      </div>
    </div>
  );
}

export default TrustMap;
