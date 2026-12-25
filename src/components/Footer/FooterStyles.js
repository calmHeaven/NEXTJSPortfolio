import styled from 'styled-components';

export const FooterWrapper = styled.footer`
  width: 100%;
  max-width: ${(props) => props.theme.spacing.containerMax};
  padding: ${(props) => props.theme.spacing.sectionDesktop} ${(props) => props.theme.spacing.padDesktop}
    48px;
  margin: 0 auto;
  box-sizing: border-box;
  scroll-margin-top: 88px;

  @media ${(props) => props.theme.breakpoints.md} {
    padding: ${(props) => props.theme.spacing.sectionTablet} ${(props) => props.theme.spacing.padTablet}
      40px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: ${(props) => props.theme.spacing.sectionMobile} ${(props) => props.theme.spacing.padMobile}
      36px;
  }

  @media ${(props) => props.theme.breakpoints.xs} {
    padding: 36px ${(props) => props.theme.spacing.padSmall} 32px;
  }
`;

export const ContactHeader = styled.div`
  margin-bottom: 24px;
`;

export const LinkList = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
  padding: 28px 0;

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    padding: 24px 0;
  }
`;

export const LinkColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

export const LinkTitle = styled.h3`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-weight: 600;
  font-size: 1.25rem;
  line-height: 1.4;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${(props) => props.theme.colors.textMuted};

  svg {
    color: #13adc7;
    flex-shrink: 0;
  }
`;

export const LinkItem = styled.a`
  font-size: 1.65rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.86);
  width: fit-content;
  max-width: 100%;
  overflow-wrap: anywhere;
  transition: color 0.25s ease, transform 0.25s ease;

  &:hover {
    color: #9cc9e3;
    transform: translateX(3px);
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.55rem;
  }
`;

export const LinkStaticText = styled.p`
  font-size: 1.65rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.86);

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.55rem;
  }
`;

export const SocialIconsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 24px;

  @media ${(props) => props.theme.breakpoints.sm} {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    padding-top: 20px;
  }
`;

export const CompanyContainer = styled.div`
  display: flex;
  align-items: center;
`;

export const Slogan = styled.p`
  color: ${(props) => props.theme.colors.textMuted};
  letter-spacing: 0.02em;
  font-size: 1.55rem;
  line-height: 1.5;

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.45rem;
  }
`;

export const SocialContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;
