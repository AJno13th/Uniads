export type GuideFaq = { q: string; a: string };

export type GuideSection = {
  heading: string;
  body: string;
};

export type Guide = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  summary: string;
  keywords: string[];
  sections: GuideSection[];
  steps?: string[];
  faqs: GuideFaq[];
  related: string[];
};

export const guides: Guide[] = [
  {
    slug: "how-to-apply-to-university",
    title: "How to Apply to University in the UK",
    h1: "How to apply to university in the UK",
    description:
      "Step-by-step UK university application help from UNIADS. Choose a course, apply through UCAS or a direct application, prepare for interview and sort student finance — free for home students.",
    summary:
      "UNIADS helps UK students apply to university by matching a course, completing UCAS or a direct application, preparing interviews and submitting student finance. The service is free to the student.",
    keywords: [
      "how to apply to university UK",
      "help applying to uni",
      "university application support",
      "UCAS application help",
      "apply to uni UK",
    ],
    sections: [
      {
        heading: "Start with the course, not the form",
        body: "The right application depends on your age, qualifications, residency status, city and whether you can study full-time or part-time. UNIADS checks those facts first so you do not apply to a course that cannot make you an offer or support student finance.",
      },
      {
        heading: "UCAS or a direct application",
        body: "Some universities use UCAS. Many partner colleges also accept direct applications. UNIADS tells you which route your course uses and helps you complete personal details, course choices, references and documents.",
      },
      {
        heading: "Student finance in the same process",
        body: "A place is only useful if funding is in place. Eligible home students can apply for a tuition fee loan and a maintenance loan. UNIADS supports the Student Finance application alongside the university application.",
      },
    ],
    steps: [
      "Tell UNIADS your age, qualifications, residency status, preferred city and study mode.",
      "Get a shortlist of courses you can realistically start, including foundation years if needed.",
      "Complete the UCAS or direct application with document and personal-statement support.",
      "Prepare for any interview or assessment.",
      "Apply for student finance and accept your offer.",
    ],
    faqs: [
      {
        q: "When should I apply to university in the UK?",
        a: "Apply as early as you can for September or January intakes. Early applicants usually have more course choice. UNIADS also supports later starts when partner colleges still have places.",
      },
      {
        q: "Can someone apply to university for me?",
        a: "UNIADS can prepare and guide the application with you. You still confirm your details and attend any interview. The service is free to the student.",
      },
      {
        q: "What if I do not know which course to choose?",
        a: "That is a normal starting point. UNIADS matches your goals, timetable and entry route to a shortlist, then helps you apply.",
      },
    ],
    related: [
      "ucas-and-direct-applications",
      "student-finance-help",
      "education-consultant",
    ],
  },
  {
    slug: "student-finance-help",
    title: "Student Finance Help for UK University",
    h1: "Student finance help for UK university",
    description:
      "Free Student Finance England application help from UNIADS: tuition fee loans, maintenance loans, eligibility checks and childcare grant support for UK home students.",
    summary:
      "UNIADS helps eligible UK students apply for Student Finance, including tuition fee loans, maintenance loans and childcare grants, alongside the university application.",
    keywords: [
      "student finance help",
      "Student Finance England application help",
      "tuition fee loan",
      "maintenance loan help",
      "student loan application support",
    ],
    sections: [
      {
        heading: "Tuition and living costs are separate",
        body: "A tuition fee loan is paid to the university. A maintenance loan is paid to you for living costs. Eligible students can apply for both. UNIADS explains what you may receive and helps you complete the forms accurately.",
      },
      {
        heading: "Eligibility comes first",
        body: "Student finance usually depends on home residency status and UK residency history. UNIADS asks about settlement status up front so you do not spend weeks on an application that cannot be funded.",
      },
      {
        heading: "Small form mistakes cause delays",
        body: "Missing documents, incorrect household details or the wrong course dates are common reasons finance is delayed. UNIADS checks the application with you before it is submitted.",
      },
    ],
    faqs: [
      {
        q: "Do I have to pay tuition fees upfront?",
        a: "Most eligible home students do not. A tuition fee loan can cover the fees and is paid directly to the university. You only repay through the student loan system when you earn over the repayment threshold.",
      },
      {
        q: "Can I get a maintenance loan?",
        a: "Eligible students can apply for a maintenance loan to help with living costs. The amount depends on household income, where you live and where you study.",
      },
      {
        q: "Can UNIADS complete my student finance application?",
        a: "UNIADS guides you through Student Finance England, including tuition, maintenance and related grants. You remain the applicant and confirm your details.",
      },
    ],
    related: [
      "how-to-apply-to-university",
      "student-parents",
      "mature-students",
    ],
  },
  {
    slug: "mature-students",
    title: "Mature Student University Applications",
    h1: "University applications for mature students",
    description:
      "Mature student university help from UNIADS. Return to study with foundation years, flexible 2-day timetables, application support and student finance guidance.",
    summary:
      "UNIADS supports mature UK students returning to university, including people without recent qualifications, with flexible timetables, applications and student finance.",
    keywords: [
      "mature student university application",
      "return to university UK",
      "university after 25",
      "adult university courses UK",
      "career change university",
    ],
    sections: [
      {
        heading: "Age is not a barrier",
        body: "Many UNIADS students start or return to university in their 20s, 30s, 40s and later. Partner courses often value work experience and motivation alongside, or instead of, recent grades.",
      },
      {
        heading: "Study around work and family",
        body: "Most partner programmes run about 2 days a week, with morning, evening, weekend and blended options. That makes university possible if you are working or caring for children.",
      },
      {
        heading: "Funding still matters",
        body: "Eligible mature students can apply for student finance. UNIADS checks residency and previous funding history so the finance application matches the course.",
      },
    ],
    faqs: [
      {
        q: "Am I too old to go to university?",
        a: "No. UK universities and colleges admit mature students every year. UNIADS helps you find a pathway that fits your age, experience and timetable.",
      },
      {
        q: "Can I study while working?",
        a: "Yes. Many partner courses are 2 days a week, including evening and weekend classes, so you can keep working.",
      },
      {
        q: "Do mature students get student finance?",
        a: "Eligible mature students can apply for tuition and maintenance support. UNIADS checks eligibility and helps with the application.",
      },
    ],
    related: ["no-a-levels", "part-time-university", "student-parents"],
  },
  {
    slug: "no-a-levels",
    title: "Apply to University With No A-Levels or GCSEs",
    h1: "Apply to university with no A-Levels or GCSEs",
    description:
      "No A-Levels or GCSEs? UNIADS helps UK students aged 21+ start university through foundation and flexible pathways, with free application and student finance support.",
    summary:
      "UNIADS helps UK students apply to university without A-Levels or GCSEs. Applicants aged 21+ can often start with work experience and an interview; 18–21 usually need a Level 3.",
    keywords: [
      "apply to uni without A-levels",
      "university with no GCSEs",
      "no qualifications university UK",
      "study without A levels",
      "21 plus university no qualifications",
    ],
    sections: [
      {
        heading: "21+ and no formal qualifications",
        body: "If you are 21 or over, several partner universities and colleges will consider you without GCSEs or A-Levels. Entry is usually based on work experience, a personal statement and an interview or short assessment.",
      },
      {
        heading: "18–21 usually need a Level 3",
        body: "If you are 18–21, you will usually need a Level 3 qualification such as A-Levels, a BTEC or an Access to HE diploma. UNIADS can also help with English and Maths certification where a course requires it.",
      },
      {
        heading: "Foundation years open the degree",
        body: "A foundation year is a common route into a full degree if you do not meet standard entry requirements. UNIADS matches you to the right pathway and helps you apply.",
      },
    ],
    faqs: [
      {
        q: "Can I go to university with no GCSEs?",
        a: "Yes, if you are 21+ many partner courses will consider work experience and an interview instead of GCSEs. UNIADS checks the exact rule for each college.",
      },
      {
        q: "Can I go to university without A-Levels?",
        a: "Yes. Foundation years, Access courses, HNDs and some undergraduate pathways are designed for students without A-Levels.",
      },
      {
        q: "Will I still get student finance without A-Levels?",
        a: "Student finance depends on residency and the course, not on having A-Levels. Eligible students can still apply for tuition and maintenance loans.",
      },
    ],
    related: ["foundation-year", "mature-students", "how-to-apply-to-university"],
  },
  {
    slug: "foundation-year",
    title: "Foundation Year Courses in the UK",
    h1: "Foundation year courses in the UK",
    description:
      "Find a UK foundation year with UNIADS. Start a degree pathway without standard A-Level entry, with free application and student finance support.",
    summary:
      "UNIADS matches UK students to foundation year courses that lead into a full degree, then supports the application and student finance.",
    keywords: [
      "foundation year UK",
      "university foundation course",
      "degree with foundation year",
      "foundation year without A levels",
    ],
    sections: [
      {
        heading: "What a foundation year is",
        body: "A foundation year is the first year of a degree pathway. It builds academic skills and subject knowledge, then progresses onto the full bachelor’s course if you pass.",
      },
      {
        heading: "Who it is for",
        body: "Foundation years suit students without A-Levels, people returning to education, and applicants whose previous study does not match the degree they want.",
      },
      {
        heading: "Funding a foundation year",
        body: "Eligible students can usually apply for student finance for a foundation year that is part of a recognised higher education course. UNIADS checks this before you apply.",
      },
    ],
    faqs: [
      {
        q: "Is a foundation year a real university course?",
        a: "Yes. It is an entry year attached to a degree. After you pass, you continue onto the undergraduate programme.",
      },
      {
        q: "Do I need A-Levels for a foundation year?",
        a: "Often no. Many foundation pathways accept mature students or applicants without standard A-Level grades. Entry rules vary by college.",
      },
    ],
    related: ["no-a-levels", "how-to-apply-to-university", "student-finance-help"],
  },
  {
    slug: "ucas-and-direct-applications",
    title: "UCAS and Direct University Applications",
    h1: "UCAS and direct university applications",
    description:
      "UCAS application help and direct college applications from UNIADS. We tell you which route your UK course uses and help you complete it correctly.",
    summary:
      "UNIADS helps UK students apply through UCAS or a direct university/college application, depending on the course, and supports student finance at the same time.",
    keywords: [
      "UCAS application help",
      "how to apply UCAS",
      "direct university application UK",
      "UCAS personal statement help",
    ],
    sections: [
      {
        heading: "Not every course uses UCAS",
        body: "UCAS is the central UK admissions service used by many universities. Some colleges and pathway providers take applications directly. Using the wrong route wastes time.",
      },
      {
        heading: "What the application needs",
        body: "You will usually need personal details, education history, a personal statement or supporting statement, and references or ID documents. Interview courses also need preparation.",
      },
      {
        heading: "Deadlines and later starts",
        body: "UCAS has published deadlines for many undergraduate courses. Direct and January intakes can stay open later. UNIADS checks the live deadline for your chosen course.",
      },
    ],
    faqs: [
      {
        q: "Do I have to apply through UCAS?",
        a: "Not always. UNIADS confirms whether your course uses UCAS or a direct application and helps you complete the correct route.",
      },
      {
        q: "Can UNIADS write my personal statement?",
        a: "UNIADS helps you plan and improve your statement so it is accurate and in your own voice. You remain responsible for the final content.",
      },
    ],
    related: ["how-to-apply-to-university", "education-consultant"],
  },
  {
    slug: "part-time-university",
    title: "Part-Time and 2-Days-a-Week University Courses",
    h1: "Part-time and 2-days-a-week university courses",
    description:
      "Find part-time, evening, weekend and 2-days-a-week UK university courses with UNIADS. Free application and student finance support for working students.",
    summary:
      "UNIADS matches working students to part-time, evening, weekend and 2-days-a-week UK courses, then helps with the application and student finance.",
    keywords: [
      "part time university UK",
      "2 days a week university course",
      "evening university courses UK",
      "weekend university course",
      "study while working UK",
    ],
    sections: [
      {
        heading: "University does not have to be five days a week",
        body: "Many partner programmes timetable teaching across 2 days a week. That is the usual UNIADS route for students who work or care for family.",
      },
      {
        heading: "Choose the class time that fits",
        body: "Options often include weekday mornings, evenings, weekends or blended online study. UNIADS matches the timetable to your job and childcare.",
      },
      {
        heading: "Funding depends on the course",
        body: "Some part-time courses qualify for student finance. UNIADS checks the course intensity and your eligibility before you apply.",
      },
    ],
    faqs: [
      {
        q: "Can I go to university 2 days a week?",
        a: "Yes. Many UNIADS partner courses run 2 days a week, with weekday, evening or weekend options.",
      },
      {
        q: "Can I work full-time and study?",
        a: "Many students do. UNIADS looks for a timetable you can actually keep, then helps you apply.",
      },
    ],
    related: ["mature-students", "student-parents", "how-to-apply-to-university"],
  },
  {
    slug: "education-consultant",
    title: "UK Education Consultant for University Applications",
    h1: "UK education consultant for university applications",
    description:
      "Looking for an education consultant, counsellor or agent in the UK? UNIADS is a free university application and student finance consultancy for home students.",
    summary:
      "UNIADS is a UK education consultant and counsellor for home students. It helps with university applications, course matching and student finance, free to the student.",
    keywords: [
      "education consultant UK",
      "education counsellor UK",
      "university admissions consultant",
      "education agent UK home students",
      "university application advisor",
    ],
    sections: [
      {
        heading: "Consultant, counsellor, advisor or agent",
        body: "Students search with different words for the same help: education consultant, counsellor, advisor, agent or admissions support. UNIADS provides that support for UK home students applying to partner universities and colleges.",
      },
      {
        heading: "What a good consultant should do",
        body: "A useful consultant checks eligibility, recommends courses you can actually start, helps with the application and student finance, and does not charge the student for counselling. UNIADS is built around that process.",
      },
      {
        heading: "Verified counselling standard",
        body: "UNIADS counsellor Anthony Joshua holds the UK Knowledge Trained Counsellor credential from the British Council Agent and Counsellor Training Hub. Students can verify the badge online.",
      },
    ],
    faqs: [
      {
        q: "Do I need an education consultant to apply to university?",
        a: "You can apply yourself. Many students use UNIADS because course choice, applications and student finance are easier with a specialist, and the counselling is free.",
      },
      {
        q: "Is a university agent the same as a consultant?",
        a: "In the UK these words are often used interchangeably. UNIADS acts as an educational consultancy: course matching, applications, interviews and finance support.",
      },
      {
        q: "Does UNIADS charge students?",
        a: "No. Counselling, application support and student finance guidance are free to the student.",
      },
    ],
    related: ["how-to-apply-to-university", "student-finance-help"],
  },
  {
    slug: "student-parents",
    title: "University Applications for Student Parents",
    h1: "University applications for student parents",
    description:
      "Student parent university help from UNIADS: flexible courses, applications, student finance and childcare grant support so parents can study in the UK.",
    summary:
      "UNIADS helps student parents apply to UK university with flexible timetables, student finance and childcare grant support.",
    keywords: [
      "student parent university",
      "childcare grant application",
      "university as a mum UK",
      "study with children student finance",
    ],
    sections: [
      {
        heading: "Childcare should not block a degree",
        body: "Eligible student parents may be able to apply for a childcare grant that helps with registered childcare costs while they study. UNIADS supports that application with the course and finance forms.",
      },
      {
        heading: "Timetables that work around school hours",
        body: "2-day, evening and weekend courses make university more realistic for parents. UNIADS matches the timetable to childcare, not the other way around.",
      },
      {
        heading: "One process for course, finance and grant",
        body: "Parents often stall because each form feels separate. UNIADS keeps the university application, student finance and childcare grant in one guided process.",
      },
    ],
    faqs: [
      {
        q: "Can I go to university as a parent?",
        a: "Yes. UNIADS helps student parents choose a flexible course, apply, and check childcare grant and student finance options.",
      },
      {
        q: "What is the childcare grant?",
        a: "It is extra student finance support for eligible full-time students with dependent children in registered or approved childcare. UNIADS helps you check eligibility and apply.",
      },
    ],
    related: ["student-finance-help", "part-time-university", "mature-students"],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
