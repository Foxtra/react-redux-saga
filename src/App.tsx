import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { NewsPage } from './features/news/NewsPage'
import { SearchPage } from './features/search/SearchPage'
import { ServiceDetailsPage } from './features/services/ServiceDetailsPage'
import { ServicesPage } from './features/services/ServicesPage'
import { HomePage } from './pages/HomePage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:id/details" element={<ServiceDetailsPage />} />
        <Route path="news" element={<NewsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
