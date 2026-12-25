import styled from 'styled-components';

export const ExperienceList = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-left: 28px;

  &::before {
    content: '';
    position: absolute;
    left: 6px;
    top: 12px;
    bottom: 12px;
    width: 2px;
    background: linear-gradient(
      180deg,
      #13adc7 0%,
      #945dd6 55%,
      rgba(148, 93, 214, 0.2) 100%
    );
    border-radius: 2px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding-left: 20px;
    gap: 20px;

    &::before {
      left: 4px;
    }
  }
`;

export const ExperienceCard = styled.article`
  position: relative;
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 16px;
  padding: 28px 30px;
  transition: border-color 0.25s ease, background-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: ${(props) => props.theme.colors.borderHover};
    background: ${(props) => props.theme.colors.surfaceHover};
  }

  @media ${(props) => props.theme.breakpoints.md} {
    padding: 24px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 20px 18px;
  }
`;

export const TimelineNode = styled.span`
  position: absolute;
  left: -28px;
  top: 32px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: linear-gradient(135deg, #13adc7 0%, #945dd6 100%);
  border: 3px solid #0f1624;
  box-shadow: 0 0 0 2px rgba(19, 173, 199, 0.35);

  @media ${(props) => props.theme.breakpoints.sm} {
    left: -21px;
    top: 24px;
    width: 12px;
    height: 12px;
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px 24px;
  margin-bottom: 18px;
  flex-wrap: wrap;

  @media ${(props) => props.theme.breakpoints.sm} {
    flex-direction: column;
    gap: 10px;
    margin-bottom: 16px;
  }
`;

export const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const RoleTitle = styled.h3`
  font-size: 2.2rem;
  font-weight: 700;
  line-height: 1.3;
  color: #ffffff;
  letter-spacing: -0.01em;

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.9rem;
  }
`;

export const CompanyName = styled.p`
  font-size: 1.7rem;
  font-weight: 600;
  line-height: 1.4;
  color: #9cc9e3;

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.55rem;
  }
`;

export const MetaGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  flex-shrink: 0;

  @media ${(props) => props.theme.breakpoints.sm} {
    flex-shrink: 1;
  }
`;

export const MetaBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 1.4rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.textSecondary};
  background: rgba(15, 22, 36, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 999px;
  padding: 5px 12px;

  svg {
    color: #13adc7;
    flex-shrink: 0;
  }

  @media ${(props) => props.theme.breakpoints.xs} {
    font-size: 1.3rem;
    padding: 4px 10px;
  }
`;

export const AchievementList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
`;

export const AchievementItem = styled.li`
  position: relative;
  padding-left: 18px;
  font-size: 1.58rem;
  line-height: 1.68;
  color: ${(props) => props.theme.colors.textSecondary};
  max-width: 860px;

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
    line-height: 1.65;
    padding-left: 16px;

    &::before {
      top: 9px;
    }
  }
`;

export const HighlightText = styled.strong`
  font-weight: 600;
  color: #ffffff;
`;

export const TechList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 4px;
`;

export const TechBadge = styled.li`
  font-size: 1.3rem;
  font-weight: 500;
  line-height: 1.4;
  color: #d6eaf8;
  background: rgba(19, 173, 199, 0.12);
  border: 1px solid rgba(19, 173, 199, 0.26);
  border-radius: 999px;
  padding: 4px 12px;
`;
