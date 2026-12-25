import React from 'react';
import { AiFillGithub, AiFillLinkedin } from 'react-icons/ai';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { personalInfo } from '../../constants/constants';
import { SectionDivider, SectionTitle } from '../../styles/GlobalComponents';
import { SocialIcons } from '../Header/HeaderStyles';
import {
  CompanyContainer,
  ContactHeader,
  FooterWrapper,
  LinkColumn,
  LinkItem,
  LinkList,
  LinkStaticText,
  LinkTitle,
  Slogan,
  SocialContainer,
  SocialIconsContainer,
} from './FooterStyles';

const Footer = () => {
  return (
    <FooterWrapper id="contact">
      <ContactHeader>
        <SectionDivider />
        <SectionTitle>Contact</SectionTitle>
      </ContactHeader>

      <LinkList>
        <LinkColumn>
          <LinkTitle>
            <FiPhone size="1.4rem" aria-hidden="true" />
            <span>Call</span>
          </LinkTitle>
          <LinkItem href={personalInfo.phoneHref}>{personalInfo.phone}</LinkItem>
        </LinkColumn>

        <LinkColumn>
          <LinkTitle>
            <FiMail size="1.4rem" aria-hidden="true" />
            <span>Email</span>
          </LinkTitle>
          <LinkItem href={`mailto:${personalInfo.email}`}>{personalInfo.email}</LinkItem>
        </LinkColumn>

        <LinkColumn>
          <LinkTitle>
            <FiMapPin size="1.4rem" aria-hidden="true" />
            <span>Location</span>
          </LinkTitle>
          <LinkStaticText>{personalInfo.location}</LinkStaticText>
        </LinkColumn>
      </LinkList>

      <SocialIconsContainer>
        <CompanyContainer>
          <Slogan>Continuous Learning &amp; Continuous Improvement</Slogan>
        </CompanyContainer>
        <SocialContainer>
          <SocialIcons
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <AiFillGithub size="2.6rem" aria-hidden="true" />
          </SocialIcons>
          <SocialIcons
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <AiFillLinkedin size="2.6rem" aria-hidden="true" />
          </SocialIcons>
        </SocialContainer>
      </SocialIconsContainer>
    </FooterWrapper>
  );
};

export default Footer;
