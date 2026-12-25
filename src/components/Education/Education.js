import React from 'react';
import { FiCalendar, FiMapPin } from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
import { education } from '../../constants/constants';
import {
  Section,
  SectionDivider,
  SectionHeader,
  SectionTitle,
} from '../../styles/GlobalComponents';
import {
  DegreeTitle,
  EducationBody,
  EducationCard,
  EducationIconBox,
  EducationMeta,
  EducationMetaItem,
  InstitutionName,
} from './EducationStyles';

const Education = () => (
  <Section id="education">
    <SectionHeader>
      <SectionDivider />
      <SectionTitle>Education</SectionTitle>
    </SectionHeader>

    <EducationCard>
      <EducationIconBox aria-hidden="true">
        <LuGraduationCap size="2.8rem" />
      </EducationIconBox>
      <EducationBody>
        <DegreeTitle>{education.degree}</DegreeTitle>
        <InstitutionName>{education.institution}</InstitutionName>
        <EducationMeta>
          <EducationMetaItem>
            <FiCalendar size="1.45rem" aria-hidden="true" />
            <span>{education.graduation}</span>
          </EducationMetaItem>
          <EducationMetaItem>
            <FiMapPin size="1.45rem" aria-hidden="true" />
            <span>{education.location}</span>
          </EducationMetaItem>
        </EducationMeta>
      </EducationBody>
    </EducationCard>
  </Section>
);

export default Education;
