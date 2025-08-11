import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <div className="footer-inner flex">
      <div>
        <p>GARDENING KNOWLEDGE</p>
        <br />
        <p>★ Plant Guides</p>
        <p>★ Gardening Techniques & Tips</p>
        <p>★ Special Gardening Themes</p>
        <p>★ Seasonal & Festive Gardening Ideas</p>
        <p>★ DIY & Creative Projects</p>
        <p>★ Plant Diseases</p>
        <p>★ Interactive & Community</p>
        {/* <hr /> */}
      </div>
      <div>
        <p>ABOUT US</p>
        <br />
        <p>★ Our Story</p>
        <p>★ Meet the Team</p>
        <p>★ FAQs</p>
        <p>★ Locate Stores</p>
        <p>★ Policies</p>
        {/* <hr /> */}
      </div>
      <div>
        <p>CUSTOMER CARE</p>
        <br />
        <p>★ Shipping Policy</p>
        <p>★ Refund & Return Policy</p>
        <p>★ Terms & Conditions</p>
        <p>★ Privacy Policy </p>
        <p>★ Track Your Order</p>
        {/* <hr /> */}
      </div>
      <div>
        <p>GET IN TOUCH</p>
        <br />
        <p>★ Call: +916329641056 </p>
        <p>★ WhatsApp: +916383517935 </p>
        <p>★ Email: greensathi567@gmail.com</p>
        <p>
          ★ Address: 365/12, Dhopdhopi Road, Fultala, Baruipur, Kolkata-700144
        </p>
      </div>
      <div className="follow-logo w-full">
        <p>FOLLOW US</p>
        <br />
        <div className="flex">
          <a href="https://www.instagram.com">
            <img src={assets.instalogo} alt="instagram-logo" />
          </a>

          <a href="https://www.facebook.com/">
            <img src={assets.facelogo} alt="facebook-logo" />
          </a>
        </div>
        <div className="flex">
          <a href="https://www.youtube.com">
            <img src={assets.ytlogo} alt="youtube-logo" />
          </a>

          <a href="https://www.linkedin.com">
            <img src={assets.linklogo} alt="linkedin logo" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
