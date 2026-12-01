"use client"

import { Send, Sparkles, Star } from "lucide-react"
import type { RatingValue } from "../hooks/useRatings"
import { ratingFaces, ratingLabels, useRatings } from "../hooks/useRatings"

const ratingValues: RatingValue[] = [1, 2, 3, 4, 5]
const ratingGuide = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rating-lNAvHwLTnj9hYNBBY1aEaQXa9XMxkk.jpeg"

export function RatingSection() {
  const { reviews, name, setName, comment, setComment, rating, setRating, submitted, handleSubmit } = useRatings()

  return (
    <section className="reviews-section" id="reviews">
      <div className="reviews-inner">
        <div className="review-heading">
          <div>
            <div className="section-kicker"><span>04</span> CERITA DARI MEJA KAMI</div>
            <h2>Setiap gigitan<br /><em>punya cerita.</em></h2>
          </div>
          <div className="rating-total">
            <strong>4.9</strong>
            <span className="stars" role="img" aria-label="4.9 dari 5">{ratingValues.map((value) => <Star key={value} fill="currentColor" aria-hidden="true" />)}</span>
            <small>KATA MEREKA TENTANG KAMI</small>
          </div>
        </div>
        <div className="rating-guide">
          <img src={ratingGuide} alt="Panduan rating ekspresi maskot: 1 tidak puas, 2 kurang puas, 3 cukup puas, 4 puas, dan 5 puas sekali" />
        </div>
        <div className="reviews-layout">
          <form className="review-form" onSubmit={handleSubmit}>
            <p className="form-overline"><Sparkles aria-hidden="true" /> GILIRAN KAMU</p>
            <h3>Ceritakan pengalamanmu!</h3>
            <label htmlFor="review-name">Nama kamu</label>
            <input id="review-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Contoh: Jamie Lee" required maxLength={60} />
            <fieldset>
              <legend>Seberapa puas kamu?</legend>
              <div className="rating-picker" aria-label="Pilih nilai rating 1 sampai 5">
                {ratingValues.map((value) => (
                  <button
                    type="button"
                    aria-pressed={rating === value}
                    aria-label={`${value}, ${ratingLabels[value]}`}
                    className={rating === value ? "rating-choice selected" : "rating-choice"}
                    onClick={() => setRating(value)}
                    key={value}
                  >
                    <img src={ratingFaces[value]} alt="" />
                    <span className="rating-number">{value}</span>
                    <small>{ratingLabels[value]}</small>
                  </button>
                ))}
              </div>
            </fieldset>
            <label htmlFor="review-comment">Komentar</label>
            <textarea id="review-comment" rows={3} value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Apa yang paling kamu suka?" required maxLength={300} />
            <button type="submit" className="button button-dark submit-button">
              {submitted ? "Makasih banyak!" : "Kirim ulasan"}<Send aria-hidden="true" />
            </button>
            {submitted && <p className="form-success" role="status">Ulasanmu sudah ditambahkan. Terima kasih!</p>}
          </form>
          <div className="review-list" aria-live="polite">
            {reviews.map((review, index) => (
              <article className="review-card" key={`${review.name}-${review.date}-${index}`}>
                <div className="review-top">
                  <img className="review-mascot" src={ratingFaces[review.rating]} alt="" />
                  <div className="review-author"><b>{review.name}</b><small>{review.date}</small></div>
                  <span className="review-score">
                    <span className="review-stars" role="img" aria-label={`${review.rating} dari 5`}>{ratingValues.map((value) => <Star key={value} className={value <= review.rating ? "filled" : "empty"} fill={value <= review.rating ? "currentColor" : "none"} aria-hidden="true" />)}</span>
                    <small>{ratingLabels[review.rating]}</small>
                  </span>
                </div>
                <p>“{review.comment}”</p>
                <span className="verified-review"><Sparkles aria-hidden="true" /> DIBAGIKAN DENGAN HATI</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
