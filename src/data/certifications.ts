export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: string;
  credentialId?: string;
  verifyUrl?: string;
}

export const certifications: CertificationItem[] = [
  {
    id: "cert-aws",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Training & Certification",
    date: "31 August 2026",
    type: "Course Completion Certificate",
  },
  {
    id: "cert-coursera",
    title: "Business Analysis & Process Management",
    issuer: "Coursera Project Network",
    date: "12 July 2025",
    type: "Project Certificate",
    credentialId: "RDD40J7EJV0L",
    verifyUrl: "https://coursera.org/verify/RDD40J7EJV0L",
  },
  {
    id: "cert-python",
    title: "Scientific Computing using Python: A Hands-on Exercise upon Statistical Methods",
    issuer: "Pandit Deendayal Energy University",
    date: "29–30 March 2025",
    type: "Workshop Participation",
  },
  {
    id: "cert-ekta",
    title: "Rashtriya Ekta International Seminar 2025",
    issuer: "PDEU in collaboration with Indian Council of Social Science Research (ICSSR)",
    date: "5–7 August 2025",
    type: "Seminar Participation",
  },
];
