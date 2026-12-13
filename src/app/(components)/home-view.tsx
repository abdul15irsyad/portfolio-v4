import { Award2 } from './award2';
import { Education } from './education';
import { Hero2 } from './hero2';
import { LatestBlog } from './latest-blog';
import { PersonalInfo } from './personal-info';
import { Programming2 } from './programming2';
import { WorkExperience2 } from './work-experience2';

export const HomeView = () => {
  return (
    <main>
      <Hero2 />
      <PersonalInfo />
      <WorkExperience2 />
      <Education />
      <Programming2 />
      <Award2 />
      <LatestBlog />
    </main>
  );
};
