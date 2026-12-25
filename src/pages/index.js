import React from 'react';
import Head from 'next/head';
import BgAnimation from '../components/BackgrooundAnimation/BackgroundAnimation';
import Education from '../components/Education/Education';
import Experience from '../components/Experience/Experience';
import Hero from '../components/Hero/Hero';
import Projects from '../components/Projects/Projects';
import Technologies from '../components/Technologies/Technologies';
import Timeline from '../components/TimeLine/TimeLine';
import { personalInfo } from '../constants/constants';
import { Layout } from '../layout/Layout';
import { Section } from '../styles/GlobalComponents';

const Home = () => {
  const pageTitle = `${personalInfo.name} | Software Engineer — Full-Stack & Application Architecture`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={personalInfo.summary} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={personalInfo.summary} />
        <meta property="og:type" content="website" />
      </Head>
      <Layout>
        <Section grid hero>
          <Hero />
          <BgAnimation />
        </Section>
        <Experience />
        <Projects />
        <Technologies />
        <Education />
        <Timeline />
      </Layout>
    </>
  );
};

export default Home;
