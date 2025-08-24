import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Burger from '../../assets/hero/hero-2.png'; // Ensure path is correct
import { Link } from 'react-router-dom';

function Section1() {
  return (
    <section className="hero_section">
      <Container>
        <Row>
          <Col lg={7} className="mb-5 mb-lg-0">
            <div className="position-relative">
              <img src={Burger} className="img-fluid" alt="Delicious Burger with Onion" />
              <div className="price_badge">
                <h4 className="h4_xs">Only</h4>
                <h4 className="h3_lg">$8.99</h4>
              </div>
            </div>
          </Col>
          <Col lg={5}>
            <div className="hero_text text-center">
              <h1 className="text-white">New Burger</h1>
              <h2 className="text-white">With Onion</h2>
              <p className="text-white pt-2 pb-4">
              Savor the irresistible taste of our new burger, made with fresh ingredients and topped with crispy 
              onions for that perfect crunch. Enjoy this mouthwatering delight for just $8.99!"
              </p>
              <Link to="/" className="order-now-btn">
                Order Now
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Section1;
