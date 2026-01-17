import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const goldMarkerSvg = `
<svg width="32" height="45" viewBox="0 0 32 45" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M16 0C7.163 0 0 7.163 0 16C0 24.837 16 45 16 45C16 45 32 24.837 32 16C32 7.163 24.837 0 16 0Z" fill="#C4A777"/>
  <path d="M16 0C7.163 0 0 7.163 0 16C0 24.837 16 45 16 45C16 45 32 24.837 32 16C32 7.163 24.837 0 16 0Z" fill="url(#gold-gradient)" fill-opacity="0.3"/>
  <circle cx="16" cy="16" r="8" fill="#1a1f2e"/>
  <circle cx="16" cy="16" r="5" fill="#C4A777"/>
  <defs>
    <linearGradient id="gold-gradient" x1="16" y1="0" x2="16" y2="45" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#E8D5B5"/>
      <stop offset="100%" stop-color="#A08556"/>
    </linearGradient>
  </defs>
</svg>
`;

const goldMarkerUrl = `data:image/svg+xml;base64,${btoa(goldMarkerSvg)}`;

const icon = L.icon({
  iconUrl: goldMarkerUrl,
  iconSize: [32, 45],
  iconAnchor: [16, 45],
  popupAnchor: [0, -45],
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  shadowSize: [41, 41],
  shadowAnchor: [12, 41]
});

interface LeafletMapProps {
  center?: [number, number];
  zoom?: number;
  height?: string;
}

export default function LeafletMap({
  center = [41.0404, 28.9883],
  zoom = 15,
  height = '400px'
}: LeafletMapProps) {
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (mapRef.current) {
      setTimeout(() => {
        mapRef.current?.invalidateSize();
      }, 100);
    }
  }, []);

  return (
    <div className="relative rounded-lg overflow-hidden" style={{ height }}>
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
        ref={(map) => {
          if (map) {
            mapRef.current = map;
          }
        }}
        className="leaflet-dark-map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <Marker position={center} icon={icon}>
          <Popup>
            <div className="text-center">
              <strong>BYZAS Chauffeur Driven</strong>
              <br />
              Elmadag District, Istanbul
            </div>
          </Popup>
        </Marker>
      </MapContainer>
      <style>{`
        .leaflet-dark-map {
          filter: grayscale(15%);
          background-color: #1a1f2e;
        }
        .leaflet-tile-pane {
          opacity: 1;
        }
        .leaflet-control-attribution {
          background: rgba(26, 31, 46, 0.9) !important;
          color: #9ca3af !important;
          font-size: 10px;
          padding: 2px 5px;
        }
        .leaflet-control-attribution a {
          color: #c4a777 !important;
        }
        .leaflet-popup-content-wrapper {
          background: #1a1f2e;
          color: #ffffff;
          border: 1px solid rgba(196, 167, 119, 0.4);
          border-radius: 8px;
          padding: 12px;
        }
        .leaflet-popup-tip {
          background: #1a1f2e;
          border: 1px solid rgba(196, 167, 119, 0.4);
        }
        .leaflet-popup-content strong {
          color: #c4a777;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
}
