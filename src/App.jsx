import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { CmsProvider } from './context/CmsContext'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import AntiRaggingPage from './pages/AntiRaggingPage'
import AcademicCalendarPage from './pages/AcademicCalendarPage'
import ProspectusPage from './pages/ProspectusPage'
import AboutUsPage from './pages/AboutUsPage'
import PrincipalMessagePage from './pages/PrincipalMessagePage'
import VisionMissionPage from './pages/VisionMissionPage'
import DepartmentsPage from './pages/DepartmentsPage'
import CoursesOfferedPage from './pages/CoursesOfferedPage'
import AdmissionRulesPage from './pages/AdmissionRulesPage'
import PlacementPage from './pages/PlacementPage'
import PhotoGalleryPage from './pages/PhotoGalleryPage'
import NewsGalleryPage from './pages/NewsGalleryPage'
import IqacNaacPage from './pages/IqacNaacPage'
import PlaceholderPage from './pages/PlaceholderPage'
import NssPage from './pages/NssPage'
import SveepPage from './pages/SveepPage'
import YouthClubPage from './pages/YouthClubPage'
import LegalLiteracyClubPage from './pages/LegalLiteracyClubPage'
import RedRibbonClubPage from './pages/RedRibbonClubPage'
import YudhNashianVirudhPage from './pages/YudhNashianVirudhPage'
import EcoClubPage from './pages/EcoClubPage'
import IicCellPage from './pages/IicCellPage'
import RdCellPage from './pages/RdCellPage'
import RusaPmUshaPage from './pages/RusaPmUshaPage'
import RtiPage from './pages/RtiPage'
import LibraryInfrastructurePage from './pages/LibraryInfrastructurePage'
import ItFacilitiesPage from './pages/ItFacilitiesPage'
import PhysicalInfrastructurePage from './pages/PhysicalInfrastructurePage'
import YouthFestivalPage from './pages/YouthFestivalPage'
import ScholarshipsPage from './pages/ScholarshipsPage'
import NccPage from './pages/NccPage'
import AishePage from './pages/AishePage'
import CollegeShabadPage from './pages/CollegeShabadPage'
import AnnualDutyPage from './pages/AnnualDutyPage'
import NepGuidelinesPage from './pages/NepGuidelinesPage'
import AlumniPage from './pages/AlumniPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'

// Automatically scrolls to top on route change (unless targeting an in-page hash anchor)
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

function ExternalRedirect({ to }) {
  useEffect(() => {
    window.location.replace(to)
  }, [to])
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-8 text-center bg-[#FAF9F5]">
      <div className="w-8 h-8 border-4 border-[#b1ba61] border-t-transparent rounded-full animate-spin mb-4" />
      <p className="text-sm font-semibold text-[#0C1D3F]">Redirecting to official university portal...</p>
      <a href={to} className="text-xs text-[#b1ba61] font-bold underline mt-2">
        Click here if not redirected automatically &rarr;
      </a>
    </div>
  )
}

