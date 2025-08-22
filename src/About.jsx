import React from 'react';

function About() {
  return (
    <section className="about" id="about">
      <p className="section-title">MY INTRO</p>
      <h2>About Me</h2>
      <p className="about-desc">
        A small river named Duden flows by their place and supplies it with the necessary regelialia. 
        It is a paradisematic country, in which roasted parts of sentences fly into your mouth.
      </p>

      <div className="info">
        <p><strong>Name:</strong> <span className="highlight">Dharmi Chauhan</span></p>
        <p><strong>Date of birth:</strong> <span className="highlight">December 14, 2004</span></p>
        <p><strong>Address:</strong> <span className="highlight">kaliyabid, bhavnagar.</span></p>
        <p><strong>Zip code:</strong> <span className="highlight">364001</span></p>
        <p><strong>Email:</strong> <span className="highlight">dharmichauhan18@gmail.com</span></p>
        <p><strong>Phone:</strong> <span className="highlight">7048484813</span></p>
      </div>

      <div className="hobbies">
        <div><span role="img" aria-label="travel">🧳</span> Travel</div>
        <div><span role="img" aria-label="movie">🎬</span> Movie</div>
        <div><span role="img" aria-label="paint">🎨</span> Paint</div>
      </div>
    </section>
  );
}

export default About;
