import React from "react";



const HelpIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="white"
    className="bi bi-question-circle"
    viewBox="0 0 16 16"
  >
    <path d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z" />
    <path d="M5.255 5.786a.237.237 0 0 0-.247.247c0 .17.132.295.247.295h.082c.129 0 .28-.158.28-.317 0-.14-.129-.338-.315-.338zm.917 2.78c0-.645.49-1.064 1.075-1.284.16-.06.251-.149.251-.268 0-.148-.125-.263-.39-.263-.225 0-.382.09-.454.255a.462.462 0 0 1-.15.217c-.066.07-.142.12-.23.12-.092 0-.18-.051-.232-.126a.308.308 0 0 1-.042-.178c0-.49.376-.962 1.056-1.178a1.592 1.592 0 0 1 1.606.26c.25.22.368.528.368.95 0 .345-.117.62-.352.833-.232.213-.535.34-.89.34-.44 0-.76-.154-.89-.39zM7.002 11c0 .53.416.909 1.002.909.548 0 .999-.379.999-.91 0-.53-.45-.91-.999-.91-.57 0-1.002.38-1.002.91z" />
  </svg>
);

const Footer = () => (
  <footer
      className="text-white py-4 mt-5"
      style={{ backgroundColor: "#00ADEF" }}
    >
  
    <div className="container d-flex justify-content-between align-items-center">
      <div>
        © {new Date().getFullYear()} created by Natalia
      </div>
      <div>
        <a href="mailto:support@dreamtrip.com" className="text-white" title="Pomoc">
          <HelpIcon />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
