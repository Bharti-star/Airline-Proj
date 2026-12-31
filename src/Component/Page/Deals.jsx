import { useState } from "react";
import Header from "../Header";
import "../page/Deals.css"
import AirSit from "../../assets/AirSit.png";
import AirSit1 from "../../assets/AirSit1.png";
import AirSit2 from "../../assets/AirSit2.png";
import Footer from "../Footer";

// import { Card } from "react-bootstrap";

function Deals() {
    const [selectedFare, setSelectedFare] = useState(null);
  return (
    <>
      <Header />
      <br /><br /><br /><br />

      {/* carousel   */}

      <div className="carousel">
        <div className="carousel-track">
          <img src={AirSit} alt="Slide 1" />
          <img src={AirSit1} alt="Slide 2" />
          <img src={AirSit2} alt="Slide 3" />
        </div>
      </div>



      {/* offer button  */}

      <div className="offerBtn">
        <button type="button" className="ofrBtn">All offer</button>
        <button type="button" className="ofrBtn">All offer</button>
        <button type="button" className="ofrBtn">All offer</button>
        <button type="button" className="ofrBtn">All offer</button>
      </div>

      {/* offer cards */}

      <div className="oferCard">

        <div className="card1">
          <h5>Getway ✈</h5>
          <h1>Sale</h1>
          <h6 className="date">1st-7st November,2025</h6>
          <span>T&C apply</span>
          <h5>Getaway</h5>
          <p>Book domestic flight with
            fairs starting at 1,599 <button>↗</button>
          </p>
        </div>

        <div className="card1">
          <h5>Getway ✈</h5>
          <h1>Sale</h1>
          <h6 className="date">1st-7st November,2025</h6>
          <span>T&C apply</span>
          <h5>Getaway</h5>
          <p>Book domestic flight with
            fairs starting at 1,599 <button>↗</button>
          </p>
        </div>

        <div className="card1">
          <h5>Getway ✈</h5>
          <h1>Sale</h1>
          <h6 className="date">1st-7st November,2025</h6>
          <span>T&C apply</span>
          <h5>Getaway</h5>
          <p>Book domestic flight with
            fairs starting at 1,599 <button>↗</button>
          </p>
        </div>

        <div className="card1">
          <h5>Getway ✈</h5>
          <h1>Sale</h1>
          <h6 className="date">1st-7st November,2025</h6>
          <span>T&C apply</span>
          <h5>Getaway</h5>
          <p>Book domestic flight with
            fairs starting at 1,599 <button>↗</button>
          </p>
        </div>

        <div className="card1">
          <h5>Getway ✈</h5>
          <h1>Sale</h1>
          <h6 className="date">1st-7st November,2025</h6>
          <span>T&C apply</span>
          <h5>Getaway</h5>
          <p>Book domestic flight with
            fairs starting at 1,599 <button>↗</button>
          </p>
        </div>

        <div className="card1">
          <h5>Getway ✈</h5>
          <h1>Sale</h1>
          <h6 className="date">1st-7st November,2025</h6>
          <span>T&C apply</span>
          <h5>Getaway</h5>
          <p>Book domestic flight with
            fairs starting at 1,599 <button>↗</button>
          </p>
        </div>

        <div className="card1">
          <h5>Getway ✈</h5>
          <h1>Sale</h1>
          <h6 className="date">1st-7st November,2025</h6>
          <span>T&C apply</span>
          <h5>Getaway</h5>
          <p>Book domestic flight with
            fairs starting at 1,599 <button>↗</button>
          </p>
        </div>

        <div className="card1">
          <h5>Getway ✈</h5>
          <h1>Sale</h1>
          <h6 className="date">1st-7st November,2025</h6>
          <span>T&C apply</span>
          <h5>Getaway</h5>
          <p>Book domestic flight with
            fairs starting at 1,599 <button>↗</button>
          </p>
        </div>
      </div>

      {/* booking card  */}

      <div className="booking-wrapper">

        <div className="flight-booking">

          <div className="booking-top">

            <button className="active">
              ✈ Flights
            </button>

            <button>
              🏨 Hotels
            </button>

            <button>
              🗺 Sight Seeing
            </button>

          </div>

          <div className="trip-row">

            <label>
              <input type="radio" name="trip" defaultChecked />
              One Way
            </label>

            <label>
              <input type="radio" name="trip" />
              Round Trip
            </label>

            <label>
              <input type="radio" name="trip" />
              Multi City
            </label>

            <select>
              <option>INR</option>
              <option>USD</option>
            </select>

          </div>

          <div className="flight-search">

            <div className="search-item">
              <span>From</span>
              <h4>Flying from?</h4>
              <p>Search by place / airport</p>
            </div>

            <div className="search-item">
              <span>To</span>
              <h4>Going to?</h4>
              <p>Search by place / airport</p>
            </div>

            <div className="search-item">
              <span>Departure</span>
              <h4>9 Nov</h4>
              <p>Sunday</p>
            </div>

            <div className="search-item">
              <span>Return</span>
              <h4>Add Date</h4>
              <p>Save more</p>
            </div>

            <div className="search-item">
              <span>Travellers</span>
              <h4>1 Passenger</h4>
            </div>

          </div>

          <div className="fare-row">

            <button
              className={selectedFare === "exclusive" ? "selected" : ""}
              onClick={() => setSelectedFare("exclusive")}
            >
              ₹ Exclusive
            </button>

            <button
              className={selectedFare === "students" ? "selected" : ""}
              onClick={() => setSelectedFare("students")}
            >
              Students
            </button>

            <button
              className={selectedFare === "family" ? "selected" : ""}
              onClick={() => setSelectedFare("family")}
            >
              Family & Friends
            </button>

            <button
              className={selectedFare === "promo" ? "selected" : ""}
              onClick={() => setSelectedFare("promo")}
            >
              Add Promo Code
            </button>

            <button className="search-btn">
              Search
            </button>

          </div>

        </div>

        <div className="offer-small-cards">

          <div className="small-card">

            <div>
              <h6>One click away</h6>
              <p>Find flights at lowest fare</p>
            </div>

            <div className="arrow-circle">
              ↗
            </div>

          </div>

          <div className="small-card">

            <div>
              <h6>One click away</h6>
              <p>Find flights at lowest fare</p>
            </div>

            <div className="arrow-circle">
              ↗
            </div>

          </div>

        </div>

      </div>

      {/* Daily flights cards   */}

      <div className="div1">

        <div className="card1_">2,200+ <br />Daily <br />flights</div>

        <div className="card2">

          <div className="card2-1">
            <card className="cardC">90+
              Domestic
              Destinations</card>
            <card className="cardC">90+
              Domestic
              Destinations</card>
          </div>

          <div className="card2-2">
            <card className="cardC">90+
              International
              Destinations</card>
            <card className="cardC">90+
              International
              Destinations</card>
          </div>

        </div>
      </div>




      <Footer />
    </>
  )
}

export default Deals;