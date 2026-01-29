import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/login";
import Tracking from "./pages/tracking";
import Pengajuan from "./pages/pengajuan";
import Register from "./pages/register";
import Surat from "./pages/surat";
import DataPengajuan from "./pages/DataPengajuan";
import Input from "./pages/input";
import TrackingResult from "./pages/TrackingResult";
import DashboardAdmin from "./pages/DashboardAdmin";
import InputProjectType from "./pages/InputProjectType";
import InputAnggotaKelompok from "./pages/InputAnggotaKelompok";
import InputIndividu from "./pages/InputIndividu";



import './index.css'

function App() {
  return (
    <Router>
      <Routes>
        {/* Routes untuk User */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/tracking/result" element={<TrackingResult />} />
        <Route path="/pengajuan" element={<Pengajuan />} />
        <Route path="/surat" element={<Surat />} />
        <Route path="/input" element={<Input />} />
        <Route path="/InputProjectType" element={<InputProjectType />} />
        <Route path="/input-anggota-kelompok" element={<InputAnggotaKelompok />} />
        <Route path="/input-individu" element={<InputIndividu />} />


        {/* Routes untuk Admin */}
        <Route path="/admin" element={<DashboardAdmin />} />
        <Route path="/admin/data-pengajuan" element={<DataPengajuan />} />
      </Routes>
    </Router>
  );
}

export default App;
