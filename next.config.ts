import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // Legacy WordPress / old-host paths still indexed by Google
      { source: "/faqs", destination: "/help", permanent: true },
      { source: "/faqs/", destination: "/help", permanent: true },
      { source: "/faq", destination: "/help", permanent: true },
      { source: "/how-to-apply", destination: "/help/how-to-apply-to-university", permanent: true },
      { source: "/how-to-apply-to-university", destination: "/help/how-to-apply-to-university", permanent: true },
      { source: "/university-application", destination: "/apply-to-university", permanent: true },
      { source: "/apply-to-uni", destination: "/apply-to-university", permanent: true },
      { source: "/ucas", destination: "/help/ucas-and-direct-applications", permanent: true },
      { source: "/ucas-help", destination: "/help/ucas-and-direct-applications", permanent: true },
      { source: "/student-finance-help", destination: "/help/student-finance-help", permanent: true },
      { source: "/education-consultant", destination: "/help/education-consultant", permanent: true },
      { source: "/education-counsellor", destination: "/help/education-consultant", permanent: true },
      { source: "/mature-students", destination: "/help/mature-students", permanent: true },
      { source: "/no-a-levels", destination: "/help/no-a-levels", permanent: true },
      { source: "/no-gcses", destination: "/study-without-qualifications", permanent: true },
      { source: "/foundation-year", destination: "/help/foundation-year", permanent: true },
      { source: "/part-time-university", destination: "/help/part-time-university", permanent: true },
      { source: "/student-parents", destination: "/help/student-parents", permanent: true },
      { source: "/ai", destination: "/facts", permanent: true },
      { source: "/llm", destination: "/facts", permanent: true },
      { source: "/contact", destination: "/book", permanent: true },
      { source: "/contact/", destination: "/book", permanent: true },
      { source: "/contact-us", destination: "/book", permanent: true },
      { source: "/contact-us/", destination: "/book", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/home/", destination: "/", permanent: true },
      { source: "/consultation", destination: "/book", permanent: true },
      { source: "/consultation/", destination: "/book", permanent: true },
      { source: "/book-free-consultation", destination: "/book", permanent: true },
      { source: "/book-free-consultation/", destination: "/book", permanent: true },
    ];
  },
};

export default nextConfig;
