import { useState } from "react";
import { CatchEventErrors } from "../util/CatchEventErrors";
import CreateEvent from "../util/CreateEvent";
import AddressToCoordinates from "../util/AddressToCoordinates";

export function EventForm() {
  const initialFormState = {
    title: "",
    description: "",
    url: "",
    date: "",
    time: "",
    location: "",
    street: "",
    city: "",
    country: "",
    postalcode: "",
    latitude: "",
    longitude: "",
  };

  const [eventInfo, setEventInfo] = useState(initialFormState);

  function handleChange(e) {
    setEventInfo({ ...eventInfo, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const isValid = CatchEventErrors(eventInfo);
    if (!isValid) return;
    combineDescriptionURL(eventInfo);
    inputToString(eventInfo);
    await AtoC(eventInfo);
    CreateEvent(eventInfo);
    setEventInfo(initialFormState);
  }

  return (
    <div className="relative flex flex-col justify-center h-screen overflow-hidden min-w-xl">
      <div className="w-full p-6 m-auto border bg-white rounded-md shadow-md ring-2 ring-gray-800/50 lg:max-w-xl">
        <h1 className="text-3xl font-semibold text-center text-gray-700">
          Create Event
        </h1>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              name="title"
              placeholder="Event Title"
              className="w-full input input-bordered"
              value={eventInfo.title}
              onChange={handleChange}
            />
          </div>
          <div>
            <textarea
              name="description"
              placeholder="Description"
              className="w-full textarea textarea-bordered"
              value={eventInfo.description}
              onChange={handleChange}
            />
          </div>
          <div>
            <input
              type="text"
              name="url"
              placeholder="Image URL"
              className="w-full input input-bordered"
              value={eventInfo.url}
              onChange={handleChange}
            />
          </div>
          <div>
            <input
              type="date"
              name="date"
              className="w-full input input-bordered"
              value={eventInfo.date}
              onChange={handleChange}
            />
          </div>
          <div>
            <input
              type="time"
              name="time"
              className="w-full input input-bordered"
              value={eventInfo.time}
              onChange={handleChange}
            />
          </div>
          <div>
            <input
              type="text"
              name="street"
              placeholder="Street"
              className="w-full input input-bordered"
              value={eventInfo.street}
              onChange={handleChange}
            />
          </div>
          <div>
            <input
              type="text"
              name="city"
              placeholder="City"
              className="w-full input input-bordered"
              value={eventInfo.city}
              onChange={handleChange}
            />
          </div>
          <div>
            <input
              type="text"
              name="postalcode"
              placeholder="Postalcode"
              className="w-full input input-bordered"
              value={eventInfo.postalcode}
              onChange={handleChange}
            />
          </div>
          <div>
            <input
              type="text"
              name="country"
              placeholder="Country"
              className="w-full input input-bordered"
              value={eventInfo.country}
              onChange={handleChange}
            />
          </div>
          <div className="text-center">
            <button className="btn btn-primary">Create Event</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function inputToString(eventInfo) {
  eventInfo.location = `${eventInfo.street},${eventInfo.city},${eventInfo.postalcode},${eventInfo.country}`;
}

function combineDescriptionURL(eventInfo) {
  eventInfo.description = `${eventInfo.description}*${eventInfo.url}`;
}

async function AtoC(eventInfo) {
  const latlon = await AddressToCoordinates(eventInfo);
  eventInfo.latitude = latlon.latitude;
  eventInfo.longitude = latlon.longitude;
}

export default EventForm;
