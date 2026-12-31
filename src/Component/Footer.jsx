
// import "../component/Footer.css";
import "./Footer.css";
import Airlogo from "../assets/Airlogo.png";

const Footer = () => {
    return (
        <div className="Footer-Parent">

            <h3 className="footer-title">
                Popular for travelers from United sates
            </h3>

            <h6 className="footer-subtitle">
                Join us for an unforgettable Mount Bromo Adventure
            </h6>

            <hr />

            <div className="footer-div">

                <div className="footer-brand">
                    <div className="Logo-footer">
                        <img src={Airlogo} alt="Logo" width="45px" />
                        SkyFlew
                    </div>

                    <h6 id="footer-right">
                        This guide explains how Sky Flew Flights
                        <br />
                        meets your daily flight needs.
                    </h6>

                    <h6 id="footer-right-about">More About Us</h6>

                    <h6 id="footer-right-bottom">
                        2026 olack.agency copyright All Reserved
                    </h6>
                </div>

                <div className="footer-links-section">

                    <div className="footer-right">
                        <h6>Home</h6>
                        <h6>Flight Details</h6>
                        <h6>Travel Plan</h6>
                        <h6>Package</h6>
                        <h6>FAQ</h6>
                    </div>

                    <div className="footer-right-divs">

                        <div>
                            <ul>
                                <h6>Contact Us</h6>
                                <li>+1 92 9993 4955</li>
                                <li>hello@olack.agency</li>
                            </ul>

                            <ul>
                                <h6>Location</h6>
                                <li>Mount Bromo Sunrise Tours</li>
                                <li>JI, Raya Bromo No. 123</li>
                                <li>Probolinggo, East Java, Indonesia 67254</li>
                            </ul>
                        </div>

                        <div>
                            <ul>
                                <h6>Company & Ligals</h6>
                                <li>About Us</li>
                                <li>Terms of Service</li>
                                <li>License</li>
                            </ul>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default Footer;
