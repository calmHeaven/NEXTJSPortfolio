import React from 'react';
import Footer from '../components/Footer/Footer';
import Header from '../components/Header/Header';
import { Container, SkipLink } from './LayoutStyles';

export const Layout = ({ children }) => {
  return (
    <Container>
      <SkipLink href="#main-content">Skip to main content</SkipLink>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </Container>
  );
};
