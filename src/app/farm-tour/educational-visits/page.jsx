import ExperiencePage from "@/components/experience/ExperiencePage";
import { getExperience } from "@/data/experiences";

const experience = getExperience("educational-visits");

export const metadata = {
  title: `${experience.title} | Abhinav Agro Farm, Sahaspur, Dehradun`,
  description: experience.intro,
};

export default function Page() {
  return <ExperiencePage experience={experience} />;
}
