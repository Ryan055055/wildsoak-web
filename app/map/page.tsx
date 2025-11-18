'use client'

import { useEffect, useState, useCallback } from 'react'
import { useQuery } from 'react-query'
import Map, { Marker, Popup } from 'react-map-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { fetchSprings } from '@/lib/api'
import type { HotSpring } from '@/types'
import Link from 'next/link'
import { formatTemperature, getTemperatureCategory } from '@/types'

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || ''

export default function MapPage() {
  if (!MAPBOX_TOKEN) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Mapbox Token Required</h1>
          <p className="text-gray-600 mb-4">
            Please add your Mapbox token to <code className="bg-gray-100 px-2 py-1 rounded">.env.local</code>
          </p>
          <p className="text-sm text-gray-500">
            Get your token from: <a href="https://account.mapbox.com/" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://account.mapbox.com/</a>
          </p>
        </div>
      </div>
    )
  }
  const [viewState, setViewState] = useState({
    longitude: -98.5795,
    latitude: 39.8283,
    zoom: 4,
  })
  const [selectedSpring, setSelectedSpring] = useState<HotSpring | null>(null)

  const { data: springs = [] } = useQuery('all-springs', fetchSprings)

  const getMarkerColor = (tempC: number | null) => {
    const category = getTemperatureCategory(tempC)
    const colors: Record<string, string> = {
      cold: '#3b82f6',
      warm: '#10b981',
      hot: '#f97316',
      'very-hot': '#ef4444',
      boiling: '#a855f7',
    }
    return colors[category] || colors.warm
  }

  return (
    <div className="h-screen w-screen relative">
      <Map
        {...viewState}
        onMove={(evt) => setViewState(evt.viewState)}
        mapboxAccessToken={MAPBOX_TOKEN}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/light-v11"
      >
        {springs.map((spring) => (
          <Marker
            key={spring.id}
            longitude={spring.longitude}
            latitude={spring.latitude}
            anchor="bottom"
            onClick={(e) => {
              e.originalEvent.stopPropagation()
              setSelectedSpring(spring)
            }}
          >
            <div
              className="w-6 h-6 rounded-full border-2 border-white shadow-lg cursor-pointer"
              style={{ backgroundColor: getMarkerColor(spring.water_temperature_c) }}
            />
          </Marker>
        ))}

        {selectedSpring && (
          <Popup
            longitude={selectedSpring.longitude}
            latitude={selectedSpring.latitude}
            anchor="bottom"
            onClose={() => setSelectedSpring(null)}
            closeButton={true}
            closeOnClick={false}
          >
            <div className="p-2 min-w-[200px]">
              <Link
                href={`/springs/${selectedSpring.id}`}
                className="font-semibold text-blue-600 hover:text-blue-700"
              >
                {selectedSpring.name}
              </Link>
              {selectedSpring.state && (
                <p className="text-sm text-gray-600">{selectedSpring.state}</p>
              )}
              {selectedSpring.water_temperature_c && (
                <p className="text-sm text-gray-700 mt-1">
                  {formatTemperature(selectedSpring.water_temperature_c)}
                </p>
              )}
            </div>
          </Popup>
        )}
      </Map>
    </div>
  )
}

