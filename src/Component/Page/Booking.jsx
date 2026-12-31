import { FaAddressBook, FaBuilding, FaGlassMartiniAlt, FaPlane, FaWalking } from "react-icons/fa";
import Header from "../Header";
import { MdGroups2 } from "react-icons/md";
import { SiHsbc } from "react-icons/si";
import "../page/Booking.css";



function Booking() {
    return (

        <>
            <Header />
            <br /> <br /> <br /> <br /> <br /> <br /> <br />
            <center>
                <div className="BookNow-parent">

                    <div className="div-1-info">
                        <ul>
                            <p>Book</p>
                            <li><FaPlane size={20} /> Flight</li>
                            <li><MdGroups2 size={20} /> Group Booking</li>
                            <li><FaAddressBook size={20} /> Book Cargo</li>
                        </ul>
                    </div>

                    <div className="div-2-other-info">
                        <ul>
                            <li style={{ marginTop: "60px" }}> <FaBuilding size={20} /> Hotels</li>
                            <li><FaWalking size={20} /> Sight Seeing</li>
                            {/* <li>WhatsApp</li> */}
                            <li><FaGlassMartiniAlt size={20} /> Experiences</li>

                        </ul>
                    </div>

                    <div style={{ display: "flex", gap: "10px" }}>
                        <div className="div-4-card">
                            <h4>Play your cards right</h4>
                            <h6>T & C apply</h6>
                            <button>1<sup>Th</sup>-7<sup>Th</sup> jenuary, 2027</button>
                            <h4 style={{ fontSize: "x-small", marginRight: "165px", marginTop: "5px" }}><SiHsbc size={15} color="red" />HSBC</h4>
                            <div>Save up to 3000* HSBC credit cards. T&C apply.</div>
                        </div>

                        <div className="div-4-card">
                            <h4>Hotels on <br /> SkyFlew</h4>
                            <h6>T & C apply</h6>
                            {/* <button>1<sup>Th</sup>-7<sup>Th</sup> jenuary, 2027</button> */}
                            {/* <h4 style={{ fontSize: "x-small", marginRight: "165px", marginTop: "5px" }}><SiHsbc size={15} color="red" />HSBC</h4> */}
                            <div style={{ marginTop: "85px" }}>Save up to 3000* HSBC credit cards. T&C apply.</div>
                        </div>
                    </div>

                </div>
            </center>

        </>
    )
}
export default Booking;