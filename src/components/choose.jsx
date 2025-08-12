"use client";
import React, { useRef, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

const threeWheelerSlides = Array(5).fill({
  img: "images/home/choose1.webp",
  title: "Euler HiLoad EV 1",
  fastCharge: "50 Km in 15 minutes Fast Charge",
  range: "110+km* RealRange™",
  price: "4,43,000*",
  location: "(Ex-showroom Delhi)",
});

const fourWheelerSlides = Array(4).fill({
  img: "images/home/choose1.webp",
  title: "Euler HiLoad EV 1",
  fastCharge: "50 Km in 15 minutes Fast Charge",
  range: "110+km* RealRange™",
  price: "4,43,000*",
  location: "(Ex-showroom Delhi)",
});

function ChooseCard({ slide }) {
  return (
    <div className="choose_box">
      <div className="choose_img">
        <img src={slide.img} alt="" />
      </div>
      <div className="fs-18 choose_content">
        <h3 className="fs-28">{slide.title}</h3>
        <h3 className="Km fs-22"></h3>
        <span>{slide.fastCharge}</span>
        <h3 className="Km fs-22"></h3>
        <span>{slide.range}</span>
        <span className="fs-24 prise_box">
          <span className="prise_icon">
            <i className="fa fa-inr" aria-hidden="true" />
          </span>
          {slide.price}
        </span>
        <p>{slide.location}</p>
        <div className="choose_card_btn">
          <a href="#" className="fs-22 primary-btn"></a>
          <span>Explore More</span>
          <span className="explore_icon"></span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={8}
            height={13}
            viewBox="0 0 8 13"
            fill="none"
          >
            <path
              d="M7.375 6.5C7.375 6.64386 7.32002 6.78785 7.21019 6.89768L1.58522 12.5227C1.36542 12.7424 1.0095 12.7424 0.789847 12.5227C0.570192 12.3029 0.570051 11.9469 0.789847 11.7273L6.01713 6.5L0.789846 1.27271C0.570051 1.05292 0.570051 0.696995 0.789846 0.47734C1.00964 0.257685 1.36556 0.257544 1.58522 0.47734L7.21019 6.10231C7.32002 6.21214 7.375 6.35614 7.375 6.5Z"
              fill="white"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function Choose() {
  const [activeTab, setActiveTab] = useState("lab1");
  const prevRef1 = useRef(null);
  const nextRef1 = useRef(null);
  const prevRef2 = useRef(null);
  const nextRef2 = useRef(null);

  return (
    <section className="choose_section">
      <div className="container">
        <div className="section_top_content fs-22">
          <h2 className="fs-56">Choose Your Drive</h2>
        </div>
        <ul className="fs-20 flex scrollbar">
          <li>
            <a
              href="#"
              className={`choose-a${activeTab === "lab1" ? " active" : ""}`}
              data-id="lab1"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("lab1");
              }}
            >
              Three Wheeler
            </a>
          </li>
          <li>
            <a
              href="#"
              className={`choose-a${activeTab === "lab2" ? " active" : ""}`}
              data-id="lab2"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("lab2");
              }}
            >
              Four Wheeler
            </a>
          </li>
        </ul>
        <div
          className={`choose_tab${activeTab === "lab1" ? " active" : ""}`}
          data-id="lab1"
          style={{ display: activeTab === "lab1" ? "block" : "none" }}
        >
          <div className="choose_box_top">
            <Swiper
              modules={[Navigation]}
              navigation={{
                prevEl: prevRef1.current,
                nextEl: nextRef1.current,
              }}
              onInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef1.current;
                swiper.params.navigation.nextEl = nextRef1.current;
                swiper.navigation.init();
                swiper.navigation.update();
              }}
              slidesPerView={1}
              spaceBetween={30}
              className="choose_slider"
            >
              {threeWheelerSlides.map((slide, idx) => (
                <SwiperSlide key={idx}>
                  <ChooseCard slide={slide} />
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="button_swiper_box">
              <div
                className="choose_btn choose-button-prev"
                ref={prevRef1}
                tabIndex={0}
                role="button"
                aria-label="Previous slide"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={12}
                  height={22}
                  viewBox="0 0 12 22"
                  fill="none"
                >
                  <path
                    d="M0.000235074 11.0108C0.000235063 11.261 0.0958657 11.5114 0.286884 11.7025L10.0702 21.4857C10.4524 21.868 11.0715 21.868 11.4535 21.4857C11.8356 21.1035 11.8358 20.4844 11.4535 20.1024L2.36192 11.0108L11.4535 1.91919C11.8358 1.5369 11.8358 0.917866 11.4535 0.535828C11.0712 0.153791 10.4522 0.153545 10.0702 0.535828L0.286884 10.3191C0.0958657 10.5101 0.000235085 10.7606 0.000235074 11.0108Z"
                    fill="black"
                    fillOpacity="0.6"
                  />
                </svg>
              </div>
              <div
                className="choose_btn choose-button-next"
                ref={nextRef1}
                tabIndex={0}
                role="button"
                aria-label="Next slide"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={13}
                  height={22}
                  viewBox="0 0 13 22"
                  fill="none"
                >
                  <path
                    d="M12.239 11.0108C12.239 11.261 12.1434 11.5114 11.9524 11.7025L2.16909 21.4857C1.78681 21.868 1.16777 21.868 0.785735 21.4857C0.403698 21.1035 0.403453 20.4844 0.785735 20.1024L9.87734 11.0108L0.785734 1.91919C0.403452 1.5369 0.403452 0.917866 0.785734 0.535828C1.16802 0.153791 1.78705 0.153545 2.16909 0.535828L11.9524 10.3191C12.1434 10.5101 12.239 10.7606 12.239 11.0108Z"
                    fill="black"
                    fillOpacity="0.6"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div
          className={`choose_tab${activeTab === "lab2" ? " active" : ""}`}
          data-id="lab2"
          style={{ display: activeTab === "lab2" ? "block" : "none" }}
        >
          <div className="choose_box_top">
            <Swiper
              modules={[Navigation]}
              navigation={{
                prevEl: prevRef2.current,
                nextEl: nextRef2.current,
              }}
              onInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef2.current;
                swiper.params.navigation.nextEl = nextRef2.current;
                swiper.navigation.init();
                swiper.navigation.update();
              }}
              slidesPerView={1}
              spaceBetween={30}
              className="choose_slider"
            >
              {fourWheelerSlides.map((slide, idx) => (
                <SwiperSlide key={idx}>
                  <ChooseCard slide={slide} />
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="button_swiper_box">
              <div
                className="choose_btn choose-button-prev"
                ref={prevRef2}
                tabIndex={0}
                role="button"
                aria-label="Previous slide"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={12}
                  height={22}
                  viewBox="0 0 12 22"
                  fill="none"
                >
                  <path
                    d="M0.000235074 11.0108C0.000235063 11.261 0.0958657 11.5114 0.286884 11.7025L10.0702 21.4857C10.4524 21.868 11.0715 21.868 11.4535 21.4857C11.8356 21.1035 11.8358 20.4844 11.4535 20.1024L2.36192 11.0108L11.4535 1.91919C11.8358 1.5369 11.8358 0.917866 11.4535 0.535828C11.0712 0.153791 10.4522 0.153545 10.0702 0.535828L0.286884 10.3191C0.0958657 10.5101 0.000235085 10.7606 0.000235074 11.0108Z"
                    fill="black"
                    fillOpacity="0.6"
                  />
                </svg>
              </div>
              <div
                className="choose_btn choose-button-next"
                ref={nextRef2}
                tabIndex={0}
                role="button"
                aria-label="Next slide"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={13}
                  height={22}
                  viewBox="0 0 13 22"
                  fill="none"
                >
                  <path
                    d="M12.239 11.0108C12.239 11.261 12.1434 11.5114 11.9524 11.7025L2.16909 21.4857C1.78681 21.868 1.16777 21.868 0.785735 21.4857C0.403698 21.1035 0.403453 20.4844 0.785735 20.1024L9.87734 11.0108L0.785734 1.91919C0.403452 1.5369 0.403452 0.917866 0.785734 0.535828C1.16802 0.153791 1.78705 0.153545 2.16909 0.535828L11.9524 10.3191C12.1434 10.5101 12.239 10.7606 12.239 11.0108Z"
                    fill="black"
                    fillOpacity="0.6"
                  />
                </svg>
              </div>
            </div>
          </div>
          <div className="choose_bottome_btn">
            <a href="#" className="primary_btn_outline">
              <span>View All</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
