import styled from 'styled-components';

export const LeftSection = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  z-index: 2;
`;

export const PositioningBadge = styled.p`
  display: inline-block;
  font-size: 1.45rem;
  font-weight: 600;
  line-height: 1.45;
  letter-spacing: 0.02em;
  color: #9cc9e3;
  background: rgba(19, 173, 199, 0.1);
  border: 1px solid rgba(19, 173, 199, 0.28);
  border-radius: 999px;
  padding: 7px 16px;
  margin-bottom: 12px;
  max-width: 100%;

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.3rem;
    border-radius: 12px;
    padding: 8px 14px;
  }
`;

export const MetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin-bottom: 20px;
  color: ${(props) => props.theme.colors.textMuted};
  font-size: 1.45rem;
  line-height: 1.5;

  @media ${(props) => props.theme.breakpoints.sm} {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    margin-bottom: 16px;
    font-size: 1.35rem;
  }
`;

export const MetaItem = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;

  svg {
    color: #13adc7;
    flex-shrink: 0;
  }
`;

export const ActionGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-top: 28px;
  width: 100%;

  @media ${(props) => props.theme.breakpoints.sm} {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    margin-top: 24px;
  }
`;
