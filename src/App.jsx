import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import CoursesPage from './pages/CoursesPage'
import NotesPage from './pages/NotesPage'
import PracticePage from './pages/PracticePage'
import ResourcesPage from './pages/ResourcesPage'
import AboutPage from './pages/AboutPage'
import EnrollPage from './pages/EnrollPage'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/practice" element={<PracticePage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/enroll/:id" element={<EnrollPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
