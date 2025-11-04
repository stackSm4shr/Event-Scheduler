import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

export function Home() {
  const { token } = useAuth();
  return (
    <div className="flex flex-col items-center justify-center">
      <div
        className="hero min-h-screen"
        style={{
          backgroundImage:
            "url(https://cdn.pixabay.com/photo/2018/06/17/10/38/artist-3480274_1280.jpg)",
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content text-neutral-content text-center">
          <div className="max-w-md">
            <h1 className="mb-5 text-5xl font-bold">
              Turn chaos into celebration!
            </h1>
            <p className="mb-5">
              With Eventopia, scheduling your next big event is pure magic.
            </p>
            <button className="btn btn-primary">
              {token ? (
                <Link to="/createevent/">Get Started</Link>
              ) : (
                <Link to="/signup/">Get Started</Link>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
