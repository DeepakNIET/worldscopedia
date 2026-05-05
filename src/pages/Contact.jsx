import React from 'react'
import { Helmet } from 'react-helmet-async'

const Contact = () => {
const handleFormSubmit = (formData) => {
    // console.log(formData.entries());
    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Worldscopedia</title>
        <meta name="description" content="Get in touch with the Worldscopedia team. Send us your feedback or inquiries." />
      </Helmet>
      <section className="section-contact">
        <h2 className="container-title title blue-heading">Contact Us</h2>

        <div className="contact-wrapper container">
        <form action={handleFormSubmit}>
          <input
            type="text"
            className="form-control"
            placeholder="enter your name"
            name="username"
            required
            autoComplete="off"
          />

          <input
            type="email"
            className="form-control"
            placeholder="Enter you email"
            name="email"
            required
            autoComplete="off"
          />

          <textarea
            className="form-control"
            rows="10"
            placeholder="Enter your message"
            name="message"
            required
            autoComplete="off"
          ></textarea>

          <button type="submit" value="send" className='glow-btn btn btn-darken btn-inline bg-white-box explore-btn'>
            Send
          </button>
        </form>
      </div>
      </section>
    </>
  );
};

export default Contact