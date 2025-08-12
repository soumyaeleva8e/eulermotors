"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css/pagination";


const customers = [
  {
    name: "Rohan Saini | Delhi",
    text:
      "Lorem ipsum dolor sit amet consectetur. Pulvinar libero velit id amet nulla sed. Nisi id arcu elementum amet est. Nulla ipsum a massa viverra fringilla proin. Tristique sed ut amet posuere. Odio leo varius pulvinar diam at etiam",
    video: "https://www.youtube.com/embed/yAoLSRbwxL8?si=su6MVh96P74PpEk",
    thumb: "images/home/customer_img.png",
    content:
      "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum"
  },
  {
    name: "Rohan Saini | Delhi",
    text:
      "Lorem ipsum dolor sit amet consectetur. Pulvinar libero velit id amet nulla sed. Nisi id arcu elementum amet est. Nulla ipsum a massa viverra fringilla proin. Tristique sed ut amet posuere. Odio leo varius pulvinar diam at etiam",
    video: "https://www.youtube.com/embed/yAoLSRbwxL8?si=su6MVh96P74PpEk",
    thumb: "images/home/customer_img.png",
    content:
      "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum"
  },
  {
    name: "Rohan Saini | Delhi",
    text:
      "Lorem ipsum dolor sit amet consectetur. Pulvinar libero velit id amet nulla sed. Nisi id arcu elementum amet est. Nulla ipsum a massa viverra fringilla proin. Tristique sed ut amet posuere. Odio leo varius pulvinar diam at etiam",
    video: "https://www.youtube.com/embed/yAoLSRbwxL8?si=su6MVh96P74PpEk",
    thumb: "images/home/customer_img.png",
    content:
      "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum"
  }
];

export default function Customer() {
  return (
    <section className="customer_section">
      <div className="container">
        <div className="section_top_content fs-22">
          <h2 className="fs-56"> Customer Speak</h2>
        </div>
        {/* Swiper */}
        <Swiper
          modules={[Navigation, Pagination]}
          navigation={{
            nextEl: ".customer-next",
            prevEl: ".customer-prev"
          }}
          pagination={{
            el: ".swiper-pagination",
            clickable: true
          }}
          slidesPerView={1}
          loop={false}
          className="customer_slider"
        >
          {customers.map((customer, idx) => (
            <SwiperSlide key={idx}>
              <div className="customer_box">
                <div className="flex customer_row">
                  <div className="customer_left">
                    <div className="customer_top_icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={167}
                        height={167}
                        viewBox="0 0 167 167"
                        fill="none"
                      >
                        <path
                          d="M6 20.875C2.68629 20.875 0 23.5613 0 26.875V131.64C0 136.985 6.46285 139.662 10.2426 135.882L60.8676 85.2574C61.9929 84.1321 62.625 82.606 62.625 81.0147V26.875C62.625 23.5613 59.9387 20.875 56.625 20.875H6Z"
                          fill="red"
                          fillOpacity="0.07"
                        />
                        <path
                          d="M110.375 20.875C107.061 20.875 104.375 23.5613 104.375 26.875V131.64C104.375 136.985 110.838 139.662 114.618 135.882L165.243 85.2574C166.368 84.1321 167 82.606 167 81.0147V26.875C167 23.5613 164.314 20.875 161 20.875H110.375Z"
                          fill="red"
                          fillOpacity="0.07"
                        />
                      </svg>
                    </div>
                    <div className="flex fs-22  customer_content">
                      <h3 className="fs-32">{customer.name}</h3>
                      <p>{customer.text}</p>
                    </div>
                  </div>
                  <div className="customer_right">
                    <div className="customer_img">
                      <div className="cover">
                        <iframe
                          controls=""
                          className="video"
                          width={420}
                          height="100%"
                          src={customer.video}
                          title="Customer Video"
                        ></iframe>
                        <div className="video-btn play_bnt">
                          <a href="#" tabIndex={0}>
                            <img
                              src="images/home/video_icon.svg"
                              alt=""
                              srcSet=""
                            />
                          </a>
                        </div>
                        <img
                          className="thumb"
                          src={customer.thumb}
                          alt="Customer"
                          loading="lazy"
                          style={{ maxWidth: "100%", height: "auto" }}
                        />
                        <div className="thumb" id="thumb-content">
                          <p className="common-conetnt">{customer.content}</p>
                        </div>
                      </div>
                      <div className="popup-icon">
                        <button
                          className="button popup-youtube"
                          type="button"
                          title="Love at First Sight"
                        >
                          <img
                            src="images/home/video_icon.svg"
                            alt=""
                            srcSet=""
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
          <div className="container">
            <div className="pagination_button">
              <div className="customer_button">
                <div className="button_box">
                  <div className="swiper-button-prev customer-prev" />
                  <div className="swiper-button-next customer-next" />
                </div>
                <div className="swiper-pagination" />
                <div className="custom-pagination">
                  <div className="slide-count">
                    <span id="current-customer">01</span>/{customers.length.toString().padStart(2, "0")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Swiper>
        <div className="build_quality_btn customer_bottom_btn">
          <button>
            Book A Test Ride{" "}
            <span>
              <img src="images/product/test-ride.gif" alt="" srcSet="" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
