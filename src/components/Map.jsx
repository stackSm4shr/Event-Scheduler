import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLoaderData } from "react-router";

export function Map() {
  const { event } = useLoaderData();
  const position = [event.latitude, event.longitude];

  return (
    <div className="w-full h-64 relative">
      <MapContainer
        center={position}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>{event.title}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default Map;
