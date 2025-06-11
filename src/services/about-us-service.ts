import axiosInstance from "@/lib/axios-instance";

export interface WhoAreWeContent {
  title: string;
  description: string;
  imageUrl: string;
}

export interface StatsContent {
  stats: Array<{
    label: string;
    value: string;
    icon?: string;
  }>;
}

export interface ServiceContent {
  services: Array<{
    title: string;
    description: string;
    icon?: string;
  }>;
}

export interface PartnerContent {
  partners: Array<{
    name: string;
    logoUrl: string;
    website?: string;
  }>;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface HeaderContent {
  title: string;
  description: string;
}

export interface FaqContent {
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export interface AgentContent {
  agents: Array<{
    name: string;
    role: string;
    imageUrl: string;
    bio?: string;
  }>;
}

// Who Are We
export async function getWhoAreWeContent(): Promise<WhoAreWeContent> {
  const response = await axiosInstance.get("/about-us/who-are-we");
  return response.data;
}

export async function updateWhoAreWeContent(
  content: WhoAreWeContent
): Promise<WhoAreWeContent> {
  const response = await axiosInstance.put("/about-us/who-are-we", content);
  return response.data;
}

// Stats
export async function getStatsContent(): Promise<StatsContent> {
  const response = await axiosInstance.get("/about-us/stats");
  return response.data;
}

export async function updateStatsContent(
  content: StatsContent
): Promise<StatsContent> {
  const response = await axiosInstance.put("/about-us/stats", content);
  return response.data;
}

// Services
export async function getServicesContent(): Promise<ServiceContent> {
  const response = await axiosInstance.get("/about-us/services");
  return response.data;
}

export async function updateServicesContent(
  content: ServiceContent
): Promise<ServiceContent> {
  const response = await axiosInstance.put("/about-us/services", content);
  return response.data;
}

// Partners
export async function getPartnersContent(): Promise<PartnerContent> {
  const response = await axiosInstance.get("/about-us/partners");
  return response.data;
}

export async function updatePartnersContent(
  content: PartnerContent
): Promise<PartnerContent> {
  const response = await axiosInstance.put("/about-us/partners", content);
  return response.data;
}

// Hero
export async function getHeroContent(): Promise<HeroContent> {
  const response = await axiosInstance.get("/about-us/hero");
  return response.data;
}

export async function updateHeroContent(
  content: HeroContent
): Promise<HeroContent> {
  const response = await axiosInstance.put("/about-us/hero", content);
  return response.data;
}

// Header
export async function getHeaderContent(): Promise<HeaderContent> {
  const response = await axiosInstance.get("/about-us/header");
  return response.data;
}

export async function updateHeaderContent(
  content: HeaderContent
): Promise<HeaderContent> {
  const response = await axiosInstance.put("/about-us/header", content);
  return response.data;
}

// FAQs
export async function getFaqsContent(): Promise<FaqContent> {
  const response = await axiosInstance.get("/about-us/faqs");
  return response.data;
}

export async function updateFaqsContent(
  content: FaqContent
): Promise<FaqContent> {
  const response = await axiosInstance.put("/about-us/faqs", content);
  return response.data;
}

// Agents
export async function getAgentsContent(): Promise<AgentContent> {
  const response = await axiosInstance.get("/about-us/agents");
  return response.data;
}

export async function updateAgentsContent(
  content: AgentContent
): Promise<AgentContent> {
  const response = await axiosInstance.put("/about-us/agents", content);
  return response.data;
}
