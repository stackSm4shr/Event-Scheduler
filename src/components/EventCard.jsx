import { Link } from "react-router";

export function EventCard({ event }) {
  const DescriptionURLArray = event.description.split("*");
  return (
    <div className="card bg-base-100 border border-gray-700 w-96 shadow-sm">
      <figure className="px-10 pt-10">
        <img src={DescriptionURLArray[1]} alt="Event-Image" className="rounded-xl" />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">{event.title}</h2>
        <p>{DescriptionURLArray[0]}</p>
        <div className="card-actions">
          <button className="btn btn-primary">
            <Link to={`/eventlist/${event.id}`}>
              Details
            </Link>
          </button>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
