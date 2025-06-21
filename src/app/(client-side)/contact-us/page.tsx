// "use client";

// import type React from "react";

// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import { MapPin } from "lucide-react";
// import LanguageChoice from "@/components/shared/language-choice";

// export default function ContactPage() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//   });

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//   };

//   return (
//     <div className=" min-h-screen p-5">
//       {/* Hero Section */}
//       <section className="flex justify-between">
//         <h4 className="text-center text-3xl font-bold tracking-tighter">
//           Trust Business Group
//         </h4>
//         {/* <LanguageChoice /> */}
//       </section>

//       {/* Contact Form and Information */}
//       <section className="w-full py-12 md:py-24 bg-white">
//         <div className="container px-4 md:px-6">
//           <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
//             <MapInfo />
//             <ContactUsForm
//               handleSubmit={handleSubmit}
//               formData={formData}
//               handleChange={handleChange}
//             />
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }
// function ContactUsForm({
//   handleSubmit,
//   formData,
//   handleChange,
// }: {
//   handleSubmit: (e: React.FormEvent) => void;
//   formData: {
//     name: string;
//     email: string;
//     phone: string;
//     subject: string;
//     message: string;
//   };
//   handleChange: (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => void;
// }) {
//   return (
//     <div className="space-y-8 h-full">
//       <Card className="shadow-xl border border-gray-100">
//         <CardHeader className="space-y-2 text-center md:text-left">
//           <h2 className="text-4xl font-bold tracking-tight text-primary">
//             Get in Touch
//           </h2>
//           <p className="text-slate-500">
//             Fill out the form below and we&apos;ll respond shortly.
//           </p>
//         </CardHeader>
//         <CardContent className="p-8">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div className="grid gap-6 sm:grid-cols-2">
//               <div className="space-y-1.5">
//                 <Label htmlFor="name">
//                   Name <span className="text-red-500">*</span>
//                 </Label>
//                 <Input
//                   id="name"
//                   name="name"
//                   placeholder="John Doe"
//                   required
//                   value={formData.name}
//                   onChange={handleChange}
//                   className="focus:ring-2 focus:ring-primary-yellow focus:outline-none"
//                 />
//               </div>
//               <div className="space-y-1.5">
//                 <Label htmlFor="email">
//                   Email <span className="text-red-500">*</span>
//                 </Label>
//                 <Input
//                   id="email"
//                   name="email"
//                   type="email"
//                   placeholder="john@example.com"
//                   required
//                   value={formData.email}
//                   onChange={handleChange}
//                   className="focus:ring-2 focus:ring-primary-yellow focus:outline-none"
//                 />
//               </div>
//             </div>

//             <div className="grid gap-6 sm:grid-cols-2">
//               <div className="space-y-1.5">
//                 <Label htmlFor="phone">
//                   Phone <span className="text-red-500">*</span>
//                 </Label>
//                 <Input
//                   id="phone"
//                   name="phone"
//                   placeholder="+251912345678"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   className="focus:ring-2 focus:ring-primary-yellow focus:outline-none"
//                 />
//               </div>
//               <div className="space-y-1.5">
//                 <Label htmlFor="subject">
//                   Subject <span className="text-red-500">*</span>
//                 </Label>
//                 <Input
//                   id="subject"
//                   name="subject"
//                   placeholder="Service Inquiry"
//                   required
//                   value={formData.subject}
//                   onChange={handleChange}
//                   className="focus:ring-2 focus:ring-primary-yellow focus:outline-none"
//                 />
//               </div>
//             </div>

//             <div className="space-y-1.5">
//               <Label htmlFor="message">
//                 Message <span className="text-red-500">*</span>
//               </Label>
//               <Textarea
//                 id="message"
//                 name="message"
//                 placeholder="Type your message here..."
//                 required
//                 rows={10}
//                 value={formData.message}
//                 onChange={handleChange}
//                 className=" focus:ring-2 focus:ring-primary-yellow focus:outline-none"
//               />
//             </div>

//             <Button
//               type="submit"
//               className="w-full text-black bg-primary-yellow hover:bg-primary-yellow/80 transition-all duration-200 font-semibold py-3 rounded-xl shadow-lg"
//             >
//               Send Message
//             </Button>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

// function MapInfo() {
//   return (
//     <div className="space-y-8">
//       <Card>
//         <CardHeader>
//           <CardTitle className="flex items-center">
//             <MapPin className="h-5 w-5 mr-2" />
//             Office Location
//           </CardTitle>
//           <CardDescription>Visit us in person</CardDescription>
//         </CardHeader>
//         <CardContent>
//           <p className="text-lg font-medium">Bole, Addis Ababa, Ethiopia</p>
//           <p className="text-lg font-medium">Trust Bussiness Group</p>
//           <p className="text-sm text-slate-500 mt-2">
//             Monday to Friday, 9am to 5pm
//           </p>
//           <div className="mt-4 aspect-video w-full overflow-hidden rounded-lg">
//             <iframe
//               src="https://www.google.com/maps?q=8.992833,38.775417&hl=en&z=16&output=embed"
//               width="100%"
//               height="100%"
//               style={{ border: 0 }}
//               allowFullScreen
//               loading="lazy"
//             ></iframe>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }
