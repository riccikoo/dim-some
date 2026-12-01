import { ArrowUpRight, Menu } from "lucide-react"

const logoMascot = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20utama-nlFfKvcLryfBiuvWx0Z4lLNvdj02cu.jpeg"

export function Navbar() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Dim-Some beranda">
        <img className="brand-mascot" src={logoMascot} alt="" />
        <span className="brand-name">dim-some<span>!</span><small>DIMSUM KECIL, BAHAGIA BESAR</small></span>
      </a>
      <nav className="desktop-nav" aria-label="Navigasi utama">
        <a href="#story">Cerita kami</a><a href="#menu">Menu favorit</a><a href="#reviews">Rating</a>
      </nav>
      <a className="nav-cta" href="#visit">Kunjungi kami <ArrowUpRight aria-hidden="true" /></a>
      <a className="mobile-menu" href="#menu" aria-label="Lihat menu"><Menu /></a>
    </header>
  )
}
