import { EventList } from "../components/EventList";
import Pages from "../util/Pages";

export function Events() {
  return (
    <>
      <div className="flex flex-col items-center justify-center pt-5">
        <EventList />
      </div>
      <div className="text-center py-4">
        <Pages />
      </div>
    </>
  );
}

export default Events;
