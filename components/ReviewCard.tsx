import Link from 'next/link'
import type { SpringReview } from '@/types'
import { formatDistanceToNow } from 'date-fns'

interface ReviewCardProps {
  review: SpringReview
}

export function ReviewCard({ review }: ReviewCardProps) {
  const authorName = review.author?.display_name || 'Anonymous User'

  return (
    <Link href={`/springs/${review.spring_id}`}>
      <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`text-lg ${
                    i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-sm text-gray-500">
              {formatDistanceToNow(new Date(review.created_at), { addSuffix: true })}
            </span>
          </div>
        </div>
        <p className="text-gray-700 mb-2 line-clamp-3">{review.body}</p>
        <p className="text-sm text-gray-500">— {authorName}</p>
      </div>
    </Link>
  )
}

