// Entry point of the Android admin app (android-admin/). The app opens this page
// twice: on screen as the dashboard, and hidden with ?watch to raise notifications.
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./index.css";
import "./experience.css";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { reportSignIn, watchRequests } from "./adminAlerts";
import { observeRequests } from "./adminViewed";
import { AdminPage } from "./pages/admin/AdminPage";
import "./adminApp.css";
import "./pages/admin/pickups.css";

if (location.search === "?watch") {
  watchRequests();
} else {
  reportSignIn();
  observeRequests();
  createRoot(document.getElementById("root")).render(
    <BrowserRouter>
      <AdminPage />
    </BrowserRouter>,
  );
}
