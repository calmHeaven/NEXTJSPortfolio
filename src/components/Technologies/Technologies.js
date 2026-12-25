import React from 'react';
import {
  FiCloud,
  FiCode,
  FiCpu,
  FiDatabase,
  FiGitBranch,
  FiLayout,
  FiServer,
  FiShield,
} from 'react-icons/fi';
import { skillCategories } from '../../constants/constants';
import {
  Section,
  SectionDivider,
  SectionHeader,
  SectionText,
  SectionTitle,
} from '../../styles/GlobalComponents';
import {
  CategoryCard,
  CategoryHeader,
  CategoryIcon,
  CategoryTitle,
  SkillPill,
  SkillPillList,
  SkillsGrid,
} from './TechnologiesStyles';

const CATEGORY_ICONS = {
  languages: FiCode,
  backend: FiServer,
  frontend: FiLayout,
  databases: FiDatabase,
  'cloud-devops': FiCloud,
  'security-testing': FiShield,
  'ai-development': FiCpu,
  'engineering-practices': FiGitBranch,
};

const Technologies = () => (
  <Section id="skills">
    <SectionHeader>
      <SectionDivider />
      <SectionTitle>Technical Skills</SectionTitle>
      <SectionText>
        Core languages, frameworks, infrastructure, security tooling, and engineering practices
        applied across academic and industry software projects.
      </SectionText>
    </SectionHeader>

    <SkillsGrid>
      {skillCategories.map((category) => {
        const IconComponent = CATEGORY_ICONS[category.id] || FiCode;
        return (
          <CategoryCard key={category.id}>
            <CategoryHeader>
              <CategoryIcon aria-hidden="true">
                <IconComponent size="1.8rem" />
              </CategoryIcon>
              <CategoryTitle>{category.title}</CategoryTitle>
            </CategoryHeader>

            <SkillPillList aria-label={category.title}>
              {category.skills.map((skill) => (
                <SkillPill key={skill}>{skill}</SkillPill>
              ))}
            </SkillPillList>
          </CategoryCard>
        );
      })}
    </SkillsGrid>
  </Section>
);

export default Technologies;
