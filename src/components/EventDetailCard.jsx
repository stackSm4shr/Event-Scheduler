import { useLoaderData } from "react-router";
import { FormatTime, FormatDate } from "../util";
import Map from "./Map";

export function EventDetailCard() {
  const { event } = useLoaderData();
  const AddressArray = event.location.split(",");
  const DescriptionURLArray = event.description.split("*");
  return (
    <div className="card border border-gray-600 lg:card-side bg-base-100 shadow-sm">
      <figure>
        <img src={DescriptionURLArray[1]} alt="Event-Image" className="w-md" />
      </figure>
      <div className="card-body min-w-md">
        <h2 className="card-title">{event.title}</h2>
        <div>
          <p>Date: {FormatDate(event.date)}</p>
          <p>Time: {FormatTime(event.date)}</p>
          <p>City: {AddressArray[1]}</p>
          <p>Street: {AddressArray[0]}</p>
          <p>Postcode: {AddressArray[2]}</p>
          <p>Country: {AddressArray[3]}</p>
        </div>
        <p>{DescriptionURLArray[0]}</p>
          <Map />
      </div>
    </div>
  );
}

export default EventDetailCard;
