import axios from "axios";

async function AddressToCoordinates({ street, city, country, postalcode }) {
  const url = `https://nominatim.openstreetmap.org/search?street=${street}&city=${city}&country=${country}&postalcode=${postalcode}&accept-language=en&format=jsonv2`;
  const { data } = await axios.get(url);
  if (!data?.length) throw new Error("No results found");

  return {
    latitude: parseFloat(data[0].lat),
    longitude: parseFloat(data[0].lon),
  };
}

export default AddressToCoordinates;
