// Hot Spring Types
export interface HotSpring {
  id: string
  name: string
  slug: string | null
  latitude: number
  longitude: number
  elevation_m: number | null
  description: string | null
  state: string | null
  access_notes: string | null
  permit_required: boolean | null
  drive_distance_km: number | null
  hike_distance_km: number | null
  water_temperature_c: number | null
  last_verified_at: string | null
  created_at: string | null
  updated_at: string | null
  hero_image_url: string | null
}

// User Profile Types
export interface UserProfile {
  user_id: string
  display_name: string | null
  avatar_url: string | null
  bio: string | null
  reputation: number
  created_at: string
  updated_at: string | null
}

// Review Types
export interface SpringReview {
  id: string
  spring_id: string
  user_id: string
  rating: number
  body: string
  visit_date: string | null
  status: string
  flagged_reason: string | null
  created_at: string
  updated_at: string | null
  author?: UserProfile
  photos?: ReviewPhoto[]
}

export interface ReviewPhoto {
  id: string
  storage_path: string
  created_at: string
  publicURL?: string
}

// Favorite and Visited Types
export interface UserFavorite {
  user_id: string
  spring_id: string
  created_at: string
}

export interface VisitedSpring {
  user_id: string
  spring_id: string
  visited_at: string | null
  notes: string | null
  created_at: string
}

// Temperature Category
export type TemperatureCategory = 'cold' | 'warm' | 'hot' | 'very-hot' | 'boiling'

export function getTemperatureCategory(tempC: number | null): TemperatureCategory {
  if (!tempC) return 'warm'
  if (tempC < 20) return 'cold'
  if (tempC < 35) return 'warm'
  if (tempC < 50) return 'hot'
  if (tempC < 80) return 'very-hot'
  return 'boiling'
}

export function formatTemperature(tempC: number, unit: 'C' | 'F' = 'F'): string {
  if (unit === 'F') {
    const tempF = (tempC * 9) / 5 + 32
    return `${Math.round(tempF)}°F`
  }
  return `${Math.round(tempC)}°C`
}

