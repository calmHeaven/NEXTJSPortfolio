import React, { useEffect, useRef, useState } from 'react';
import { TimeLineData } from '../../constants/constants';
import {
  Section,
  SectionDivider,
  SectionHeader,
  SectionText,
  SectionTitle,
} from '../../styles/GlobalComponents';
import {
  CarouselButton,
  CarouselButtonDot,
  CarouselButtons,
  CarouselContainer,
  CarouselItem,
  CarouselItemImg,
  CarouselItemMonth,
  CarouselItemText,
  CarouselItemTitle,
  CarouselItemYearRow,
  CarouselMobileScrollNode,
} from './TimeLineStyles';

const TOTAL_CAROUSEL_COUNT = TimeLineData.length;

const Timeline = () => {
  const [activeItem, setActiveItem] = useState(0);
  const carouselRef = useRef(null);

  const scroll = (node, left) => {
    if (!node) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    node.scrollTo({ left, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleClick = (e, i) => {
    e.preventDefault();

    if (carouselRef.current) {
      const itemNode = carouselRef.current.querySelector(`#carousel__item-${i}`);
      if (itemNode) {
        const scrollLeft = itemNode.offsetLeft;
        scroll(carouselRef.current, scrollLeft);
        setActiveItem(i);
      }
    }
  };

  const handleScroll = () => {
    if (carouselRef.current) {
      const container = carouselRef.current;
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll <= 0) {
        setActiveItem(0);
        return;
      }
      const progress = container.scrollLeft / maxScroll;
      const index = Math.min(
        TOTAL_CAROUSEL_COUNT - 1,
        Math.max(0, Math.round(progress * (TOTAL_CAROUSEL_COUNT - 1)))
      );
      setActiveItem(index);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      scroll(carouselRef.current, 0);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Section id="about">
      <SectionHeader>
        <SectionDivider colorAlt />
        <SectionTitle>My Journey</SectionTitle>
        <SectionText>
          An upcoming Computer Science graduate at the University of Winnipeg driven by continuous
          improvement — from building my first web apps to leading microservices architectures and
          AI-enabled development workflows.
        </SectionText>
      </SectionHeader>

      <CarouselContainer
        ref={carouselRef}
        onScroll={handleScroll}
        aria-label="Career and learning timeline"
      >
        {TimeLineData.map((item, index) => {
          const gradientId = `timeline_linear_${index}`;
          return (
            <CarouselMobileScrollNode
              key={`${item.year}-${item.month}`}
              $final={index === TOTAL_CAROUSEL_COUNT - 1}
            >
              <CarouselItem
                id={`carousel__item-${index}`}
                $active={activeItem === index}
                onClick={(e) => handleClick(e, index)}
              >
                <CarouselItemTitle>
                  <CarouselItemYearRow>
                    <span>{item.year}</span>
                    <CarouselItemImg
                      width="208"
                      height="6"
                      viewBox="0 0 208 6"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M2.5 5.5C3.88071 5.5 5 4.38071 5 3V3.5L208 3.50002V2.50002L5 2.5V3C5 1.61929 3.88071 0.5 2.5 0.5C1.11929 0.5 0 1.61929 0 3C0 4.38071 1.11929 5.5 2.5 5.5Z"
                        fill={`url(#${gradientId})`}
                        fillOpacity="0.45"
                      />
                      <defs>
                        <linearGradient
                          id={gradientId}
                          x1="0"
                          y1="0.5"
                          x2="208"
                          y2="0.500295"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#13ADC7" />
                          <stop offset="0.82" stopColor="#945DD6" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </CarouselItemImg>
                  </CarouselItemYearRow>
                  <CarouselItemMonth>{item.month}</CarouselItemMonth>
                </CarouselItemTitle>
                <CarouselItemText>{item.text}</CarouselItemText>
              </CarouselItem>
            </CarouselMobileScrollNode>
          );
        })}
      </CarouselContainer>

      <CarouselButtons role="group" aria-label="Timeline navigation controls">
        {TimeLineData.map((item, index) => (
          <CarouselButton
            key={`${item.year}-${item.month}-btn`}
            $active={activeItem === index}
            onClick={(e) => handleClick(e, index)}
            type="button"
            aria-label={`Scroll to ${item.month} ${item.year}`}
            aria-current={activeItem === index ? 'true' : undefined}
          >
            <CarouselButtonDot $active={activeItem === index} />
          </CarouselButton>
        ))}
      </CarouselButtons>
    </Section>
  );
};

export default Timeline;
