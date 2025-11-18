'use client'

import { useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import { fetchNearbySprings, fetchTopSprings, fetchRecentReviews } from '@/lib/api'
import { SpringCard } from '@/components/SpringCard'
import { ReviewCard } from '@/components/ReviewCard'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

export default function HomePage() {
  const { user, profile } = useAuth()
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        () => {
          // Default to Oregon if location denied
          setUserLocation({ lat: 44.0, lng: -120.5 })
        }
      )
    } else {
      setUserLocation({ lat: 44.0, lng: -120.5 })
    }
  }, [])

  const { data: nearbySprings = [] } = useQuery(
    ['nearby-springs', userLocation],
    () => {
      if (!userLocation) return []
      return fetchNearbySprings(userLocation.lat, userLocation.lng, 20)
    },
    { enabled: !!userLocation }
  )

  const { data: topSprings = [] } = useQuery('top-springs', () => fetchTopSprings(20))

  const { data: recentReviews = [] } = useQuery('recent-reviews', () => fetchRecentReviews(5))

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {user && profile
              ? `Welcome back, ${profile.display_name || 'Explorer'}!`
              : 'Welcome to WildSoak'}
          </h1>
          <p className="text-xl text-blue-100">
            Explore primitive hot springs across the USA
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* Springs Near You */}
        {nearbySprings.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Springs Near You</h2>
              <Link
                href="/map"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {nearbySprings.slice(0, 8).map((spring) => (
                <SpringCard key={spring.id} spring={spring} />
              ))}
            </div>
          </section>
        )}

        {/* Top Springs in the U.S. */}
        {topSprings.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Top Springs in the U.S.</h2>
              <Link
                href="/map"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {topSprings.slice(0, 8).map((spring) => (
                <SpringCard key={spring.id} spring={spring} />
              ))}
            </div>
          </section>
        )}

        {/* Newest Reviews */}
        {recentReviews.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Newest Reviews</h2>
            <div className="space-y-4">
              {recentReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

