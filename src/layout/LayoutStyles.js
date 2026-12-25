import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  margin: 0 auto;
  position: relative;
`;

export const SkipLink = styled.a`
  position: fixed;
  left: 16px;
  top: 12px;
  z-index: 1000;
  background: #13adc7;
  color: #0f1624;
  font-weight: 700;
  font-size: 14px;
  padding: 10px 18px;
  border-radius: 999px;
  transform: translateY(-200%);
  transition: transform 0.2s ease;

  &:focus {
    transform: translateY(0);
  }
`;
