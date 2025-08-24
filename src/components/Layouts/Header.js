import React, { useState, useEffect } from 'react';
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';
import '../../styles/HeaderStyle.css';
import { Link } from 'react-router-dom';
import Logo from "../../assets/logo/logo.png";

function Header() {
    // const [isSticky, setIsSticky] = useState(false);
    // const [isWhiteBackground, setIsWhiteBackground] = useState(false);
    // const [isMenuOpen, setIsMenuOpen] = useState(false);

    // const handleScroll = () => {
    //     if (window.scrollY > 0) {
    //         setIsSticky(true);
    //         setIsWhiteBackground(true);
    //     } else {
    //         setIsSticky(false);
    //         setIsWhiteBackground(false);
    //     }
    // };

    // const toggleMenu = () => {
    //     setIsMenuOpen(!isMenuOpen);
    // };

    // useEffect(() => {
    //     window.addEventListener('scroll', handleScroll);

    //     // Clean up the event listener on component unmount
    //     return () => {
    //         window.removeEventListener('scroll', handleScroll);
    //     };
    // }, []);

    return (
        <header>
            <Navbar
                collapseOnSelect
                expand="lg"
                // className={`navbar ${isSticky ? 'sticky' : ''} ${isWhiteBackground ? 'white-background' : ''} ${isMenuOpen ? 'toggled' : ''}`}
            >
                <Container>
                    <Navbar.Brand href="#home">
                        <Link to="/" className='logo'>
                            <img src={Logo} alt="Logo" className='img-fluid' />
                        </Link>
                    </Navbar.Brand>
                    
                    <Navbar.Collapse id="navbar-nav">
                        <Nav className="ms-auto">
                            <Nav.Link as={Link} to="/">Home</Nav.Link>
                            <Nav.Link as={Link} to="/about">About</Nav.Link>
                            <Nav.Link as={Link} to="/menu">Our Menu</Nav.Link>
                            <Nav.Link as={Link} to="/shop">Shop</Nav.Link>
                            <Nav.Link as={Link} to="/feedback">Feedback</Nav.Link>
                            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
                            <Nav.Link as={Link} to="/">
                                <div className="cart">
                                    <i className="bi bi-bag fs-5"></i>
                                    <em className="roundpoint">2</em>
                                </div>
                            </Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </header>
    );
}

export default Header;
