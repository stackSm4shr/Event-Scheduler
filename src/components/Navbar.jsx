import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

export function Navbar() {
  const { token } = useAuth();

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <a className="text-xl">Eventopia</a>
      </div>
      <div className="flex gap-2">
        <Link to="/" className="self-center">
          Home
        </Link>
        <div className="divider divider-horizontal divider-primary h-6 self-center"></div>
        <Link to="/events" className="self-center">
          Events
        </Link>
        <div className="divider divider-horizontal divider-primary h-6 self-center"></div>
        <Link to="/createevent" className="self-center">
          Create Event
        </Link>
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {token && token !== "no" ? (
              <>
                <li>
                  <Link to="/signout" className="text-base">
                    Sign Out
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/signin" className="text-base">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link to="/signup" className="text-base">
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
