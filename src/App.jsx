import {
  Home,
  SignIn,
  SignUp,
  EventDetail,
  CreateEvent,
  NotFound,
  SignOut,
  Events,
} from "./pages";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router";
import MainLayout from "./layouts/MainLayout";
import { ProtectedRoutes } from "./util";
import { ErrorElement, Loading } from "./components";
import { EventLoader, EventsLoader, EventsPageLoader } from "./data";
import { AuthProvider } from "./context/AuthContext";

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route element={<MainLayout />}>
        <Route
          index
          element={<Home />}
          errorElement={<ErrorElement />}
          hydrateFallbackElement={<Loading message="initial loading" />}
        />
        <Route path="*" element={<NotFound />} />
        <Route
          path="/signin"
          element={<SignIn />}
          errorElement={<ErrorElement />}
          hydrateFallbackElement={<Loading message="initial loading" />}
        />
        <Route
          path="/signup"
          element={<SignUp />}
          errorElement={<ErrorElement />}
          hydrateFallbackElement={<Loading message="initial loading" />}
        />
        <Route
          path="/signout"
          element={<SignOut />}
          errorElement={<ErrorElement />}
          hydrateFallbackElement={<Loading message="initial loading" />}
        />
        <Route
          path="/events"
          set
          loader={EventsLoader}
          element={<Events />}
          errorElement={<ErrorElement />}
          hydrateFallbackElement={<Loading message="initial loading" />}
        />
        <Route
          path="/eventlist/:id"
          set
          loader={EventLoader}
          element={<EventDetail />}
          errorElement={<ErrorElement />}
          hydrateFallbackElement={<Loading message="initial loading" />}
        />
        <Route
          path="/events/:id"
          set
          loader={EventsPageLoader}
          element={<Events />}
          errorElement={<ErrorElement />}
          hydrateFallbackElement={<Loading message="initial loading" />}
        />
        <Route element={<ProtectedRoutes />}>
          <Route
            path="/createevent"
            element={<CreateEvent />}
            errorElement={<ErrorElement />}
            hydrateFallbackElement={<Loading message="initial loading" />}
          />
        </Route>
      </Route>
    )
  );
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
};

export default App;
