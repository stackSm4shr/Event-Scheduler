import { useLoaderData, Link } from "react-router";

export function Pages() {
  const { events } = useLoaderData();

  const pages = Array.from({ length: events.totalPages }, (_, i) => i + 1);

  return (
    <div className="join">
      {pages.map((page) => (
        <button
          key={page}
          className={`join-item btn ${
            page === events.currentPage ? "btn-active" : ""
          }`}
        >
          <Link to={`/events/${page}`}>{page}</Link>
        </button>
      ))}
    </div>
  );
}

export default Pages;
