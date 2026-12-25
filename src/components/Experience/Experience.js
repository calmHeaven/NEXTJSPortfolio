import React from 'react';
import { FiCalendar, FiMapPin } from 'react-icons/fi';
import { experiences } from '../../constants/constants';
import {
  Section,
  SectionDivider,
  SectionHeader,
  SectionText,
  SectionTitle,
} from '../../styles/GlobalComponents';
import {
  AchievementItem,
  AchievementList,
  CardHeader,
  CompanyName,
  ExperienceCard,
  ExperienceList,
  HighlightText,
  MetaBadge,
  MetaGroup,
  RoleTitle,
  TechBadge,
  TechList,
  TimelineNode,
  TitleGroup,
} from './ExperienceStyles';

const renderHighlightedAchievement = (text, highlights = []) => {
  if (!highlights.length) {
    return text;
  }

  const escaped = highlights.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(pattern);

  return parts.map((part, idx) =>
    highlights.includes(part) ? <HighlightText key={idx}>{part}</HighlightText> : part
  );
};

const Experience = () => (
  <Section id="experience">
    <SectionHeader>
      <SectionDivider />
      <SectionTitle>Professional Experience</SectionTitle>
      <SectionText>
        Hands-on industry experience across backend microservices architecture, technical
        leadership, data warehouse modelling, frontend modernization, and AI-enabled engineering
        workflows.
      </SectionText>
    </SectionHeader>

    <ExperienceList>
      {experiences.map((exp) => (
        <ExperienceCard key={exp.id}>
          <TimelineNode aria-hidden="true" />
          <CardHeader>
            <TitleGroup>
              <RoleTitle>{exp.role}</RoleTitle>
              <CompanyName>{exp.company}</CompanyName>
            </TitleGroup>
            <MetaGroup>
              <MetaBadge>
                <FiCalendar size="1.4rem" aria-hidden="true" />
                <span>{exp.period}</span>
              </MetaBadge>
              <MetaBadge>
                <FiMapPin size="1.4rem" aria-hidden="true" />
                <span>{exp.location}</span>
              </MetaBadge>
            </MetaGroup>
          </CardHeader>

          <AchievementList>
            {exp.achievements.map((item, idx) => (
              <AchievementItem key={idx}>
                {renderHighlightedAchievement(item.text, item.highlights)}
              </AchievementItem>
            ))}
          </AchievementList>

          <TechList aria-label={`Technologies used at ${exp.company}`}>
            {exp.technologies.map((tech) => (
              <TechBadge key={tech}>{tech}</TechBadge>
            ))}
          </TechList>
        </ExperienceCard>
      ))}
    </ExperienceList>
  </Section>
);

export default Experience;
