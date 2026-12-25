import styled from 'styled-components';

export const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  background: rgba(15, 22, 36, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
`;

export const HeaderInner = styled.div`
  max-width: ${(props) => props.theme.spacing.containerMax};
  width: 100%;
  margin: 0 auto;
  padding: 16px ${(props) => props.theme.spacing.padDesktop};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @media ${(props) => props.theme.breakpoints.md} {
    padding: 14px ${(props) => props.theme.spacing.padTablet};
    gap: 16px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 12px ${(props) => props.theme.spacing.padMobile};
  }

  @media ${(props) => props.theme.breakpoints.xs} {
    padding: 12px ${(props) => props.theme.spacing.padSmall};
  }
`;

export const BrandLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #ffffff;
  font-weight: 700;
  flex-shrink: 0;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.9;
  }
`;

export const Span = styled.span`
  font-size: 2.2rem;
  font-weight: 700;
  letter-spacing: -0.02em;

  @media ${(props) => props.theme.breakpoints.xs} {
    font-size: 2rem;
  }
`;

export const NavList = styled.ul`
  display: flex;
  align-items: center;
  gap: 28px;

  @media ${(props) => props.theme.breakpoints.lg} {
    gap: 20px;
  }

  @media ${(props) => props.theme.breakpoints.md} {
    display: none;
  }
`;

export const NavLink = styled.a`
  font-size: 1.6rem;
  font-weight: 500;
  line-height: 24px;
  color: rgba(255, 255, 255, 0.78);
  padding: 6px 2px;
  position: relative;
  transition: color 0.25s ease;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 0;
    height: 2px;
    border-radius: 2px;
    background: linear-gradient(270deg, #13adc7 0%, #945dd6 100%);
    transition: width 0.25s ease;
  }

  &:hover {
    color: #ffffff;
  }

  &:hover::after {
    width: 100%;
  }
`;

export const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
`;

export const SocialIcons = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: #ffffff;
  border-radius: 50%;
  transition: background-color 0.25s ease, transform 0.25s ease, color 0.25s ease;

  &:hover {
    background-color: #212d45;
    color: #9cc9e3;
    transform: translateY(-1px);
  }
`;

export const MenuToggle = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(33, 45, 69, 0.5);
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;

  &:hover {
    background: rgba(33, 45, 69, 0.85);
    border-color: rgba(19, 173, 199, 0.45);
  }

  @media ${(props) => props.theme.breakpoints.md} {
    display: inline-flex;
  }
`;

export const MobileMenu = styled.nav`
  display: none;

  @media ${(props) => props.theme.breakpoints.md} {
    display: ${(props) => (props.$open ? 'block' : 'none')};
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    background: rgba(15, 22, 36, 0.98);
    padding: 12px ${(props) => props.theme.spacing.padTablet} 20px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 12px ${(props) => props.theme.spacing.padMobile} 18px;
  }

  @media ${(props) => props.theme.breakpoints.xs} {
    padding: 10px ${(props) => props.theme.spacing.padSmall} 16px;
  }
`;

export const MobileNavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const MobileNavLink = styled.a`
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 1.65rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background: rgba(33, 45, 69, 0.7);
    color: #ffffff;
  }
`;
