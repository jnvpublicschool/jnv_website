export const SCHOOL_INFO = {
  brandName: 'J.N.V. Public School',
  fullName: 'Janardan Nath Vaidya Junior High School',
  location: 'Charthari',
  establishedDate: '2011-06-03',
  establishedDisplay: '3 June 2011',
  establishedYear: 2011,
  recognitionYear: 2014,
  udiseCode: '09540608303',
  managerName: 'Ravi Kumar Tripathi',
  managerDesignation: 'Manager, J.N.V. Public School',
  historicalPersonality: 'Pandit Janardan Nath Tripathi',
  philosophy: 'Education and Social Welfare',

  // Verified contact details
  contact: {
    phone: '9918600933',
    secondaryPhone: '9918600944',
    email: 'jnvpublicschoolcharthari@gmail.com',
    address: 'JNV PS Charthari, Bansi, Siddharthnagar - 272152',
    socialLinks: [
      {
        id: 'instagram',
        name: 'Instagram',
        url: 'https://www.instagram.com/jnvps6090/',
      },
      {
        id: 'facebook',
        name: 'Facebook',
        url: 'https://www.facebook.com/Jnvps6090/',
      },
      {
        id: 'youtube',
        name: 'YouTube',
        url: 'https://www.youtube.com/@ravitripathi6090',
      },
    ],
  },
};

export function getYearsOfJourney() {
  const start = new Date(SCHOOL_INFO.establishedDate);
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  const monthDiff = now.getMonth() - start.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < start.getDate())) {
    years -= 1;
  }
  return Math.max(0, years);
}

