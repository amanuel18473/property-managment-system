export interface LandingPageContent {
  title: string;
  description: string;
  image: LandingImage;
}

export interface LandingImage {
  url: string;
  alt?: string;
}

export interface LandingStats {
  label: string;
  value: string;
}

export interface LandingCTA {
  primary: string;
  secondary: string;
}

export const landingContentData: LandingPageContent[] = [
  {
    title: "Welcome to Trust Business Group",
    description:
      "We are a team of experienced professionals who are dedicated to providing the best possible service to our clients.",
    image: {
      url: "/images/landing-image2.png",
      alt: "Modern Apartment",
    },
  },
  {
    title: "Explore Prime Properties",
    description:
      "Browse a curated collection of modern, cozy, and luxurious listings tailored to your needs.",
    image: {
      url: "/images/landing-image.png",
      alt: "Luxury Villa",
    },
  },
  {
    title: "Your Perfect Home Awaits",
    description:
      "Find your dream home with intuitive search and expert support from Trust Business Group.",
    image: {
      url: "/images/landing-image.png",
      alt: "Cozy Townhouse",
    },
  },
];
