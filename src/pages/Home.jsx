import React from "react";
import Hero from "../components/Hero";
import LatestCollection from "../components/LatestCollection";
import Popular from "../components/Popular";
import Offers from "../components/Offers/Offers";
import Todayspecial from "../components/Todayspecial";
import Seeall from "../components/Seeall";
import PreFooter from "../components/PreFooter";
import Footer from "../components/Footer/Footer";


const Home = () => {
  return (
    <div className="m-0 p-0">
      <Hero />
      <Todayspecial />
      <Offers />
      <Popular />
      <Seeall/>
      <PreFooter/>
      <Footer/>
    </div>
  );
};

export default Home;
