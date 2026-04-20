import { Polyline, Popup } from "react-leaflet";
import dronePath from "../utils/dronePath";

const DronePath = () => {
  const positions = dronePath.path.map((p) => p.coords);

  return (
    <Polyline positions={positions} color="blue" weight={4}>
      <Popup>
        🚁 Drone Patrol <br />
        Start: {dronePath.startTime} <br />
        End: {dronePath.endTime} <br />
        Status: {dronePath.status}
      </Popup>
    </Polyline>
  );
};

export default DronePath;