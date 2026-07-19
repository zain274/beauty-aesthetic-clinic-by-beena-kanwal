import clinicJson from "../../data/clinic.json";
import servicesJson from "../../data/services.json";

export const CLINIC = clinicJson as {
  name: string;
  owner: string;
  address: string;
  timing: string;
  phones: string[];
  facebook: string;
  instagram: string;
  mapsUrl: string;
};

export type Service = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  bullets: string[];
};

export const SERVICES: Service[] = servicesJson as Service[];

export const WHY_CHOOSE = [
  "Experienced & Certified Doctors",
  "Personalized Treatment Plans",
  "State-of-the-art Technology",
  "Safe & Approved Procedures",
];
