import React from "react";
import Popular from "../components/Popular";
import Card from "../components/Card/Card";
import Collection_navbar from "../components/Collection_navbar/Collection_navbar";
import Offers from "../components/Offers/Offers";
import Todayspecial from "../components/Todayspecial";
import Seeall from "../components/Seeall"
import PreFooter from "../components/PreFooter";
import Footer from "../components/Footer/Footer";
import Popular_indoor from "../components/Popular_indoor";
import Popular_veg from "../components/Popular_veg";

const Collection = () => {
  return (
    <div>
      <Collection_navbar />
      <Card />
      <Todayspecial />
      <Offers />
      <Popular />
      <Seeall/>
      <Popular_indoor/>
      <Seeall/>
      <Popular_veg/>
      <Seeall/>
      <PreFooter/>
      <Footer/>
    </div>
  );
};

export default Collection;
