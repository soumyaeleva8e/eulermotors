"use client";


import React, { useState } from "react";

export default function WhyEuler() {
  const [activeTab, setActiveTab] = useState("commitment");

  return (
    <section className="why_euler_tab_section">
      <div className="container">
        <div className="section_top_content fs-22">
          <h2 className="fs-56">Why Euler?</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur. Elementum aliquam sed dolor eu
            nisi nec lorem urna. Egestas dui facilisis aliquam nec lorem urna.
            Egestas dui facilisis aliquam
          </p>
        </div>
        <div className="row why_euler_tab_row">
          <div className="why_euler_tab_list">
            <ul className="fs-20 flex scrollbar">
              <li>
                <button
                  className={`why_euler_a${activeTab === "belief" ? " active" : ""}`}
                  onClick={() => setActiveTab("belief")}
                >
                  Our Belief
                </button>
              </li>
              <li>
                <button
                  className={`why_euler_a${activeTab === "approach" ? " active" : ""}`}
                  onClick={() => setActiveTab("approach")}
                >
                  Our Approach
                </button>
              </li>
              <li>
                <button
                  className={`why_euler_a${activeTab === "commitment" ? " active" : ""}`}
                  onClick={() => setActiveTab("commitment")}
                >
                  Our Commitment
                </button>
              </li>
            </ul>
          </div>
          {activeTab === "belief" && (
            <div className="why_euler_tab active" data-id="why_euler_tab1">
              <div className="performance_content">
                <div className="why_euler_content_row">
                  <div className="fs-22 why_euler_content">
                    <h3 className="fs-32">Our Belief</h3>
                    <p>
                      The shift to electric mobility is inevitable, and essential.
                      Euler Motors, was born with the belief to make this happen and
                      drive the EV revolution for India.1
                    </p>
                    <a href="#" className="fs-22 primary-btn">
                      <span>Enquire Now</span>
                      <span className="explore_icon">
                        {/* SVG icon unchanged */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="8" height="13" viewBox="0 0 8 13" fill="none">
                          <path d="M7.375 6.5C7.375 6.64386 7.32002 6.78785 7.21019 6.89768L1.58522 12.5227C1.36542 12.7424 1.0095 12.7424 0.789847 12.5227C0.570192 12.3029 0.570051 11.9469 0.789847 11.7273L6.01713 6.5L0.789846 1.27271C0.570051 1.05292 0.570051 0.696995 0.789846 0.47734C1.00964 0.257685 1.36556 0.257544 1.58522 0.47734L7.21019 6.10231C7.32002 6.21214 7.375 6.35614 7.375 6.5Z" fill="white" />
                        </svg>
                      </span>
                    </a>
                  </div>
                  <div className="why_euler_tab">
                    <div className="why_euler_tab_img">
                      <div className="accordion_img_row">
                        <div className="accordion_left">
                          <div className="accordion_img">
                            <img src="images/home/approach1.webp" alt="" />
                          </div>
                        </div>
                        <div className="accordion_right">
                          <div className="accordion_img">
                            <img src="images/home/approach2.webp" alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === "approach" && (
            <div className="why_euler_tab active" data-id="why_euler_tab2">
              <div className="performance_content">
                <div className="why_euler_content_row">
                  <div className="fs-22 why_euler_content">
                    <h3 className="fs-32">Our Approach</h3>
                    <p>
                      The shift to electric mobility is inevitable, and essential.
                      Euler Motors, was born with the belief to make this happen and
                      drive the EV revolution for India.2
                    </p>
                    <a href="#" className="fs-22 primary-btn">
                      <span>Enquire Now</span>
                      <span className="explore_icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="8" height="13" viewBox="0 0 8 13" fill="none">
                          <path d="M7.375 6.5C7.375 6.64386 7.32002 6.78785 7.21019 6.89768L1.58522 12.5227C1.36542 12.7424 1.0095 12.7424 0.789847 12.5227C0.570192 12.3029 0.570051 11.9469 0.789847 11.7273L6.01713 6.5L0.789846 1.27271C0.570051 1.05292 0.570051 0.696995 0.789846 0.47734C1.00964 0.257685 1.36556 0.257544 1.58522 0.47734L7.21019 6.10231C7.32002 6.21214 7.375 6.35614 7.375 6.5Z" fill="white" />
                        </svg>
                      </span>
                    </a>
                  </div>
                  <div className="why_euler_tab">
                    <div className="why_euler_tab_img">
                      <div className="accordion_img_row">
                        <div className="accordion_left">
                          <div className="accordion_img">
                            <img src="images/home/approach1.webp" alt="" />
                          </div>
                        </div>
                        <div className="accordion_right">
                          <div className="accordion_img">
                            <img src="images/home/approach2.webp" alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === "commitment" && (
            <div className="why_euler_tab active" data-id="why_euler_tab3">
              <div className="performance_content">
                <div className="why_euler_content_row">
                  <div className="fs-22 why_euler_content">
                    <h3 className="fs-32">Our Commitment</h3>
                    <p>
                      The shift to electric mobility is inevitable, and essential.
                      Euler Motors, was born with the belief to make this happen and
                      drive the EV revolution for India.3
                    </p>
                    <a href="#" className="fs-22 primary-btn">
                      <span>Enquire Now</span>
                      <span className="explore_icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="8" height="13" viewBox="0 0 8 13" fill="none">
                          <path d="M7.375 6.5C7.375 6.64386 7.32002 6.78785 7.21019 6.89768L1.58522 12.5227C1.36542 12.7424 1.0095 12.7424 0.789847 12.5227C0.570192 12.3029 0.570051 11.9469 0.789847 11.7273L6.01713 6.5L0.789846 1.27271C0.570051 1.05292 0.570051 0.696995 0.789846 0.47734C1.00964 0.257685 1.36556 0.257544 1.58522 0.47734L7.21019 6.10231C7.32002 6.21214 7.375 6.35614 7.375 6.5Z" fill="white" />
                        </svg>
                      </span>
                    </a>
                  </div>
                  <div className="why_euler_tab">
                    <div className="why_euler_tab_img">
                      <div className="accordion_img_row">
                        <div className="accordion_left">
                          <div className="accordion_img">
                            <img src="images/home/approach1.webp" alt="" />
                          </div>
                        </div>
                        <div className="accordion_right">
                          <div className="accordion_img">
                            <img src="images/home/approach2.webp" alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
