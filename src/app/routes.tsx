import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/pages/Home";
import { About } from "./components/pages/About";
import { Dashboard } from "./components/pages/Dashboard";
import { Policies } from "./components/pages/Policies";
import { Programs } from "./components/pages/Programs";
import { Transparency } from "./components/pages/Transparency";
import { Prosumer } from "./components/pages/Prosumer";
import { ReportHub } from "./components/pages/ReportHub";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "dashboard", Component: Dashboard },
      { path: "policies", Component: Policies },
      { path: "programs", Component: Programs },
      { path: "transparency", Component: Transparency },
      { path: "prosumer", Component: Prosumer },
      { path: "report-hub", Component: ReportHub },
    ],
  },
]);
