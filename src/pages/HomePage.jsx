import Hero from '../components/sections/Hero'
import AdmissionsBanner from '../components/sections/AdmissionsBanner'
import AboutLegacy from '../components/sections/AboutLegacy'
import KeyStats from '../components/sections/KeyStats'
import AcademicProgrammes from '../components/sections/AcademicProgrammes'
import AcademicToppers from '../components/sections/AcademicToppers'
import CampusLife from '../components/sections/CampusLife'
import PrincipalMessage from '../components/sections/PrincipalMessage'
import StudentServices from '../components/sections/StudentServices'
import NewsAnnouncements from '../components/sections/NewsAnnouncements'
import WhyGCD from '../components/sections/WhyGCD'
import FinalCTA from '../components/sections/FinalCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AdmissionsBanner />
      <AboutLegacy />
      <KeyStats />
      <AcademicProgrammes />
      <AcademicToppers />
      <CampusLife />
      <PrincipalMessage />
      <StudentServices />
      <NewsAnnouncements />
      <WhyGCD />
      <FinalCTA />
    </>
  )
}
