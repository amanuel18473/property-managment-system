// "use client";

// import { useEffect, useState } from "react";
// import PropertyCard from "./PropertyCard";
// import { PropertyItem, propertyItems } from "@/types/property.type";

// export default function BookmarkedProperties() {
//   const [bookmarkedProperties, setBookmarkedProperties] = useState<
//     PropertyItem[]
//   >([]);
//   const [isClient, setIsClient] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     setIsClient(true);
//     try {
//       const bookmarkedIds = JSON.parse(
//         localStorage?.getItem("bookmarkedProperties") || "[]"
//       );
//       const properties = propertyItems.filter((property) =>
//         bookmarkedIds.includes(property.id)
//       );
//       setBookmarkedProperties(properties);
//     } catch (error) {
//       console.error("Error loading bookmarks:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   if (!isClient || isLoading) {
//     return (
//       <div className="container mx-auto px-4 py-8">
//         <div className="animate-pulse">
//           <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[1, 2, 3].map((i) => (
//               <div key={i} className="h-[400px] bg-gray-200 rounded"></div>
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto px-10 py-8">
//       {bookmarkedProperties.length === 0 ? (
//         <div className="text-center py-16">
//           <svg
//             className="mx-auto h-12 w-12 text-gray-400"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="2"
//               d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
//             />
//           </svg>
//           <h3 className="mt-2 text-sm font-medium text-gray-900">
//             No bookmarks
//           </h3>
//           <p className="mt-1 text-sm text-gray-500">
//             Start adding properties to your bookmarks to see them here.
//           </p>
//         </div>
//       ) : (
//         <>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {bookmarkedProperties.map((property) => (
//               <PropertyCard key={property.id} item={property} />
//             ))}
//           </div>
//           <div className="mt-6 text-center text-sm text-gray-500">
//             <p>
//               Showing {bookmarkedProperties.length} bookmarked{" "}
//               {bookmarkedProperties.length === 1 ? "property" : "properties"}
//             </p>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }
