import React from 'react';
import { FiArrowRight, FiFileText, FiMapPin } from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
import { education, personalInfo } from '../../constants/constants';
import { SecondaryBtn, SectionText, SectionTitle } from '../../styles/GlobalComponents';
import Button from '../../styles/GlobalComponents/Button';
import { ActionGroup, LeftSection, MetaItem, MetaRow, PositioningBadge } from './HeroStyles';

const Hero = () => (
  <LeftSection>
    <PositioningBadge>{personalInfo.positioning}</PositioningBadge>
    <SectionTitle as="h1" main>
      {personalInfo.name}
    </SectionTitle>
    <MetaRow>
      <MetaItem>
        <FiMapPin size="1.5rem" aria-hidden="true" />
        <span>{personalInfo.location}</span>
      </MetaItem>
      <MetaItem>
        <LuGraduationCap size="1.6rem" aria-hidden="true" />
        <span>
          {education.degree}, {education.institution} ({education.graduation})
        </span>
      </MetaItem>
    </MetaRow>
    <SectionText>{personalInfo.summary}</SectionText>
    <ActionGroup>
      <Button
        href={personalInfo.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        ariaLabel="View Abenezer Tessema's résumé (opens in a new tab)"
      >
        <FiFileText size="1.7rem" aria-hidden="true" />
        <span>View Résumé</span>
      </Button>
      <SecondaryBtn href="#projects">
        <span>Featured Projects</span>
        <FiArrowRight size="1.7rem" aria-hidden="true" />
      </SecondaryBtn>
    </ActionGroup>
  </LeftSection>
);

export default Hero;
