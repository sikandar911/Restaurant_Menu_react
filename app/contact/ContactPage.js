'use client'

import React, { useState } from 'react'
import restaurantData from '../../data/restaurant.json'

const ContactPage = () => {
  const { restaurant } = restaurantData
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Create email content
    const emailSubject = `Table Reservation Request - ${restaurant.name}`
    const emailBody = `
New table reservation request:

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Date: ${formData.date}
Time: ${formData.time}
Number of Guests: ${formData.guests}
Special Requests: ${formData.message}

Please confirm the reservation.
    `

    // Create mailto link
    const mailtoLink = `mailto:${restaurant.contact.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`
    
    // Open email client
    window.location.href = mailtoLink
    
    setIsSubmitted(true)
  }

  const currentDate = new Date().toISOString().split('T')[0]

  if (isSubmitted) {
    return (
      <div className="contact-page">
        <div className="contact-container">
          <div className="success-message">
            <h2>Reservation Request Sent!</h2>
            <p>Your email client should have opened with your reservation details. Please send the email to complete your reservation request.</p>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="btn btn-primary"
            >
              Make Another Reservation
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>Reserve your table or get in touch with us</p>
      </div>

      <div className="contact-container">
        <div className="contact-content">
          <div className="contact-info">
            <h2>Visit Us</h2>
            <div className="info-item">
              <h3>📍 Address</h3>
              <p>{restaurant.address.full}</p>
            </div>
            
            <div className="info-item">
              <h3>📞 Phone</h3>
              <p>{restaurant.contact.phone}</p>
            </div>
            
            <div className="info-item">
              <h3>✉️ Email</h3>
              <p>{restaurant.contact.email}</p>
            </div>

            <div className="info-item">
              <h3>🕐 Opening Hours</h3>
              <div className="hours-list">
                {Object.entries(restaurant.hours).map(([day, hours]) => (
                  <div key={day} className="hours-item">
                    <span className="day">{day.charAt(0).toUpperCase() + day.slice(1)}:</span>
                    <span className="time">{hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="reservation-form">
            <h2>Make a Reservation</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="guests">Number of Guests</label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                  >
                    {[...Array(12)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} {i + 1 === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Date *</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    min={currentDate}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="time">Time *</label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label htmlFor="message">Special Requests</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Any dietary restrictions, special occasions, or other requests..."
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Send Reservation Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
