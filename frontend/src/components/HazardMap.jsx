import {
  CircleMarker,
  MapContainer,
  TileLayer,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { CATEGORY } from "../constants/hazard";
import styles from "./HazardMap.module.css";

function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: (e) => onMapClick?.(e.latlng.lat, e.latlng.lng),
  });
  return null;
}

export default function HazardMap({
  center,
  hazards,
  selectedId,
  onSelect,
  onMapClick,
  pickedPosition,
}) {
  return (
    <MapContainer center={center} zoom={16} className={styles.map}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapClickHandler onMapClick={onMapClick} />
      {hazards.map((h) => (
        <CircleMarker
          key={h.id}
          center={[h.latitude, h.longitude]}
          radius={h.id === selectedId ? 16 : 12}
          eventHandlers={{ click: () => onSelect?.(h.id) }}
          pathOptions={{
            color: "#ffffff",
            weight: 2,
            fillColor: CATEGORY[h.category].color,
            fillOpacity: 0.9,
            bubblingMouseEvents: false,
          }}
        />
      ))}
      {pickedPosition && (
        <CircleMarker
          center={pickedPosition}
          radius={12}
          pathOptions={{
            color: "#7b5cd6",
            weight: 3,
            dashArray: "4",
            fillColor: "#ffffff",
            fillOpacity: 0.6,
          }}
        />
      )}
    </MapContainer>
  );
}
