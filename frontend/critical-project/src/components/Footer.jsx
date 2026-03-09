import React from "react";
import "./Footer.css";

const currentYear = new Date().getFullYear();

function Footer() {
    return (
        <footer className="footer">
        <p className="footer-p">| &copy; AoR | Critical Software | {currentYear} |</p>
      </footer>
    )
}

export default Footer;