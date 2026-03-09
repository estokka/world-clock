import React, { useEffect, useRef, useState } from 'react'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'

// Modern MapLibre GL-based world map with city markers
export default function Globe({ city, size = 420, spinKey }) {
  const mapContainer = useRef(null)
  const map = useRef(null)
  const marker = useRef(null)
  const [mapReady, setMapReady] = useState(false)

  // Initialize map once
  useEffect(() => {
    if (!mapContainer.current || map.current) return

    // Use a free, reliable raster tile style
    const styleUrl = 'https://demotiles.maplibre.org/style.json'

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: styleUrl,
      center: [0, 20],
      zoom: 2,
      pitch: 0,
      bearing: 0,
      attributionControl: true,
      logoPosition: 'bottom-left'
    })

    // Add zoom controls
    map.current.addControl(new maplibregl.NavigationControl(), 'top-right')

    // Prevent rotation/pitch
    map.current.dragRotate.disable()
    map.current.touchPitch.disable()

    map.current.on('load', () => {
      setMapReady(true)
    })

    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [])

  // Update marker when city changes
  useEffect(() => {
    if (!map.current || !mapReady || !city) return

    // Remove old marker
    if (marker.current) {
      marker.current.remove()
    }

    // Create custom marker element
    const markerEl = document.createElement('div')
    markerEl.style.width = '24px'
    markerEl.style.height = '24px'
    markerEl.style.borderRadius = '50%'
    markerEl.style.background = 'crimson'
    markerEl.style.border = '3px solid white'
    markerEl.style.boxShadow = '0 0 12px rgba(220, 38, 38, 0.6), 0 0 4px rgba(0, 0, 0, 0.3)'
    markerEl.style.cursor = 'pointer'

    const popup = new maplibregl.Popup({ offset: 25 })
      .setHTML(`<div style="font-size: 14px; color: #0f172a;"><b>${city.name}</b><br><span style="font-size: 12px; color: #64748b;">${city.timezone}</span></div>`)

    marker.current = new maplibregl.Marker({ element: markerEl })
      .setLngLat([city.lon, city.lat])
      .setPopup(popup)
      .addTo(map.current)

    // Smooth animation to city
    map.current.flyTo({
      center: [city.lon, city.lat],
      zoom: 4,
      duration: 2200,
      essential: true
    })
  }, [city, mapReady])

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <div
        ref={mapContainer}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 8px 30px rgba(2,6,23,0.12)'
        }}
      />
      
      {/* Attribution overlay for better visibility */}
      <div
        style={{
          position: 'absolute',
          bottom: '10px',
          left: '10px',
          fontSize: '10px',
          color: '#666',
          background: 'rgba(255,255,255,0.8)',
          padding: '4px 6px',
          borderRadius: '4px',
          pointerEvents: 'none'
        }}
      >
        © OpenStreetMap contributors
      </div>
    </div>
  )
}
