import React, { useState } from 'react';
import '../style/contact.css';

import SEO from "../components/SEO";

// Separate FAQ Data for cleanliness
const faqData = [
  {
    question: "How long does delivery take?",
    answer: "Delivery typically takes 7–8 days depending on your location."
  },
  {
    question: "How do I request a return or exchange?",
    answer: "You can request a return or exchange by contacting us through the website."
  },
  {
    question: "Is COD (Cash on Delivery) available?",
    answer: "Yes, Cash on Delivery is available."
  },
  {
    question: "Will the jewellery tarnish or fade over time?",
    answer: "Our jewellery is made with quality materials and designed to last. With proper care, it will maintain its shine and finish for a long time."
  },
  {
    question: "Can I wear it daily?",
    answer: "Yes, our jewellery is suitable for daily wear. For best longevity, avoid contact with water, perfumes, and harsh chemicals."
  },
  {
    question: "How can I contact you?",
    answer: "You can reach us directly through WhatsApp or via the contact form on our website."
  }
];

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState("");
  const [activeIndex, setActiveIndex] = useState(null);

  const handleChange = (e) => {
    setForm({ ...for0m, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Hi, I want to contact you:\n\nName: ${form.name}\nEmail: ${form.email}\nMessage: ${form.message}`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/919970622941?text=${encoded}`, "_blank");
    setFormStatus("success");
  };

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

return (
  <>
    <SEO
      title="Contact Us | Sassy & Classyyy"
      description="Get in touch with Sassy & Classyyy for product enquiries, orders, returns, exchanges and customer support."
      url="https://www.sassyandclassy.in/contact"
    />

    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <h1>Curated Service</h1>
        <p className="contact-subtext">How may we assist your journey today?</p>
      </section>

      {/* Main Contact Card */}
      <div className="contact-card">
        <div className="contact-left">
          <h2>Get in Touch</h2>
          <p className="contact-subtitle">
            Whether it's a bespoke commission or a collection inquiry, our team is here to help.
          </p>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">Send</button>
        </form>
      </div>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2 className="faq-title">Frequently Asked Questions</h2>
        <div className="faq-container">
          {faqData.map((item, index) => (
            <div 
              key={index} 
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-question">
                <h4>{item.question}</h4>
                <span className="icon">{activeIndex === index ? '−' : '+'}</span>
              </div>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  </>
);
}

export default Contact;