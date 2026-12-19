import Hero from '@/components/Hero';
import RoleList from '@/components/RoleList';
import ProjectList from '@/components/ProjectList';
import Timeline from '@/components/Timeline';
import ResumeTeaser from '@/components/ResumeTeaser';
import ContactCTA from '@/components/ContactCTA';
import { site } from '@/data/site';

export const metadata = {
  title: 'Home',
  alternates: { canonical: '/' },
  openGraph: { title: `${site.name} — Frontend developer`, url: '/' },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <RoleList />
      <ProjectList />
      <Timeline />
      <ResumeTeaser />
      <ContactCTA />
    </>
  );
}
