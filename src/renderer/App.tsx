import { QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/react-router/v7";
import { HashRouter, Route, Routes } from "react-router";
import { queryClient } from "./client";
import Apps from "./pages/apps/Apps";
import ClusterEdit from "./pages/cluster/ClusterEdit";
import EnvironmentCreate from "./pages/environments/EnvironmentCreate";
import Environments from "./pages/environments/Environments";
import HelmCharts from "./pages/helm-charts/HelmCharts";
import Home from "./pages/Home";
import SyncPage from "./pages/SyncPage";

export default function App() {
  return (
    <NuqsAdapter>
      <QueryClientProvider client={queryClient}>
        <HashRouter>
          <Routes>
            <Route index element={<Home />} />
            <Route path="/apps" element={<Apps />} />
            <Route path="/environments" element={<Environments />} />
            <Route path="/helm-charts" element={<HelmCharts />} />
            <Route
              path="/environments/create"
              element={<EnvironmentCreate />}
            />
            <Route path="/cluster/settings" element={<ClusterEdit />} />
            <Route path="/sync" element={<SyncPage />} />
          </Routes>
        </HashRouter>
      </QueryClientProvider>
    </NuqsAdapter>
  );
}
