export interface Profile {
  name: string;
  title: string;
  summary: string;
  location?: string;
  photoUrl: string;
  photoAlt: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
}

export interface WorkExperience {
  company: string;
  title: string;
  startDate: string;
  endDate: string | null;
  location?: string;
  description?: string;
}

export interface Education {
  institution: string;
  degree: string;
  startYear: number;
  endYear: number;
}

export interface Skill {
  name: string;
  category?: string;
}

export interface ResumeData {
  profile: Profile;
  socialLinks: SocialLink[];
  experience: WorkExperience[];
  education: Education[];
  skills: Skill[];
}

export const resume: ResumeData = {
  profile: {
    name: "Piotr Brudny",
    title: "Software Engineer",
    summary:
      "Experienced software engineer with a background spanning web development, distributed systems, and international tech environments across London, Copenhagen, and Warsaw. Passionate about clean code, developer tooling, and building products that matter. Ruby on Rails and JavaScript specialist with broad full-stack expertise.",
    location: "Warsaw, Poland",
    photoUrl: "https://github.com/pbrudny.png?size=400",
    photoAlt: "Piotr Brudny profile photo",
  },

  socialLinks: [
    {
      platform: "LinkedIn",
      label: "linkedin.com/in/piotrbrudny",
      url: "https://www.linkedin.com/in/piotrbrudny/",
    },
    {
      platform: "GitHub",
      label: "github.com/pbrudny",
      url: "https://github.com/pbrudny",
    },
    {
      platform: "Medium",
      label: "medium.com/@pbrudny",
      url: "https://medium.com/@pbrudny",
    },
  ],

  // Most recent first
  experience: [
    {
      company: "Braintrust",
      title: "Software Engineer",
      startDate: "2022-01",
      endDate: null,
      location: "Remote",
      description:
        "Working as a software engineer through Braintrust, contributing to client projects in a remote-first environment.",
    },
    {
      company: "TaskRabbit",
      title: "Software Engineer",
      startDate: "2019-01",
      endDate: "2022-01",
      location: "London, UK",
      description:
        "Top-notch contributor recognized for skills in Ruby on Rails and JavaScript. Delivered reliable, thoughtful solutions across the platform.",
    },
    {
      company: "Company (London)",
      title: "Senior Software Engineer",
      startDate: "2016-01",
      endDate: "2019-01",
      location: "London, UK",
      description:
        "Senior engineering role in London, building and scaling web applications.",
    },
    {
      company: "Company (Copenhagen)",
      title: "Software Engineer",
      startDate: "2013-01",
      endDate: "2016-01",
      location: "Copenhagen, Denmark",
      description:
        "Software engineering role in Copenhagen working on international product teams.",
    },
    {
      company: "Company (Warsaw)",
      title: "Software Engineer",
      startDate: "2009-01",
      endDate: "2013-01",
      location: "Warsaw, Poland",
      description:
        "Early career software engineering roles in Warsaw, Poland.",
    },
  ],

  education: [
    {
      institution: "Politechnika Wrocławska",
      degree: "Engineering",
      startYear: 2003,
      endYear: 2009,
    },
  ],

  skills: [
    { name: "Ruby on Rails", category: "Frameworks" },
    { name: "JavaScript", category: "Languages" },
    { name: "TypeScript", category: "Languages" },
    { name: "Ruby", category: "Languages" },
    { name: "React", category: "Frameworks" },
    { name: "Node.js", category: "Runtime" },
    { name: "PostgreSQL", category: "Databases" },
    { name: "Redis", category: "Databases" },
    { name: "Git", category: "Tools" },
    { name: "Docker", category: "Tools" },
    { name: "REST APIs", category: "Architecture" },
    { name: "Agile / Scrum", category: "Process" },
  ],
};
