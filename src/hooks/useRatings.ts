"use client"

import { FormEvent, useState } from "react"

export type RatingValue = 1 | 2 | 3 | 4 | 5
export type Review = { name: string; rating: RatingValue; comment: string; date: string; initials: string }

export const ratingLabels: Record<RatingValue, string> = {
  1: "Tidak puas",
  2: "Kurang puas",
  3: "Cukup puas",
  4: "Puas",
  5: "Puas sekali",
}

export const ratingFaces: Record<RatingValue, string> = {
  1: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/sedih-Zqch6v1kboiP4codxgrlpT0hWIpvt9.jpeg",
  2: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bertanya-cGvH73MJKI7ZA3F48fbDAGS4xcbgZc.jpeg",
  3: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bertanya-cGvH73MJKI7ZA3F48fbDAGS4xcbgZc.jpeg",
  4: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/memohon%20senang-9Gu4Mb8vzBVNo86BDowik18P1BkxKh.jpeg",
  5: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20utama-nlFfKvcLryfBiuvWx0Z4lLNvdj02cu.jpeg",
}

const starterReviews: Review[] = [
  { name: "Nadia Putri", rating: 5, comment: "Har gow-nya lembut banget, kulitnya tipis dan udangnya fresh. Pasti balik lagi!", date: "2 hari lalu", initials: "NP" },
  { name: "Raka Mahendra", rating: 4, comment: "Siu mai-nya juara. Teh melatinya juga wajib coba!", date: "5 hari lalu", initials: "RM" },
  { name: "Sasha Lim", rating: 3, comment: "Tempatnya nyaman dan dimsum-nya terasa fresh. Mau coba menu lainnya lagi.", date: "1 minggu lalu", initials: "SL" },
  { name: "Bima Adi", rating: 1, comment: "Antreannya agak lama, tapi stafnya ramah dan membantu.", date: "2 minggu lalu", initials: "BA" },
]

export function useRatings() {
  const [reviews, setReviews] = useState<Review[]>(starterReviews)
  const [name, setName] = useState("")
  const [comment, setComment] = useState("")
  const [rating, setRating] = useState<RatingValue>(5)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanComment = comment.trim()
    if (!cleanName || !cleanComment) return

    setReviews((current) => [{
      name: cleanName,
      rating,
      comment: cleanComment,
      date: "Baru saja",
      initials: cleanName.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase(),
    }, ...current])
    setName("")
    setComment("")
    setRating(5)
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 3000)
  }

  return { reviews, name, setName, comment, setComment, rating, setRating, submitted, handleSubmit }
}
