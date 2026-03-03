import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { AQIRoute } from '../types';

// Fix for default marker icons in Leaflet with React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface AQIMapProps {
  route: AQIRoute;
}

function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  map.setView(center, map.getZoom());
  return null;
}

export const AQIMap: React.FC<AQIMapProps> = ({ route }) => {
  const polyline = route.steps.map(step => [step.lat, step.lng] as [number, number]);
  const center: [number, number] = [route.center.lat, route.center.lng];

  return (
    <div className="h-[400px] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-inner">
      <MapContainer 
        center={center} 
        zoom={13} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ChangeView center={center} />
        
        {route.steps.map((step, idx) => (
          <Marker key={idx} position={[step.lat, step.lng]}>
            <Popup>
              <div className="p-1">
                <p className="font-bold text-sm mb-1">{step.instruction}</p>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    step.aqi <= 50 ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    AQI: {step.aqi}
                  </span>
                  <span className="text-xs text-slate-500">{step.distance}</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        <Polyline 
          positions={polyline} 
          pathOptions={{ 
            color: route.avgAqi <= 100 ? '#10b981' : '#f59e0b',
            weight: 5,
            opacity: 0.7
          }} 
        />
      </MapContainer>
    </div>
  );
};
