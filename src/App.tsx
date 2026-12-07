import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Suppliers from './pages/Suppliers'
import Catalog from './pages/Catalog'
import BoQ from './pages/BoQ'
import Quotes from './pages/Quotes'
import Bids from './pages/Bids'
import Compliance from './pages/Compliance'
import EvaluationPage from './pages/Evaluation'
import AwardPage from './pages/Award'
import Admin from './pages/Admin'
import Audit from './pages/Audit'
import Notifications from './pages/Notifications'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/boq/:id" element={<BoQ />} />
        <Route path="/quotes/:id" element={<Quotes />} />
        <Route path="/bids/:id" element={<Bids />} />
        <Route path="/compliance/:id" element={<Compliance />} />
        <Route path="/evaluation/:id" element={<EvaluationPage />} />
        <Route path="/award/:id" element={<AwardPage />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/audit" element={<Audit />} />
        <Route path="/notifications" element={<Notifications />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
