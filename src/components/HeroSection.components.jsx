import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Container } from 'react-bootstrap'
import "../components/CSS/HeroSection.css"

const HeroSection = () => {
    const videoSource = "https://firebasestorage.googleapis.com/v0/b/safarnama-c075f.appspot.com/o/Assets%2FtravelVideo.mp4?alt=media&token=253087a6-9e38-4acb-ba81-74617f958810";

    const navigate = useNavigate();

    return (

        <div className="hero-container">
            <video className="hero-video" autoPlay loop muted>
                <source src={videoSource} type='video/mp4' />
            </video>
            <div className="hero-content">
                <Container className="text-center position-relative" style={{ zIndex: "1" }}>
                    <h1 className="fw-bold display-4 display-md-3 mb-3">Explore. Dream. Discover</h1>
                    <h4 className="lead mb-4 fs-4">Uncovering Hidden Gems Around the World</h4>
                    <Button onClick={() => navigate("/destination")} variant="outline-light" className="rounded-pill px-4 py-2">Start Exploring &#8594;</Button>
                </Container>
            </div>
        </div>
    )
}

export default HeroSection


