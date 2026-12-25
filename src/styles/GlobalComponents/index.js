import styled from 'styled-components';

export const Section = styled.section.withConfig({
  shouldForwardProp: (prop) => !['grid', 'row', 'nopadding', 'hero'].includes(prop),
})`
  display: ${(props) => (props.grid ? 'grid' : 'flex')};
  flex-direction: ${(props) => (props.row ? 'row' : 'column')};
  width: 100%;
  max-width: ${(props) => (props.nopadding ? '100%' : props.theme.spacing.containerMax)};
  padding: ${(props) =>
    props.nopadding
      ? '0'
      : props.hero
      ? '40px 48px 56px'
      : `${props.theme.spacing.sectionDesktop} ${props.theme.spacing.padDesktop} 0`};
  margin: 0 auto;
  box-sizing: border-box;
  position: relative;
  grid-template-columns: ${(props) => (props.grid ? 'minmax(0, 1.2fr) minmax(0, 0.8fr)' : 'none')};
  align-items: ${(props) => (props.grid ? 'center' : 'stretch')};
  gap: ${(props) => (props.grid ? '32px' : '0')};
  scroll-margin-top: 88px;

  @media ${(props) => props.theme.breakpoints.lg} {
    grid-template-columns: ${(props) => (props.grid ? 'minmax(0, 1.25fr) minmax(0, 0.75fr)' : 'none')};
  }

  @media ${(props) => props.theme.breakpoints.md} {
    padding: ${(props) =>
      props.nopadding
        ? '0'
        : props.hero
        ? '28px 32px 40px'
        : `${props.theme.spacing.sectionTablet} ${props.theme.spacing.padTablet} 0`};
    flex-direction: column;
    grid-template-columns: ${(props) => (props.grid ? 'minmax(0, 1fr)' : 'none')};
    gap: ${(props) => (props.grid ? '0' : '0')};
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: ${(props) =>
      props.nopadding
        ? '0'
        : props.hero
        ? '20px 20px 32px'
        : `${props.theme.spacing.sectionMobile} ${props.theme.spacing.padMobile} 0`};
  }

  @media ${(props) => props.theme.breakpoints.xs} {
    padding: ${(props) =>
      props.nopadding
        ? '0'
        : props.hero
        ? '16px 16px 28px'
        : `36px ${props.theme.spacing.padSmall} 0`};
  }
`;

export const SectionHeader = styled.div`
  margin-bottom: 36px;

  @media ${(props) => props.theme.breakpoints.md} {
    margin-bottom: 28px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    margin-bottom: 24px;
  }
`;

export const SectionTitle = styled.h2.withConfig({
  shouldForwardProp: (prop) => !['main', 'center'].includes(prop),
})`
  font-weight: 800;
  font-size: ${(props) => (props.main ? '56px' : '44px')};
  line-height: ${(props) => (props.main ? '1.14' : '1.2')};
  letter-spacing: -0.02em;
  width: fit-content;
  max-width: 100%;
  background: linear-gradient(121.57deg, #ffffff 18.77%, rgba(255, 255, 255, 0.72) 60.15%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-top: ${(props) => (props.main ? '0' : '18px')};
  margin-bottom: 14px;
  padding: ${(props) => (props.main ? '12px 0 4px' : '0')};

  @media ${(props) => props.theme.breakpoints.md} {
    font-size: ${(props) => (props.main ? '44px' : '36px')};
    margin-top: ${(props) => (props.main ? '0' : '16px')};
    margin-bottom: 12px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: ${(props) => (props.main ? '34px' : '28px')};
    margin-top: ${(props) => (props.main ? '0' : '14px')};
    margin-bottom: 10px;
  }

  @media ${(props) => props.theme.breakpoints.xs} {
    font-size: ${(props) => (props.main ? '30px' : '25px')};
  }
`;

export const SectionText = styled.p`
  max-width: 720px;
  font-size: 19px;
  line-height: 1.7;
  font-weight: 400;
  color: ${(props) => props.theme.colors.textSecondary};

  @media ${(props) => props.theme.breakpoints.md} {
    font-size: 17px;
    line-height: 1.65;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 15.5px;
    line-height: 1.65;
  }
`;

