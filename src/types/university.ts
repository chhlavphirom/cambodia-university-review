
export type UniversityType = "Public" | "Private";

export type University = {
  id: number;
  name: string;
  shortName: string;
  location: string;
  foundingYear: number | null;
  type: UniversityType;
  logo: string | null;
  description: string;
  website?: string | null;
  tuitionFee?: string | null;
  majors?: string[];
  admissionRequirements?: string[];
  contactEmail?: string | null;
  contactPhone?: string | null; 
};

