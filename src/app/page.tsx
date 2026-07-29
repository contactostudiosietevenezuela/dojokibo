import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { Hero } from "@/components/sections/Hero";
import { AchievementBlock } from "@/components/sections/AchievementBlock";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { StatisticsSection } from "@/components/sections/StatisticsSection";
import { Schedules } from "@/components/sections/Schedules";
import { Instructors } from "@/components/sections/Instructors";
import { InstagramFeed } from "@/components/sections/InstagramFeed";
import { CtaEnrollment } from "@/components/sections/CtaEnrollment";
import { mockHero } from "@/lib/mock-data";
import {
  mapAchievement,
  mapAnnouncement,
  mapHero,
  mapInstructors,
  mapSchedules,
  mapServices,
  mapStatistics,
} from "@/lib/cms-mappers";
import {
  getAboutContent,
  getHeroContent,
  getStatistics,
  listActiveInstructors,
  listActiveSchedules,
  listActiveServices,
  listFeaturedAchievement,
  listPublishedAnnouncements,
} from "@/services/cms.service";

export const revalidate = 60;

export default async function Home() {
  const [heroDoc, aboutDoc, announcements, services, schedules, instructors, achievementDoc, statisticsDoc] =
    await Promise.all([
      getHeroContent(),
      getAboutContent(),
      listPublishedAnnouncements(),
      listActiveServices(),
      listActiveSchedules(),
      listActiveInstructors(),
      listFeaturedAchievement(),
      getStatistics(),
    ]);

  const hero = mapHero(heroDoc, mockHero);
  const announcement = mapAnnouncement(announcements.sort((a, b) => a.priority - b.priority)[0]);
  const achievement = mapAchievement(achievementDoc);

  return (
    <>
      <Navbar />
      <main className="flex flex-col">
        <Hero hero={hero} announcement={announcement} />
        {achievement && <AchievementBlock achievement={achievement} />}
        <About title={aboutDoc?.title} paragraphs={aboutDoc?.paragraphs} />
        <Services services={mapServices(services)} />
        <StatisticsSection stats={mapStatistics(statisticsDoc)} />
        <Schedules schedules={mapSchedules(schedules)} />
        <Instructors instructors={mapInstructors(instructors)} />
        <InstagramFeed />
        <CtaEnrollment />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
