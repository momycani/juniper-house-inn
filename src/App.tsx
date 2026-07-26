import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Welcome from "./components/Welcome";
import Rooms from "./components/Rooms";
import Amenities from "./components/Amenities";
import Breakfast from "./components/Breakfast";
import Explore from "./components/Explore";
import Gallery from "./components/Gallery";
import Guestbook from "./components/Guestbook";
import StayDetails from "./components/StayDetails";
import ReservationForm from "./components/ReservationForm";
import Footer from "./components/Footer";

function App() {
  const [preferredRoom, setPreferredRoom] = useState("");
  const [preferredActivity, setPreferredActivity] = useState("");

  return (
    <div className="site-wrapper">
      <Header />

      <main>
        <Hero />
        <Welcome />

        <Rooms onRequestRoom={setPreferredRoom} />

        <Amenities />
        <Breakfast />

        <Explore onAddActivity={setPreferredActivity} />

        <Gallery />
        <Guestbook />
        <StayDetails />

        <ReservationForm
          preferredRoom={preferredRoom}
          preferredActivity={preferredActivity}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;