export const SectionDivider = styled.div.withConfig({
  shouldForwardProp: (prop) => !['colorAlt', 'divider'].includes(prop),
})`
  width: 64px;
  height: 5px;
  border-radius: 10px;
  background: ${(props) =>
    props.colorAlt
      ? 'linear-gradient(270deg, #F46737 0%, #945DD6 100%)'
      : 'linear-gradient(270deg, #13ADC7 0%, #945DD6 100%)'};
  margin: ${(props) => (props.divider ? '3.2rem 0' : '0')};

  @media ${(props) => props.theme.breakpoints.md} {
    width: 52px;
    height: 4px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 44px;
    height: 4px;
  }
`;

export const SectionSubText = styled.p`
  max-width: 760px;
  font-weight: 400;
  font-size: 17px;
  line-height: 1.65;
  color: ${(props) => props.theme.colors.textSecondary};

  @media ${(props) => props.theme.breakpoints.md} {
    font-size: 16px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 14.5px;
  }
`;

export const SecondaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 999px;
  height: 52px;
  padding: 0 26px;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  width: fit-content;
  cursor: pointer;
  transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.2s ease;

  &:hover {
    color: #0f1624;
    background: #ffffff;
    border-color: #ffffff;
  }

  &:active {
    transform: translateY(1px);
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 100%;
    height: 48px;
    font-size: 15px;
    padding: 0 20px;
  }
`;

export const ButtonBack = styled.div.withConfig({
  shouldForwardProp: (prop) => !['alt', 'form', 'disabled'].includes(prop),
})`
  width: ${({ alt }) => (alt ? '160px' : '200px')};
  height: 52px;
  border-radius: 999px;
  font-size: 16px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  color: #fff;
  background: ${({ alt }) =>
    alt
      ? 'linear-gradient(270deg, #ff622e 0%, #B133FF 100%)'
      : 'linear-gradient(270deg, #00DBD8 0%, #B133FF 100%)'};
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  position: relative;
  overflow: hidden;
  opacity: ${({ disabled }) => (disabled ? '.5' : '1')};
  flex-shrink: 0;

  &:hover {
    box-shadow: 0 6px 22px rgba(19, 173, 199, 0.28);
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 100%;
    height: 48px;
    font-size: 15px;
  }
`;

export const ButtonFront = styled.button.withConfig({
  shouldForwardProp: (prop) => !['alt', 'disabled'].includes(prop),
})`
  border: none;
  border-radius: 999px;
  color: #fff;
  display: inline-flex;
  gap: 8px;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  padding: 0 24px;
  background: ${({ alt }) =>
    alt
      ? 'linear-gradient(270deg, #F46737 0%, #945DD6 100%)'
      : 'linear-gradient(270deg, #13ADC7 0%, #945DD6 100%)'};
  opacity: ${({ disabled }) => (disabled ? '.5' : '1')};
  transition: opacity 0.3s ease;
  font-size: 16px;
  font-weight: 600;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    opacity: 0;
  }

  &:focus-visible {
    opacity: 1;
    outline: 2px solid #ffffff;
    outline-offset: -3px;
  }

  &:active {
    opacity: 1;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 15px;
  }
`;

export const LinkContainer = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== 'large',
})`
  margin-left: ${({ large }) => (large ? '24px' : '16px')};
  transition: 0.3s ease;
  justify-content: center;
  border-radius: 50px;
  padding: 8px;

  &:hover {
    background-color: #212d45;
    transform: scale(1.1);
    cursor: pointer;
  }

  @media ${(props) => props.theme.breakpoints.md} {
    margin-left: ${({ large }) => (large ? '16px' : '8px')};
  }
  @media ${(props) => props.theme.breakpoints.sm} {
    margin-left: ${({ large }) => (large ? '0' : '8px')};
  }
`;

export const LinkIconImg = styled.div.withConfig({
  shouldForwardProp: (prop) => !['large', 'nav'].includes(prop),
})`
  display: flex;
  height: ${({ large }) => (large ? '32px' : '24px')};

  @media ${(props) => props.theme.breakpoints.md} {
    height: ${({ nav }) => (nav ? '16px' : '24px')};
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    height: ${({ large }) => (large ? '32px' : '16px')};
  }
`;
