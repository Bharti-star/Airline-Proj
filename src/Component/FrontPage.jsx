import "../Component/FrontPage.css";
import Button from "./Button";
import Image from "./Image";
import Card from "./Card";
import { Link } from "react-router-dom";

import topRightarrow from "../assets/TopRightarrow.png";
import AirSit from "../assets/AirSit.png";
import AirSit1 from "../assets/AirSit1.png";
import AirSit2 from "../assets/AirSit2.png";
import AirWings from "../assets/AirWings.jpg";
import Window from "../assets/Window.jpg";
import Wings from "../assets/Wings.jpg";
import TopAir from "../assets/TopAir.jpg";
import river from "../assets/river.jpg";
import Lucerne from "../assets/Lucerne.jpg";
import Lucerne1 from "../assets/Lucerne1.jpg";
import Lucerne2 from "../assets/Lucerne2.jpg";
import Lucerne3 from "../assets/Lucerne3.jpg";

const FrontPage = () => {
    return (
        <div className="front-page">
            {/* Hero section: existing desktop layout preserved */}
            <div className="backgroundImage">
                <div id="background">
                    <div className="back d-flex justify-content-space-around">
                        <div className="p-5 back-1st-div">
                            <p style={{ fontSize: "15px", color: "black" }}>
                                Find and book best flight quickly. Compare prices select your airline and
                                book with confidence - All in one place.
                            </p>

                            <div className="d-flex justify-content-between">
                                <Link to="/Booking">
                                    <Button btn="Booking Now" bg="#334a63" height="40px" width="170px" color="white" />
                                </Link>
                                <Link to="/Booking">
                                    <Image
                                        img={topRightarrow}
                                        bg="#C8E838"
                                        height="40px"
                                        br="100%"
                                        margin="8px 0px 10px 2px"
                                    />
                                </Link>
                            </div>
                        </div>

                        <div className="m-5 p-3 rounded-5 bg-light">
                            <div className="d-flex justify-content-evenly">
                                <Button btn="One Way" bg="#C8E83A" width="100px" color="black" />
                                <Button btn="Round" bg="#F3FCCB" width="100px" color="black" />
                                <Button btn="Multi City" bg="#F3FCCB" width="100px" color="black" />
                            </div>

                            <div className="d-flex justify-content-between mt-2 gap-3">
                                <Button btn="One Way" bg="#DAE4E6" width="125px" height="80px" color="black" />
                                <Button btn="One Way" bg="#DAE4E6" width="125px" height="80px" color="black" />
                                <Button btn="One Way" bg="#DAE4E6" width="125px" height="80px" color="black" />
                                <Button btn="One Way" bg="#DAE4E6" width="120px" height="80px" color="black" />
                                <Button btn="One Way" bg="#DAE4E6" width="120px" height="80px" color="black" />
                                <Button btn="One Way" bg="#DAE4E6" width="120px" height="80px" color="black" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cheap flight link */}
            <div className="cheap-flights-link">
                <Link to="/Deals">
                    <Button
                        btn="Cheap flights on SkyFlew"
                        bg="#DAE4E6"
                        color="#43453D"
                        width="300px"
                    />
                </Link>
            </div>

            {/* Discount banner */}
            <div className="banner">
                <div className="discount-label">Discount</div>
                <h2>SkyFlew Flights</h2>
                <p>
                    SkyFlew Flights makes finding and booking cheap flights simple and fast.
                    We offer great deals on one-way, return, international, and multi-city trips.
                </p>
            </div>

            {/* Flight deals introduction */}
            <div className="alignment">
                <p className="paragraph1">
                    Your primary flight deals <br />
                    begin to feel left out.
                </p>
                <div className="d-flex justify-content-between">
                    <Button btn="Explore more" color="black" bg="#C8E838" width="130px" height="40px" />
                    <Image
                        img={topRightarrow}
                        bg="#C8E838"
                        height="40px"
                        br="100%"
                        margin="8px 0px 10px 2px"
                    />
                </div>
            </div>

            <div className="flight-image-gallery">
                <Image img={AirSit} height="334px" br="40px" width="100%" />
                <Image img={AirSit1} height="334px" br="40px" width="100%" />
                <Image img={AirSit2} height="334px" br="40px" width="100%" />
            </div>

            {/* Tour package buttons */}
            <p className="paragraph1 tour-intro" style={{ textAlign: "center" }}>
                Our tour package guarantees a <br />
                smooth and unforgetteble advanture.
            </p>

            <div className="tour-buttons">
                <Button btn="Explore more" color="black" bg="#DAE4E6" height="40px" width="100%" />
                <Button btn="Explore more" color="black" bg="#C8E838" height="40px" width="100%" />
                <Button btn="Explore more" color="black" bg="#DAE4E6" height="40px" width="100%" />
                <Button btn="Explore more" color="black" bg="#DAE4E6" height="40px" width="100%" />
            </div>

            {/* Aircraft image gallery */}
            <div className="aircraft-gallery">
                <Image img={AirWings} height="300px" br="30px" width="100%" />
                <Image img={Window} height="300px" br="30px" width="100%" />
                <Image img={TopAir} height="300px" br="30px" width="100%" />
                <Image img={Wings} height="300px" br="30px" width="100%" />
            </div>

            <div className="home-slider-controls">
                <div className="circle" style={{ color: "#43453D" }}>&#8592;</div>
                <div className="line"></div>
                <div className="circle" style={{ color: "#43453D" }}>&#8594;</div>
            </div>

            {/* Frequently asked questions */}
            <div className="faq-heading-section">
                <p className="faq-heading">Frequently Asked <br />Questions.</p>
                <div className="faq-description">
                    <p style={{ color: "black" }}>
                        This guide explain how skyFlew flights <br />meets your daily flight needs.
                    </p>
                    <div className="faq-arrows">
                        <div className="circle" style={{ color: "#43453D" }}>&#8592;</div>
                        <div
                            className="circle"
                            style={{ backgroundColor: "#C8E838", color: "#43453D", border: "none" }}
                        >
                            &#8594;
                        </div>
                    </div>
                </div>
            </div>

            <div className="faq-cards">
                <Card
                    title="How to book cheap flights on SkyFlew Flight?"
                    text="People often don’t know how to respond to my depression. They don’t know what to say, when all you to respond to my depressio what to say, when "
                    variant="dark"
                    
                />
                <Card title="Eight tips for booking cheap flights" variant="light" fsH="20px" />
                <Card title="Eight tips for booking cheap flights" variant="light" fsH="20px" />
                <Card title="Eight tips for booking cheap flights" variant="light" fsH="20px" />
            </div>

            {/* Top visited places */}
            <div className="visited-intro">
                <p className="visited-title">Top visited places.</p>
                <p className="visited-description">
                    This guide explain how SkyFlew flights meets your daily flight needs by offering a <br />
                    range of convenient options tailored to your busy schedule.
                </p>
            </div>

            <div className="destination-buttons">
                <Button btn="Nepal" color="black" bg="#DAE4E6" height="40px" width="100%" />
                <Button btn="Switzerland" color="black" bg="#C8E838" height="40px" width="100%" />
                <Button btn="Dubai" color="black" bg="#DAE4E6" height="40px" width="100%" />
                <Button btn="Sweden" color="black" bg="#DAE4E6" height="40px" width="100%" />
            </div>

            <div className="destination-gallery">
                <div className="destination-main-image">
                    <Image img={river} height="450px" br="30px" width="100%" />
                </div>
                <div className="destination-side-gallery">
                    <div className="destination-side-row">
                        <Image img={Lucerne} height="200px" br="30px" width="100%" />
                        <Image img={Lucerne1} height="200px" br="30px" width="100%" />
                    </div>
                    <div className="destination-side-row">
                        <Image img={Lucerne2} height="200px" br="30px" width="100%" />
                        <Image img={Lucerne3} height="200px" br="30px" width="100%" />
                    </div>
                </div>
            </div>

            {/* Sign-in and benefits section */}
            <div className="sign-in-section">
                <div className="sign-in-copy">
                    <Button
                        btn="Travel more, spend less"
                        color="#43453D"
                        bg="#DAE4E6"
                        width="263px"
                        height="36px"
                    />
                    <p className="sign-in-title">
                        Sign in, <br />
                        <span>save</span> money
                    </p>
                    <p className="sign-in-description">
                        Save 10% or more at participating properties - <br />
                        just look for the blue Genius label
                    </p>
                    <div className="sign-in-action">
                        <Button btn="Sign in" color="black" width="100px" height="40px" bg="#C8E838" />
                        <Image
                            img={topRightarrow}
                            bg="#C8E838"
                            height="40px"
                            br="100%"
                            margin="8px 0px 10px 2px"
                        />
                    </div>
                </div>

                <div className="sign-in-offers">
                    <div className="sign-in-offer-row">
                        <Card title="Book now pay at the property" variant="light" fs="16px" />
                        <Card
                            title="2+ million hotels listed worldwide. Hotels, guest houses, apartments, and more..."
                            text="Hotels, guest houses, apartments, and more..."
                            variant="light"
                            fs="16px"
                            bg="linear-gradient(25.12deg, #221164 25.28%, #381DA7 37.22%, #1E105B 50.27%, #381DA7 62.58%, #2B1781 74.88%, #381DA7 86.82%)"
                        />
                    </div>
                    <div className="sign-in-trust-card">
                        <Card
                            title="Trusted 24/7 customer service you can rely on."
                            variant="light"
                            fs="20px"
                            width="100%"
                            height="150px"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FrontPage;
