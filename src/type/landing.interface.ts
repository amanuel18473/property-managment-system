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
