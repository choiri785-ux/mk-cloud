
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Servers from "./pages/Servers";
import AddServer from "./pages/AddServer";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/servers" element={<Servers />} />
          <Route path="/add-server" element={<AddServer />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;

