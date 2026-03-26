import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import LiveMap from "./components/LiveMap";
import SetReturnTime from "./components/SetReturnTime";
import Alerts from "./components/Alerts";
import SOSEmergency from "./components/SOSEmergency";
import History from "./components/History";
import Settings from "./components/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Login },
      { path: "dashboard", Component: Dashboard },
      { path: "map", Component: LiveMap },
      { path: "set-time", Component: SetReturnTime },
      { path: "alerts", Component: Alerts },
      { path: "sos", Component: SOSEmergency },
      { path: "history", Component: History },
      { path: "settings", Component: Settings },
    ],
  },
]);