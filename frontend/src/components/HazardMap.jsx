import { CircleMarker, MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { CATEGORY } from "../constants/hazard";
import styles from "./HazardMap.module.css";

export default function HazardMap({ center, hazards, selectedId, onSelect }) {
  return (
    <MapContainer center={center} zoom={16} className={styles.map}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {hazards.map((h) => (
        <CircleMarker
          key={h.id}
          center={[h.latitude, h.longitude]}
          radius={h.id === selectedId ? 16 : 12}
          eventHandlers={{ click: () => onSelect(h.id) }}
          pathOptions={{
            color: "#ffffff",
            weight: 2,
            fillColor: CATEGORY[h.category].color,
            fillOpacity: 0.9,
          }}
        />
      ))}
    </MapContainer>
  );
}
