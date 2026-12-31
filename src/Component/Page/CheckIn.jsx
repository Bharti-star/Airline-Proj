import "../page/CheckIn.css";
import Header from "../Header";
import { FaBuilding, FaGlassMartiniAlt, FaPlane, FaWalking } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";
const CheckIn = () => {

    return (
        <>
            <Header />
            <div className="Check-div">

                <div>
                    <ul>
                        <p><FaPlane size={20} />My Trips</p>
                        <li>Fund & view bookings</li>
                        <li>Upgrade to SkyFlew scratch</li>
                    </ul>
                    <ul>
                        <p><FaGlassMartiniAlt size={20} />Upgrade Flight</p>
                        <li>Edit booking</li>
                        <li>Change flight</li>
                        <li>Cancel flight</li>
                        <li>Split PNR</li>
                        <li>Update SkyFlew blue chip number</li>
                    </ul>
                </div>

                <div>
                    <ul>
                        <p><FaUserGroup size={20} />Customize your journey</p>
                        <li>6E Add-one, services & fares</li>
                        <li>Fees & Charges</li>
                    </ul>
                    <ul>
                        <p><FaWalking size={20} />Plane B</p>
                        <li>Change, cancel or refund</li>
                    </ul>
                </div>

                <div>
                    <ul>
                        <p><FaBuilding size={20} />Others</p>
                        <li>Flight status</li>
                        <li>Track refund</li>
                        <li>View GST invoice</li>
                        <li>Codeshare</li>
                    </ul>
                </div>

            </div>
        </>
    )
}

export default CheckIn;