export default function App() {
  return (
    <CmsProvider>
      <Router>
        <ScrollToTop />
        <Layout>
          <Routes>
            {/* Admin Panel Routes */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/*" element={<AdminDashboardPage />} />

            {/* Public Website Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/prospectus" element={<ProspectusPage />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/about/history" element={<AboutUsPage />} />
            <Route path="/about/college-history" element={<AboutUsPage />} />
            <Route path="/about/overview" element={<AboutUsPage />} />
            <Route path="/about/principal-message" element={<PrincipalMessagePage />} />
            <Route path="/about/principals-message" element={<PrincipalMessagePage />} />
            <Route path="/principal-message" element={<PrincipalMessagePage />} />
            <Route path="/students/anti-ragging" element={<AntiRaggingPage />} />

            {/* Academic Calendar Routes */}
            <Route path="/academics/calendar" element={<AcademicCalendarPage />} />
            <Route path="/academics/academic-calendar" element={<AcademicCalendarPage />} />
            <Route path="/about/calendar" element={<AcademicCalendarPage />} />

            {/* IQAC / NAAC Reports Routes */}
            <Route path="/about/naac-report" element={<IqacNaacPage />} />
            <Route path="/about/iqac-naac" element={<IqacNaacPage />} />
            <Route path="/iqac-naac" element={<IqacNaacPage />} />
            <Route path="/iqac" element={<IqacNaacPage />} />
            <Route path="/naac" element={<IqacNaacPage />} />
            <Route path="/iqac_naac.php" element={<IqacNaacPage />} />
            <Route path="/about/vision-mission" element={<VisionMissionPage />} />
            <Route path="/about/college-shabad" element={<CollegeShabadPage />} />
            <Route path="/about/shabad" element={<CollegeShabadPage />} />
            <Route path="/college-shabad" element={<CollegeShabadPage />} />
            <Route path="/shabad" element={<CollegeShabadPage />} />

            {/* AISHE (All India Survey on Higher Education) */}
            <Route path="/aishe" element={<AishePage />} />
            <Route path="/about/aishe" element={<AishePage />} />
            <Route path="/iqac/aishe" element={<AishePage />} />
            <Route path="/naac/aishe" element={<AishePage />} />

            <Route path="/academics/departments-faculty" element={<DepartmentsPage />} />
            <Route path="/academics/departments" element={<DepartmentsPage />} />
            <Route path="/departments" element={<DepartmentsPage />} />
            <Route path="/academics/courses-offered" element={<CoursesOfferedPage />} />
            <Route path="/courses" element={<CoursesOfferedPage />} />
            <Route path="/academics/nep-guidelines" element={<NepGuidelinesPage />} />
            <Route path="/nep-guidelines" element={<NepGuidelinesPage />} />
            <Route path="/nep" element={<NepGuidelinesPage />} />
            <Route path="/academics/annual-duty" element={<AnnualDutyPage />} />
            <Route path="/academics/college-committees" element={<AnnualDutyPage />} />
            <Route path="/college-committees" element={<AnnualDutyPage />} />
            <Route path="/annual-duty" element={<AnnualDutyPage />} />
            <Route path="/academics/distance-learning" element={<PlaceholderPage />} />

            <Route path="/students/admission-rules" element={<AdmissionRulesPage />} />
            <Route path="/admissions/admission-rules" element={<AdmissionRulesPage />} />
            <Route path="/admissions/rules" element={<AdmissionRulesPage />} />
            <Route path="/admission-rules" element={<AdmissionRulesPage />} />

            <Route path="/examinations/date-sheets" element={<ExternalRedirect to="https://ds19.pupexamination.ac.in/uploaddatesheet/view-datesheet.php" />} />
            <Route path="/examinations/results" element={<ExternalRedirect to="https://results.pupexamination.ac.in/t8/results/results.php" />} />
            <Route path="/examinations/form" element={<ExternalRedirect to="https://pupexamination.ac.in/" />} />
            <Route path="/examinations/admit-card" element={<ExternalRedirect to="https://pupexamination.ac.in/Login.aspx?Type=PRINTFORM" />} />

            <Route path="/infrastructure/library" element={<LibraryInfrastructurePage />} />
            <Route path="/infrastructure/it-facilities" element={<ItFacilitiesPage />} />
            <Route path="/infrastructure/physical" element={<PhysicalInfrastructurePage />} />

            {/* Gallery Routes */}
            <Route path="/gallery" element={<PhotoGalleryPage />} />
            <Route path="/gallery/photos" element={<PhotoGalleryPage />} />
            <Route path="/gallery/news" element={<NewsGalleryPage />} />
            <Route path="/news-gallery" element={<NewsGalleryPage />} />

            {/* Placement & Outcomes */}
            <Route path="/placement" element={<PlacementPage />} />
            <Route path="/placement-cell" element={<PlacementPage />} />
            <Route path="/career" element={<PlacementPage />} />

            {/* Extra Curricular Individual Unique Pages */}
            <Route path="/extra-curricular" element={<NssPage />} />
            <Route path="/extra-curricular/nss" element={<NssPage />} />
            <Route path="/nss" element={<NssPage />} />

            <Route path="/extra-curricular/sveep" element={<SveepPage />} />
            <Route path="/sveep" element={<SveepPage />} />

            <Route path="/extra-curricular/youth-club" element={<YouthClubPage />} />
            <Route path="/youth-club" element={<YouthClubPage />} />

            <Route path="/extra-curricular/legal-literacy-club" element={<LegalLiteracyClubPage />} />
            <Route path="/legal-literacy-club" element={<LegalLiteracyClubPage />} />

            <Route path="/extra-curricular/red-ribbon-club" element={<RedRibbonClubPage />} />
            <Route path="/red-ribbon-club" element={<RedRibbonClubPage />} />

            <Route path="/extra-curricular/youth-festival" element={<YouthFestivalPage />} />
            <Route path="/youth-festival" element={<YouthFestivalPage />} />

            <Route path="/extra-curricular/yudh-nashian-virudh" element={<YudhNashianVirudhPage />} />
            <Route path="/yudh-nashian-virudh" element={<YudhNashianVirudhPage />} />

            <Route path="/extra-curricular/eco-club" element={<EcoClubPage />} />
            <Route path="/eco-club" element={<EcoClubPage />} />

            <Route path="/extra-curricular/iic-cell" element={<IicCellPage />} />
            <Route path="/iic-cell" element={<IicCellPage />} />
            <Route path="/iic" element={<IicCellPage />} />

            <Route path="/extra-curricular/rd-cell" element={<RdCellPage />} />
            <Route path="/rd-cell" element={<RdCellPage />} />
            <Route path="/research-development" element={<RdCellPage />} />

            {/* Quick Navigation Routes */}
            <Route path="/rusa-pm-usha" element={<RusaPmUshaPage />} />
            <Route path="/rusa" element={<RusaPmUshaPage />} />
            <Route path="/pm-usha" element={<RusaPmUshaPage />} />
            <Route path="/pmussa" element={<RusaPmUshaPage />} />
            <Route path="/rti" element={<RtiPage />} />
            <Route path="/ncc" element={<NccPage />} />
            <Route path="/extra-curricular/ncc" element={<NccPage />} />
            <Route path="/scholarships" element={<ScholarshipsPage />} />
            <Route path="/scholarship" element={<ScholarshipsPage />} />
            <Route path="/students/scholarships" element={<ScholarshipsPage />} />
            <Route path="/students/alumni" element={<AlumniPage />} />
            <Route path="/alumni" element={<AlumniPage />} />

            {/* Catch-all fallback */}
            <Route path="*" element={<PlaceholderPage />} />
          </Routes>
        </Layout>
      </Router>
    </CmsProvider>
  )
}
