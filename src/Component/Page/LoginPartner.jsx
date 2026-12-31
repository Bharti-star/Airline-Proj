import "./LoginPartner.css";
import LoginPartnr from "../../assets/LoginPartnr.jpg";
const LoginPartner = () => {
    return (
        <>

            <center>
                <div className="parent-login-div">
                    <div>
                        <img className="image" src={LoginPartnr} alt="Logo" width="150" />
                    </div>
                    <div className="form">
                        <h5 style={{color:"#ffffff",marginTop:"40px",marginBottom:"20px"}}>Partner Login</h5>
                        <form>
                            {/* <label>Number :</label> */}
                            <input type="number" placeholder="Enter No." style={{fontSize:"small",color:"#ffffff"}} />
                            
                            {/* <label>Email :</label> */}
                            <input type="email" placeholder="Enter Email" style={{fontSize:"small",color:"#ffffff"}} />

                            <button type="submit">Continue</button>
                        </form>
                        <p>Don't have an account? Register<button type="button">Register</button></p>
                    </div>
                </div>
            </center>

        </>
    )
}
export default LoginPartner;