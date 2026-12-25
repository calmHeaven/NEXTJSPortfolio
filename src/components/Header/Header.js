import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { AiFillGithub, AiFillLinkedin } from 'react-icons/ai';
import { HiOutlineMenuAlt3, HiOutlineX } from 'react-icons/hi';
import { SiSololearn } from 'react-icons/si';
import { personalInfo } from '../../constants/constants';
import {
  BrandLink,
  HeaderInner,
  HeaderWrapper,
  MenuToggle,
  MobileMenu,
  MobileNavLink,
  MobileNavList,
  NavActions,
  NavLink,
  NavList,
  SocialIcons,
  Span,
} from './HeaderStyles';

const NAV_ITEMS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Journey', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <HeaderWrapper>
      <HeaderInner>
        <Link href="/" passHref legacyBehavior>
          <BrandLink aria-label={`${personalInfo.name} Home`} onClick={closeMenu}>
            <SiSololearn size="2.2rem" aria-hidden="true" />
            <Span>{personalInfo.shortName}</Span>
          </BrandLink>
        </Link>

        <nav aria-label="Primary navigation">
          <NavList>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </NavList>
        </nav>

        <NavActions>
          <SocialIcons
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <AiFillGithub size="2.4rem" aria-hidden="true" />
          </SocialIcons>
          <SocialIcons
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <AiFillLinkedin size="2.4rem" aria-hidden="true" />
          </SocialIcons>
          <MenuToggle
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? (
              <HiOutlineX size="2.4rem" aria-hidden="true" />
            ) : (
              <HiOutlineMenuAlt3 size="2.4rem" aria-hidden="true" />
            )}
          </MenuToggle>
        </NavActions>
      </HeaderInner>

      <MobileMenu id="mobile-navigation" $open={menuOpen} aria-label="Mobile navigation">
        <MobileNavList>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <MobileNavLink href={item.href} onClick={closeMenu}>
                {item.label}
              </MobileNavLink>
            </li>
          ))}
        </MobileNavList>
      </MobileMenu>
    </HeaderWrapper>
  );
};

export default Header;
