import { universities } from "@/data/universities";
import { siteConfig } from "@/data/site";

export type CityPage = {
  slug: string;
  name: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  localNote: string;
};

const cityNotes: Record<string, string> = {
  London:
    "London has the widest choice of UNIADS partner campuses, including central, east and west London sites, plus evening and weekend timetables for people who work in the city.",
  Birmingham:
    "Birmingham students can study with several UNIADS partners that run foundation, undergraduate and HND pathways with 2-day timetables.",
  Manchester:
    "Manchester applicants can use UNIADS to compare partner courses, interview routes and student finance without travelling between campuses first.",
  Leeds:
    "Leeds students often need a course that fits work. UNIADS matches Leeds applicants to partner pathways with flexible class times.",
  Leicester:
    "Leicester applicants can start with UNIADS online or by phone, then apply to partner courses that serve Leicester and nearby cities.",
  Bradford:
    "Bradford students can get the same free UNIADS application and student finance support used across Yorkshire and the wider UK.",
  Luton:
    "Luton applicants can apply through UNIADS for partner courses in Luton and nearby London or Birmingham campuses.",
  Newcastle:
    "Newcastle students can use UNIADS for partner pathways in the North East, including flexible study if they cannot attend campus every day.",
  Derby:
    "Derby applicants can get UNIADS help choosing a realistic course, completing the application and applying for student finance.",
  Northampton:
    "Northampton students can start a UNIADS application remotely and join partner pathways that serve Northampton and nearby cities.",
};

export const cityPages: CityPage[] = siteConfig.locations.map((name) => {
  const slug = name.toLowerCase();
  return {
    slug,
    name,
    title: `University Application Help in ${name}`,
    h1: `University application help in ${name}`,
    description: `Free ${name} university application and student finance help from UNIADS. Apply to partner courses, including options for mature students and applicants without A-Levels.`,
    intro: `If you live in ${name} and want to apply to university, UNIADS can help you choose a course, complete the application and sort student finance. Counselling is free.`,
    localNote: cityNotes[name] ?? `UNIADS supports students in ${name} with course matching, applications and student finance.`,
  };
});

export function getCityPage(slug: string) {
  return cityPages.find((city) => city.slug === slug);
}

export function partnersForCity(cityName: string) {
  const needle = cityName.toLowerCase();
  return universities.filter((university) =>
    university.locations.some((location) =>
      location.toLowerCase().includes(needle),
    ),
  );
}
