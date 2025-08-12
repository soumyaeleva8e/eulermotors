export default function BookRide() {
    return(
        
  <section className="book_ride_section">
    <div className="container">
      <div className="flex book_ride_row">
        <div className="book_ride_left">
          <div className="book_ride_img">
            <img src="images/home/nearby-bg.png" alt="" srcSet="" />
          </div>
        </div>
        <div className="book_ride_right">
          <div className="fs-22 book_ride_content">
            <span className="book_ride_find fs-18">Find Nearby Dealers</span>
            <h3 className="fs-56">Book Your Free Test Drive Nearby</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur. Ac libero sed eleifend
              dolor euismod mattis
            </p>
            <a href="#" className="fs-22 primary-btn">
              <span>Book A Test ride</span>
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
    </div>
  </section>
  
    );
}