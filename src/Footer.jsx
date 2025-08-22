import React from "react";
import "./App.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        Copyright © 2025 All rights reserved | This is designed by{" "}
        <span>Dharmi</span>.
      </p>
      <div className="footer-social">
        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Go to GitHub"
        >
          <span role="img" aria-label="github">
        
          </span>
        </a>
      </div>
    </footer>
  );
}
