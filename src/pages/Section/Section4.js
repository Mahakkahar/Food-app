import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import PromotionImage from "../../assets/promotion/pro.png";

function Section4() {
  return (
    <>
      <section className="promotion_section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="text-center mb-5 mb-lg-0">
              <img src={PromotionImage} className="img-fluid" alt="Promotion" />
            </Col>
            <Col lg={6} className="px-5">
              <h2>Nothing brings people together like a good burger</h2>
              <p>
                Crafted with bold flavors and inventive ingredients, each burger is designed to
                satisfy even the craziest cravings. From sizzling patties stacked high with layers
                of cheese, crispy bacon, and fresh veggies, to quirky toppings like spicy jalapeños,
                fried egg, or tangy barbecue sauce, our burgers break all the rules.
              </p>
              <ul>
                <li>
                  <p>
                  Our burgers are made to be shared, with juicy, perfectly seasoned patties, fresh
                  toppings, and soft, toasted buns that come together to create the perfect bite every time.
                  </p>
                </li>
                <li>
                  <p>At the heart of every great gathering is a burger that makes everyone smile.</p>
                </li>
                <li>
                  <p>
                  So, gather your crew, grab a burger, and savor the flavors that bring people closer together.
                  </p>
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </section>

      {/* BG Parallax Scroll */}
      <section className="bg_parallax_scroll"></section>
    </>
  );
}

export default Section4;