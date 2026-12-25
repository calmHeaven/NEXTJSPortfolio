import styled from 'styled-components';

export const EducationCard = styled.article`
  display: flex;
  align-items: flex-start;
  gap: 20px;
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 16px;
  padding: 28px 30px;
  transition: border-color 0.25s ease, background-color 0.25s ease;

  &:hover {
    border-color: ${(props) => props.theme.colors.borderHover};
    background: ${(props) => props.theme.colors.surfaceHover};
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    flex-direction: column;
    gap: 16px;
    padding: 22px 18px;
  }
`;

export const EducationIconBox = styled.div`
  width: 54px;
  height: 54px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #9cc9e3;
  background: linear-gradient(
    135deg,
    rgba(19, 173, 199, 0.18) 0%,
    rgba(148, 93, 214, 0.18) 100%
  );
  border: 1px solid rgba(19, 173, 199, 0.3);

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 46px;
    height: 46px;
  }
`;

export const EducationBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  flex: 1;
`;

export const DegreeTitle = styled.h3`
  font-size: 2.2rem;
  font-weight: 700;
  line-height: 1.3;
  color: #ffffff;

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.9rem;
  }
`;

export const InstitutionName = styled.p`
  font-size: 1.75rem;
  font-weight: 600;
  line-height: 1.4;
  color: #9cc9e3;

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.55rem;
  }
`;

export const EducationMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 20px;
  margin-top: 6px;
`;

export const EducationMetaItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 1.45rem;
  color: ${(props) => props.theme.colors.textSecondary};

  svg {
    color: #13adc7;
    flex-shrink: 0;
  }
`;
