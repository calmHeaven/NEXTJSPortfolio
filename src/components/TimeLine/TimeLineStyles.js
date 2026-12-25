import styled from 'styled-components';

export const CarouselContainer = styled.ul`
  position: relative;
  width: 100%;
  background: transparent;
  padding: 4px 0 12px;
  list-style: none;
  display: flex;
  gap: 28px;
  margin-bottom: 24px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scroll-snap-type: x mandatory;
  touch-action: pan-x;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  @media ${(props) => props.theme.breakpoints.md} {
    gap: 22px;
    margin-bottom: 20px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    gap: 18px;
    margin-bottom: 16px;
  }
`;

export const CarouselMobileScrollNode = styled.li`
  display: flex;
  flex-shrink: 0;
  padding-right: ${(props) => (props.$final ? '32px' : '0')};
`;

export const CarouselItem = styled.div`
  background: rgba(33, 45, 69, 0.28);
  border: 1px solid
    ${(props) => (props.$active ? 'rgba(19, 173, 199, 0.42)' : 'rgba(255, 255, 255, 0.08)')};
  border-radius: 14px;
  padding: 18px 20px;
  width: 220px;
  scroll-snap-align: start;
  position: relative;
  cursor: pointer;
  opacity: ${(props) => (props.$active ? 1 : 0.72)};
  transition: opacity 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;

  &:hover {
    opacity: 1;
    border-color: rgba(19, 173, 199, 0.45);
    background: rgba(33, 45, 69, 0.48);
  }

  @media ${(props) => props.theme.breakpoints.md} {
    width: 205px;
    padding: 16px 18px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 196px;
    padding: 16px;
  }
`;

export const CarouselItemTitle = styled.h3`
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 10px;
`;

export const CarouselItemYearRow = styled.span`
  display: flex;
  align-items: center;
  font-weight: 800;
  font-size: 2.2rem;
  line-height: 1.25;
  letter-spacing: 0.02em;
  background: linear-gradient(121.57deg, #ffffff 10%, rgba(255, 255, 255, 0.68) 65%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.95rem;
  }
`;

export const CarouselItemMonth = styled.span`
  font-size: 1.3rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #9cc9e3;
`;

export const CarouselItemImg = styled.svg`
  margin-left: 14px;
  -webkit-mask-image: linear-gradient(to right, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0));
  mask-image: linear-gradient(to right, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0));
  width: 100%;
  flex: 1;
  display: block;
`;

export const CarouselItemText = styled.p`
  font-size: 1.42rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.textSecondary};

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.36rem;
    line-height: 1.55;
  }
`;

export const CarouselButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
`;

export const CarouselButton = styled.button`
  box-sizing: border-box;
  background: none;
  padding: 8px 6px;
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  opacity: ${(props) => (props.$active ? 1 : 0.4)};
  transition: opacity 0.2s ease, transform 0.2s ease;

  &:hover {
    opacity: 0.9;
  }
`;

export const CarouselButtonDot = styled.span`
  background: ${(props) =>
    props.$active ? 'linear-gradient(90deg, #13ADC7 0%, #945DD6 100%)' : '#ffffff'};
  border-radius: 999px;
  width: ${(props) => (props.$active ? '18px' : '6px')};
  height: 6px;
  display: block;
  transition: width 0.25s ease, background 0.25s ease;
`;
