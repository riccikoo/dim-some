import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react"

const happyMascot = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/memohon%20senang-9Gu4Mb8vzBVNo86BDowik18P1BkxKh.jpeg"

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><Sparkles aria-hidden="true" /> DIMSUM KECIL, BAHAGIA BESAR</p>
        <h1>Halo, kami<br /><em>Dim-Some!</em></h1>
        <p className="hero-description">Dimsum hangat buatan tangan, siap menemani hari dan bikin hati ikut kenyang.</p>
        <a className="button button-dark" href="#menu">Kenalan dengan menu <ArrowUpRight aria-hidden="true" /></a>
      </div>
      <div className="hero-art">
        <span className="hero-sparkle sparkle-one"><Sparkles aria-hidden="true" /></span><span className="hero-sparkle sparkle-two"><Sparkles aria-hidden="true" /></span>
        <img className="hero-mascot" src={happyMascot} alt="Maskot siu mai Dim-Some melambaikan tangan dengan ceria" />
        <span className="hero-bubble">Dibuat fresh<br />setiap hari!</span>
      </div>
      <a className="hero-scroll" href="#story"><ArrowDown aria-hidden="true" /> GULIR UNTUK KENALAN</a>
    </section>
  )
}
