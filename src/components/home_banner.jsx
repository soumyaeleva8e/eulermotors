"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    video: "images/home/video/banner_video.mp4",
    title: "Pioneering India's\nCommercial EV Revolution",
  },
  {
    video: "images/home/video/banner_video.mp4",
    title: "Pioneering India's\nCommercial EV Revolution",
  },
  {
    video: "images/home/video/banner_video.mp4",
    title: "Pioneering India's\nCommercial EV Revolution",
  },
];

const HomeBanner = () => {
  return (
    <section className="home_banner">
      <Swiper
        className="home_banner_slider"
        modules={[Navigation, Pagination, Autoplay]}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        slidesPerView={1}
        loop={false}
        pagination={{ clickable: true, el: ".custom-pagination" }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div className="slide-content">
              <video autoPlay muted loop>
                <source src={slide.video} type="video/mp4" />
              </video>
              <div className="home-slide-content">
                <div className="container">
                  <h2 className="fs-40">
                    {slide.title.split("\n").map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < slide.title.split("\n").length - 1 && <br />}
                      </span>
                    ))}
                  </h2>

                  <a href="#" className="fs-22 primary-btn">
                    <span>Explore more</span>
                    <span className="explore_icon">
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
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        <div className="container">
          <div className="pagination_button">
            <button id="toggleMute">
              <span className="mute_btn" style={{ display: "none" }}>
                {/* Mute SVG */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={14}
                  height={15}
                  viewBox="0 0 14 15"
                  fill="none"
                >
                  <g clipPath="url(#clip0_733_512)">
                    <path
                      d="M10.9703 1.20563C10.9703 1.02432 10.8653 0.85254 10.7031 0.776196C10.5313 0.690309 10.3404 0.718938 10.1973 0.833454L5.96973 4.20215L10.9703 9.2027V1.20563Z"
                      fill="#FEFDFD"
                    />
                    <path
                      d="M13.6948 13.2739L1.28887 0.867899C1.10278 0.68181 0.800266 0.68181 0.614176 0.867899C0.428087 1.05399 0.428087 1.3565 0.614176 1.54259L3.61642 4.54579H3.33681C3.04097 4.54579 2.78331 4.67939 2.61153 4.88934C2.46839 5.05157 2.3825 5.27106 2.3825 5.50009V9.31731C2.3825 9.84218 2.81194 10.2716 3.33681 10.2716H5.55079L10.1983 13.9839C10.2841 14.0507 10.3891 14.0888 10.4941 14.0888C10.5609 14.0888 10.6372 14.0697 10.704 14.0411C10.8663 13.9648 10.9712 13.793 10.9712 13.6117V11.9006L13.0192 13.9485C13.1127 14.0421 13.2348 14.0888 13.357 14.0888C13.4791 14.0888 13.6013 14.0421 13.6948 13.9495C13.8809 13.7625 13.8809 13.4609 13.6948 13.2739Z"
                      fill="#FEFDFD"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_733_512">
                      <rect
                        width="13.3625"
                        height="13.3625"
                        fill="white"
                        transform="translate(0.472656 0.726318)"
                      />
                    </clipPath>
                  </defs>
                </svg>
              </span>
              <span className="unmute_btn" style={{ display: "none" }}>
                {/* Unmute SVG */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={14}
                  height={15}
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  x="0px"
                  y="0px"
                  viewBox="0 0 1080 1080"
                  xmlSpace="preserve"
                >
                  <path
                    fill="#ffffff"
                    className="unmute_btn"
                    d="M563.79,65.54c10.33-8.33,24.44-9.85,36.43-4.13c11.91,5.78,19.49,17.83,19.49,31.05v895.12
            c0,13.22-7.57,25.27-19.49,30.99c-4.75,2.27-9.85,3.45-14.94,3.45c-7.64,0-15.29-2.55-21.55-7.5L228.88,746.59H68.86
            C30.92,746.59,0,715.74,0,677.73V402.31c0-37.94,30.92-68.86,68.86-68.86h160.02L563.79,65.54z M844.76,181.33
            c13.43-13.5,35.18-13.63,48.75-0.21c91.44,90.61,141.71,211.53,141.71,340.49s-50.26,249.88-141.71,340.43
            c-6.75,6.68-15.56,9.98-24.31,9.98c-8.81,0-17.62-3.37-24.44-10.12c-13.36-13.49-13.22-35.32,0.21-48.75
            c78.29-77.6,121.4-181.09,121.4-291.54s-43.11-214-121.4-291.6C831.54,216.65,831.4,194.82,844.76,181.33z M747.67,278.42
            c13.36-13.43,35.12-13.63,48.68-0.28c65.28,64.38,101.15,150.86,101.15,243.47c0,92.61-35.88,179.09-101.15,243.34
            c-6.75,6.68-15.49,9.98-24.23,9.98c-8.82,0-17.7-3.37-24.45-10.19c-13.35-13.56-13.22-35.39,0.28-48.68
            c52.05-51.37,80.69-120.43,80.69-194.45c0-74.02-28.64-143.08-80.69-194.45C734.45,313.74,734.32,291.98,747.67,278.42z"
                    style={{}}
                  />
                </svg>
              </span>
            </button>
            <div className="button_box">
              <div className="swiper-button swiper-button-prev" />
              <div className="swiper-button swiper-button-next" />
            </div>
            <div className="custom-pagination" />
          </div>
        </div>
      </Swiper>
    </section>
  );
};

export default HomeBanner;
