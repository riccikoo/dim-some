import { Navbar } from "./components/Navbar"
import { HeroSection } from "./components/HeroSection"
import { CompanyProfile } from "./components/CompanyProfile"
import { RatingSection } from "./components/RatingSection"
import { Footer } from "./components/Footer"

export default function App() {
  return <><Navbar /><main><HeroSection /><CompanyProfile /><RatingSection /></main><Footer /></>
}
