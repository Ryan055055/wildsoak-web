import Link from 'next/link'
import Image from 'next/image'
import type { HotSpring } from '@/types'
import { getTemperatureCategory, formatTemperature } from '@/types'

interface SpringCardProps {
  spring: HotSpring
}

const tempColors: Record<string, string> = {
  cold: 'from-blue-400 to-blue-600',
  warm: 'from-green-400 to-green-600',
  hot: 'from-orange-400 to-orange-600',
  'very-hot': 'from-red-400 to-red-600',
  boiling: 'from-purple-400 to-purple-600',
}

const tempIcons: Record<string, string> = {
  cold: '❄️',
  warm: '🌊',
  hot: '🔥',
  'very-hot': '🌋',
  boiling: '💥',
}

export function SpringCard({ spring }: SpringCardProps) {
  const tempCategory = getTemperatureCategory(spring.water_temperature_c)
  const gradientClass = tempColors[tempCategory] || tempColors.warm
  const icon = tempIcons[tempCategory] || tempIcons.warm

  return (
    <Link href={`/springs/${spring.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
        {/* Hero Image or Gradient */}
        <div className={`h-32 bg-gradient-to-br ${gradientClass} relative flex items-center justify-center`}>
          {spring.hero_image_url ? (
            <Image
              src={spring.hero_image_url}
              alt={spring.name}
              fill
              className="object-cover"
            />
          ) : (
            <span className="text-6xl opacity-50">{icon}</span>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-900 mb-1 line-clamp-2">
            {spring.name}
          </h3>
          {spring.state && (
            <p className="text-sm text-gray-600 mb-2">{spring.state}</p>
          )}
          {spring.water_temperature_c && (
            <div className="flex items-center gap-1 text-sm font-medium text-gray-700">
              <span>{icon}</span>
              <span>{formatTemperature(spring.water_temperature_c)}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}

