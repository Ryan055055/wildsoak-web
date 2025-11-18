'use client'

import { useQuery } from 'react-query'
import { useParams } from 'next/navigation'
import { fetchSpringById, fetchSpringReviews, toggleFavorite, toggleVisited, fetchUserFavorites, fetchVisitedSprings } from '@/lib/api'
import { useAuth } from '@/contexts/AuthContext'
import { formatTemperature, getTemperatureCategory } from '@/types'
import Image from 'next/image'
import toast from 'react-hot-toast'
import Link from 'next/link'
import { useQueryClient } from 'react-query'

export default function SpringDetailPage() {
  const params = useParams()
  const springId = params.id as string
  const { user } = useAuth()
  const queryClient = useQueryClient()

  const { data: spring } = useQuery(['spring', springId], () => fetchSpringById(springId))
  const { data: reviews = [] } = useQuery(['reviews', springId], () => fetchSpringReviews(springId))
  const { data: favorites = [] } = useQuery(
    ['user-favorites', user?.id],
    () => {
      if (!user) return []
      return fetchUserFavorites(user.id)
    },
    { enabled: !!user }
  )
  const { data: visited = [] } = useQuery(
    ['user-visited', user?.id],
    () => {
      if (!user) return []
      return fetchVisitedSprings(user.id)
    },
    { enabled: !!user }
  )

  const isFavorite = favorites.some((f) => f.id === springId)
  const isVisited = visited.some((v) => v.id === springId)

  const handleToggleFavorite = async () => {
    if (!user) {
      toast.error('Please sign in to favorite springs')
      return
    }
    try {
      await toggleFavorite(user.id, springId, !isFavorite)
      await queryClient.invalidateQueries(['user-favorites', user.id])
      toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites')
    } catch (error) {
      toast.error('Failed to update favorite')
    }
  }

  const handleToggleVisited = async () => {
    if (!user) {
      toast.error('Please sign in to mark springs as visited')
      return
    }
    try {
      await toggleVisited(user.id, springId, !isVisited)
      await queryClient.invalidateQueries(['user-visited', user.id])
      toast.success(isVisited ? 'Removed from visited' : 'Marked as visited')
    } catch (error) {
      toast.error('Failed to update visited status')
    }
  }

  if (!spring) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading spring details...</p>
        </div>
      </div>
    )
  }

  const tempCategory = getTemperatureCategory(spring.water_temperature_c)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Image */}
      <div className="relative h-64 md:h-96 w-full">
        {spring.hero_image_url ? (
          <Image
            src={spring.hero_image_url}
            alt={spring.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600" />
        )}
        <div className="absolute inset-0 bg-black/40 flex items-end">
          <div className="p-6 text-white">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{spring.name}</h1>
            {spring.state && <p className="text-lg text-white/90">{spring.state}</p>}
            {spring.water_temperature_c && (
              <div className="mt-2 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <span className="text-xl">
                  {tempCategory === 'cold' ? '❄️' : tempCategory === 'warm' ? '🌊' : tempCategory === 'hot' ? '🔥' : tempCategory === 'very-hot' ? '🌋' : '💥'}
                </span>
                <span className="font-semibold">
                  {formatTemperature(spring.water_temperature_c)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Action Buttons */}
        {user && (
          <div className="flex gap-4 mb-6">
            <button
              onClick={handleToggleFavorite}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isFavorite
                  ? 'bg-pink-100 text-pink-700 hover:bg-pink-200'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span>{isFavorite ? '❤️' : '🤍'}</span>
              {isFavorite ? 'Favorited' : 'Favorite'}
            </button>
            <button
              onClick={handleToggleVisited}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isVisited
                  ? 'bg-green-100 text-green-700 hover:bg-green-200'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span>{isVisited ? '✓' : '○'}</span>
              {isVisited ? 'Visited' : 'Mark Visited'}
            </button>
            <Link
              href={`/springs/${springId}/review`}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              Write Review
            </Link>
          </div>
        )}

        {/* Description */}
        {spring.description && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">About</h2>
            <p className="text-gray-700 whitespace-pre-line">{spring.description}</p>
          </div>
        )}

        {/* Details */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {spring.elevation_m && (
              <div>
                <span className="text-gray-600">Elevation:</span>
                <span className="ml-2 font-medium">{spring.elevation_m}m</span>
              </div>
            )}
            {spring.drive_distance_km && (
              <div>
                <span className="text-gray-600">Drive Distance:</span>
                <span className="ml-2 font-medium">{spring.drive_distance_km}km</span>
              </div>
            )}
            {spring.hike_distance_km && (
              <div>
                <span className="text-gray-600">Hike Distance:</span>
                <span className="ml-2 font-medium">{spring.hike_distance_km}km</span>
              </div>
            )}
            {spring.permit_required && (
              <div>
                <span className="text-gray-600">Permit Required:</span>
                <span className="ml-2 font-medium">Yes</span>
              </div>
            )}
          </div>
          {spring.access_notes && (
            <div className="mt-4 pt-4 border-t">
              <span className="text-gray-600">Access Notes:</span>
              <p className="mt-2 text-gray-700">{spring.access_notes}</p>
            </div>
          )}
        </div>

        {/* Reviews */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">
            Reviews ({reviews.length})
          </h2>
          {reviews.length === 0 ? (
            <p className="text-gray-600">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border-b pb-4 last:border-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span
                            key={i}
                            className={`text-sm ${
                              i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">
                        {review.author?.display_name || 'Anonymous'}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-2">{review.body}</p>
                  {review.visit_date && (
                    <p className="text-xs text-gray-500">
                      Visited: {new Date(review.visit_date).toLocaleDateString()}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

