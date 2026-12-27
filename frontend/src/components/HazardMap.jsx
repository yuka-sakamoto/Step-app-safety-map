import { CircleMarker, MapContainer, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { CATEGORY, SEVERITY_LEVEL } from "../constants/hazard";
import styles from "./HazardMap.module.css";

export default function HazardMap({ center, hazards }) {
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
          radius={12}
          pathOptions={{
            color: "#ffffff",
            weight: 2,
            fillColor: CATEGORY[h.category].color,
            fillOpacity: 0.9,
          }}
        >
          <Popup>
            <strong>{h.title}</strong>
            <br />
            {CATEGORY[h.category].label} / 危険度: {SEVERITY_LEVEL[h.severity]}
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
