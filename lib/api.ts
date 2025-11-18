import { supabase } from './supabase'
import type { HotSpring, SpringReview, UserProfile, UserFavorite, VisitedSpring } from '@/types'

// Hot Springs API
export async function fetchSprings(filters?: {
  minTemp?: number
  maxTemp?: number
  state?: string
}) {
  let query = supabase
    .from('hot_springs')
    .select('*')
    .order('name')

  if (filters?.minTemp) {
    query = query.gte('water_temperature_c', filters.minTemp)
  }
  if (filters?.maxTemp) {
    query = query.lte('water_temperature_c', filters.maxTemp)
  }
  if (filters?.state) {
    query = query.eq('state', filters.state)
  }

  const { data, error } = await query
  if (error) throw error
  return data as HotSpring[]
}

export async function fetchSpringById(id: string): Promise<HotSpring | null> {
  const { data, error } = await supabase
    .from('hot_springs')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data as HotSpring
}

export async function fetchNearbySprings(
  latitude: number,
  longitude: number,
  limit: number = 20
): Promise<HotSpring[]> {
  const { data, error } = await supabase.rpc('get_nearby_springs', {
    lat: latitude,
    lng: longitude,
    max_distance: 100000, // 100km
    limit_count: limit,
  })

  if (error) {
    // Fallback to simple distance calculation if RPC doesn't exist
    const allSprings = await fetchSprings()
    return allSprings
      .map((spring) => ({
        ...spring,
        distance: calculateDistance(
          latitude,
          longitude,
          spring.latitude,
          spring.longitude
        ),
      }))
      .sort((a: any, b: any) => (a.distance || 0) - (b.distance || 0))
      .slice(0, limit)
  }

  return (data || []) as HotSpring[]
}

export async function fetchTopSprings(limit: number = 20): Promise<HotSpring[]> {
  const { data, error } = await supabase
    .from('hot_springs')
    .select('*')
    .not('water_temperature_c', 'is', null)
    .order('water_temperature_c', { ascending: false })
    .limit(limit)

  if (error) throw error
  return data as HotSpring[]
}

// Reviews API
export async function fetchSpringReviews(springId: string): Promise<SpringReview[]> {
  const { data, error } = await supabase
    .from('spring_reviews')
    .select(`
      *,
      author:user_profiles!spring_reviews_user_id_fkey(*)
    `)
    .eq('spring_id', springId)
    .eq('status', 'approved')
    .order('created_at', { ascending: false })

  if (error) throw error

  // Fetch photos for each review
  const reviewsWithPhotos = await Promise.all(
    (data || []).map(async (review: any) => {
      const { data: photos } = await supabase
        .from('review_photos')
        .select('*')
        .eq('review_id', review.id)
        .order('created_at')

      return {
        ...review,
        author: review.author as UserProfile,
        photos: (photos || []).map((photo: any) => ({
          ...photo,
          publicURL: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/review-photos/${photo.storage_path}`,
        })),
      } as SpringReview
    })
  )

  return reviewsWithPhotos
}

export async function fetchRecentReviews(limit: number = 5): Promise<SpringReview[]> {
  const { data, error } = await supabase
    .from('spring_reviews')
    .select(`
      *,
      author:user_profiles!spring_reviews_user_id_fkey(*)
    `)
    .eq('status', 'approved')
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) throw error
  return (data || []) as SpringReview[]
}

export async function fetchUserReviews(userId: string): Promise<SpringReview[]> {
  const { data, error } = await supabase
    .from('spring_reviews')
    .select(`
      *,
      author:user_profiles!spring_reviews_user_id_fkey(*)
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return (data || []) as SpringReview[]
}

// Favorites API
export async function fetchUserFavorites(userId: string): Promise<HotSpring[]> {
  const { data, error } = await supabase
    .from('user_favorites')
    .select(`
      spring_id,
      hot_springs(*)
    `)
    .eq('user_id', userId)

  if (error) throw error
  return (data || []).map((item: any) => item.hot_springs).filter(Boolean) as HotSpring[]
}

export async function toggleFavorite(
  userId: string,
  springId: string,
  isFavorite: boolean
): Promise<void> {
  if (isFavorite) {
    const { error } = await supabase
      .from('user_favorites')
      .insert({ user_id: userId, spring_id: springId })
    if (error) throw error
  } else {
    const { error } = await supabase
      .from('user_favorites')
      .delete()
      .eq('user_id', userId)
      .eq('spring_id', springId)
    if (error) throw error
  }
}

// Visited Springs API
export async function fetchVisitedSprings(userId: string): Promise<HotSpring[]> {
  const { data, error } = await supabase
    .from('user_visited_springs')
    .select(`
      spring_id,
      hot_springs(*)
    `)
    .eq('user_id', userId)

  if (error) throw error
  return (data || []).map((item: any) => item.hot_springs).filter(Boolean) as HotSpring[]
}

export async function toggleVisited(
  userId: string,
  springId: string,
  isVisited: boolean
): Promise<void> {
  if (isVisited) {
    const { error } = await supabase
      .from('user_visited_springs')
      .insert({ user_id: userId, spring_id: springId })
    if (error) throw error
  } else {
    const { error } = await supabase
      .from('user_visited_springs')
      .delete()
      .eq('user_id', userId)
      .eq('spring_id', springId)
    if (error) throw error
  }
}

// User Profile API
export async function fetchUserProfile(userId: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null // Not found
    throw error
  }
  return data as UserProfile
}

export async function updateUserProfile(
  userId: string,
  updates: Partial<Pick<UserProfile, 'display_name' | 'bio'>>
): Promise<UserProfile> {
  const { data, error } = await supabase
    .from('user_profiles')
    .upsert({
      user_id: userId,
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .select()
    .single()

  if (error) throw error
  return data as UserProfile
}

// Helper function for distance calculation
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371 // Radius of the Earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}
