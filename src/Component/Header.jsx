import NavBar from "./NavBar";
import Airlogo from "../assets/Airlogo.png"
import "../Component/Header.css"
function Header() {
    return (
        <>
            <div className="header">
                <div>
                    <img className="logo" src={Airlogo} alt="logo" />
                </div>
                <div >
                    <NavBar />
                </div>
            </div>
        </>
    )
}
export default Header;