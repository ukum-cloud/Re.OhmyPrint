import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./scss/TabBanner.scss";

import { tabCategory } from "../data/TabCate";
import SubTabBanner from "./SubTabBanner";

interface Props {
  onHoverCate: (cate: string | null) => void;
  onSwiper: (swiper: SwiperType) => void;
  onSlideChange: (idx: number) => void;
}

const TabBanner = ({ onHoverCate, onSwiper, onSlideChange }: Props) => {
  return (
    <div className="main-section">
      <Swiper
        direction="horizontal"
        modules={[Navigation, Pagination]} // ⭐ 핵심
        navigation
        // pagination={{ clickable: true }}
        onSwiper={onSwiper}
        onSlideChange={(swiper) => onSlideChange(swiper.activeIndex)}>
        {tabCategory.map((t, idx) => (
          <SwiperSlide key={idx}>
            <div className="swiper-bg">
              <span className="swiper-left">
                <p>{t.mainName}</p>
                <img src={t.mainImage} alt="" />
              </span>
              <SubTabBanner subImage={t.subImage} onHoverCate={onHoverCate} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TabBanner;
