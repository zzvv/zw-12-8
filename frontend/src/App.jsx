import { Routes, Route } from 'react-router-dom'
import { QualityProvider } from './context/QualityContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import InspectionList from './pages/InspectionList'
import InspectionForm from './pages/InspectionForm'
import NCRList from './pages/NCRList'
import NCRForm from './pages/NCRForm'
import CAPAList from './pages/CAPAList'
import CAPAForm from './pages/CAPAForm'
import CAPABoard from './pages/CAPABoard'
import QualityReport from './pages/QualityReport'

function App() {
  return (
    <QualityProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="inspections" element={<InspectionList />} />
          <Route path="inspections/new" element={<InspectionForm />} />
          <Route path="ncr" element={<NCRList />} />
          <Route path="ncr/new" element={<NCRForm />} />
          <Route path="capa" element={<CAPAList />} />
          <Route path="capa/new" element={<CAPAForm />} />
          <Route path="capa/board" element={<CAPABoard />} />
          <Route path="reports" element={<QualityReport />} />
        </Route>
      </Routes>
    </QualityProvider>
  )
}

export default App
