
import Header from "../Header";
import "./Trips.css";

function Trips() {
    return (
        <div id="trips">
            <Header />

            <div className="trips-menu">

                <div className="menu-column">
                    <h5><i className="bi bi-airplane"></i> My trips</h5>
                    <p>Find & view bookings</p>
                    <p>Upgrade to SkyFlew</p>

                    <h5><i className="bi bi-cup-straw"></i> My trips</h5>
                    <p>Edit booking</p>
                    <p>Change flight</p>
                    <p>Cancel flight</p>
                    <p>Split PNR</p>
                    <p>Update SkyFlew Blue Chip Number</p>
                </div>

                <div className="menu-column">
                    <h5><i className="bi bi-people-fill"></i> Customise your journey</h5>
                    <p>6E Add-on, services & fares</p>
                    <p>Fees & Charges</p>

                    <h5><i className="bi bi-person-raised-hand"></i> Plan B</h5>
                    <p>Change, cancel or refund</p>
                </div>

                <div className="menu-column">
                    <h5><i className="bi bi-building"></i> Others</h5>
                    <p>Flight status</p>
                    <p>Track refund</p>
                    <p>View GST invoice</p>
                    <p>Codeshare</p>
                </div>

            </div>
        </div>
    );
}

export default Trips;
