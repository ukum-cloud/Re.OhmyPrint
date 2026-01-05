import { useState } from "react";
import "./scss/header.scss";

const Header = () => {
  const [openModal] = useState(true);
  return (
    <>
      {openModal && (
        <div className="header-modal">
          <p className="modal-content-wrap">
            <span className="modal-text">Welcome 신규회원 3000포인트증정!!</span>
            <span className="modal-img">
              <img src="/images/modal-phone.png" alt="" />
            </span>
          </p>
        </div>
      )}
      <header>
        <div className="header-inner">
          <div className="header-left">
            <img src="/images/btn_ham.png" alt="" />
          </div>
          <div className="header-center">
            <h1 className="main-logo">
              <img src="/images/sub-logo.png" alt="main-logo" />
            </h1>
          </div>
          <div className="header-right">
            <p className="header-search-warp">
              <span>
                <input type="text" />
              </span>
              <img src="/images/btn_search.png" alt="search-btn" />
            </p>
            <p>
              <img src="/images/btn_user.svg" alt="" style={{ color: "red" }} />
            </p>
            <p>
              <img src="/images/btn_cart.png" alt="" />
            </p>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
