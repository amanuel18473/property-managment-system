"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { contactService } from "@/services/contact-service";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.message.length < 5) {
      setError("Message must be at least 5 characters long.");
      return;
    }

    setLoading(true);
    setSuccess(false);
    setError("");
    try {
      await contactService.sendContact({
        name: formData.name,
        email: formData.email,
        phoneNumber: formData.phone,
        message: formData.message,
      });
      setSuccess(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err: any) {
      console.error("Contact form error:", err);
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.message) {
        setError(err.message);
      } else {
        setError("Failed to send message. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="px-6 md:px-16 lg:px-20 hd:px-28 wxga:px-32 xl:px-40"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-5">
          <h2 className="text-4xl font-bold text-gray-900">Contact Us</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Get in touch with us for any inquiries about our services
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
          <MapInfo />
          <ContactUsForm
            handleSubmit={handleSubmit}
            formData={formData}
            handleChange={handleChange}
            loading={loading}
            success={success}
            error={error}
          />
        </div>
      </div>
    </section>
  );
}

function ContactUsForm({
  handleSubmit,
  formData,
  handleChange,
  loading,
  success,
  error,
}: {
  handleSubmit: (e: React.FormEvent) => void;
  formData: {
    name: string;
    email: string;
    phone: string;
    message: string;
  };
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  loading: boolean;
  success: boolean;
  error: string;
}) {
  return (
    <div className="space-y-8 h-full">
      <Card className="shadow-xl border border-gray-100">
        <CardHeader className="space-y-2 text-center md:text-left">
          <h2 className="text-4xl font-bold tracking-tight text-primary">
            Get in Touch
          </h2>
          <p className="text-slate-500">
            Fill out the form below and we&apos;ll respond shortly.
          </p>
        </CardHeader>
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="name">
                  Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="focus:ring-2 focus:ring-primary-yellow focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="focus:ring-2 focus:ring-primary-yellow focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone">
                Phone <span className="text-red-500">*</span>
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+251912345678"
                required
                value={formData.phone}
                onChange={handleChange}
                className="focus:ring-2 focus:ring-primary-yellow focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="message">
                Message <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Type your message here..."
                required
                rows={10}
                value={formData.message}
                onChange={handleChange}
                className="focus:ring-2 focus:ring-primary-yellow focus:outline-none"
              />
              <div className="text-xs text-gray-500 flex justify-between">
                <span>Minimum 5 characters required</span>
                <span
                  className={
                    formData.message.length < 5
                      ? "text-red-500"
                      : "text-green-500"
                  }
                >
                  {formData.message.length}/5 characters
                </span>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full text-black bg-primary-yellow hover:bg-primary-yellow/80 transition-all duration-200 font-semibold py-3 rounded-xl shadow-lg"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </Button>
            {success && (
              <p className="text-green-600 text-xs mt-2">
                Message sent successfully!
              </p>
            )}
            {error && <p className="text-red-600 text-xs mt-2">{error}</p>}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function MapInfo() {
  return (
    <div className="space-y-8">
      <Card className="shadow-xl border border-gray-100">
        <CardHeader>
          <CardTitle className="flex items-center">
            <MapPin className="h-5 w-5 mr-2 text-primary-yellow" />
            Office Location
          </CardTitle>
          <CardDescription>Visit us in person</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2 text-gray-700">
            <p className="flex items-center">
              <MapPin className="h-4 w-4 mr-2 text-primary-yellow" />
              Wollo Sefer, Semay Tower, 7th Floor, Bole, Addis Ababa, Ethiopia
            </p>
            <p className="flex items-center">
              <Phone className="h-4 w-4 mr-2 text-primary-yellow" />
              +251-9-83-32-33-73 / +25111-5-57-26-39
            </p>
            <p className="flex items-center">
              <Mail className="h-4 w-4 mr-2 text-primary-yellow" />
              <a href="mailto:contact@ethiotrustasset.com" className="hover:underline">
                contact@ethiotrustasset.com
              </a>
            </p>
            <p className="flex items-center">
              <Globe className="h-4 w-4 mr-2 text-primary-yellow" />
              <a
                href="https://www.ethiotrustasset.com"
                target="_blank"
                className="hover:underline"
              >
                www.ethiotrustasset.com
              </a>
            </p>
          </div>

          <p className="text-sm text-slate-500 mt-2">
            Monday to Friday, 9am to 5pm
          </p>
          <div className="mt-4 aspect-video w-full overflow-hidden rounded-lg">
            <iframe
              src="https://www.google.com/maps?q=8.992833,38.775417&hl=en&z=16&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
