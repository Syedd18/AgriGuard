import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import { ZoomIn, ZoomOut, Layers } from 'lucide-react';
import { db } from '../lib/supabaseClient';

// Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const sensorIcon = (color = '#3b82f6') =>
  L.divIcon({
    html: `<div style="width:28px;height:28px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.25);display:flex;align-items:center;justify-content:center;">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
        <circle cx="12" cy="12" r="3"/>
        <path d="M5.5 5.5a10 10 0 0 1 13 0"/>
        <path d="M18.5 18.5a10 10 0 0 1-13 0"/>
      </svg>
    </div>`,
    className: '',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });

const fieldIcon = (color = '#22c55e') =>
  L.divIcon({
    html: `<div style="width:14px;height:14px;border-radius:50%;background:${color};border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.3);"></div>`,
    className: '',
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });

// Real Farm Location: Punjab Agricultural Region, India
const farmCenter = [31.1471, 75.3412];

// Mock data
const mockZones = [
  { name: 'North Field', subtitle: 'Wheat - 80 acres', position: [31.1520, 75.3390], color: '#f59e0b' },
  { name: 'West Field', subtitle: 'Rice - 100 acres', position: [31.1440, 75.3340], color: '#22c55e' },
  { name: 'East Field', subtitle: 'Cotton - 65 acres', position: [31.1460, 75.3450], color: '#8b5cf6' },
  { name: 'South Field', subtitle: 'Barley - 75 acres', position: [31.1420, 75.3400], color: '#ec4899' },
];

const mockSensors = [
  { id: 'S-1', position: [31.1525, 75.3385], type: 'sensor' },
  { id: 'S-2', position: [31.1435, 75.3335], type: 'sensor' },
  { id: 'S-3', position: [31.1465, 75.3455], type: 'sensor' },
  { id: 'S-4', position: [31.1415, 75.3395], type: 'sensor' },
];

const mockFieldMarkers = [
  { id: 'Farmhouse', position: [31.1480, 75.3400] },
  { id: 'Water Tank 1', position: [31.1515, 75.3420] },
  { id: 'Water Tank 2', position: [31.1445, 75.3380] },
];

function ZoomControls() {
  const map = useMap();

  return (
    <div className="absolute top-4 left-4 z-[1000] flex flex-col gap-2">
      <button
        onClick={() => map.zoomIn()}
        className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200"
      >
        <ZoomIn size={18} className="text-gray-600" />
      </button>
      <button
        onClick={() => map.zoomOut()}
        className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200"
      >
        <ZoomOut size={18} className="text-gray-600" />
      </button>
      <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200">
        <Layers size={18} className="text-gray-600" />
      </button>
    </div>
  );
}

function MapContent({ setZoom, zones, sensors, fieldMarkers }) {
  const map = useMap();

  useEffect(() => {
    const handleZoom = () => {
      setZoom(map.getZoom());
    };
    map.on('zoom', handleZoom);
    return () => map.off('zoom', handleZoom);
  }, [map, setZoom]);

  return (
    <>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        opacity={0.5}
      />

      {/* Farm Center Marker */}
      <Marker position={farmCenter} icon={L.icon({
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
        iconSize: [30, 40],
        iconAnchor: [15, 40],
      })}>
        <Popup>
          <div className="text-sm font-semibold">Farm Center</div>
        </Popup>
      </Marker>

      {/* Zones/Fields */}
      {zones.map((zone) => (
        <div key={zone.name}>
          <Circle center={zone.position} radius={800} pathOptions={{ color: zone.color, weight: 2, fillOpacity: 0.1 }} />
          <Marker position={zone.position} icon={fieldIcon(zone.color)}>
            <Popup>
              <div>
                <div className="text-sm font-semibold">{zone.name}</div>
                <div className="text-xs text-gray-600">{zone.subtitle}</div>
              </div>
            </Popup>
          </Marker>
        </div>
      ))}

      {/* Sensors */}
      {sensors.map((sensor) => (
        <Marker key={sensor.id} position={sensor.position} icon={sensorIcon()}>
          <Popup>
            <div>
              <div className="text-sm font-semibold">{sensor.id}</div>
              <div className="text-xs text-gray-600">Environmental Sensor</div>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Field Points of Interest */}
      {fieldMarkers.map((marker) => (
        <Marker key={marker.id} position={marker.position}>
          <Popup>
            <div className="text-sm font-semibold">{marker.id}</div>
          </Popup>
        </Marker>
      ))}
    </>
  );
}

export default function MapView() {
  const [zoom, setZoom] = useState(13);
  const [zones, setZones] = useState(mockZones);
  const [sensors, setSensors] = useState(mockSensors);
  const [fieldMarkers, setFieldMarkers] = useState(mockFieldMarkers);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMapData = async () => {
      try {
        setLoading(true);

        // For demo mode, use mock zones
        // TODO: Implement real database queries when tables are created
        // const { data: fields } = await db.getFields(1);
        
        // Using hardcoded zones for now
        setZones(mockZones);
        setSensors(mockSensors);
        setFieldMarkers(mockFieldMarkers);
      } catch (error) {
        console.error('Error fetching map data:', error);
        // Keep mock data on error
        setZones(mockZones);
        setSensors(mockSensors);
        setFieldMarkers(mockFieldMarkers);
      } finally {
        setLoading(false);
      }
    };

    fetchMapData();
  }, []);

  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="animate-slideInLeft">
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Farm Map</h1>
        <p className="text-sm text-gray-500 mt-1">Real-time monitoring of fields and sensors {loading && '(Loading...)'}</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden h-[calc(100vh-200px)]">
        <MapContainer center={farmCenter} zoom={zoom} className="h-full w-full">
          <MapContent setZoom={setZoom} zones={zones} sensors={sensors} fieldMarkers={fieldMarkers} />
          <ZoomControls />
        </MapContainer>
      </div>
    </div>
  );
}
