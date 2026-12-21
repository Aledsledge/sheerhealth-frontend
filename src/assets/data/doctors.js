import doctorImg01 from "../images/dr-shimeiyan.png";
import doctorImg02 from "../images/dr-furkaan.png";

export const doctors = [
  {
    id: "01",
    slug: "dr-shi-meiyan",
    name: "Dr. Shi Meiyan",
    qualifications: "MBBS, MD (Internal Medicine), PhD (Oncology)",
    photo: doctorImg01,
    role: "Co-founder, Sheer Health",
    bio: "Dr. Shi holds a PhD in Oncology from Nankai University. Her research has appeared in peer-reviewed medical journals, including Springer’s Apoptosis. At Sheer Health, her approach brings together conventional medical assessment and Traditional Chinese Medicine (TCM).",
    links: [
      { text: "LinkedIn profile", href: "https://www.linkedin.com/in/shi-meiyan-ba4b43300/" },
      { text: "Research • Apoptosis (2015)", href: "https://pubmed.ncbi.nlm.nih.gov/25690319/" },
      { text: "Research • Cancer Biology & Therapy (2016)", href: "https://pubmed.ncbi.nlm.nih.gov/26785721/" },
    ],
  },
  {
    id: "02",
    slug: "dr-mohammed-furkaan",
    name: "Dr. Mohammed Furkaan",
    qualifications: "MBBS, MD (Internal Medicine)",
    photo: doctorImg02,
    role: "Co-founder, Sheer Health",
    bio: "Dr. Furkaan’s academic training is in internal medicine. His approach to integrated health emphasises conventional medical assessment, lifestyle, nutrition, daily habits and functional health alongside TCM.",
    links: [],
  },
];
