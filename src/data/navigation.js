export const MAIN_NAVIGATION = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about-us',
    children: [
      {
        label: 'About J.N.V. Public School',
        description: 'Institutional background, established 3 June 2011.',
        href: '/about-us',
      },
      {
        label: 'Our Heritage',
        description: 'Legacy of Pandit Janardan Nath Tripathi.',
        href: '/about-us#heritage',
      },
      {
        label: 'Vision & Mission',
        description: 'Guided by values and social welfare.',
        href: '/about-us#vision-mission',
      },
      {
        label: 'Leadership & Management',
        description: 'Message from Manager Ravi Kumar Tripathi.',
        href: '/about-us#leadership',
      },
    ],
  },
  {
    label: 'Academics',
    href: '/academics',
    children: [
      {
        label: 'Academics & Learning',
        description: 'Curriculum framework and learning approach.',
        href: '/academics',
      },
      {
        label: 'Faculty & Educators',
        description: 'Meet our Principal, Vice Principal and teachers.',
        href: '/faculty',
      },
      {
        label: 'Beyond the Classroom',
        description: 'Annual educational excursions and activities.',
        href: '/school-life',
      },
    ],
  },
  { label: 'Faculty', href: '/faculty' },
  { label: 'Admissions', href: '/admissions' },
  {
    label: 'Facilities',
    href: '/facilities',
    children: [
      {
        label: 'Campus & Facilities',
        description: 'School transport and free emergency medical care.',
        href: '/facilities',
      },
      {
        label: 'Fee & Welfare Initiatives',
        description: '10-month fees, 10-month van fees, one-time admission.',
        href: '/admissions',
      },
    ],
  },
  { label: 'School Life', href: '/school-life' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact Us', href: '/contact-us' },
];

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Academics', href: '/academics' },
  { label: 'Faculty', href: '/faculty' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact Us', href: '/contact-us' },
];

export const FOOTER_PARENT_RESOURCES = [
  { label: 'Admission Information', href: '/admissions' },
  { label: 'Fee & Welfare Initiatives', href: '/facilities' },
  { label: 'School Life & Events', href: '/school-life' },
  { label: 'Campus Gallery', href: '/gallery' },
];
