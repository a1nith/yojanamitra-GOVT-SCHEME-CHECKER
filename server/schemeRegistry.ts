import type { DocumentRequirement, SchemeCategory } from '../src/types/scheme.ts';

export interface DeterministicCriteriaRule {
  states?: string[]; // empty/undefined means all India
  minAge?: number;
  maxAge?: number;
  maxIncomeInr?: number;
  genderRequired?: 'female' | 'male';
  residenceRequired?: 'rural' | 'urban';
  occupationsAny?: string[];
  categoriesAny?: string[];
  requiresAgriculturalLand?: boolean;
  requiresStudent?: boolean;
  minAcademicPercentage?: number;
  requiresDisability?: boolean;
}

export interface OfficialSchemeRecord {
  id: string;
  official_name_en: string;
  level: 'Central' | 'State';
  state: string | null;
  authority: string;
  category: SchemeCategory;
  short_description: string;
  benefit_summary: string;
  financial_assistance_verified: string | null;
  criteria_summary: string[];
  exclusions: string[];
  rules: DeterministicCriteriaRule;
  documents_required: DocumentRequirement[];
  application_mode: 'Online' | 'Offline' | 'Online & Offline';
  application_steps: { step: string; source_type: 'official' | 'general_guidance' }[];
  source_url: string;
  source_title: string;
  source_authority: string;
  overlap_restrictions: string | null;
  helpdesk_info: string | null;
}

