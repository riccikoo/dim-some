import { ArrowUpRight, MapPin, Clock3, Leaf, Heart, Sparkles } from "lucide-react"

const dishes = [
  { number: "01", name: "Har Gow", detail: "Pangsit udang dengan kulit bening", price: "48k", image: "🥟", tag: "MENU ANDALAN" },
  { number: "02", name: "Siu Mai", detail: "Ayam, udang, dan cinta", price: "42k", image: "🧡", tag: "FAVORIT KAMI" },
  { number: "03", name: "Bao & Co.", detail: "Bao lembut dengan isian spesial", price: "38k", image: "🥢", tag: "WAJIB COBA" },
]

export function CompanyProfile() {
  return <>
    <section className="story section-wrap" id="story">
      <div className="section-kicker"><span>01</span> CERITA DARI DAPUR KAMI</div>
      <div className="story-content">
        <h2>Gigitan kecil.<br /><em>Bahagia besar.</em></h2>
        <div className="story-text"><p>Dim-Some lahir dari ide sederhana: momen paling hangat selalu terasa lebih seru di meja makan. Kami melipat dan mengukus dimsum segar setiap hari, dengan resep rumahan dan bahan pilihan.</p><p>Dibuat penuh perhatian, disajikan hangat, paling nikmat dinikmati bersama.</p><a className="text-link" href="#visit">Kenalan lebih dekat <ArrowUpRight aria-hidden="true" /></a></div>
      </div>
      <div className="values-grid">
        <article><span className="value-icon"><Heart /></span><h3>Dibuat sepenuh hati</h3><p>Dilipat tangan dalam batch kecil setiap pagi.</p></article>
        <article><span className="value-icon"><Leaf /></span><h3>Bahan yang segar</h3><p>Bahan pilihan, rasa rumahan, tanpa kompromi.</p></article>
        <article><span className="value-icon"><Sparkles /></span><h3>Bahagia di tiap gigitan</h3><p>Kejutan kecil yang selalu ingin dibagi.</p></article>
      </div>
    </section>
    <section className="menu-section" id="menu">
      <div className="menu-heading"><div><div className="section-kicker"><span>02</span> FAVORIT DARI DAPUR</div><h2>Kenalan sama <em>favoritmu.</em></h2></div><a className="text-link" href="#visit">Lihat semua menu <ArrowUpRight aria-hidden="true" /></a></div>
      <div className="dish-grid">{dishes.map((dish) => <article className="dish-card" key={dish.number}><div className="dish-art"><span className="dish-tag">{dish.tag}</span><span className="dish-emoji" aria-hidden="true">{dish.image}</span><span className="dish-number">{dish.number}</span></div><div className="dish-info"><div><h3>{dish.name}</h3><p>{dish.detail}</p></div><span className="dish-price">{dish.price}</span></div></article>)}</div>
    </section>
    <section className="visit section-wrap" id="visit"><div className="visit-intro"><div className="section-kicker"><span>03</span> MAMPIR, YUK!</div><h2>Mejamu<br /><em>sudah siap.</em></h2><p>Teman seru, dimsum hangat, dan obrolan tanpa buru-buru.</p></div><div className="visit-details"><div><MapPin /><span><b>Temukan gerai kami</b><small>Jl. Kemang Raya No. 18, Jakarta Selatan</small></span><ArrowUpRight className="detail-arrow" /></div><div><Clock3 /><span><b>Buka setiap hari</b><small>Senin–Minggu · 10.00–21.00</small></span></div><a href="https://instagram.com" className="visit-social"><Sparkles /> Ikuti keseruan kami <span>@dimsome.id</span><ArrowUpRight className="detail-arrow" /></a></div></section>
  </>
}
