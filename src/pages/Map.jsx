import React from 'react'
import './Map.css'

const Map = () => {
  return (
    <div className="map-page">
      <div className="map-header">
        <h1>Our Location</h1>
        <p>Find Thanda Gorom UK on the map</p>
      </div>

      <div className="map-container">
        <div className="map-embed">
          <iframe
            title="Thanda Gorom UK Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1240.8543477250062!2d0.034744039672851564!3d51.5369026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a76d0a570e59%3A0xfc419fe143aea21a!2sThanda%20Gorom%20UK!5e0!3m2!1sen!2sbd!4v1757244291994!5m2!1sen!2sbd"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  )
}

export default Map
