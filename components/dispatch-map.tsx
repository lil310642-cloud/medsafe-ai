'use client'

import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useEffect, useMemo } from 'react'
import { Circle, MapContainer, Marker, Polyline, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import { CITY_CENTER } from '@/lib/data'
import { useStore } from '@/lib/store'
import type { Ambulance, LatLng } from '@/lib/types'

const hospitalIcon = (best: boolean) =>
  L.divIcon({
    className: '',
    html: `<div class="map-pin map-hospital ${best ? 'is-best' : ''}">H</div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  })

const ambulanceIcon = (a: Ambulance) =>
  L.divIcon({
    className: '',
    html: `<div class="map-pin map-ambulance is-${a.status}">${a.type === 'NEONATAL' ? 'N' : a.type[0]}</div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  })

const patientIcon = L.divIcon({
  className: '',
  html: '<div class="map-patient"><span></span></div>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
})

function ClickToPlace() {
  const { dispatch } = useStore()
  useMapEvents({ click: (e) => dispatch({ type: 'SET_PATIENT', location: { lat: e.latlng.lat, lng: e.latlng.lng } }) })
  return null
}

function FitToIncident({ id, points }: { id: string | null; points: LatLng[] }) {
  const map = useMap()
  useEffect(() => {
    if (!id || points.length < 2) return
    map.fitBounds(L.latLngBounds(points.map((p) => [p.lat, p.lng])), { padding: [40, 40], maxZoom: 14 })
    // Refit only when a different incident is selected, not on every animation frame.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, map])
  return null
}

export default function DispatchMap() {
  const { state } = useStore()
  const selected = state.incidents.find((i) => i.id === state.selectedId) ?? null
  const bestHospitalId = selected?.hospitalId

  const fitPoints = useMemo(
    () => (selected ? selected.legs.flatMap((l) => [l.path[0], l.path[l.path.length - 1]]) : []),
    [selected],
  )

  return (
    <MapContainer
      center={[CITY_CENTER.lat, CITY_CENTER.lng]}
      zoom={11}
      className="h-full w-full"
      zoomControl={false}
      attributionControl
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"

      />
      <ClickToPlace />
      <FitToIncident id={state.selectedId} points={fitPoints} />

      {state.zones.map((z) => (
        <Circle
          key={z.id}
          center={[z.center.lat, z.center.lng]}
          radius={z.radiusKm * 1000}
          pathOptions={{
            color: z.kind === 'blockage' ? 'var(--color-primary)' : 'var(--color-accent)',
            fillOpacity: z.kind === 'blockage' ? 0.35 : 0.12,
            weight: 1,
            dashArray: z.kind === 'congestion' ? '4 4' : undefined,
          }}
        >
          <Popup>
            {z.name} · {z.kind === 'blockage' ? 'blocked' : `${z.factor}x slower`}
          </Popup>
        </Circle>
      ))}

      {state.incidents
        .filter((i) => i.status !== 'completed')
        .map((inc) =>
          inc.legs.slice(inc.legIndex).map((leg, idx) => (
            <Polyline
              key={`${inc.id}-${leg.kind}-${inc.reroutes}`}
              positions={leg.path.map((p) => [p.lat, p.lng])}
              pathOptions={{
                color: leg.kind === 'to-patient' ? 'var(--color-primary)' : 'var(--color-foreground)',
                weight: inc.id === state.selectedId ? 5 : 3,
                opacity: inc.id === state.selectedId ? (idx === 0 ? 0.95 : 0.6) : 0.35,
                dashArray: leg.kind === 'to-hospital' ? '6 8' : undefined,
              }}
            />
          )),
        )}

      {state.hospitals.map((h) => (
        <Marker key={h.id} position={[h.location.lat, h.location.lng]} icon={hospitalIcon(h.id === bestHospitalId)}>
          <Popup>
            <strong>{h.name}</strong>
            <br />
            ICU {h.icuBeds}/{h.totalIcu} · Doctors {h.doctors} · Blood bank {h.bloodBank ? 'yes' : 'no'}
            <br />
            {h.specialties.join(', ')}
          </Popup>
        </Marker>
      ))}

      {state.ambulances.map((a) => (
        <Marker key={a.id} position={[a.location.lat, a.location.lng]} icon={ambulanceIcon(a)} zIndexOffset={500}>
          <Popup>
            {a.callSign} · {a.type} · {a.status}
          </Popup>
        </Marker>
      ))}

      {state.incidents
        .filter((i) => i.status === 'en-route')
        .map((i) => (
          <Marker key={i.id} position={[i.location.lat, i.location.lng]} icon={patientIcon} />
        ))}

      <Marker position={[state.patient.lat, state.patient.lng]} icon={patientIcon} zIndexOffset={1000}>
        <Popup>New emergency location</Popup>
      </Marker>
    </MapContainer>
  )
}
