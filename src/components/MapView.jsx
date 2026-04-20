import { MapContainer, TileLayer } from "react-leaflet";
import EventMarkers from "./EventMarkers";
import DronePath from "./DronePath";

const MapView = ({ setSelectedEvent }) => {
    return (
    <MapContainer
      center={[12.9716, 77.5946]}
      zoom={15}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        attribution="© OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <EventMarkers setSelectedEvent={setSelectedEvent} />
      <DronePath />
    </MapContainer>
  );
};

export default MapView;