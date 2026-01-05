import { useCallback, useEffect, useRef, useState } from "react";

interface SubImage {
  img: string;
  cate: string;
  name: string;
}

interface Props {
  subImage: SubImage[];
  onHoverCate: (cate: string | null) => void;
}

const SubTabBanner = ({ subImage }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHover, setIsHover] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const startAuto = useCallback(() => {
    intervalRef.current = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % subImage.length);
    }, 3000);
  }, [subImage.length]);

  const stopAuto = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  }, []);

  const activeItem = subImage[activeIndex];

  useEffect(() => {
    startAuto();
    return stopAuto;
  }, [startAuto, stopAuto]);

  return (
    <>
      <div
        className="subtab-wrap"
        onMouseEnter={() => {
          setIsHover(true);
          stopAuto();
        }}
        onMouseLeave={() => {
          setIsHover(false);
          startAuto();
        }}>
        {subImage.map((st, idx) => {
          const isActive = !isHover && idx === activeIndex;

          return (
            <span key={idx} className={`subtab ${isActive ? "active" : ""}`}>
              <img src={st.img} alt={st.name} />
              <div className="text">
                <p>{st.cate}</p>
                <strong>{st.name}</strong>
              </div>
            </span>
          );
        })}
        {activeItem && (
          <div className="subtab-more">
            <span className="subtab-more-text"> {activeItem.cate} 더 보러가기</span>
            <span className="subtab-more-icon">
              <img src="/images/icon-Arrow.png" alt="" />
            </span>
          </div>
        )}
      </div>
    </>
  );
};

export default SubTabBanner;
