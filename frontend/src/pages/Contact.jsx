import React from "react";
import "../styles/theme.css";

const Contact = () => (
  <div className="page contact">
    <section className="slide-up" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 className="text-gradient" style={{ textAlign: 'center' }}>Get in Touch</h1>
      <p className="lead" style={{ textAlign: 'center' }}>
        Have questions? Send us a message and we'll get back to you shortly.
      </p>

      <div className="glassmorphism" style={{ marginTop: '2rem' }}>
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label className="form-label" htmlFor="name">Name</label>
            <input type="text" id="name" className="form-control" placeholder="Jane Doe" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email</label>
            <input type="email" id="email" className="form-control" placeholder="jane@example.com" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="message">Message</label>
            <textarea id="message" className="form-control" rows="5" placeholder="How can we help?"></textarea>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
        </form>
      </div>
    </section>
  </div>
);

export default Contact;
