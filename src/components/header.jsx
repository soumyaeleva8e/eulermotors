import React from 'react';

export default function Header() {
  return (
    <header className="header_main sticky">
      <div className="header_logo">
        <a href="#!"> 
          <img src="images/logo.png" alt="logo" /> 
        </a>
      </div>

      <div className="right_menu">
        <div className="menu_part" id="my_menu">
          <ul className="main_ul">
            <li className="menu_dropdown">
              <a href="#">Product</a> 
              <button className="menu_arrow">
                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none">
                  <path 
                    fillRule="evenodd" 
                    clipRule="evenodd" 
                    d="M2.84088 7.05556C3.17039 6.72611 3.70462 6.72611 4.03412 7.05556L9.0625 12.084L14.0909 7.05556C14.4204 6.72611 14.9546 6.72611 15.2841 7.05556C15.6136 7.38508 15.6136 7.91934 15.2841 8.24885L9.65914 13.8739C9.32963 14.2033 8.79537 14.2033 8.46586 13.8739L2.84088 8.24885C2.51137 7.91934 2.51137 7.38508 2.84088 7.05556Z" 
                    fill="currentColor"
                  />
                </svg>
              </button>
            </li>
            <li><a href="#">Network</a></li>
            <li><a href="#">Vehicle Intelligence</a></li>
            <li><a href="#">Showrooms</a></li>
          </ul>
        </div>
      </div>

      <div className="right_menu_search">
        <div className="language_box">
          <select>
            <option value="">En</option>
            <option value="">En</option>
          </select>
        </div>

        <div className="dextop_menu_toggle">
          <img src="images/dextop_menu_img.png" alt="" />
        </div>

        <div className="mobile_menu_toggle">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
}
