import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import "./about.css"
import bg from "../../img/High_resolution_wallpaper_background_ID_77700342881.jpg"
import developerArt from "../../img/re-banner.png"
import controllerArt from "../../img/joy.png"

const highlights = ["Curated PC games", "A store built for players", "Discover your next favorite", "Gaming, made simple"]

const About = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  return (
    <main className="about-page">
      <section className="about-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(7, 10, 18, .97) 0%, rgba(7, 10, 18, .84) 52%, rgba(7, 10, 18, .45) 100%), url(${bg})` }}>
        <div className="about-hero-copy">
          <span className="about-eyebrow"><span /> A little about us</span>
          <h1>For the love<br />of <span>the game.</span></h1>
          <p>GameShop is a place to find your next adventure. Browse a hand-picked collection of PC games and make your next play session count.</p>
          <div className="about-actions">
            <Link className="about-primary-link" to="/productlist">Explore games <span aria-hidden="true">↗</span></Link>
            <a className="about-secondary-link" href="#our-story">Get to know us <span aria-hidden="true">↓</span></a>
          </div>
          <div className="about-maker">
            <span className="about-maker-mark">GK</span>
            <span><small>Created by</small><strong>Girish Kuwar</strong></span>
            <span className="about-maker-divider" />
            <span className="about-maker-degree">M.Sc. Computer Science</span>
          </div>
        </div>
        <div className="about-hero-art" aria-hidden="true">
          <div className="about-art-glow" />
          <img className="about-developer-art" src={developerArt} alt="" />
          <img className="about-controller-art" src={controllerArt} alt="" />
          <span className="about-art-tag">PLAY YOUR WAY</span>
        </div>
        <a className="about-scroll-cue" href="#our-story"><span /> Scroll to explore</a>
      </section>

      <div className="about-marquee" aria-label="Curated PC games, a store built for players, discover your next favorite">
        <div className="about-marquee-track">
          {[...highlights, ...highlights].map((item, index) => (
            <span className="about-marquee-item" key={`${item}-${index}`} aria-hidden={index >= highlights.length}>
              <span className="about-marquee-star">✳</span>{item}
            </span>
          ))}
        </div>
      </div>

      <section className="about-story" id="our-story">
        <div className="about-story-heading">
          <span className="about-eyebrow"><span /> The GameShop story</span>
          <h2>More than a store.<br /><span>Your next great session.</span></h2>
        </div>
        <div className="about-story-copy">
          <p>We believe finding a great game should feel as exciting as playing one. GameShop brings a growing collection of PC titles together in one easy-to-explore place.</p>
          <p>Whether you're looking for a new world to get lost in or a favorite to revisit, we're here to help you get straight to the good part: playing.</p>
          <Link to="/productlist" className="about-text-link">Find your next game <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="about-values" aria-label="What GameShop is about">
        <article className="about-value-card">
          <span className="about-value-number">01</span><span className="about-value-icon" aria-hidden="true">⌕</span>
          <h3>Discover</h3><p>Explore a growing selection of PC games and find something new to love.</p>
        </article>
        <article className="about-value-card">
          <span className="about-value-number">02</span><span className="about-value-icon" aria-hidden="true">♡</span>
          <h3>Choose</h3><p>Take your time, browse the details, and pick the experience that feels right.</p>
        </article>
        <article className="about-value-card">
          <span className="about-value-number">03</span><span className="about-value-icon" aria-hidden="true">▷</span>
          <h3>Play</h3><p>Get ready for your next adventure, one game at a time.</p>
        </article>
      </section>

      <section className="about-bottom-cta">
        <div><span className="about-eyebrow"><span /> Your next adventure awaits</span><h2>Ready to press play?</h2></div>
        <Link className="about-primary-link" to="/productlist">Browse the collection <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  )
}

export default About
