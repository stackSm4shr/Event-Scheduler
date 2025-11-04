import axios from "axios";

export async function reverseGeocode(lat, lon) {
  const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;
  const { data } = await axios.get(url);
  return {
    data
  };
}

export default reverseGeocode;
