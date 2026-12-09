export type PageId =
  | 'home'
  | 'about'
  | 'programs'
  | 'program-detail'
  | 'admission'
  | 'faculty'
  | 'notices'
  | 'events'
  | 'gallery'
  | 'downloads'
  | 'contact';

export interface Program {
  id: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  duration: string;
  affiliation: 'TU Affiliated' | 'NEB Affiliated';
  faculty: string;
  category: 'bachelor' | 'plus2';
  iconType: 'bba' | 'bbs' | 'bca' | 'plus2';
  badgeColor: string;
  image: string;
  eligibility: string[];
  features: string[];
  careerProspects: string[];
  totalCredits?: number;
  totalSemestersOrYears: string;
  curriculum: {
    period: string;
    courses: string[];
  }[];
  feeStructureSummary: {
    admissionFee: string;
    semesterOrAnnualFee: string;
    examFee: string;
  };
}

export interface Notice {
  id: string;
  title: string;
  description: string;
  content: string;
  day: string;
  month: string;
  year: string;
  dateString: string;
  category: 'Academic' | 'Admission' | 'Examination' | 'Holiday' | 'Result';
  isNew?: boolean;
  publishedDateBS: string;
  downloadAttachment?: string;
  attachmentSize?: string;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  fullDetails: string;
  day: string;
  month: string;
  year: string;
  time: string;
  venue: string;
  category: 'Academic' | 'Sports' | 'Cultural' | 'Celebration' | 'Workshop';
  image?: string;
  registrationOpen?: boolean;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  qualification: string;
  experience: string;
  specialization: string;
  email: string;
  phone?: string;
  image: string;
  message?: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: 'Campus' | 'Labs' | 'Awards' | 'Activities' | 'Events';
  image: string;
  description: string;
  date: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: 'Syllabus' | 'Forms' | 'Routines' | 'Calendar' | 'Prospectus' | 'Questions';
  fileType: 'PDF' | 'DOCX' | 'ZIP';
  fileSize: string;
  publishedDate: string;
  downloadsCount: number;
}

export interface AdmissionFormData {
  fullName: string;
  dob: string;
  gender: string;
  email: string;
  phone: string;
  parentName: string;
  parentPhone: string;
  permanentAddress: string;
  temporaryAddress: string;
  programChoice: string;
  previousSchool: string;
  previousGpa: string;
  passedYear: string;
  scholarshipCategory: string;
  agreeTerms: boolean;
}
