import { Navigate, Route, Routes } from 'react-router-dom'
import { EquipmentDetailsPage } from '../features/equipment/pages/EquipmentDetailsPage'
import { EquipmentPage } from '../features/equipment/pages/EquipmentPage'
import { LocationDetailsPage } from '../features/locations/pages/LocationDetailsPage'
import { LocationsPage } from '../features/locations/pages/LocationsPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/equipment" replace />} />
      <Route path="/equipment" element={<EquipmentPage />} />
      <Route path="/equipment/:equipmentId" element={<EquipmentDetailsPage />} />
      <Route path="/locations" element={<LocationsPage />} />
      <Route path="/locations/:locationId" element={<LocationDetailsPage />} />
      <Route path="*" element={<Navigate to="/equipment" replace />} />
    </Routes>
  )
}