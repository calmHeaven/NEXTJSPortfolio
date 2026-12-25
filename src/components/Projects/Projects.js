import React, { useState } from 'react';
import { AiFillGithub } from 'react-icons/ai';
import { FiExternalLink, FiLayers, FiShield } from 'react-icons/fi';
import { projects } from '../../constants/constants';
import {
  Section,
  SectionDivider,
  SectionHeader,
  SectionText,
  SectionTitle,
} from '../../styles/GlobalComponents';
import {
  ActionLink,
  AdditionalGrid,
  CardActions,
  CardBody,
  CardCategory,
  CardDescription,
  CardMedia,
  CardTitle,
  FeaturedArchitectureCard,
  FlagshipCard,
  FlagshipContent,
  FlagshipMedia,
  HighlightBullet,
  HighlightList,
  LiveDot,
  MediaFallback,
  ProjectCard,
  ProjectImage,
  ProjectsStack,
  Tag,
  TagList,
} from './ProjectsStyles';

const ProjectMediaImage = ({ src, fallbackSrc, alt }) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setFailed(true);
    }
  };

  if (!src || failed) {
    return (
      <MediaFallback aria-hidden="true">
        <FiLayers size="3.6rem" />
        <span>{alt}</span>
      </MediaFallback>
    );
  }

  return (
    <ProjectImage
      src={currentSrc}
      alt={`${alt} project preview`}
      referrerPolicy="no-referrer"
      onError={handleError}
    />
  );
};

const Projects = () => {
  const flagshipProject = projects.find((p) => p.flagship);
  const architectureProjects = projects.filter((p) => p.featured && !p.flagship);
  const additionalProjects = projects.filter((p) => !p.featured);

  return (
    <Section id="projects">
      <SectionHeader>
        <SectionDivider colorAlt />
        <SectionTitle>Featured Projects</SectionTitle>
        <SectionText>
          Production applications and security-focused backend systems built with modern full-stack
          and microservices technologies.
        </SectionText>
      </SectionHeader>

      <ProjectsStack>
        {flagshipProject && (
          <FlagshipCard>
            <FlagshipMedia>
              <ProjectMediaImage
                src={flagshipProject.image}
                fallbackSrc={flagshipProject.fallbackImage}
                alt={flagshipProject.title}
              />
            </FlagshipMedia>

            <FlagshipContent>
              <CardCategory $live>
                <LiveDot aria-hidden="true" />
                <span>{flagshipProject.category}</span>
              </CardCategory>
              <CardTitle $large>{flagshipProject.title}</CardTitle>

              <HighlightList>
                {flagshipProject.highlights.map((point, index) => (
                  <HighlightBullet key={index}>{point}</HighlightBullet>
                ))}
              </HighlightList>

              <TagList aria-label={`${flagshipProject.title} technologies`}>
                {flagshipProject.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </TagList>

              {flagshipProject.visit && (
                <CardActions>
                  <ActionLink
                    $primary
                    href={flagshipProject.visit}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${flagshipProject.title} live website (opens in a new tab)`}
                  >
                    <span>Visit Live Website</span>
                    <FiExternalLink size="1.6rem" aria-hidden="true" />
                  </ActionLink>
                </CardActions>
              )}
            </FlagshipContent>
          </FlagshipCard>
        )}

        {architectureProjects.map((project) => (
          <FeaturedArchitectureCard key={project.id}>
            <CardCategory>
              <FiShield size="1.4rem" aria-hidden="true" />
              <span>{project.category}</span>
            </CardCategory>
            <CardTitle>{project.title}</CardTitle>

            <HighlightList>
              {project.highlights.map((point, index) => (
                <HighlightBullet key={index}>{point}</HighlightBullet>
              ))}
            </HighlightList>

            <TagList aria-label={`${project.title} technologies`}>
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </TagList>
          </FeaturedArchitectureCard>
        ))}

        {additionalProjects.length > 0 && (
          <AdditionalGrid>
            {additionalProjects.map((project) => (
              <ProjectCard key={project.id}>
                <CardMedia>
                  <ProjectMediaImage
                    src={project.image}
                    fallbackSrc={project.fallbackImage}
                    alt={project.title}
                  />
                </CardMedia>
                <CardBody>
                  <CardCategory>
                    <span>{project.category}</span>
                  </CardCategory>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>

                  <TagList aria-label={`${project.title} technologies`}>
                    {project.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </TagList>

                  {(project.visit || project.source) && (
                    <CardActions>
                      {project.visit && (
                        <ActionLink
                          $primary
                          href={project.visit}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>Visit Live Site</span>
                          <FiExternalLink size="1.5rem" aria-hidden="true" />
                        </ActionLink>
                      )}
                      {project.source && (
                        <ActionLink
                          href={project.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source code on GitHub`}
                        >
                          <AiFillGithub size="1.8rem" aria-hidden="true" />
                          <span>View Source</span>
                        </ActionLink>
                      )}
                    </CardActions>
                  )}
                </CardBody>
              </ProjectCard>
            ))}
          </AdditionalGrid>
        )}
      </ProjectsStack>
    </Section>
  );
};

export default Projects;
