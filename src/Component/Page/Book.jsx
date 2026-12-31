
import "../page/Book.css";
import Header from "../Header";

import {
    FaCreditCard,
    FaPercent,
    FaPerson,
    FaPhoneVolume,
    FaSquareWhatsapp,
    FaStopwatch
} from "react-icons/fa6";

import {
    FaFileAlt,
    FaGlassMartiniAlt,
    FaQuestionCircle
} from "react-icons/fa";

import { IoAirplaneSharp } from "react-icons/io5";
import { MdLocalSee } from "react-icons/md";

function Book() {
    return (
        <>
            <Header />

            <main className="book-page">
                <div className="BookNow-parent">

                    <div className="div-1-info book-section">
                        <ul>
                            <p><FaStopwatch /> Your Information</p>
                            <li><FaFileAlt /> Flight Status</li>
                            <li><FaCreditCard /> My Scratch Card</li>
                            <li><FaPercent /> 6E Reward</li>
                        </ul>
                    </div>

                    <div className="div-2-other-info book-section">
                        <ul>
                            <p><IoAirplaneSharp /> Other Information</p>
                            <li>About Us</li>
                            <li><FaPhoneVolume /> Contact Us</li>
                            <li><FaSquareWhatsapp /> WhatsApp</li>
                            <li>Terms & Conditions</li>
                            <li><FaQuestionCircle /> Help & FAQs</li>
                        </ul>
                    </div>

                    <div className="div-3-order book-section">
                        <ul>
                            <p><FaPerson /> My Orders</p>
                            <li><MdLocalSee /> Sight seeing</li>
                            <li><FaGlassMartiniAlt /> Experiences</li>
                        </ul>
                    </div>

                    <div className="div-4-card">
                        <h3>Hello There,</h3>

                        <h6>
                            Log in to save up to 10% on your booking
                        </h6>

                        <h6 className="login-as">Log in as :</h6>

                        <div className="div-btn">
                            <button type="button">Customer</button>
                            <button type="button">Travel Partner</button>
                            <button type="button">SME</button>
                        </div>
                    </div>

                </div>
            </main>
        </>
    );
}

export default Book;
