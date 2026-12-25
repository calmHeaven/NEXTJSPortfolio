import styled from 'styled-components';

export const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
`;

export const CategoryCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  background: rgba(33, 45, 69, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  padding: 20px 22px;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:hover {
    border-color: rgba(19, 173, 199, 0.35);
    background: rgba(33, 45, 69, 0.45);
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 18px 16px;
    gap: 12px;
  }
`;

export const CategoryHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const CategoryIcon = styled.span`
  width: 34px;
  height: 34px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #9cc9e3;
  background: rgba(19, 173, 199, 0.12);
  border: 1px solid rgba(19, 173, 199, 0.24);
`;

export const CategoryTitle = styled.h3`
  font-size: 1.7rem;
  font-weight: 700;
  line-height: 1.3;
  color: #ffffff;

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.6rem;
  }
`;

export const SkillPillList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const SkillPill = styled.li`
  font-size: 1.35rem;
  font-weight: 500;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.84);
  background: rgba(15, 22, 36, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  padding: 5px 11px;
`;
