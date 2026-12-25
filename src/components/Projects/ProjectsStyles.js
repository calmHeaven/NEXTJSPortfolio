import styled from 'styled-components';

export const ProjectsStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;

  @media ${(props) => props.theme.breakpoints.sm} {
    gap: 22px;
  }
`;

export const FlagshipCard = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.15fr);
  background: linear-gradient(
    145deg,
    rgba(33, 45, 69, 0.68) 0%,
    rgba(19, 28, 46, 0.88) 100%
  );
  border: 1px solid rgba(19, 173, 199, 0.32);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 14px 36px rgba(5, 10, 20, 0.45);
  transition: border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    border-color: rgba(19, 173, 199, 0.6);
    box-shadow: 0 18px 42px rgba(5, 10, 20, 0.6);
  }

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const FlagshipMedia = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 280px;
  background: #0b111d;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  overflow: hidden;

  @media ${(props) => props.theme.breakpoints.md} {
    height: auto;
    min-height: 0;
    aspect-ratio: 16 / 9;
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
`;

export const FlagshipContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 32px 34px;
  gap: 14px;

  @media ${(props) => props.theme.breakpoints.md} {
    padding: 26px 24px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 22px 18px;
    gap: 12px;
  }
`;

export const FeaturedArchitectureCard = styled.article`
  display: flex;
  flex-direction: column;
  gap: 14px;
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-left: 4px solid #945dd6;
  border-radius: 16px;
  padding: 28px 30px;
  transition: border-color 0.25s ease, background-color 0.25s ease;

  &:hover {
    border-color: ${(props) => props.theme.colors.borderHover};
    border-left-color: #13adc7;
    background: ${(props) => props.theme.colors.surfaceHover};
  }

  @media ${(props) => props.theme.breakpoints.md} {
    padding: 24px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 20px 18px;
  }
`;

export const AdditionalGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  align-items: stretch;

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
  }
`;

export const ProjectCard = styled.article`
  display: flex;
  flex-direction: column;
  width: 100%;
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 16px;
  overflow: hidden;
  transition: border-color 0.25s ease, background-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: ${(props) => props.theme.colors.borderHover};
    background: ${(props) => props.theme.colors.surfaceHover};
  }
`;

export const CardMedia = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #0b111d;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  overflow: hidden;
`;

export const ProjectImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;

  ${FlagshipCard}:hover &,
  ${ProjectCard}:hover & {
    transform: scale(1.02);
  }
`;

export const MediaFallback = styled.div`
  width: 100%;
  height: 100%;
  min-height: 180px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 20px;
  text-align: center;
  color: #9cc9e3;
  background: radial-gradient(
    circle at 30% 30%,
    rgba(19, 173, 199, 0.22) 0%,
    rgba(148, 93, 214, 0.14) 55%,
    rgba(15, 22, 36, 0.95) 100%
  );

  span {
    font-size: 1.5rem;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.85);
  }
`;

export const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 12px;
  padding: 24px;

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 20px 18px;
  }
`;

export const CardCategory = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  max-width: 100%;
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${(props) => (props.$live ? '#7ef2d4' : '#9cc9e3')};
  background: ${(props) =>
    props.$live ? 'rgba(16, 185, 129, 0.14)' : 'rgba(19, 173, 199, 0.12)'};
  border: 1px solid
    ${(props) => (props.$live ? 'rgba(16, 185, 129, 0.35)' : 'rgba(19, 173, 199, 0.25)')};
  border-radius: 999px;
  padding: 5px 12px;
`;

export const LiveDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 8px rgba(52, 211, 153, 0.8);
  flex-shrink: 0;
`;

export const CardTitle = styled.h3`
  font-size: ${(props) => (props.$large ? '2.6rem' : '2.1rem')};
  font-weight: 700;
  line-height: 1.3;
  color: #ffffff;
  letter-spacing: -0.01em;

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: ${(props) => (props.$large ? '2.2rem' : '1.9rem')};
  }
`;

export const CardDescription = styled.p`
  font-size: 1.55rem;
  line-height: 1.68;
  color: ${(props) => props.theme.colors.textSecondary};

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.48rem;
  }
`;

export const HighlightList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const HighlightBullet = styled.li`
  position: relative;
  padding-left: 18px;
  font-size: 1.55rem;
  line-height: 1.68;
  color: ${(props) => props.theme.colors.textSecondary};
  max-width: 820px;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 10px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #13adc7;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.48rem;
    padding-left: 16px;
  }
`;

export const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
`;

export const Tag = styled.li`
  font-size: 1.3rem;
  font-weight: 500;
  line-height: 1.4;
  color: #e2e8f0;
  background: rgba(15, 22, 36, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  padding: 4px 12px;
`;

export const CardActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: auto;
  padding-top: 8px;
`;

export const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 10px 20px;
  border-radius: 999px;
  font-size: 1.48rem;
  font-weight: 600;
  line-height: 1;
  color: #ffffff;
  background: ${(props) =>
    props.$primary
      ? 'linear-gradient(270deg, #13ADC7 0%, #945DD6 100%)'
      : 'rgba(255, 255, 255, 0.06)'};
  border: ${(props) =>
    props.$primary ? '1px solid transparent' : '1px solid rgba(255, 255, 255, 0.22)'};
  transition: transform 0.2s ease, box-shadow 0.25s ease, background-color 0.25s ease,
    border-color 0.25s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: ${(props) =>
      props.$primary ? '0 8px 22px rgba(19, 173, 199, 0.32)' : 'none'};
    background: ${(props) =>
      props.$primary
        ? 'linear-gradient(270deg, #00DBD8 0%, #B133FF 100%)'
        : 'rgba(255, 255, 255, 0.14)'};
    border-color: ${(props) => (props.$primary ? 'transparent' : 'rgba(255, 255, 255, 0.45)')};
  }

  @media ${(props) => props.theme.breakpoints.xs} {
    width: 100%;
  }
`;
