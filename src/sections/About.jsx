import React from "react";
import SEO from "../components/SEO";

const AboutSection = () => {
return (
  <>
    <SEO
      title="About Us | Sassy & Classyyy"
      description="Learn about Sassy & Classyyy and our passion for creating premium anti tarnish jewellery for everyday elegance."
      url="https://www.sassyandclassy.in/about"
    />

    <section id="about" className="about-section">
      <div className="about-inner">

        <p className="about-eyebrow">Our story</p>

        <h2 className="about-heading">
          Minimal. Elegant.<br />
          <span className="about-heading--accent">Made for you.</span>
        </h2>

        <div className="about-rule" />

        <p className="about-body">
          Sassy &amp; Classyyy brings you minimal, elegant jewelry designed for
          everyday wear. We focus on quality, affordability, and style —
          crafted for modern women who wear their confidence.
        </p>

        <div className="about-founder">
          <p className="founder-quote">
            “Jewelry should not just complete your look — it should express who you are.”
          </p>

          <span className="founder-name">
            <span className="founder-person">— Alfiya .S</span>
            <span className="founder-role">Founder, Sassy & Classyyy</span>
          </span>
        </div>

      </div>
    </section>
  </>
);
};

export default AboutSection;