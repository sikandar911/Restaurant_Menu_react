'use client'

import React, { useState, useEffect, useRef } from 'react'
import reviewsData from '../data/reviews.json'
import './Reviews.css'

const Stars = ({ count }) => (
  <div className="stars" aria-hidden>
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={i < count ? 'star filled' : 'star'}>★</span>
    ))}
  </div>
)

export default function Reviews() {
  const { reviews } = reviewsData
  const count = reviews.length
  const sliderRef = useRef(null)
  const [isPaused, setIsPaused] = useState(false)
  const [visibleCount, setVisibleCount] = useState(3)
  const [page, setPage] = useState(0)

  // update visibleCount on resize
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      setVisibleCount(w < 768 ? 2 : 3)
      setPage(0) // reset to first page on resize
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const totalPages = Math.max(1, Math.ceil(count / visibleCount))

  // auto-advance pages
  useEffect(() => {
    if (isPaused) return
    const id = setInterval(() => {
      setPage((p) => (p + 1) % totalPages)
    }, 4500)
    return () => clearInterval(id)
  }, [isPaused, totalPages])

  // scroll to current page
  useEffect(() => {
    const el = sliderRef.current
    if (!el) return
    const scrollLeft = page * el.clientWidth
    el.scrollTo({ left: scrollLeft, behavior: 'smooth' })
  }, [page, visibleCount])

  // sync page with manual scroll
  useEffect(() => {
    const el = sliderRef.current
    if (!el) return
    let timeout = null
    const onScroll = () => {
      if (timeout) clearTimeout(timeout)
      timeout = setTimeout(() => {
        const cur = Math.round(el.scrollLeft / el.clientWidth)
        if (cur !== page) setPage(Math.min(cur, totalPages - 1))
      }, 100)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (timeout) clearTimeout(timeout)
      el.removeEventListener('scroll', onScroll)
    }
  }, [page, totalPages])

  return (
    <section className="reviews-section container">
      <h2 className="reviews-title">Customer Reviews</h2>
      <p className="reviews-sub">Real feedback from our guests</p>

      <div
        className="reviews-slider"
        ref={sliderRef}
        role="list"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {reviews.map((r, i) => (
          <article
            key={r.id}
            className={`review-card ${Math.floor(i / visibleCount) === page ? 'active' : ''}`}
            role="listitem"
          >
            <div className="review-top">
              <div className="review-name">{r.name}</div>
              <Stars count={r.rating} />
            </div>
            <p className="review-text">{r.text.split(' ').slice(0,30).join(' ')}{r.text.split(' ').length>30? '...' : ''}</p>
            <div className="review-footer">
              <a className="btn review-cta" href={r.link || '#'} target="_blank" rel="noreferrer">See more</a>
            </div>
          </article>
        ))}
      </div>
      {/* Auto-advance pages; hover pauses. */}
    </section>
  )
}
