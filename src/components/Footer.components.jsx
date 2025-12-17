import React from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
// import { FaIconName } from 'react-icons/fa';
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';


const Footer = () => {
    return (
        <footer className="text-white py-4 position-relative w-100" style={{ backgroundColor: '#112D58' }}>
            <Container>
                <Row className="text-center">
                    <Col md={4} className="mb-4 mb-md-0">
                        <h5>Safarnama</h5>
                        <p>Your ultimate travel companion.</p>
                    </Col>
                    <Col md={4} className="mb-4 mb-md-0">
                        <h5>Quick Links</h5>
                        <hr className="d-md-none" /> {/* Optional: Hide HR on desktop if desired, or keep it. Bootstrap hr is fine. */}
                        <Nav className="flex-column">
                            <Nav.Link href="/" className="text-white">Home</Nav.Link>
                            <Nav.Link href="/destination" className="text-white">Destinations</Nav.Link>
                            <Nav.Link href="/gallery" className="text-white">Gallery</Nav.Link>
                            {/* <Nav.Link href="/contact" className="text-white">Contact Us</Nav.Link> */}
                        </Nav>
                    </Col>
                    <Col md={4}>
                        <h5>Follow Us</h5>
                        <div>
                            <a href="https://github.com/Suryakant01/Safarnama" className="text-white me-3"><FaGithub size={30} /></a>
                            <a href="https://twitter.com" className="text-white me-3"><FaTwitter size={30} /></a>
                            <a href="https://linkedin.com" className="text-white"><FaLinkedin size={30} /></a>
                        </div>
                    </Col>
                </Row>
                <Row className="text-center mt-3">
                    <Col>
                        <p>&copy; {new Date().getFullYear()} Safarnama. All Rights Reserved.</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
