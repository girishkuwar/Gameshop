import React from 'react'
import './footer.css'
import facebooklogo from "../img/facebook-f.svg"
import instragramlogo from "../img/instagram.svg"
import twitterlogo from "../img/twitter.svg"
import youtubelogo from "../img/youtube.svg"
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="footer-logo"><i className="fa fa-gamepad" aria-hidden="true" /> <span>Game</span>Shop</Link>
          <p>Your next favorite game is just around the corner. Find it at GameShop.</p>
          <Link to="/productlist" className="footer-cta">Explore games <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="footer-column footer-links-column">
          <h3>Explore</h3>
          <ul className="footer-links">
            <li><Link to="/productlist">All games</Link></li>
            <li><Link to="/about">About GameShop</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
          </ul>
        </div>
        <div className="footer-column footer-social-column">
          <h3>Follow the fun</h3>
          <p>Join the community and keep up with GameShop.</p>
          <div className="footer-socials">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><img src={facebooklogo} alt="" /></a>
            <a href="https://www.instagram.com/girish.kuwar" target="_blank" rel="noreferrer" aria-label="Instagram"><img src={instragramlogo} alt="" /></a>
            <a href="https://www.x.com/" target="_blank" rel="noreferrer" aria-label="X"><img src={twitterlogo} alt="" /></a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><img src={youtubelogo} alt="" /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} GameShop. All rights reserved.</p>
        <span>Made for players <span className="footer-heart" aria-label="with love">♥</span></span>
      </div>
    </footer>
  )
}

export default Footer
