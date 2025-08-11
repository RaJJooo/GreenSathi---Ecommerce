import React from "react";
import { assets } from "../../assets/assets";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "./Card.css";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Card = () => {
  return (
    <div className="container">
      <Swiper
        modules={[Navigation, Pagination]}
        loop={true}
        spaceBetween={30}
        pagination={{ clickable: true, dynamicBullets: true }}
        navigation={true}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="card-wrapper"
      >
        <SwiperSlide>
          <a href="#" className="card-link">
            <img src={assets.planting} alt="Saplings" className="card-image" />
            <p className="badge developer">Saplings</p>
            <h4 className="card-title">Make yourself happy</h4>
            <button className="card-button material-symbols-rounded">
              SHOP NOW!
            </button>
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a href="#" className="card-link">
            <img src={assets.cherry} alt="Strawberries" className="card-image" />
            <p className="badge developer">Fruits</p>
            <h4 className="card-title">Want to grow lots of Strawberries?</h4>
            <button className="card-button material-symbols-rounded">
              SHOP NOW!
            </button>
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a href="#" className="card-link">
            <img src={assets.succulent} alt="Succulents" className="card-image" />
            <p className="badge developer">Succulents</p>
            <h4 className="card-title">
              Teach your kids to grow beautiful succulents
            </h4>
            <button className="card-button material-symbols-rounded">
              SHOP NOW!
            </button>
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a href="#" className="card-link">
            <img src={assets.cocopeat1} alt="Cocopeat" className="card-image" />
            <p className="badge developer">Cocopeat</p>
            <h4 className="card-title">
              Not surviving in soil? Use cocopeat
            </h4>
            <button className="card-button material-symbols-rounded">
              SHOP NOW!
            </button>
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a href="#" className="card-link">
            <img src={assets.Seeds} alt="Cocopeat" className="card-image" />
            <p className="badge developer">Seeds</p>
            <h4 className="card-title">
              Get 100% quality seeds
            </h4>
            <button className="card-button material-symbols-rounded">
              SHOP NOW!
            </button>
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a href="#" className="card-link">
            <img src={assets.pots} alt="Cocopeat" className="card-image" />
            <p className="badge developer">Pots</p>
            <h4 className="card-title">
              Variety types of pots available!
            </h4>
            <button className="card-button material-symbols-rounded">
              SHOP NOW!
            </button>
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a href="#" className="card-link">
            <img src={assets.fertilizers} alt="Cocopeat" className="card-image" />
            <p className="badge developer">Fertilizers</p>
            <h4 className="card-title">
              For your healthy flowers and vegetables!
            </h4>
            <button className="card-button material-symbols-rounded">
              SHOP NOW!
            </button>
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a href="#" className="card-link">
            <img src={assets.indoors} alt="Cocopeat" className="card-image" />
            <p className="badge developer">Indoor Plants</p>
            <h4 className="card-title">
              Not surviving in soil? Use cocopeat
            </h4>
            <button className="card-button material-symbols-rounded">
              SHOP NOW!
            </button>
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a href="#" className="card-link">
            <img src={assets.access} alt="Cocopeat" className="card-image" />
            <p className="badge developer">Accessories</p>
            <h4 className="card-title">
              Not surviving in soil? Use cocopeat
            </h4>
            <button className="card-button material-symbols-rounded">
              SHOP NOW!
            </button>
          </a>
        </SwiperSlide>

      </Swiper>
    </div>
  );
};

export default Card;
