export const siteUrl = 'https://sheerhealth.in';
export const pages = {
  "/": {
    "title": "Sheer Health | Integrated Healthcare, RT Nagar, Bengaluru",
    "description": "Physician-founded integrated healthcare in RT Nagar, Bengaluru: internal medicine, functional and lifestyle health, acupuncture and Traditional Chinese Medicine."
  },
  "/OurDoctors": {
    "title": "Our Doctors | Dr. Shi Meiyan & Dr. Furkaan | Sheer Health",
    "description": "Meet the Sheer Health co-founders: Dr. Shi Meiyan, MBBS, MD Internal Medicine, PhD Oncology, and Dr. Mohammed Furkaan, MBBS, MD Internal Medicine."
  },
  "/medicalservices": {
    "title": "Integrated Medical Services & Acupuncture in Bengaluru | Sheer Health",
    "description": "Explore Sheer Health’s internal medicine, acupuncture, Traditional Chinese Medicine, lifestyle-focused care and rehabilitation services in RT Nagar, Bengaluru."
  },
  "/Location": {
    "title": "Sheer Health Clinic Location | RT Nagar, Bengaluru 560032",
    "description": "Find Sheer Health Clinic at 6-12, 1st Cross Rd, Kauser Nagar, Akamma Block, RT Nagar, Bengaluru 560032. Clinic location and contact details."
  },
  "/contact": {
    "title": "Contact Sheer Health | RT Nagar, Bengaluru",
    "description": "Contact Sheer Health in RT Nagar, Bengaluru for enquiries and integrated healthcare appointments."
  },
  "/Appoinment": {
    "title": "Book an Appointment | Sheer Health, RT Nagar, Bengaluru",
    "description": "Arrange a consultation at Sheer Health, a physician-founded integrated healthcare clinic in RT Nagar, Bengaluru."
  },
  "/CBlog": {
    "title": "Medical & Integrative Health Articles | Sheer Health",
    "description": "Explore educational articles from Sheer Health on internal medicine, lifestyle, preventive health and Traditional Chinese Medicine."
  }
};
export const aliases = { '/home': '/', '/service': '/' };
export const privatePaths = ['/login', '/register', '/reset', '/verify-email', '/create', '/addfaq', '/addservice'];
export const privatePrefixes = ['/update/', '/updatefaq/', '/updateservice/'];

export function metadataFor(pathname) {
  const path = pathname.replace(/\/$/, '') || '/';
  const key = Object.keys(pages).find((p) => p.toLowerCase() === path.toLowerCase());
  const alias = aliases[path.toLowerCase()];
  const canonical = key || alias;
  if (canonical) return { ...pages[canonical], canonical: siteUrl + canonical };
  if (privatePaths.includes(path.toLowerCase()) || privatePrefixes.some(p => path.toLowerCase().startsWith(p))) {
    return { title: 'Sheer Health', description: '', robots: 'noindex,follow' };
  }
  return null;
}
