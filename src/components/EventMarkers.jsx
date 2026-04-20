import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import events from "../utils/events";

// Custom icon colors
const getIcon = (severity) => {
  let color =
    severity === "high"
      ? "red"
      : severity === "medium"
        ? "orange"
        : "green";

  return new L.Icon({
    iconUrl: `https://maps.google.com/mapfiles/ms/icons/${color}-dot.png`,
    iconSize: [32, 32],
  });
};

const EventMarkers = ({ setSelectedEvent }) => {
  return (
    <>
      {events.map((event) => (
        <Marker
          key={event.id}
          position={event.coords}
          icon={getIcon(event.severity)}
        >
          <Popup>
            <strong>{event.type}</strong> <br />
            Location: {event.location} <br />
            Time: {event.time} <br />
            Severity: {event.severity} <br/>
            <button onClick={() => setSelectedEvent(event)}>
              🔍 Investigate
            </button>
          </Popup>
        </Marker>
      ))}
    </>
  );
};

export default EventMarkers;