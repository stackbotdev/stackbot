import { QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Route, Routes } from "react-router";
import { queryClient } from "./client";
import EnvironmentCreate from "./pages/environments/EnvironmentCreate";
import Environments from "./pages/environments/Environments";
import Home from "./pages/Home";
import SetupPage from "./pages/SetupPage";
import SyncPage from "./pages/SyncPage";

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/environments" element={<Environments />} />
          <Route path="/environments/create" element={<EnvironmentCreate />} />
          <Route path="/setup" element={<SetupPage />} />
          <Route path="/sync" element={<SyncPage />} />
        </Routes>
      </HashRouter>
    </QueryClientProvider>
  );
}
