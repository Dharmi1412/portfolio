import React from "react";

function Home() {
  return (
    <div>
      <section className="home" id="home">
        <p className="tagline">I DEVELOP WEB</p>
        <h1 className="intro">
          Hi, I am <span className="highlight">Dharmi</span> This is my favorite
          work.
        </h1>

        <div className="home-container">
          <div className="home-btns">
            <a
              href="https://github.com/Dharmi1412"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Github
            </a>
          </div>
          <div className="home-btns">
            <a
              href="/dharmi.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              resume
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
