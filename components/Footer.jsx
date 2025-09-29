import React from 'react'
import restaurantData from '../data/restaurant.json'
import './Footer.css'

const SocialIcon = ({ href, label, children }) => (
  <a className="footer-social-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
    {children}
  </a>
)

export default function Footer() {
  const { restaurant } = restaurantData

  // defensive guards for social and phone
  const social = restaurant.social || {}
  const phoneRaw = restaurant.phone || ''
  const phoneDigits = phoneRaw.replace(/\D/g, '')
    // use user's provided business WhatsApp number (override/fallback)
    const businessWa = '+447549281789'
    const waDigits = businessWa.replace(/\D/g, '')
    const waLink = `https://wa.me/${waDigits}`
    const phoneDisplay = businessWa
    const phoneHref = `tel:${businessWa}`

  return (
    <footer className="site-footer">
      <div className="footer-inner container">
        <div className="footer-left">
          <h3 className="footer-brand">{restaurant.name}</h3>
          <address className="footer-address">
            {restaurant.address.full}
          </address>
            <a className="footer-phone" href={phoneHref}>{phoneDisplay}</a>
        </div>

        <div className="footer-right">
          <div className="footer-social">
            <SocialIcon href={social.facebook || 'https://www.facebook.com/Thandagorom.uk'} label="Facebook">
              <img src="https://cdn.simpleicons.org/facebook/ffffff" alt="Facebook" width="20" height="20" />
            </SocialIcon>
            <SocialIcon href={social.instagram || 'https://www.instagram.com/thandagorom.uk/'} label="Instagram">
              <img src="https://cdn.simpleicons.org/instagram/ffffff" alt="Instagram" width="20" height="20" />
            </SocialIcon>
            <SocialIcon href={social.tiktok || 'https://www.tiktok.com/@thandagoromuk?lang=en-GB'} label="TikTok">
              <img src="https://cdn.simpleicons.org/tiktok/ffffff" alt="TikTok" width="20" height="20" />
            </SocialIcon>
            <SocialIcon href={waLink} label="WhatsApp">
              <img src="https://cdn.simpleicons.org/whatsapp/ffffff" alt="WhatsApp" width="20" height="20" />
            </SocialIcon>
          </div>
          <p className="footer-note">Open daily • Freshly made • Traditional Bengali flavors</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">© {new Date().getFullYear()} {restaurant.name} — All rights reserved.</div>
      </div>
    </footer>
  )
}
