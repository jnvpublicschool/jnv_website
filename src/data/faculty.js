export const FACULTY_SECTIONS = [
  {
    id: 'school-leadership',
    title: 'School Leadership',
    subtitle: 'Principal and Vice Principal.',
  },
  {
    id: 'academic-leadership',
    title: 'Academic Leadership',
    subtitle: 'Head Teachers and Faculty Heads.',
  },
  {
    id: 'teaching-faculty',
    title: 'Teaching Faculty',
    subtitle: 'Subject Teachers and Junior Section Teachers.',
  },
];

export const FACULTY_MEMBERS = [
  // 1. Lal Shankar Tripathi
  {
    slug: 'lal-shankar-tripathi',
    name: 'Lal Shankar Tripathi',
    role: 'Principal',
    qualification: 'M.Sc. (Zoology)',
    phone: '9838032084',
    section: 'school-leadership',
    image: '/images/faculty/bal-shankar-tripathi.webp',
  },
  // 2. Nityanand Dwivedi
  {
    slug: 'nityanand-dwivedi',
    name: 'Nityanand Dwivedi',
    role: 'Vice Principal, Lead Teacher, Subject Head – Science',
    qualification: 'B.Sc., M.A.',
    expertise: 'Science, Social Science',
    phone: '9918460088',
    section: 'school-leadership',
    image: '/images/faculty/nityanand-dwivedi.webp',
  },
  // 3. Anjani Kumar
  {
    slug: 'anjani-kumar',
    name: 'Anjani Kumar',
    role: 'Lead Teacher, Subject Head – English',
    qualification: 'B.Sc., PGDCA, MBA, B.Ed.',
    section: 'academic-leadership',
    image: '/images/faculty/anjani-kumar.webp',
  },
  // 4. Mohammad Anas
  {
    slug: 'mohammad-anas',
    name: 'Mohammad Anas',
    role: 'Subject Head – Mathematics',
    qualification: 'B.Sc., D.El.Ed., CTET',
    section: 'academic-leadership',
    image: '/images/faculty/mohammad-anas.webp',
  },
  // 5. Shishupal Yadav
  {
    slug: 'shishupal-yadav',
    name: 'Shishupal Yadav',
    role: 'Teacher – SST, Hindi, Subject Head – Hindi',
    qualification: 'B.Sc.',
    expertise: 'SST, Hindi',
    section: 'academic-leadership',
    image: '/images/faculty/vishnupal-yadav.webp',
  },
  // 6. Prinshika Shukla
  {
    slug: 'prinshika-shukla',
    name: 'Prinshika Shukla',
    role: 'Lead Teacher – SST',
    qualification: 'M.Com.',
    expertise: 'SST',
    section: 'academic-leadership',
    image: '/images/faculty/trishika-shukla.webp',
  },
  // 11. Diksha Shukla
  {
    slug: 'diksha-shukla',
    name: 'Diksha Shukla',
    role: 'Teacher – SST, Science, Subject Head – SST',
    qualification: 'B.Sc.',
    expertise: 'SST, Science',
    section: 'academic-leadership',
    image: '/images/faculty/diksha.webp',
  },
  // 7. Sapna Tripathi
  {
    slug: 'sapna-tripathi',
    name: 'Sapna Tripathi',
    role: 'Teacher – English',
    qualification: 'B.A.',
    expertise: 'English',
    section: 'teaching-faculty',
    image: '/images/faculty/sapna-tripathi.webp',
  },
  // 8. Ruchi Tripathi
  {
    slug: 'ruchi-tripathi',
    name: 'Ruchi Tripathi',
    role: 'Teacher, Warden Junior Section',
    qualification: 'B.Sc.',
    section: 'teaching-faculty',
    image: '/images/faculty/ruchi-tripathi.webp',
  },
  // 9. Kumkum Mishra
  {
    slug: 'kumkum-mishra',
    name: 'Kumkum Mishra',
    role: 'Teacher – Science, Computer',
    qualification: 'B.Sc.',
    expertise: 'Science, Computer',
    section: 'teaching-faculty',
    image: '/images/faculty/kumkum-mishra.webp',
  },
  // 10. Jyoti Agrahari
  {
    slug: 'jyoti-agrahari',
    name: 'Jyoti Agrahari',
    role: 'Teacher – Math, Computer',
    qualification: 'M.A.',
    expertise: 'Math, Computer',
    section: 'teaching-faculty',
    image: '/images/faculty/jyoti-agrahari.webp',
  },
  // 12. Ankita Chaturvedi
  {
    slug: 'ankita-chaturvedi',
    name: 'Ankita Chaturvedi',
    role: 'Teacher – Math, Art',
    qualification: 'B.A.',
    expertise: 'Math, Art',
    section: 'teaching-faculty',
    image: '/images/faculty/ankita-chaturvedi.webp',
  },
  // 13. Harshita Tripathi
  {
    slug: 'harshita-tripathi',
    name: 'Harshita Tripathi',
    role: 'Teacher – Junior Section',
    qualification: 'B.A.',
    section: 'teaching-faculty',
    image: '/images/faculty/sheetal-tripathi.webp',
  },
  // 14. Sandhya Dubey
  {
    slug: 'sandhya-dubey',
    name: 'Sandhya Dubey',
    role: 'Teacher – Hindi, Art',
    qualification: 'B.Sc.',
    expertise: 'Hindi, Art',
    section: 'teaching-faculty',
    image: '/images/faculty/sandhya-dubey.webp',
  },
];

export function getFacultyBySlug(slug) {
  return FACULTY_MEMBERS.find((member) => member.slug === slug) || null;
}
