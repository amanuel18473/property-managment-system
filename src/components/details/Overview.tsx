import { PropertyItemss } from "@/type/property"
import { Card } from "../ui/card"

export const Overview = ({ property }: { property: PropertyItemss }) => (
  <div className="px-10 mx-auto">
 <Card className="px-8 py-2 rounded-[20px] shadow flex justify-between items-between w-full bg-white">
  <div className="flex justify-between items-start p-4 bg-white">
    <div className="flex flex-col gap-2">
      {/* Left side content */}
      <div className="flex items-center gap-2">
        
      <h1 className="text-lg font-medium text-gray-800">{property.title}</h1>
        <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded">
          For Sale
        </span>
        {/* <span className="text-sm text-gray-500">
          Last Updated: 2 days ago
        </span> */}
      </div>
      <div className="flex items-center gap-2">
        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <p className="text-sm text-gray-600">{property.address}, {property.city}</p>
        <span className="text-sm text-gray-600">{property.area}</span>
        <button className="ml-4 px-4 py-2 bg-primary-yellow text-white rounded hover:bg-yellow-700 transition">
          Book Now
        </button>
      </div>
    </div>

    {/* Right side content */}
    <div className="flex flex-col items-end gap-2">
      <div className="flex items-center gap-2">
        <div className="flex items-center">
          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-sm text-gray-600 ml-1">{property.rating}</span>
        </div>
        <span className="text-sm text-gray-500">({property.views} views)</span>
      </div>
      <p className="text-xl font-bold text-yellow-500">{property.price}</p>
      <Card className="inline-block px-3 py-2 rounded-[12px] shadow bg-primary-yellow">
        <div className="flex items-center gap-1 cursor-pointer">
          {/* Share Icon */}
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 8a3 3 0 10-6 0 3 3 0 006 0zM19.428 15.341A8 8 0 116.343 4.572M16 12h2a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6a2 2 0 012-2h2" />
          </svg>
          <span className="text-sm text-white">Share</span>
        </div>
      </Card>
    </div>
  </div>
  </Card>
  </div>
)
