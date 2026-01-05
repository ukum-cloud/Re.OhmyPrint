import { useState } from "react";

import type { Swiper as SwiperType } from "swiper";

import TabBanner from "../components/TabBanner";

const category = [
  { id: 1, name: "쿠폰" },
  { id: 2, name: "간판" },
  { id: 4, name: "명함" },
  { id: 5, name: "현수막" },
  { id: 6, name: "실사출력" },
  { id: 7, name: "홍보용품" },
  { id: 8, name: "카탈로그" },
];

const Home = () => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverCate, setHoverCate] = useState<string | null>(null);

  return (
    <>
      <div className="main-wrap">
        <div className="inner">
          <div className="main-top">
            <div className="category-wrap">
              {category.map((c, idx) => {
                const isActive = activeIndex === idx || hoverCate === c.name;

                return (
                  <div
                    key={c.id}
                    className={`category-item ${isActive ? "active" : ""}`}
                    onClick={() => swiper?.slideTo(idx)}>
                    {c.name}
                  </div>
                );
              })}
            </div>
            <TabBanner
              onSwiper={setSwiper}
              onSlideChange={(idx: number) => setActiveIndex(idx)}
              onHoverCate={setHoverCate}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