export const OFFICIAL_SCHEME_REGISTRY: OfficialSchemeRecord[] = [
  {
    id: 'wb-svmcm',
    official_name_en: 'Swami Vivekananda Merit-cum-Means Scholarship (SVMCM)',
    level: 'State',
    state: 'West Bengal',
    authority: 'Department of Higher Education, Government of West Bengal',
    category: 'Education and scholarships',
    short_description:
      'Merit-cum-means financial scholarship for domiciled students of West Bengal pursuing Higher Secondary, Undergraduate, Postgraduate, Engineering, Medical, or Technical education.',
    benefit_summary:
      'Monthly/annual financial scholarship disbursed directly to eligible students enrolled in regular full-time courses in West Bengal.',
    financial_assistance_verified:
      'Verify exact current course-wise scholarship rate (e.g., HS, UG Arts/Commerce/Science, Engineering/Professional) on svmcm.wb.gov.in.',
    criteria_summary: [
      'Must be a domicile/resident of West Bengal',
      'Annual family income must not exceed ₹2,50,000',
      'Must be enrolled in a regular full-time course in an institution in West Bengal',
      'Minimum qualifying marks in the last examination (typically 60% per published SVMCM guidelines)',
    ],
    exclusions: [
      'Students pursuing distance or correspondence courses are generally excluded',
      'Students availing other state or central scholarships for the same course are typically restricted under non-duplication rules',
    ],
    rules: {
      states: ['West Bengal'],
      maxIncomeInr: 250000,
      requiresStudent: true,
      minAcademicPercentage: 60,
    },
    documents_required: [
      {
        name: 'Domicile / Residence Certificate',
        requirement_type: 'mandatory',
        explanation: 'Confirms West Bengal residency status required for state scholarship eligibility.',
        issuing_authority: 'SDO / BDO / Municipal Authority or Head of Institution (as per portal format)',
        where_to_obtain: 'Local BDO/SDO office or e-District West Bengal portal',
        official_service_url: 'https://edistrict.wb.gov.in/',
      },
      {
        name: 'Family Annual Income Certificate',
        requirement_type: 'mandatory',
        renewal_note: 'Must reflect current financial year income.',
        explanation: 'Verifies household annual income is within the ₹2,50,000 ceiling.',
        issuing_authority: 'Competent Revenue Officer (BDO / SDO / Municipal Executive Officer)',
        where_to_obtain: 'West Bengal e-District portal or local BDO/Municipal office',
        official_service_url: 'https://edistrict.wb.gov.in/',
      },
      {
        name: 'Marksheet of Last Qualifying Examination',
        requirement_type: 'mandatory',
        explanation: 'Demonstrates compliance with the minimum percentage merit threshold.',
        issuing_authority: 'Concerned Education Board / University',
        where_to_obtain: 'School, College, or DigiLocker',
        official_service_url: 'https://www.digilocker.gov.in/',
      },
      {
        name: 'Admission Receipt / Bonafide Certificate',
        requirement_type: 'mandatory',
        explanation: 'Confirms current enrollment in an eligible regular course.',
        issuing_authority: 'Current Educational Institution',
        where_to_obtain: 'College or University admission office',
        official_service_url: null,
      },
      {
        name: 'Student Bank Passbook (First Page)',
        requirement_type: 'mandatory',
        explanation: 'Used for Direct Benefit Transfer (DBT) disbursement verification.',
        issuing_authority: 'Scheduled Bank',
        where_to_obtain: 'Student bank branch',
        official_service_url: null,
      },
    ],
    application_mode: 'Online',
    application_steps: [
      {
        step: 'Visit the official SVMCM portal (svmcm.wb.gov.in) and read the latest academic-year guidelines.',
        source_type: 'official',
      },
      {
        step: 'Complete online registration to generate an Applicant ID and password.',
        source_type: 'official',
      },
      {
        step: 'Fill in personal, academic, family income, and bank details carefully.',
        source_type: 'official',
      },
      {
        step: 'Upload scanned copies of marksheets, income certificate, domicile proof, and admission receipt in the prescribed format.',
        source_type: 'official',
      },
      {
        step: 'Submit the application and coordinate with your Head of Institution for online verification.',
        source_type: 'general_guidance',
      },
    ],
    source_url: 'https://svmcm.wb.gov.in/',
    source_title: 'Swami Vivekananda Merit-cum-Means Scholarship Portal',
    source_authority: 'Department of Higher Education, Government of West Bengal',
    overlap_restrictions:
      'Applicants generally cannot simultaneously draw another State or Central Government merit/post-matric scholarship for the same academic course.',
    helpdesk_info: 'Check official helpline details on svmcm.wb.gov.in before submission.',
  },
  {
    id: 'wb-oasis',
    official_name_en: 'OASIS Post-Matric Scholarship (SC / ST / OBC)',
    level: 'State',
    state: 'West Bengal',
    authority: 'Backward Classes Welfare Department, Government of West Bengal',
    category: 'Education and scholarships',
    short_description:
      'Online portal for Pre-Matric and Post-Matric scholarships for Scheduled Caste, Scheduled Tribe, and Other Backward Classes students in West Bengal.',
    benefit_summary:
      'Tuition fee reimbursement and maintenance allowance for eligible SC, ST, and OBC students pursuing post-matriculation studies.',
    financial_assistance_verified:
      'Maintenance and fee rates vary by category (SC/ST/OBC) and day-scholar vs. hosteller status; verify exact amounts on oasis.gov.in.',
    criteria_summary: [
      'Must be a permanent resident of West Bengal',
      'Must belong to SC, ST, or OBC category with a valid caste certificate',
      'Must be studying in a recognized post-matriculation course (Class XI, XII, UG, PG, Technical/Professional)',
      'Annual family income must be within the official ceiling specified for SC/ST/OBC on oasis.gov.in',
    ],
    exclusions: [
      'General / unreserved category applicants are not eligible for OASIS SC/ST/OBC scholarships',
    ],
    rules: {
      states: ['West Bengal'],
      requiresStudent: true,
      categoriesAny: ['SC', 'ST', 'OBC'],
      maxIncomeInr: 250000,
    },
    documents_required: [
      {
        name: 'Caste Certificate (SC / ST / OBC)',
        requirement_type: 'mandatory',
        category_specific: 'SC, ST, or OBC applicants',
        explanation: 'Establishes belonging to an eligible reserved category in West Bengal.',
        issuing_authority: 'Sub-Divisional Officer (SDO) / District Welfare Officer',
        where_to_obtain: 'Castecertificatewb.gov.in or local BDO/SDO office',
        official_service_url: 'https://edistrict.wb.gov.in/',
      },
      {
        name: 'Annual Family Income Certificate',
        requirement_type: 'mandatory',
        renewal_note: 'Issued for the current financial year.',
        explanation: 'Confirms household income is below the scheme ceiling.',
        issuing_authority: 'BDO / SDO / Municipal Executive Officer',
        where_to_obtain: 'West Bengal e-District portal',
        official_service_url: 'https://edistrict.wb.gov.in/',
      },
      {
        name: 'Previous Examination Marksheet & Admission Receipt',
        requirement_type: 'mandatory',
        explanation: 'Verifies academic continuation and institutional enrollment.',
        issuing_authority: 'Board / University / Current Institution',
        where_to_obtain: 'Educational Institution or DigiLocker',
        official_service_url: 'https://www.digilocker.gov.in/',
      },
    ],
    application_mode: 'Online',
    application_steps: [
      {
        step: 'Open oasis.gov.in and select Student Registration for your district.',
        source_type: 'official',
      },
      {
        step: 'Verify your caste certificate number and academic details.',
        source_type: 'official',
      },
      {
        step: 'Complete the application form, lock it, and print the computer-generated copy.',
        source_type: 'official',
      },
      {
        step: 'Submit the printed copy with supporting documents to your institution or concerned Block/Municipality office as instructed on the portal.',
        source_type: 'general_guidance',
      },
    ],
    source_url: 'https://oasis.gov.in/',
    source_title: 'OASIS Scholarship Portal, Government of West Bengal',
    source_authority: 'Backward Classes Welfare & Tribal Development Department, Govt. of West Bengal',
    overlap_restrictions:
      'Typically cannot be combined with SVMCM or another post-matric scholarship for the same course; verify latest circular on oasis.gov.in.',
    helpdesk_info: 'District Welfare Office / oasis.gov.in helpdesk.',
  },
  {
    id: 'wb-student-credit-card',
    official_name_en: 'West Bengal Student Credit Card Scheme',
    level: 'State',
    state: 'West Bengal',
    authority: 'Higher Education Department, Government of West Bengal',
    category: 'Education and scholarships',
    short_description:
      'State-backed education loan facilitation up to ₹10 lakh at subsidized interest for students residing in West Bengal for 10+ years.',
    benefit_summary:
      'Collateral-free education credit support (loan, not a grant) to cover tuition, hostel, books, and study expenses in India or abroad.',
    financial_assistance_verified:
      'Education loan facility up to ₹10,00,000 (repayable loan; verify current interest subsidy and repayment rules on wbscc.wb.gov.in).',
    criteria_summary: [
      'Must be an Indian citizen residing in West Bengal for at least 10 years',
      'Must be enrolled in Class X, XII, UG, PG, Professional, or recognized competitive exam coaching',
      'Upper age limit is 40 years at the time of application',
    ],
    exclusions: [
      'This is an education loan scheme requiring repayment, not a non-repayable scholarship grant',
    ],
    rules: {
      states: ['West Bengal'],
      maxAge: 40,
      requiresStudent: true,
    },
    documents_required: [
      {
        name: '10-Year West Bengal Residency Declaration / Proof',
        requirement_type: 'mandatory',
        explanation: 'Establishes continuous 10-year residence in West Bengal.',
        issuing_authority: 'Self-declaration / Residence Proof per portal rules',
        where_to_obtain: 'Portal form and local address documents',
        official_service_url: 'https://wbscc.wb.gov.in/',
      },
      {
        name: 'Admission Letter & Fee Structure from Institution',
        requirement_type: 'mandatory',
        explanation: 'Determines eligible course enrollment and loan amount assessment.',
        issuing_authority: 'Admitting School / College / University',
        where_to_obtain: 'Institution administrative office',
        official_service_url: null,
      },
      {
        name: 'Co-borrower / Guardian Income & PAN Details',
        requirement_type: 'conditional',
        explanation: 'Required by the lending bank during loan sanction.',
        issuing_authority: 'Income Tax Dept / Employer / Revenue Office',
        where_to_obtain: 'NSDL/Income Tax portal or local office',
        official_service_url: null,
      },
    ],
    application_mode: 'Online',
    application_steps: [
      {
        step: 'Register on wbscc.wb.gov.in and confirm student eligibility.',
        source_type: 'official',
      },
      {
        step: 'Upload admission proof, fee schedule, photo, and residence documents.',
        source_type: 'official',
      },
      {
        step: 'Institution verifies enrollment and forwards application to Higher Education Dept / Bank.',
        source_type: 'official',
      },
      {
        step: 'Complete bank KYC and sanction formalities with your co-borrower.',
        source_type: 'general_guidance',
      },
    ],
    source_url: 'https://wbscc.wb.gov.in/',
    source_title: 'West Bengal Student Credit Card Portal',
    source_authority: 'Higher Education Department, Government of West Bengal',
    overlap_restrictions: 'Verify bank norms if simultaneously holding another education loan.',
    helpdesk_info: 'Check toll-free helpline published on wbscc.wb.gov.in.',
  },
  {
    id: 'central-nsp',
    official_name_en: 'National Scholarship Portal (NSP) — Central & UGC/AICTE Schemes',
    level: 'Central',
    state: null,
    authority: 'Ministry of Electronics & IT / Respective Central Ministries, Government of India',
    category: 'Education and scholarships',
    short_description:
      'Unified central government portal hosting Central Sector Scheme of Scholarships for College & University Students, AICTE Pragati/Saksham, and Post-Matric Minority/Disability scholarships.',
    benefit_summary:
      'Direct-to-bank annual scholarships for eligible meritorious, economically weaker, girl students in technical education, or students with disabilities.',
    financial_assistance_verified:
      'Exact amount depends on the specific Central/AICTE/UGC scheme matched inside scholarships.gov.in.',
    criteria_summary: [
      'Indian citizen enrolled in an AISHE/recognized institution',
      'Specific income, merit percentile (e.g., top 20th percentile of Class XII for CSSS), category, or disability thresholds depend on the individual NSP scheme',
      'One-Time Registration (OTR) is required on NSP',
    ],
    exclusions: [
      'Students already receiving another Central scholarship for the same course cannot duplicate benefits',
    ],
    rules: {
      requiresStudent: true,
    },
    documents_required: [
      {
        name: 'NSP One-Time Registration (OTR) ID',
        requirement_type: 'mandatory',
        explanation: 'Mandatory unique student identifier on scholarships.gov.in.',
        issuing_authority: 'National Scholarship Portal',
        where_to_obtain: 'scholarships.gov.in',
        official_service_url: 'https://scholarships.gov.in/',
      },
      {
        name: 'Family Income Certificate',
        requirement_type: 'mandatory',
        explanation: 'Confirms compliance with the selected Central scheme income limit.',
        issuing_authority: 'State Revenue / BDO / Tehsildar Office',
        where_to_obtain: 'State e-District portal',
        official_service_url: null,
      },
      {
        name: 'Institute Bonafide & Previous Marksheet',
        requirement_type: 'mandatory',
        explanation: 'Verifies current course enrollment and academic score.',
        issuing_authority: 'Institute & Education Board',
        where_to_obtain: 'College office / DigiLocker',
        official_service_url: 'https://www.digilocker.gov.in/',
      },
    ],
    application_mode: 'Online',
    application_steps: [
      {
        step: 'Complete One-Time Registration (OTR) on scholarships.gov.in.',
        source_type: 'official',
      },
      {
        step: 'Check active scheme eligibility inside your NSP dashboard for the current academic year.',
        source_type: 'official',
      },
      {
        step: 'Fill the application form, upload required certificates, and submit before the ministry deadline.',
        source_type: 'official',
      },
      {
        step: 'Ensure your institution Nodal Officer verifies your record online.',
        source_type: 'general_guidance',
      },
    ],
    source_url: 'https://scholarships.gov.in/',
    source_title: 'National Scholarship Portal, Government of India',
    source_authority: 'Government of India',
    overlap_restrictions:
      'Most NSP central scholarships cannot be combined with state merit scholarships for the same course.',
    helpdesk_info: 'NSP Helpdesk listed on scholarships.gov.in.',
  },
  {
    id: 'wb-kanyashree',
    official_name_en: 'Kanyashree Prakalpa',
    level: 'State',
    state: 'West Bengal',
    authority: 'Department of Women Development and Social Welfare, Government of West Bengal',
    category: 'Women empowerment',
    short_description:
      'Conditional cash transfer scheme aimed at improving the status and wellbeing of adolescent girls in West Bengal by encouraging schooling and preventing child marriage.',
    benefit_summary:
      'Annual scholarship (K1) for unmarried school-going girls aged 13–18 and a one-time grant (K2) at age 18 if unmarried and enrolled in education/vocational training.',
    financial_assistance_verified:
      'Verify current K1 annual and K2 one-time grant amounts on wbkanyashree.gov.in.',
    criteria_summary: [
      'Applicant must be a female resident of West Bengal',
      'Age 13–18 years (K1) or 18–19 years (K2)',
      'Must be unmarried and enrolled in a recognized educational or vocational institution',
    ],
    exclusions: [
      'Male applicants are not eligible',
      'Married applicants are excluded under Kanyashree eligibility norms',
    ],
    rules: {
      states: ['West Bengal'],
      genderRequired: 'female',
      minAge: 13,
      maxAge: 19,
    },
    documents_required: [
      {
        name: 'Age Proof (Birth Certificate)',
        requirement_type: 'mandatory',
        explanation: 'Verifies applicant falls within the 13–19 age bracket.',
        issuing_authority: 'Municipal Corporation / Gram Panchayat / Hospital Registrar',
        where_to_obtain: 'Local Municipal or Panchayat Birth Registrar',
        official_service_url: null,
      },
      {
        name: 'Unmarried Status Declaration',
        requirement_type: 'mandatory',
        explanation: 'Confirms statutory unmarried condition for the grant.',
        issuing_authority: 'Parent/Guardian & Head of Institution',
        where_to_obtain: 'School or College Kanyashree cell',
        official_service_url: 'https://wbkanyashree.gov.in/',
      },
      {
        name: 'Enrollment Certificate & Bank Account Details',
        requirement_type: 'mandatory',
        explanation: 'Verifies active education and bank account in the girl’s name.',
        issuing_authority: 'School / College & Scheduled Bank',
        where_to_obtain: 'Educational Institution and Bank Branch',
        official_service_url: null,
      },
    ],
    application_mode: 'Offline',
    application_steps: [
      {
        step: 'Collect the Kanyashree application form from your school, college, or vocational institution.',
        source_type: 'official',
      },
      {
        step: 'Submit the filled form with birth certificate, unmarried declaration, and bank passbook copy to the institution Head.',
        source_type: 'official',
      },
      {
        step: 'The institution uploads and forwards verified applications on wbkanyashree.gov.in.',
        source_type: 'official',
      },
    ],
    source_url: 'https://wbkanyashree.gov.in/',
    source_title: 'Kanyashree Prakalpa Official Portal',
    source_authority: 'Department of Women Development & Social Welfare, Govt. of West Bengal',
    overlap_restrictions: 'Check state guidelines regarding simultaneous K3 higher studies support.',
    helpdesk_info: 'District Kanyashree DPMU / wbkanyashree.gov.in.',
  },
  {
    id: 'wb-lakshmir-bhandar',
    official_name_en: 'Lakshmir Bhandar Scheme',
    level: 'State',
    state: 'West Bengal',
    authority: 'Department of Women & Child Development and Social Welfare, Government of West Bengal',
    category: 'Women empowerment',
    short_description:
      'Basic monthly income support scheme for eligible adult women heads of households in West Bengal.',
    benefit_summary:
      'Monthly direct bank transfer financial assistance to eligible women residents aged 25–60 in West Bengal.',
    financial_assistance_verified:
      'Verify current monthly assistance amounts for General/OBC and SC/ST categories on socialsecurity.wb.gov.in or wb.gov.in.',
    criteria_summary: [
      'Applicant must be a woman resident of West Bengal',
      'Age must be between 25 and 60 years',
      'Must be enrolled under Swasthya Sathi / household eligibility norms and not a permanent government employee/pensioner',
    ],
    exclusions: [
      'Men and individuals outside the 25–60 age range are not eligible',
      'Regular government employees and income-tax paying government pensioners are generally excluded',
    ],
    rules: {
      states: ['West Bengal'],
      genderRequired: 'female',
      minAge: 25,
      maxAge: 60,
    },
    documents_required: [
      {
        name: 'Swasthya Sathi Card / Enrollment Copy',
        requirement_type: 'mandatory',
        explanation: 'Used for household verification under West Bengal social security norms.',
        issuing_authority: 'Department of Health & Family Welfare, Govt. of West Bengal',
        where_to_obtain: 'Duare Sarkar camp / swasthyasathi.gov.in',
        official_service_url: 'https://swasthyasathi.gov.in/',
      },
      {
        name: 'SC/ST Caste Certificate (if applicable)',
        requirement_type: 'conditional',
        category_specific: 'SC/ST category applicants',
        explanation: 'Determines applicable monthly assistance tier.',
        issuing_authority: 'SDO / District Welfare Office',
        where_to_obtain: 'West Bengal e-District portal or local SDO/BDO office',
        official_service_url: 'https://edistrict.wb.gov.in/',
      },
      {
        name: 'Bank Passbook Copy & Passport Photo',
        requirement_type: 'mandatory',
        explanation: 'Required for single-holder DBT bank credit.',
        issuing_authority: 'Scheduled Bank',
        where_to_obtain: 'Applicant bank branch',
        official_service_url: null,
      },
    ],
    application_mode: 'Offline',
    application_steps: [
      {
        step: 'Verify eligibility norms on socialsecurity.wb.gov.in or wb.gov.in.',
        source_type: 'official',
      },
      {
        step: 'Obtain and submit the Lakshmir Bhandar form at designated Duare Sarkar camps or BDO/Municipal offices.',
        source_type: 'official',
      },
      {
        step: 'Track status using your registered mobile/application ID on socialsecurity.wb.gov.in.',
        source_type: 'official',
      },
    ],
    source_url: 'https://socialsecurity.wb.gov.in/',
    source_title: 'West Bengal Social Security Portal (Lakshmir Bhandar)',
    source_authority: 'Government of West Bengal',
    overlap_restrictions: 'Not payable alongside regular government salary/pension or duplicate old-age pension.',
    helpdesk_info: 'Local BDO / Municipal Office / Duare Sarkar Helpdesk.',
  },
  {
    id: 'central-pm-kisan',
    official_name_en: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    level: 'Central',
    state: null,
    authority: 'Department of Agriculture & Farmers Welfare, Ministry of Agriculture, Government of India',
    category: 'Agriculture and farming',
    short_description:
      'Central income support scheme providing financial assistance in equal installments to eligible landholding farmer families across India.',
    benefit_summary:
      'Direct bank transfer income support for cultivable landholding farmer families to support agricultural and household needs.',
    financial_assistance_verified:
      '₹6,000 per year in three four-monthly installments of ₹2,000 (verify latest exclusions and e-KYC status on pmkisan.gov.in).',
    criteria_summary: [
      'Applicant must belong to a cultivable landholding farmer family as per state/UT land records',
      'Must complete e-KYC and land seeding verification',
      'Must not fall under exclusion categories (e.g., institutional landholders, income tax payers, constitutional post holders)',
    ],
    exclusions: [
      'Institutional landholders and income-tax paying professionals/pensioners (above specified thresholds) are excluded per PM-KISAN guidelines',
    ],
    rules: {
      occupationsAny: ['farmer'],
      requiresAgriculturalLand: true,
    },
    documents_required: [
      {
        name: 'Land Ownership / Record of Rights (RoR / Khata / Porcha)',
        requirement_type: 'mandatory',
        explanation: 'Proves cultivable agricultural landholding in the farmer family name.',
        issuing_authority: 'State Land & Land Reforms Department (e.g., Banglarbhumi in WB)',
        where_to_obtain: 'Local BL&LRO office or state land records portal',
        official_service_url: 'https://banglarbhumi.gov.in/',
      },
      {
        name: 'Bank Account Linked with DBT & e-KYC Verification',
        requirement_type: 'mandatory',
        explanation: 'Required to receive PM-KISAN DBT installments.',
        issuing_authority: 'Bank / CSC / PM-KISAN Portal',
        where_to_obtain: 'pmkisan.gov.in or nearest Common Service Centre (CSC)',
        official_service_url: 'https://pmkisan.gov.in/',
      },
    ],
    application_mode: 'Online & Offline',
    application_steps: [
      {
        step: 'Visit pmkisan.gov.in and select "New Farmer Registration" (or visit a CSC / local agriculture office).',
        source_type: 'official',
      },
      {
        step: 'Enter state, district, village, and cultivable land record details.',
        source_type: 'official',
      },
      {
        step: 'Complete mandatory e-KYC and wait for State/District Nodal Officer land verification.',
        source_type: 'official',
      },
    ],
    source_url: 'https://pmkisan.gov.in/',
    source_title: 'PM-KISAN Official Portal',
    source_authority: 'Ministry of Agriculture & Farmers Welfare, Government of India',
    overlap_restrictions:
      'Verify state-specific guidelines if also applying for state farmer support such as Krishak Bandhu.',
    helpdesk_info: 'PM-KISAN Helpline numbers published on pmkisan.gov.in.',
  },
  {
    id: 'wb-krishak-bandhu',
    official_name_en: 'Krishak Bandhu (Natun) Scheme',
    level: 'State',
    state: 'West Bengal',
    authority: 'Department of Agriculture, Government of West Bengal',
    category: 'Agriculture and farming',
    short_description:
      'Financial assistance for cultivation (Kharif & Rabi seasons) and death benefit social security for farmers and recorded sharecroppers (Bargadars) in West Bengal.',
    benefit_summary:
      'Seasonal crop cultivation financial grant based on landholding size, plus life-cover assistance for eligible farmers aged 18–60.',
    financial_assistance_verified:
      'Verify current per-acre / minimum annual grant and death benefit coverage on krishakbandhu.wb.gov.in.',
    criteria_summary: [
      'Must be a farmer or recorded Bargadar (sharecropper) with agricultural land in West Bengal',
      'Valid Record of Rights (RoR / Porcha) or registered Bargadar record',
      'Age 18–60 years for the death benefit component',
    ],
    exclusions: [
      'Non-agricultural land and residents outside West Bengal are excluded',
    ],
    rules: {
      states: ['West Bengal'],
      occupationsAny: ['farmer'],
      requiresAgriculturalLand: true,
    },
    documents_required: [
      {
        name: 'Updated Land Record (RoR / Porcha) or Bargadar Patta',
        requirement_type: 'mandatory',
        explanation: 'Verifies cultivable land area in West Bengal.',
        issuing_authority: 'BL&LRO, Land & Land Reforms Dept, Govt. of West Bengal',
        where_to_obtain: 'banglarbhumi.gov.in or local BL&LRO office',
        official_service_url: 'https://banglarbhumi.gov.in/',
      },
      {
        name: 'Voter ID (EPIC) & Bank Passbook Copy',
        requirement_type: 'mandatory',
        explanation: 'Used for farmer identity and DBT payment credit.',
        issuing_authority: 'Election Commission / Scheduled Bank',
        where_to_obtain: 'Local bank branch / NVSP portal',
        official_service_url: null,
      },
    ],
    application_mode: 'Offline',
    application_steps: [
      {
        step: 'Check eligibility guidelines on krishakbandhu.wb.gov.in.',
        source_type: 'official',
      },
      {
        step: 'Submit the Krishak Bandhu form along with Porcha/Bargadar document and bank details at the Block Agriculture Office (ADA) or Duare Sarkar camp.',
        source_type: 'official',
      },
      {
        step: 'Verify your status on krishakbandhu.wb.gov.in using Voter ID.',
        source_type: 'official',
      },
    ],
    source_url: 'https://krishakbandhu.wb.gov.in/',
    source_title: 'Krishak Bandhu Official Portal, Govt. of West Bengal',
    source_authority: 'Department of Agriculture, Government of West Bengal',
    overlap_restrictions: null,
    helpdesk_info: 'Block Assistant Director of Agriculture (ADA) office / krishakbandhu.wb.gov.in.',
  },
  {
    id: 'wb-swasthya-sathi',
    official_name_en: 'Swasthya Sathi',
    level: 'State',
    state: 'West Bengal',
    authority: 'Department of Health & Family Welfare, Government of West Bengal',
    category: 'Healthcare',
    short_description:
      'Cashless secondary and tertiary healthcare coverage scheme for resident families of West Bengal at empanelled public and private hospitals.',
    benefit_summary:
      'Cashless family floater health coverage per family per annum at empanelled hospitals, issued primarily in the name of the eldest woman member.',
    financial_assistance_verified:
      'Basic health cover up to ₹5,00,000 per family per year (verify exact empanelled packages on swasthyasathi.gov.in).',
    criteria_summary: [
      'Family must reside in West Bengal',
      'Not covered under any other government-sponsored health insurance/reimbursement scheme',
    ],
    exclusions: [
      'Families already covered by government medical reimbursement/ESIC/comparable state health plans may face restrictions',
    ],
    rules: {
      states: ['West Bengal'],
    },
    documents_required: [
      {
        name: 'Family Ration Card / Residence Proof',
        requirement_type: 'mandatory',
        explanation: 'Identifies all family members residing in West Bengal for the smart card.',
        issuing_authority: 'Food & Supplies Dept / Local Authority',
        where_to_obtain: 'food.wb.gov.in or Duare Sarkar camp',
        official_service_url: 'https://swasthyasathi.gov.in/',
      },
    ],
    application_mode: 'Offline',
    application_steps: [
      {
        step: 'Check whether your family is already enrolled via swasthyasathi.gov.in.',
        source_type: 'official',
      },
      {
        step: 'Submit Form-B at your local BDO/SDO/Municipal office or Duare Sarkar camp.',
        source_type: 'official',
      },
      {
        step: 'Complete biometric smart-card issuance for listed family members.',
        source_type: 'official',
      },
    ],
    source_url: 'https://swasthyasathi.gov.in/',
    source_title: 'Swasthya Sathi Official Portal',
    source_authority: 'Department of Health & Family Welfare, Govt. of West Bengal',
    overlap_restrictions: 'Cannot generally duplicate benefits with another government-funded health insurance scheme for the same hospitalization.',
    helpdesk_info: 'Toll-free helpline listed on swasthyasathi.gov.in.',
  },
  {
    id: 'central-pmjay',
    official_name_en: 'Ayushman Bharat — Pradhan Mantri Jan Arogya Yojana (AB-PMJAY)',
    level: 'Central',
    state: null,
    authority: 'National Health Authority (NHA), Ministry of Health & Family Welfare, Government of India',
    category: 'Healthcare',
    short_description:
      'National public health assurance scheme providing cashless secondary and tertiary hospitalisation cover for eligible vulnerable families.',
    benefit_summary:
      'Cashless treatment cover at empanelled hospitals across India for eligible SECC-2011 / Ration-card / Senior Citizen (70+) categories.',
    financial_assistance_verified:
      'Health coverage up to ₹5,00,000 per family per year (verify family inclusion & state implementation status on pmjay.gov.in).',
    criteria_summary: [
      'Family must be listed in eligible deprivation/occupational categories (SECC-2011 / state-linked beneficiary database) OR senior citizens aged 70+ under expanded AB-PMJAY rules where implemented',
      'Check state participation status (some states administer separate state health schemes)',
    ],
    exclusions: [
      'Implementation varies in states operating standalone state health schemes; verify on pmjay.gov.in',
    ],
    rules: {},
    documents_required: [
      {
        name: 'PMJAY Beneficiary Verification / Ration Card',
        requirement_type: 'mandatory',
        explanation: 'Used to check inclusion in the National Health Authority beneficiary database.',
        issuing_authority: 'National Health Authority / State Food & Civil Supplies Dept',
        where_to_obtain: 'pmjay.gov.in or local empanelled hospital Ayushman Mitra desk',
        official_service_url: 'https://pmjay.gov.in/',
      },
    ],
    application_mode: 'Online & Offline',
    application_steps: [
      {
        step: 'Verify your eligibility status on pmjay.gov.in ("Am I Eligible").',
        source_type: 'official',
      },
      {
        step: 'If eligible, complete e-KYC via the Beneficiary Portal or an Ayushman Mitra at an empanelled hospital.',
        source_type: 'official',
      },
    ],
    source_url: 'https://pmjay.gov.in/',
    source_title: 'Ayushman Bharat PM-JAY Official Portal',
    source_authority: 'National Health Authority, Government of India',
    overlap_restrictions: 'Verify state-specific integration if residing in West Bengal.',
    helpdesk_info: '14555 helpline listed on pmjay.gov.in.',
  },
  {
    id: 'central-pmay-g',
    official_name_en: 'Pradhan Mantri Awas Yojana — Gramin (PMAY-G)',
    level: 'Central',
    state: null,
    authority: 'Ministry of Rural Development, Government of India',
    category: 'Housing and sanitation',
    short_description:
      'Rural housing assistance scheme for houseless households and families living in zero, one, or two-room kutcha houses.',
    benefit_summary:
      'Financial grant assistance for construction of a pucca house with basic amenities in rural areas, disbursed in installments.',
    financial_assistance_verified:
      'Verify current unit assistance (plains vs. hilly/difficult areas) and state share on pmayg.nic.in.',
    criteria_summary: [
      'Must reside in a rural (Gram Panchayat) area',
      'Household must be houseless or living in a kutcha/dilapidated dwelling and listed in the PMAY-G Permanent Wait List / Awaas+ survey',
      'No adult member in permanent government service or owning a pucca house',
    ],
    exclusions: [
      'Urban residents must check PMAY-Urban instead',
      'Families already owning a pucca house are excluded',
    ],
    rules: {
      residenceRequired: 'rural',
    },
    documents_required: [
      {
        name: 'SECC / Awaas+ Beneficiary Verification & Job Card (if applicable)',
        requirement_type: 'mandatory',
        explanation: 'Selection is tied to verified Gram Sabha / SECC / Awaas+ housing deprivation lists.',
        issuing_authority: 'Gram Panchayat / Block Development Office',
        where_to_obtain: 'Local Gram Panchayat or BDO office',
        official_service_url: 'https://pmayg.nic.in/',
      },
      {
        name: 'Land Ownership / Homestead Document',
        requirement_type: 'conditional',
        explanation: 'Confirms legal site for house construction.',
        issuing_authority: 'State Land Revenue Dept / Panchayat',
        where_to_obtain: 'Local BL&LRO / Panchayat office',
        official_service_url: null,
      },
    ],
    application_mode: 'Offline',
    application_steps: [
      {
        step: 'Check inclusion in the PMAY-G beneficiary list on pmayg.nic.in.',
        source_type: 'official',
      },
      {
        step: 'Contact your Gram Panchayat or Block Development Office for Gram Sabha verification and Awaas+ survey status.',
        source_type: 'official',
      },
    ],
    source_url: 'https://pmayg.nic.in/',
    source_title: 'Pradhan Mantri Awas Yojana — Gramin Portal',
    source_authority: 'Ministry of Rural Development, Government of India',
    overlap_restrictions: 'Households that have previously availed government housing assistance are excluded.',
    helpdesk_info: 'Block Development Office / pmayg.nic.in.',
  },
  {
    id: 'central-nsap-pension',
    official_name_en: 'National Social Assistance Programme (NSAP — Old Age / Widow / Disability Pension)',
    level: 'Central',
    state: null,
    authority: 'Ministry of Rural Development, Government of India (administered with States)',
    category: 'Pension and senior citizen benefits',
    short_description:
      'Social pension support for BPL senior citizens (IGNOAPS), BPL widows (IGNWPS), and BPL persons with severe/multiple disabilities (IGNDPS).',
    benefit_summary:
      'Monthly pension comprising Central assistance plus applicable State top-up for eligible BPL elderly, widows, or persons with disabilities.',
    financial_assistance_verified:
      'Central component plus state top-up varies by age (60–79 vs 80+) and state; verify exact monthly amount on nsap.nic.in or state social welfare portal.',
    criteria_summary: [
      'Must belong to a Below Poverty Line (BPL) household per official state criteria',
      'Age 60+ years for Old Age Pension; 40–79 for Widow Pension; 18–79 with 80%+ disability for Disability Pension',
    ],
    exclusions: [
      'Non-BPL households are generally not eligible for NSAP central pension',
    ],
    rules: {
      minAge: 18,
    },
    documents_required: [
      {
        name: 'BPL Ration Card / BPL Inclusion Proof',
        requirement_type: 'mandatory',
        explanation: 'Establishes Below Poverty Line household status.',
        issuing_authority: 'State Food & Supplies / Rural Development Dept',
        where_to_obtain: 'Local BDO / Municipal office',
        official_service_url: 'https://nsap.nic.in/',
      },
      {
        name: 'Age Proof or Disability Certificate (UDID)',
        requirement_type: 'mandatory',
        explanation: 'Verifies senior citizen age or statutory disability percentage.',
        issuing_authority: 'Medical Board (CMOH) / Municipal or Birth Registrar',
        where_to_obtain: 'District Hospital / swavlambancard.gov.in',
        official_service_url: 'https://www.swavlambancard.gov.in/',
      },
    ],
    application_mode: 'Offline',
    application_steps: [
      {
        step: 'Verify your sub-scheme (IGNOAPS / IGNWPS / IGNDPS) criteria on nsap.nic.in.',
        source_type: 'official',
      },
      {
        step: 'Submit pension application through your local Gram Panchayat, Block Development Office, or Municipality.',
        source_type: 'official',
      },
    ],
    source_url: 'https://nsap.nic.in/',
    source_title: 'National Social Assistance Programme (NSAP)',
    source_authority: 'Ministry of Rural Development, Government of India',
    overlap_restrictions: 'Cannot generally be combined with another state old-age/widow pension simultaneously.',
    helpdesk_info: 'Local BDO / Municipal Social Welfare Desk.',
  },
  {
    id: 'central-skill-india',
    official_name_en: 'Skill India Digital Hub & PMKVY Training Schemes',
    level: 'Central',
    state: null,
    authority: 'Ministry of Skill Development and Entrepreneurship, Government of India',
    category: 'Employment and skill development',
    short_description:
      'Government skill training, certification, and placement support across technical, digital, healthcare, and vocational trades.',
    benefit_summary:
      'Free or subsidized short-term skill training, recognized NSQF certification, and career linkage for youth and job seekers.',
    financial_assistance_verified:
      'Training fee support under PMKVY/state skill missions; verify active center availability on skillindiadigital.gov.in.',
    criteria_summary: [
      'Indian citizen of working/youth age (generally 15–45 years depending on course)',
      'Unemployed youth, school/college dropouts, or workers seeking upskilling',
    ],
    exclusions: [],
    rules: {
      minAge: 15,
      maxAge: 59,
    },
    documents_required: [
      {
        name: 'Identity & Age Proof (e.g., Voter ID / Passport / School Certificate)',
        requirement_type: 'mandatory',
        explanation: 'Used for Skill India Digital Hub registration and NSQF certification.',
        issuing_authority: 'Concerned Govt Authority',
        where_to_obtain: 'DigiLocker or issuing office',
        official_service_url: 'https://www.skillindiadigital.gov.in/',
      },
      {
        name: 'Educational Qualification Certificate (if required by trade)',
        requirement_type: 'conditional',
        explanation: 'Some technical trades specify Class VIII, X, or XII completion.',
        issuing_authority: 'School / Education Board',
        where_to_obtain: 'School or DigiLocker',
        official_service_url: 'https://www.digilocker.gov.in/',
      },
    ],
    application_mode: 'Online',
    application_steps: [
      {
        step: 'Register on skillindiadigital.gov.in and browse accredited Skill Centres near your district.',
        source_type: 'official',
      },
      {
        step: 'Enroll in an active batch and complete biometric attendance and assessment.',
        source_type: 'official',
      },
    ],
    source_url: 'https://www.skillindiadigital.gov.in/',
    source_title: 'Skill India Digital Hub',
    source_authority: 'Ministry of Skill Development & Entrepreneurship, Govt. of India',
    overlap_restrictions: null,
    helpdesk_info: 'Support details available on skillindiadigital.gov.in.',
  },
  {
    id: 'central-mgnrega',
    official_name_en: 'Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)',
    level: 'Central',
    state: null,
    authority: 'Ministry of Rural Development, Government of India',
    category: 'Rural development',
    short_description:
      'Legal guarantee of up to 100 days of wage employment per financial year to rural households whose adult members volunteer to do unskilled manual work.',
    benefit_summary:
      'Demand-driven daily wage employment in rural public works credited directly to the worker’s bank/post office account.',
    financial_assistance_verified:
      'State-wise notified MGNREGA wage rates apply; verify current West Bengal/state rate on nrega.nic.in.',
    criteria_summary: [
      'Must belong to a rural household residing in a Gram Panchayat area',
      'Adult members (18+ years) willing to perform unskilled manual work',
    ],
    exclusions: [
      'Urban residents are not covered under MGNREGA',
    ],
    rules: {
      residenceRequired: 'rural',
      minAge: 18,
    },
    documents_required: [
      {
        name: 'Rural Residence Proof & Household Details for Job Card',
        requirement_type: 'mandatory',
        explanation: 'Required by the Gram Panchayat to issue a household MGNREGA Job Card.',
        issuing_authority: 'Gram Panchayat',
        where_to_obtain: 'Local Gram Panchayat office',
        official_service_url: 'https://nrega.nic.in/',
      },
      {
        name: 'Bank or Post Office Passbook',
        requirement_type: 'mandatory',
        explanation: 'Used for wage payment credit.',
        issuing_authority: 'Bank / India Post',
        where_to_obtain: 'Local bank or post office branch',
        official_service_url: null,
      },
    ],
    application_mode: 'Offline',
    application_steps: [
      {
        step: 'Apply to your Gram Panchayat for registration and issuance of a MGNREGA Job Card.',
        source_type: 'official',
      },
      {
        step: 'Submit a written or oral work demand to the Gram Panchayat to receive a dated receipt.',
        source_type: 'official',
      },
    ],
    source_url: 'https://nrega.nic.in/',
    source_title: 'MGNREGA Official Portal',
    source_authority: 'Ministry of Rural Development, Government of India',
    overlap_restrictions: null,
    helpdesk_info: 'Gram Panchayat / Block Programme Officer / nrega.nic.in.',
  },
  {
    id: 'central-udyam-msme',
    official_name_en: 'Udyam Registration & MSME Credit / Support Schemes (e.g., PMEGP)',
    level: 'Central',
    state: null,
    authority: 'Ministry of Micro, Small and Medium Enterprises (MSME), Government of India',
    category: 'Entrepreneurship and business',
    short_description:
      'Official zero-cost MSME registration portal unlocking priority sector lending, collateral-free credit guarantees (CGTMSE), and PMEGP margin money subsidies.',
    benefit_summary:
      'Official MSME recognition certificate and access to central entrepreneurship credit-linked subsidy programs.',
    financial_assistance_verified:
      'Udyam registration itself is free; subsidy/loan terms depend on the linked MSME/PMEGP scheme on udyamregistration.gov.in or myscheme.gov.in.',
    criteria_summary: [
      'Must be operating or establishing a Micro, Small, or Medium manufacturing or service enterprise',
      'Must meet investment and turnover limits notified by Ministry of MSME',
    ],
    exclusions: [],
    rules: {
      minAge: 18,
      occupationsAny: ['business_owner', 'self_employed', 'unemployed'],
    },
    documents_required: [
      {
        name: 'PAN Card & Enterprise Bank Details',
        requirement_type: 'mandatory',
        explanation: 'Used to register the business entity under Udyam.',
        issuing_authority: 'Income Tax Department & Bank',
        where_to_obtain: 'udyamregistration.gov.in',
        official_service_url: 'https://udyamregistration.gov.in/',
      },
    ],
    application_mode: 'Online',
    application_steps: [
      {
        step: 'Visit udyamregistration.gov.in (free official portal—beware of paid third-party clones).',
        source_type: 'official',
      },
      {
        step: 'Register your enterprise details and download the Udyam Registration Certificate.',
        source_type: 'official',
      },
    ],
    source_url: 'https://udyamregistration.gov.in/',
    source_title: 'Udyam Registration Official Portal',
    source_authority: 'Ministry of MSME, Government of India',
    overlap_restrictions: null,
    helpdesk_info: 'Champions Portal / District Industries Centre (DIC).',
  },
];
