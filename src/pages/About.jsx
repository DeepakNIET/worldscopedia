import React from "react";
import { Helmet } from "react-helmet-async";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Worldscopedia</title>
        <meta name="description" content="Learn more about Worldscopedia, a digital atlas designed to make exploring the world accessible and visually stunning." />
      </Helmet>
      <section className="section-about container" style={{ maxWidth: "800px", margin: "0 auto", padding: "4rem 2rem", textAlign: "center" }}>
        <h2 className="container-title blue-heading" style={{ fontSize: "4rem", marginBottom: "2rem" }}>
          About Worldscopedia
        </h2>
      <p className="container-subtitle" style={{ fontSize: "1.8rem", color: "#ccc", lineHeight: "1.8", marginBottom: "4rem" }}>
        Worldscopedia is a digital atlas designed to make exploring the world accessible, visually stunning, and highly informative.
      </p>

      <div className="card" style={{ maxWidth: "100%" }}>
        <div className="container-card bg-blue-box" style={{ padding: "4rem" }}>
          <h3 style={{ fontSize: "2.4rem", color: "#fff", marginBottom: "1.5rem" }}>Our Mission</h3>
          <p style={{ fontSize: "1.6rem", color: "rgba(255, 255, 255, 0.7)", lineHeight: "1.8", marginBottom: "3rem" }}>
            To provide a comprehensive, responsive, and creative platform where anyone can discover the rich history, culture, geography, and statistics of every nation on Earth. Whether you are a student, traveler, or geography enthusiast, Worldscopedia is your gateway to global knowledge.
          </p>

          <h3 style={{ fontSize: "2.4rem", color: "#fff", marginBottom: "1.5rem" }}>Data & Technology</h3>
          <p style={{ fontSize: "1.6rem", color: "rgba(255, 255, 255, 0.7)", lineHeight: "1.8", marginBottom: "1rem" }}>
            Worldscopedia is built with modern web technologies including <strong>React.js</strong> and <strong>Vite</strong>. We utilize premium UI patterns like glassmorphism to deliver a seamless experience.
          </p>
          <p style={{ fontSize: "1.6rem", color: "rgba(255, 255, 255, 0.7)", lineHeight: "1.8" }}>
            Our country statistics are dynamically powered by the <strong>REST Countries API</strong>, ensuring that you always receive the most accurate and up-to-date demographic data available.
          </p>
        </div>
      </div>
      </section>
    </>
  );
};

export default About;
