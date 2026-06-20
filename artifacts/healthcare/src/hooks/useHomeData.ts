import { useQuery, keepPreviousData } from "@tanstack/react-query";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export interface HomeData {
  stats: {
    totalPatients: number;
    totalDoctors: number;
    yearsOfExperience: number;
    satisfactionRate: number;
    totalAppointments: number;
  };
  featuredArticles: Array<{
    id: number; title: string; summary: string; content: string;
    category: string; imageUrl: string; author: string;
    publishedAt: string; featured: boolean; readingMinutes: number; tags: string[];
  }>;
  services: Array<{
    id: number; name: string; description: string; icon: string;
    duration: number; category: string; isPremium: boolean;
  }>;
  doctors: Array<{
    id: number; name: string; specialty: string; bio: string;
    imageUrl: string; yearsExperience: number; rating: number;
    qualifications: string[]; availableDays: string[];
  }>;
  testimonials: Array<{
    id: number; patientName: string; age: number; rating: number;
    comment: string; condition: string; date: string; avatarUrl: string | null;
  }>;
}

async function fetchHomeData(): Promise<HomeData> {
  const res = await fetch(`${BASE}/api/home-data`);
  if (!res.ok) throw new Error("Failed to fetch home data");
  return res.json() as Promise<HomeData>;
}

export function useHomeData() {
  return useQuery<HomeData>({
    queryKey: ["home-data"],
    queryFn: fetchHomeData,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    placeholderData: keepPreviousData,
  });
}
