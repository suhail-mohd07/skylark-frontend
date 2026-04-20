const dronePath = {
  id: "drone-1",

  path: [
    { name: "Gate 3", coords: [12.9718, 77.5948] },
    { name: "Block C", coords: [12.9720, 77.5952] },
    { name: "Storage Yard", coords: [12.9722, 77.5955] },
  ],

  startTime: "03:00 AM",
  endTime: "03:20 AM",

  purpose: "Routine patrol",
  status: "completed",

  observations: [
    "No visible breach near fence",
    "Vehicle not present during patrol",
  ],
};

export default dronePath;