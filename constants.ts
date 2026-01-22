import { Mentor, JobListing } from './types';

export const MOCK_MENTORS: Mentor[] = [
  {
    id: '1',
    name: "Dr. Elena Rodriguez",
    role: "Senior Data Scientist",
    company: "Google",
    imageUrl: "https://picsum.photos/id/64/200/200",
    expertise: ["Data Science", "Machine Learning", "Python"],
    bio: "Passionate about helping students transition from academia to industry tech roles.",
    university: "Stanford University",
    gradYear: "2015"
  },
  {
    id: '2',
    name: "James Chen",
    role: "Product Manager",
    company: "Spotify",
    imageUrl: "https://picsum.photos/id/91/200/200",
    expertise: ["Product Management", "UX Strategy", "Agile"],
    bio: "Former software engineer turned PM. I can help you understand the product lifecycle.",
    university: "UC Berkeley",
    gradYear: "2018"
  },
  {
    id: '3',
    name: "Sarah Johnson",
    role: "Marketing Director",
    company: "Airbnb",
    imageUrl: "https://picsum.photos/id/338/200/200",
    expertise: ["Digital Marketing", "Brand Strategy", "Communications"],
    bio: "I love mentoring students interested in the creative side of tech.",
    university: "NYU",
    gradYear: "2012"
  },
  {
    id: '4',
    name: "Michael Chang",
    role: "Founding Engineer",
    company: "Stealth Startup",
    imageUrl: "https://picsum.photos/id/177/200/200",
    expertise: ["Full Stack", "React", "Startup Growth"],
    bio: "Let's talk about the risks and rewards of joining early-stage startups.",
    university: "MIT",
    gradYear: "2020"
  }
];

export const MOCK_JOBS: JobListing[] = [
  { id: '1', title: 'Junior Frontend Developer', company: 'TechFlow', location: 'Remote', type: 'Full-time' },
  { id: '2', title: 'Data Analyst Intern', company: 'DataCorp', location: 'New York, NY', type: 'Internship' },
  { id: '3', title: 'Product Design Associate', company: 'Creative Studio', location: 'San Francisco, CA', type: 'Contract' },
];

export const MODEL_FLASH = 'gemini-3-flash-preview';
export const MODEL_PRO = 'gemini-3-pro-preview';
export const MODEL_LIVE = 'gemini-2.5-flash-native-audio-preview-12-2025';