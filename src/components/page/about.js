import React from 'react';
export function About() {
  return (
    <main className="container py-4" id="about">
      <div className="container">
        <div className="row align-items-center blog-post border rounded p-4 shadow-sm mb-4">
          <div className="col-md-4 mb-3 mb-md-0">
            <img
              src="./img/About-us-webb-pic.jpg"
              alt="Aleksandar Music Label Group"
              className="img-fluid rounded shadow-sm"
            />
          </div>

          <div className="col-md-8">
            <h2 className="blog-post-title mb-3">About Us</h2>
            <p><em>Updated June 2024</em></p>
            <p>
              Welcome to <strong>Aleksandar Music Label Group</strong> — an independent music label built on creativity,
              diversity, and dedication to authentic sound. Founded with a vision to redefine the relationship between
              artists and their audience, we strive to become a platform where music is not just produced, but truly experienced.
            </p>
            <p>
              Since our beginning, Aleksandar Music Label Group has been devoted to discovering and nurturing emerging
              talent from all musical backgrounds. We believe that every artist has a unique voice and story worth
              sharing, and our role is to help shape that into something timeless.
            </p>
            <p>
              Our team consists of producers, sound engineers, marketing experts, and artists working together in a
              collaborative environment where innovation thrives. We offer full support to our signed talents,
              including recording, distribution, branding, and live performance opportunities.
            </p>
            <p>
              Based in Sweden but with an international reach, Aleksandar Music Label Group is continuously expanding
              its influence in the global music scene. Our goal is to build long-lasting relationships with artists and
              listeners alike — uniting people through rhythm, lyrics, and emotion.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
