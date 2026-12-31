import Header from "../Header";
import "./Login.css";
import LoginPartner from "./LoginPartner";
import LoginPartnr from "../../assets/Window.jpg";
// import LoginCustom from "../../assets/LoginCustom.jpg";
// import LoginPartner from "../LoginPartner";
const Login = () => {
    return (
        <>

            <Header />

            <LoginPartner /><br />
            <center>
                <div className="parent-login-div">
                    <div>
                        <img className="image" src={LoginPartnr} alt="Logo" width="150" />
                        {/* <Image img={Window} height="300px " br="30px" margin="70px 0px 0px 0px " /> */}
                    </div>
                    <div className="form">
                        <h5 style={{ color: "#ffffff", marginTop: "40px", marginBottom: "20px" }}>Login or Sign up  for <br /> SkyFlew as Customer</h5>
                        <form>
                            {/* <label>Number :</label> */}
                            <input type="number" placeholder="Enter No." style={{ fontSize: "small", color: "#ffffff" }} />

                            {/* <label>Email :</label> */}
                            <input type="email" placeholder="Enter Email" style={{ fontSize: "small", color: "#ffffff" }} />

                            <button type="submit">Continue</button>
                        </form>
                        <p>Don't have an account? Register<button type="button">Register</button></p>
                    </div>
                </div>
            </center>

        </>
    )
}
export default Login;