import { Language, SchemeCategory } from '../types/scheme';

export interface TranslationDictionary {
  brandName: string;
  tagline: string;
  nav: {
    discover: string;
    results: string;
    documents: string;
    compare: string;
    saved: string;
    assistant: string;
    settings: string;
    startAssessment: string;
  };
  landing: {
    regionalContext: string;
    heroHeadline: string;
    heroSubheadline: string;
    searchPlaceholder: string;
    searchButton: string;
    tryDemoButton: string;
    buildProfileButton: string;
    demoNote: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    howItWorksTitle: string;
    steps: { title: string; desc: string }[];
    verificationTitle: string;
    verificationBody: string;
    privacyTitle: string;
    privacyBody: string;
    fraudTitle: string;
    fraudBody: string;
  };
  profile: {
    title: string;
    subtitle: string;
    modeDescribe: string;
    modeGuided: string;
    voiceStart: string;
    voiceStop: string;
    voiceUnsupported: string;
    stepLabels: string[];
    privacyNotice: string;
    sensitiveWhy: string;
    skipStep: string;
    previous: string;
    next: string;
    submitFind: string;
    fields: {
      age: string;
      ageRange: string;
      gender: string;
      maritalStatus: string;
      familySize: string;
      dependents: string;
      state: string;
      district: string;
      residenceType: string;
      pinCode: string;
      annualIncomeRange: string;
      annualIncomeExact: string;
      bplStatus: string;
      rationCard: string;
      socialCategory: string;
      highestQualification: string;
      currentCourse: string;
      yearOfStudy: string;
      institutionType: string;
      previousPercentage: string;
      occupation: string;
      ownsAgriLand: string;
      disabilityStatus: string;
      housingSituation: string;
      assistanceNeed: string;
    };
    options: {
      selectOptional: string;
      preferNotToSay: string;
      yes: string;
      no: string;
      unknown: string;
      rural: string;
      urban: string;
      male: string;
      female: string;
      other: string;
    };
  };
  results: {
    title: string;
    subtitle: string;
    profileSummaryLabel: string;
    questionsToConfirmTitle: string;
    refineProfile: string;
    searchFilterPlaceholder: string;
    filterAllLevels: string;
    filterCentral: string;
    filterState: string;
    filterAllEligibility: string;
    filterAllCategories: string;
    groundingVerifiedLabel: string;
    groundingUnavailableLabel: string;
    retrievedAtLabel: string;
    loadingTitle: string;
    loadingSubtitle: string;
    emptyTitle: string;
    emptySubtitle: string;
    errorTitle: string;
    retryButton: string;
    maxEightNote: string;
    eligibilityLabels: {
      LIKELY_ELIGIBLE: string;
      POSSIBLY_ELIGIBLE: string;
      NOT_ENOUGH_INFORMATION: string;
      NOT_MATCHING: string;
    };
    appStatusLabels: {
      OPEN: string;
      CLOSED: string;
      UPCOMING: string;
      NOT_VERIFIED: string;
    };
    card: {
      whyMatch: string;
      missingInfo: string;
      unmetCriteria: string;
      exclusions: string;
      benefits: string;
      financialAssistance: string;
      documentsCount: string;
      applicationMode: string;
      applicationStatus: string;
      officialSource: string;
      lastVerified: string;
      unverifiedDate: string;
      viewDetails: string;
      checkEligibility: string;
      viewDocs: string;
      howToApply: string;
      verifyOnPortal: string;
      saveScheme: string;
      savedScheme: string;
      compareAdd: string;
      compareAdded: string;
    };
  };
  details: {
    backToResults: string;
    verifyOnOfficialPortal: string;
    mandatoryDisclaimer: string;
    tabs: {
      overview: string;
      eligibility: string;
      documents: string;
      apply: string;
    };
    matchedHeading: string;
    unmetHeading: string;
    unknownHeading: string;
    exclusionsHeading: string;
    conflictHeading: string;
    overlapHeading: string;
    officialStepBadge: string;
    generalGuidanceBadge: string;
    helpdeskHeading: string;
    sourcesHeading: string;
    readAloud: string;
    stopReading: string;
    noOfficialUrlWarning: string;
  };
  documents: {
    title: string;
    subtitle: string;
    combinedTab: string;
    perSchemeTab: string;
    progressLabel: string;
    missingDetectorTitle: string;
    missingDetectorEmpty: string;
    status: {
      not_obtained: string;
      obtained: string;
      needs_updating: string;
    };
    types: {
      mandatory: string;
      conditional: string;
      optional: string;
    };
    whatItIs: string;
    whyRequired: string;
    issuingAuthority: string;
    whereToObtain: string;
    officialServiceLink: string;
    renewalNote: string;
    emptyTitle: string;
    emptySubtitle: string;
  };
  compare: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptySubtitle: string;
    removeScheme: string;
    rows: {
      levelAuthority: string;
      eligibility: string;
      benefits: string;
      financialSupport: string;
      mandatoryDocs: string;
      applicationMode: string;
      applicationStatus: string;
      overlapNotes: string;
      officialSource: string;
    };
  };
  saved: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptySubtitle: string;
    overlapWarningTitle: string;
    removeSaved: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    inputPlaceholder: string;
    sendButton: string;
    suggestedLabel: string;
    suggestions: string[];
    privacyReminder: string;
    groundingTag: string;
  };
  settings: {
    title: string;
    subtitle: string;
    languageHeading: string;
    profileHeading: string;
    privacyHeading: string;
    privacyPoints: string[];
    fraudHeading: string;
    fraudPoints: string[];
    clearSessionButton: string;
    clearSessionConfirm: string;
    sessionClearedNotice: string;
  };
  categories: Record<SchemeCategory, string>;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brandName: 'YojanaMitra',
    tagline: 'Government Benefits, Made Accessible to Everyone.',
    nav: {
      discover: 'Discover',
      results: 'Schemes',
      documents: 'Documents',
      compare: 'Compare',
      saved: 'Saved',
      assistant: 'Ask Assistant',
      settings: 'Settings',
      startAssessment: 'Check Eligibility',
    },
    landing: {
      regionalContext: 'Central Government & West Bengal Welfare Discovery · Verified Official Sources',
      heroHeadline: 'Find government schemes you may actually qualify for, and know exactly where to apply.',
      heroSubheadline:
        'Describe your situation in plain English, Hindi, Bengali, Hinglish, or Banglish. YojanaMitra checks published criteria, highlights missing details, prepares your document checklist, and links only to official .gov.in and .nic.in portals.',
      searchPlaceholder:
        'Example: I am 19 years old, studying B.Tech 1st year in West Bengal. Family annual income is around ₹2 lakh...',
      searchButton: 'Find Matching Schemes',
      tryDemoButton: 'Try Student Demo Profile',
      buildProfileButton: 'Use Guided Profile Builder',
      demoNote: 'Runs real eligibility verification on a 19-year-old B.Tech student profile in West Bengal.',
      categoriesTitle: 'Explore Welfare Categories',
      categoriesSubtitle: 'Select a category to start discovery, or search across all categories at once.',
      howItWorksTitle: 'How YojanaMitra Works',
      steps: [
        {
          title: '01. Share Circumstances Safely',
          desc: 'Describe your education, occupation, income bracket, or state in natural language or our optional step-by-step form. Never enter Aadhaar numbers, OTPs, or bank credentials.',
        },
        {
          title: '02. Official-Source Verification',
          desc: 'Every recommendation is checked against deterministic eligibility rules and live Google Search grounding prioritized toward .gov.in and .nic.in portals.',
        },
        {
          title: '03. Transparent Eligibility & Documents',
          desc: 'See matched rules, unmet conditions, missing details, required certificates, and where to obtain them—never artificial eligibility percentages.',
        },
        {
          title: '04. Guided Official Application',
          desc: 'Follow numbered instructions distinguishing official guidelines from general help, then verify directly on the official government portal.',
        },
      ],
      verificationTitle: 'Strict Source Verification & Anti-Hallucination',
      verificationBody:
        'YojanaMitra rejects third-party blogs and unofficial lookalike URLs as application destinations. If a scheme’s current application window cannot be verified, it is explicitly labeled Not Verified.',
      privacyTitle: 'Privacy by Design',
      privacyBody:
        'Your profile stays in your browser session only. We never ask for Aadhaar numbers, passwords, OTPs, bank accounts, or exact street addresses.',
      fraudTitle: 'Stay Safe From Scheme Scams',
      fraudBody:
        'Official government portals end in .gov.in or .nic.in. Never pay unverified middlemen or share banking OTPs to apply for a welfare scheme.',
    },
    profile: {
      title: 'Profile & Eligibility Builder',
      subtitle: 'All fields are optional. Share only what helps identify relevant schemes.',
      modeDescribe: 'Describe Your Situation',
      modeGuided: 'Guided Step-by-Step Form',
      voiceStart: 'Speak Input',
      voiceStop: 'Stop Listening',
      voiceUnsupported: 'Voice input is not supported in this browser.',
      stepLabels: ['Personal & Location', 'Financial & Category', 'Education & Work', 'Specific Needs'],
      privacyNotice: 'Do not enter Aadhaar numbers, OTPs, passwords, or bank account numbers.',
      sensitiveWhy: 'Social category and income range are optional and requested solely to check reserved-category or income-capped government schemes.',
      skipStep: 'Skip Step',
      previous: 'Previous',
      next: 'Next Step',
      submitFind: 'Assess Eligibility & Find Schemes',
      fields: {
        age: 'Age (Years)',
        ageRange: 'Or Age Range',
        gender: 'Gender (only where scheme-relevant)',
        maritalStatus: 'Marital Status',
        familySize: 'Family Size',
        dependents: 'Number of Dependents',
        state: 'State / UT',
        district: 'District',
        residenceType: 'Residence Area',
        pinCode: 'PIN Code (optional, for local checks)',
        annualIncomeRange: 'Annual Household Income Range',
        annualIncomeExact: 'Or Approximate Annual Income (₹)',
        bplStatus: 'BPL (Below Poverty Line) Status',
        rationCard: 'Ration Card Availability',
        socialCategory: 'Social Category',
        highestQualification: 'Highest Completed Qualification',
        currentCourse: 'Current Educational Course',
        yearOfStudy: 'Current Year of Study',
        institutionType: 'Institution Type',
        previousPercentage: 'Previous Exam Marks (%)',
        occupation: 'Primary Occupation / Status',
        ownsAgriLand: 'Agricultural Land Ownership / Sharecropper',
        disabilityStatus: 'Person with Disability (PwD)',
        housingSituation: 'Current Housing Situation',
        assistanceNeed: 'Specific Assistance Needed',
      },
      options: {
        selectOptional: 'Select (optional)',
        preferNotToSay: 'Prefer not to disclose',
        yes: 'Yes',
        no: 'No',
        unknown: 'Not sure',
        rural: 'Rural (Gram Panchayat)',
        urban: 'Urban (Municipality / Corporation)',
        male: 'Male',
        female: 'Female',
        other: 'Other',
      },
    },
    results: {
      title: 'Personalized Scheme Results',
      subtitle: 'Preliminary eligibility assessments ordered by strongest verified match.',
      profileSummaryLabel: 'Understood Profile Summary',
      questionsToConfirmTitle: 'Details Needed to Confirm Eligibility',
      refineProfile: 'Edit Profile / Query',
      searchFilterPlaceholder: 'Filter results by scheme name or keyword...',
      filterAllLevels: 'All Levels',
      filterCentral: 'Central Govt',
      filterState: 'State Govt',
      filterAllEligibility: 'All Statuses',
      filterAllCategories: 'All Categories',
      groundingVerifiedLabel: 'Live Search Grounding Active',
      groundingUnavailableLabel: 'Reference Registry Mode (Live Search Unavailable)',
      retrievedAtLabel: 'Retrieved',
      loadingTitle: 'Verifying Official Government Schemes...',
      loadingSubtitle: 'Checking eligibility criteria and retrieving official .gov.in / .nic.in references.',
      emptyTitle: 'No Matching Schemes Found',
      emptySubtitle: 'Try refining your profile details, removing restrictive filters, or asking the AI Assistant for clarification.',
      errorTitle: 'Could Not Complete Scheme Verification',
      retryButton: 'Retry Verification',
      maxEightNote: 'Showing up to 8 strongest verified matches rather than padding with weak results.',
      eligibilityLabels: {
        LIKELY_ELIGIBLE: 'Likely Eligible',
        POSSIBLY_ELIGIBLE: 'Possibly Eligible',
        NOT_ENOUGH_INFORMATION: 'Not Enough Information',
        NOT_MATCHING: 'Mandatory Criterion Unmet',
      },
      appStatusLabels: {
        OPEN: 'Open (Verified)',
        CLOSED: 'Closed',
        UPCOMING: 'Upcoming',
        NOT_VERIFIED: 'Status Not Verified',
      },
      card: {
        whyMatch: 'Matched Criteria',
        missingInfo: 'Missing / Needs Confirmation',
        unmetCriteria: 'Unmet Conditions',
        exclusions: 'Key Exclusions',
        benefits: 'Main Benefits',
        financialAssistance: 'Verified Financial Assistance',
        documentsCount: 'Required Documents',
        applicationMode: 'Application Mode',
        applicationStatus: 'Application Window',
        officialSource: 'Official Source',
        lastVerified: 'Verified Date',
        unverifiedDate: 'Not live-verified',
        viewDetails: 'View Details',
        checkEligibility: 'Check Eligibility',
        viewDocs: 'Documents',
        howToApply: 'How to Apply',
        verifyOnPortal: 'Verify on Official Portal',
        saveScheme: 'Save Scheme',
        savedScheme: 'Saved',
        compareAdd: 'Compare',
        compareAdded: 'In Compare',
      },
    },
    details: {
      backToResults: 'Back to Results',
      verifyOnOfficialPortal: 'VERIFY ON OFFICIAL PORTAL',
      mandatoryDisclaimer:
        'AI-generated guidance is provided for informational purposes. Scheme rules, eligibility and application windows may change. Always verify the latest requirements on the official government portal or with the relevant government office before applying.',
      tabs: {
        overview: 'Overview & Benefits',
        eligibility: 'Why You Qualify',
        documents: 'Required Documents',
        apply: 'Step-by-Step Application',
      },
      matchedHeading: 'Criteria Appearing Satisfied',
      unmetHeading: 'Demonstrably Unmet Criteria',
      unknownHeading: 'Unknown Criteria Requiring Confirmation',
      exclusionsHeading: 'Important Exclusions',
      conflictHeading: 'Conflicting Official Information Detected',
      overlapHeading: 'Benefit Overlap & Combination Rules',
      officialStepBadge: 'Official Guideline',
      generalGuidanceBadge: 'General Guidance',
      helpdeskHeading: 'Department Contact / Helpdesk',
      sourcesHeading: 'Official Sources & Verification Metadata',
      readAloud: 'Read Summary Aloud',
      stopReading: 'Stop Reading',
      noOfficialUrlWarning: 'No verified .gov.in or .nic.in URL was confirmed for this item. Please verify directly on india.gov.in or myscheme.gov.in.',
    },
    documents: {
      title: 'Document Preparation Assistant',
      subtitle: 'Track certificates you already have, identify missing documents, and see where to obtain them officially.',
      combinedTab: 'Combined Checklist (Saved & Active Schemes)',
      perSchemeTab: 'By Scheme',
      progressLabel: 'Document Readiness',
      missingDetectorTitle: 'Missing Mandatory Documents Blocking Applications',
      missingDetectorEmpty: 'No mandatory documents are marked missing across your tracked schemes.',
      status: {
        not_obtained: 'Not Obtained',
        obtained: 'Obtained',
        needs_updating: 'Needs Updating',
      },
      types: {
        mandatory: 'Mandatory',
        conditional: 'Conditional',
        optional: 'Optional',
      },
      whatItIs: 'What it is',
      whyRequired: 'Why required',
      issuingAuthority: 'Issuing Authority',
      whereToObtain: 'Where to Obtain',
      officialServiceLink: 'Official Service Portal',
      renewalNote: 'Renewal / Validity Note',
      emptyTitle: 'No Schemes Loaded Yet',
      emptySubtitle: 'Discover or save schemes first to generate a personalized document checklist.',
    },
    compare: {
      title: 'Side-by-Side Scheme Comparison',
      subtitle: 'Compare benefits, eligibility, documentation, and official portals across up to 4 schemes.',
      emptyTitle: 'Select Schemes to Compare',
      emptySubtitle: 'Click "Compare" on any scheme card in Results or Saved Schemes to evaluate them side by side.',
      removeScheme: 'Remove',
      rows: {
        levelAuthority: 'Level & Authority',
        eligibility: 'Preliminary Eligibility',
        benefits: 'Benefits',
        financialSupport: 'Financial Support',
        mandatoryDocs: 'Mandatory Documents',
        applicationMode: 'Application Mode',
        applicationStatus: 'Application Status',
        overlapNotes: 'Overlap Restrictions',
        officialSource: 'Official Portal',
      },
    },
    saved: {
      title: 'Saved Schemes (Current Session)',
      subtitle: 'Bookmarked schemes stored in your current browser session.',
      emptyTitle: 'No Saved Schemes Yet',
      emptySubtitle: 'Bookmark relevant schemes from the results page to track documents and compare benefits.',
      overlapWarningTitle: 'Potential Benefit Overlap Check',
      removeSaved: 'Remove',
    },
    assistant: {
      title: 'Multilingual Follow-Up Assistant',
      subtitle: 'Ask clarifying questions in English, Hindi, Bengali, Hinglish, or Banglish about your matched schemes.',
      inputPlaceholder: 'Ask about eligibility rules, income certificates, deadlines, or how to apply...',
      sendButton: 'Send',
      suggestedLabel: 'Suggested Questions',
      suggestions: [
        'Which documents do I need to get from my BDO or e-District portal first?',
        'Can I apply for both SVMCM and another Central scholarship?',
        'Explain the income certificate requirement in simple words.',
      ],
      privacyReminder: 'Do not share Aadhaar numbers, bank account numbers, passwords, or OTPs.',
      groundingTag: 'Grounded Sources',
    },
    settings: {
      title: 'Language, Privacy & Session Controls',
      subtitle: 'Manage display language, inspect session data, and stay protected against scheme fraud.',
      languageHeading: 'Preferred Language',
      profileHeading: 'Current Session Profile',
      privacyHeading: 'Strict Privacy Commitments',
      privacyPoints: [
        'Session-only storage: Clearing or closing the session leaves no permanent server profile.',
        'Sensitive identifiers (Aadhaar, OTPs, bank account numbers, UPI PINs) are never requested.',
        'Potential 12-digit ID numbers typed in free text are automatically redacted before AI processing.',
      ],
      fraudHeading: 'Fraud Awareness & Safety Checklist',
      fraudPoints: [
        'Only trust government websites ending in .gov.in or .nic.in.',
        'Government scholarships and welfare applications do not charge agent commissions or demand UPI transfers.',
        'Never share OTPs, banking passwords, or Aadhaar biometrics with unknown callers or unofficial websites.',
      ],
      clearSessionButton: 'Clear All Session Data',
      clearSessionConfirm: 'All profile data, scheme results, saved bookmarks, and checklists have been cleared.',
      sessionClearedNotice: 'Session cleared successfully.',
    },
    categories: {
      'Education and scholarships': 'Education & Scholarships',
      'Employment and skill development': 'Employment & Skills',
      'Agriculture and farming': 'Agriculture & Farming',
      'Women empowerment': 'Women Empowerment',
      Healthcare: 'Healthcare',
      'Housing and sanitation': 'Housing & Sanitation',
      'Financial assistance': 'Financial Assistance',
      'Pension and senior citizen benefits': 'Pension & Senior Citizens',
      'Disability assistance': 'Disability Assistance',
      'Entrepreneurship and business': 'Entrepreneurship & MSME',
      'Social welfare': 'Social Welfare',
      'Rural development': 'Rural Development',
    },
  },
  hi: {
    brandName: 'योजनामित्र',
    tagline: 'सरकारी लाभ, हर नागरिक के लिए सुलभ।',
    nav: {
      discover: 'खोजें',
      results: 'योजनाएं',
      documents: 'दस्तावेज़',
      compare: 'तुलना',
      saved: 'सहेजी गई',
      assistant: 'AI सहायक',
      settings: 'सेटिंग्स',
      startAssessment: 'पात्रता जांचें',
    },
    landing: {
      regionalContext: 'केंद्र सरकार और पश्चिम बंगाल कल्याण योजनाएं · आधिकारिक स्रोत सत्यापन',
      heroHeadline: 'वे सरकारी योजनाएं खोजें जिनके लिए आप वास्तव में पात्र हो सकते हैं, और जानें कि आवेदन कहाँ करना है।',
      heroSubheadline:
        'अपनी स्थिति सरल हिंदी, अंग्रेजी, बंगाली या हिंग्लिश में बताएं। योजनामित्र प्रकाशित नियमों की जांच करता है, जरूरी दस्तावेज़ बताता है और केवल आधिकारिक .gov.in व .nic.in पोर्टल से जोड़ता है।',
      searchPlaceholder:
        'उदाहरण: मेरी उम्र 19 वर्ष है, मैं पश्चिम बंगाल में B.Tech प्रथम वर्ष का छात्र हूं। परिवार की वार्षिक आय लगभग ₹2 लाख है...',
      searchButton: 'उपयुक्त योजनाएं खोजें',
      tryDemoButton: 'छात्र डेमो प्रोफ़ाइल आज़माएं',
      buildProfileButton: 'चरणबद्ध प्रोफ़ाइल फॉर्म भरें',
      demoNote: 'पश्चिम बंगाल के 19 वर्षीय B.Tech छात्र के प्रोफ़ाइल पर वास्तविक पात्रता जांच चलाता है।',
      categoriesTitle: 'कल्याण श्रेणियां देखें',
      categoriesSubtitle: 'खोज शुरू करने के लिए कोई श्रेणी चुनें या एक साथ सभी श्रेणियों में खोजें।',
      howItWorksTitle: 'योजनामित्र कैसे काम करता है',
      steps: [
        {
          title: '01. सुरक्षित रूप से जानकारी साझा करें',
          desc: 'अपनी शिक्षा, व्यवसाय, आय वर्ग या राज्य की जानकारी लिखें। आधार नंबर, OTP या बैंक विवरण कभी दर्ज न करें।',
        },
        {
          title: '02. आधिकारिक स्रोत सत्यापन',
          desc: 'प्रत्येक सुझाव की जांच निश्चित पात्रता नियमों और .gov.in / .nic.in पोर्टल पर आधारित खोज से की जाती है।',
        },
        {
          title: '03. पारदर्शी पात्रता और दस्तावेज़',
          desc: 'जानें कि कौन-सी शर्तें पूरी हैं, कौन-सी जानकारी अधूरी है और जरूरी प्रमाणपत्र कहाँ से बनेंगे।',
        },
        {
          title: '04. आधिकारिक पोर्टल पर आवेदन',
          desc: 'चरणबद्ध निर्देश पढ़ें और आवेदन करने से पहले आधिकारिक सरकारी पोर्टल पर नवीनतम नियम सत्यापित करें।',
        },
      ],
      verificationTitle: 'कड़ा स्रोत सत्यापन और सटीकता नीति',
      verificationBody:
        'योजनामित्र अनौपचारिक ब्लॉग या नकली वेबसाइटों को आवेदन लिंक के रूप में अस्वीकार करता है। यदि आवेदन विंडो सत्यापित नहीं है, तो उसे स्पष्ट रूप से असत्यापित लिखा जाता है।',
      privacyTitle: 'गोपनीयता सुरक्षा',
      privacyBody:
        'आपका डेटा केवल आपके ब्राउज़र सत्र में रहता है। हम कभी आधार नंबर, पासवर्ड, OTP या बैंक खाता संख्या नहीं मांगते।',
      fraudTitle: 'फर्जी वेबसाइटों से सावधान रहें',
      fraudBody:
        'असली सरकारी वेबसाइटें .gov.in या .nic.in पर समाप्त होती हैं। किसी भी योजना के लिए एजेंट को शुल्क या OTP न दें।',
    },
    profile: {
      title: 'प्रोफ़ाइल और पात्रता बिल्डर',
      subtitle: 'सभी फ़ील्ड वैकल्पिक हैं। केवल वही जानकारी दें जो योजना खोजने में सहायक हो।',
      modeDescribe: 'अपनी स्थिति लिखें',
      modeGuided: 'चरणबद्ध प्रोफ़ाइल फॉर्म',
      voiceStart: 'बोलकर लिखें',
      voiceStop: 'सुनना बंद करें',
      voiceUnsupported: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है।',
      stepLabels: ['व्यक्तिगत और स्थान', 'आय और श्रेणी', 'शिक्षा और कार्य', 'विशेष आवश्यकता'],
      privacyNotice: 'कृपया आधार नंबर, OTP, पासवर्ड या बैंक खाता संख्या दर्ज न करें।',
      sensitiveWhy: 'सामाजिक श्रेणी और आय सीमा केवल आरक्षित या आय-सीमित सरकारी योजनाओं की जांच के लिए वैकल्पिक रूप से पूछी जाती है।',
      skipStep: 'यह चरण छोड़ें',
      previous: 'पिछला',
      next: 'अगला चरण',
      submitFind: 'पात्रता जांचें और योजनाएं खोजें',
      fields: {
        age: 'आयु (वर्ष)',
        ageRange: 'या आयु वर्ग',
        gender: 'लिंग (जहाँ आवश्यक हो)',
        maritalStatus: 'वैवाहिक स्थिति',
        familySize: 'परिवार के सदस्य',
        dependents: 'आश्रितों की संख्या',
        state: 'राज्य / केंद्र शासित प्रदेश',
        district: 'जिला',
        residenceType: 'निवास क्षेत्र',
        pinCode: 'पिन कोड (वैकल्पिक)',
        annualIncomeRange: 'वार्षिक पारिवारिक आय वर्ग',
        annualIncomeExact: 'या अनुमानित वार्षिक आय (₹)',
        bplStatus: 'बीपीएल (BPL) स्थिति',
        rationCard: 'राशन कार्ड उपलब्धता',
        socialCategory: 'सामाजिक श्रेणी',
        highestQualification: 'उच्चतम शैक्षणिक योग्यता',
        currentCourse: 'वर्तमान पाठ्यक्रम',
        yearOfStudy: 'अध्ययन का वर्ष',
        institutionType: 'संस्थान का प्रकार',
        previousPercentage: 'पिछली परीक्षा के अंक (%)',
        occupation: 'मुख्य व्यवसाय / स्थिति',
        ownsAgriLand: 'कृषि भूमि स्वामित्व / बटाईदार',
        disabilityStatus: 'दिव्यांगजन (PwD) स्थिति',
        housingSituation: 'आवास की स्थिति',
        assistanceNeed: 'आवश्यक सहायता का प्रकार',
      },
      options: {
        selectOptional: 'चुनें (वैकल्पिक)',
        preferNotToSay: 'बताना नहीं चाहते',
        yes: 'हाँ',
        no: 'नहीं',
        unknown: 'निश्चित नहीं',
        rural: 'ग्रामीण (ग्राम पंचायत)',
        urban: 'शहरी (नगर पालिका / निगम)',
        male: 'पुरुष',
        female: 'महिला',
        other: 'अन्य',
      },
    },
    results: {
      title: 'व्यक्तिगत योजना परिणाम',
      subtitle: 'मजबूत सत्यापित मिलान के अनुसार क्रमबद्ध प्रारंभिक पात्रता जांच।',
      profileSummaryLabel: 'प्रोफ़ाइल सारांश',
      questionsToConfirmTitle: 'पात्रता पुष्टि के लिए आवश्यक विवरण',
      refineProfile: 'प्रोफ़ाइल बदलें',
      searchFilterPlaceholder: 'योजना के नाम या कीवर्ड से फ़िल्टर करें...',
      filterAllLevels: 'सभी स्तर',
      filterCentral: 'केंद्र सरकार',
      filterState: 'राज्य सरकार',
      filterAllEligibility: 'सभी स्थितियाँ',
      filterAllCategories: 'सभी श्रेणियाँ',
      groundingVerifiedLabel: 'लाइव सर्च सत्यापन सक्रिय',
      groundingUnavailableLabel: 'संदर्भ रजिस्ट्री मोड (लाइव सर्च अनुपलब्ध)',
      retrievedAtLabel: 'प्राप्त समय',
      loadingTitle: 'आधिकारिक सरकारी योजनाओं की जांच हो रही है...',
      loadingSubtitle: 'पात्रता नियम और .gov.in / .nic.in संदर्भ प्राप्त किए जा रहे हैं।',
      emptyTitle: 'कोई उपयुक्त योजना नहीं मिली',
      emptySubtitle: 'कृपया प्रोफ़ाइल विवरण अपडेट करें या फ़िल्टर बदलकर पुनः प्रयास करें।',
      errorTitle: 'सत्यापन पूरा नहीं हो सका',
      retryButton: 'पुनः प्रयास करें',
      maxEightNote: 'केवल शीर्ष 8 सबसे प्रासंगिक और सत्यापित योजनाएं दिखाई जा रही हैं।',
      eligibilityLabels: {
        LIKELY_ELIGIBLE: 'संभवतः पात्र',
        POSSIBLY_ELIGIBLE: 'आंशिक पात्र / पुष्टि आवश्यक',
        NOT_ENOUGH_INFORMATION: 'पर्याप्त जानकारी नहीं',
        NOT_MATCHING: 'अनिवार्य शर्त पूरी नहीं',
      },
      appStatusLabels: {
        OPEN: 'आवेदन खुला (सत्यापित)',
        CLOSED: 'बंद',
        UPCOMING: 'आगामी',
        NOT_VERIFIED: 'स्थिति सत्यापित नहीं',
      },
      card: {
        whyMatch: 'मेल खाने वाली शर्तें',
        missingInfo: 'अधूरी जानकारी',
        unmetCriteria: 'पूरी न होने वाली शर्तें',
        exclusions: 'मुख्य अपवाद',
        benefits: 'मुख्य लाभ',
        financialAssistance: 'सत्यापित वित्तीय सहायता',
        documentsCount: 'आवश्यक दस्तावेज़',
        applicationMode: 'आवेदन माध्यम',
        applicationStatus: 'आवेदन स्थिति',
        officialSource: 'आधिकारिक स्रोत',
        lastVerified: 'सत्यापन तिथि',
        unverifiedDate: 'लाइव सत्यापित नहीं',
        viewDetails: 'विवरण देखें',
        checkEligibility: 'पात्रता जांचें',
        viewDocs: 'दस्तावेज़',
        howToApply: 'आवेदन कैसे करें',
        verifyOnPortal: 'आधिकारिक पोर्टल पर जांचें',
        saveScheme: 'सहेजें',
        savedScheme: 'सहेजी गई',
        compareAdd: 'तुलना करें',
        compareAdded: 'तुलना में शामिल',
      },
    },
    details: {
      backToResults: 'परिणामों पर वापस जाएं',
      verifyOnOfficialPortal: 'आधिकारिक पोर्टल पर सत्यापित करें',
      mandatoryDisclaimer:
        'AI-जनित मार्गदर्शन केवल जानकारी के लिए है। योजना के नियम, पात्रता और आवेदन तिथियाँ बदल सकती हैं। आवेदन से पहले हमेशा आधिकारिक सरकारी पोर्टल पर नवीनतम जानकारी सत्यापित करें।',
      tabs: {
        overview: 'विवरण और लाभ',
        eligibility: 'पात्रता विश्लेषण',
        documents: 'आवश्यक दस्तावेज़',
        apply: 'चरणबद्ध आवेदन विधि',
      },
      matchedHeading: 'संतुष्ट दिखाई देने वाली शर्तें',
      unmetHeading: 'असंतुष्ट अनिवार्य शर्तें',
      unknownHeading: 'अज्ञात शर्तें (पुष्टि आवश्यक)',
      exclusionsHeading: 'महत्वपूर्ण अपवाद',
      conflictHeading: 'आधिकारिक स्रोतों में विरोधाभासी जानकारी',
      overlapHeading: 'अन्य योजनाओं के साथ संयोजन नियम',
      officialStepBadge: 'आधिकारिक निर्देश',
      generalGuidanceBadge: 'सामान्य मार्गदर्शन',
      helpdeskHeading: 'विभाग संपर्क / हेल्पडेस्क',
      sourcesHeading: 'आधिकारिक स्रोत एवं सत्यापन विवरण',
      readAloud: 'सारांश सुनें',
      stopReading: 'पढ़ना रोकें',
      noOfficialUrlWarning: 'इस योजना के लिए कोई सत्यापित .gov.in या .nic.in लिंक उपलब्ध नहीं हुआ। कृपया india.gov.in या myscheme.gov.in पर जांचें।',
    },
    documents: {
      title: 'दस्तावेज़ तैयारी सहायक',
      subtitle: 'उपलब्ध प्रमाणपत्र चिह्नित करें, लापता दस्तावेज़ पहचानें और उन्हें बनवाने की आधिकारिक प्रक्रिया जानें।',
      combinedTab: 'संयुक्त दस्तावेज़ सूची',
      perSchemeTab: 'योजना के अनुसार',
      progressLabel: 'दस्तावेज़ तैयारी प्रगति',
      missingDetectorTitle: 'आवेदन रोकने वाले अनुपलब्ध अनिवार्य दस्तावेज़',
      missingDetectorEmpty: 'आपकी योजनाओं में कोई अनिवार्य दस्तावेज़ अनुपलब्ध चिह्नित नहीं है।',
      status: {
        not_obtained: 'उपलब्ध नहीं',
        obtained: 'उपलब्ध है',
        needs_updating: 'नवीनीकरण आवश्यक',
      },
      types: {
        mandatory: 'अनिवार्य',
        conditional: 'शर्त आधारित',
        optional: 'वैकल्पिक',
      },
      whatItIs: 'यह क्या है',
      whyRequired: 'क्यों आवश्यक है',
      issuingAuthority: 'जारी करने वाला प्राधिकरण',
      whereToObtain: 'कहाँ से प्राप्त करें',
      officialServiceLink: 'आधिकारिक सेवा पोर्टल',
      renewalNote: 'वैधता / नवीनीकरण नोट',
      emptyTitle: 'अभी कोई योजना लोड नहीं है',
      emptySubtitle: 'व्यक्तिगत दस्तावेज़ सूची बनाने के लिए पहले योजनाएं खोजें या सहेजें।',
    },
    compare: {
      title: 'योजनाओं की तुलना',
      subtitle: 'लाभ, पात्रता, दस्तावेज़ और आधिकारिक पोर्टल के आधार पर 4 तक योजनाओं की तुलना करें।',
      emptyTitle: 'तुलना के लिए योजनाएं चुनें',
      emptySubtitle: 'तुलना करने के लिए किसी भी योजना कार्ड पर "तुलना करें" बटन दबाएं।',
      removeScheme: 'हटाएं',
      rows: {
        levelAuthority: 'स्तर और विभाग',
        eligibility: 'प्रारंभिक पात्रता',
        benefits: 'लाभ',
        financialSupport: 'वित्तीय सहायता',
        mandatoryDocs: 'अनिवार्य दस्तावेज़',
        applicationMode: 'आवेदन माध्यम',
        applicationStatus: 'आवेदन स्थिति',
        overlapNotes: 'दोहरे लाभ प्रतिबंध',
        officialSource: 'आधिकारिक पोर्टल',
      },
    },
    saved: {
      title: 'सहेजी गई योजनाएं (वर्तमान सत्र)',
      subtitle: 'इस ब्राउज़र सत्र के लिए बुकमार्क की गई योजनाएं।',
      emptyTitle: 'कोई योजना सहेजी नहीं गई',
      emptySubtitle: 'दस्तावेज़ ट्रैक करने और तुलना करने के लिए परिणामों में से योजनाएं सहेजें।',
      overlapWarningTitle: 'संभावित लाभ ओवरलैप जांच',
      removeSaved: 'हटाएं',
    },
    assistant: {
      title: 'बहुभाषी AI अनुवर्ती सहायक',
      subtitle: 'हिंदी, अंग्रेजी, बंगाली या हिंग्लिश में पात्रता और दस्तावेज़ों से जुड़े प्रश्न पूछें।',
      inputPlaceholder: 'पात्रता, आय प्रमाणपत्र, या आवेदन प्रक्रिया के बारे में पूछें...',
      sendButton: 'भेजें',
      suggestedLabel: 'सुझाए गए प्रश्न',
      suggestions: [
        'मुझे BDO या e-District पोर्टल से कौन-सा प्रमाणपत्र पहले बनवाना चाहिए?',
        'क्या मैं SVMCM और केंद्रीय छात्रवृत्ति दोनों के लिए आवेदन कर सकता हूँ?',
        'आय प्रमाणपत्र की आवश्यकता सरल भाषा में समझाएं।',
      ],
      privacyReminder: 'आधार नंबर, बैंक खाता नंबर, पासवर्ड या OTP साझा न करें।',
      groundingTag: 'आधिकारिक स्रोत',
    },
    settings: {
      title: 'भाषा, गोपनीयता और सत्र नियंत्रण',
      subtitle: 'अपनी भाषा चुनें, सत्र डेटा देखें और धोखाधड़ी से सुरक्षित रहें।',
      languageHeading: 'पसंदीदा भाषा',
      profileHeading: 'वर्तमान सत्र प्रोफ़ाइल',
      privacyHeading: 'गोपनीयता प्रतिबद्धताएं',
      privacyPoints: [
        'केवल सत्र भंडारण: सत्र बंद करने पर सर्वर पर कोई स्थायी प्रोफ़ाइल नहीं रहती।',
        'आधार, OTP, बैंक खाता संख्या या UPI पिन कभी नहीं मांगे जाते।',
        'टेक्स्ट में संभावित 12-अंकीय पहचान संख्या स्वतः हटा दी जाती है।',
      ],
      fraudHeading: 'धोखाधड़ी जागरूकता और सुरक्षा जांच',
      fraudPoints: [
        'केवल .gov.in या .nic.in पर समाप्त होने वाली सरकारी वेबसाइटों पर भरोसा करें।',
        'सरकारी छात्रवृत्ति या कल्याण योजनाओं के लिए किसी एजेंट को कमीशन या UPI न भेजें।',
        'अज्ञात कॉल करने वालों को OTP या बैंक पासवर्ड कभी न बताएं।',
      ],
      clearSessionButton: 'सत्र डेटा साफ़ करें',
      clearSessionConfirm: 'प्रोफ़ाइल, परिणाम, सहेजी गई योजनाएं और चेकलिस्ट साफ़ कर दी गई हैं।',
      sessionClearedNotice: 'सत्र डेटा सफलतापूर्वक साफ़ किया गया।',
    },
    categories: {
      'Education and scholarships': 'शिक्षा और छात्रवृत्ति',
      'Employment and skill development': 'रोजगार और कौशल विकास',
      'Agriculture and farming': 'कृषि और किसान',
      'Women empowerment': 'महिला सशक्तिकरण',
      Healthcare: 'स्वास्थ्य सेवा',
      'Housing and sanitation': 'आवास और स्वच्छता',
      'Financial assistance': 'वित्तीय सहायता',
      'Pension and senior citizen benefits': 'पेंशन और वरिष्ठ नागरिक',
      'Disability assistance': 'दिव्यांगजन सहायता',
      'Entrepreneurship and business': 'उद्यमिता और व्यापार',
      'Social welfare': 'समाज कल्याण',
      'Rural development': 'ग्रामीण विकास',
    },
  },
  bn: {
    brandName: 'যোজনামিত্র',
    tagline: 'সরকারি সুবিধা, সবার জন্য সহজলভ্য।',
    nav: {
      discover: 'অনুসন্ধান',
      results: 'প্রকল্পসমূহ',
      documents: 'নথিপত্র',
      compare: 'তুলনা',
      saved: 'সংরক্ষিত',
      assistant: 'AI সহায়ক',
      settings: 'সেটিংস',
      startAssessment: 'যোগ্যতা যাচাই',
    },
    landing: {
      regionalContext: 'কেন্দ্রীয় ও পশ্চিমবঙ্গ সরকারি প্রকল্প অনুসন্ধান · সরকারি উৎস যাচাইকৃত',
      heroHeadline: 'আপনি প্রকৃতপক্ষে কোন সরকারি প্রকল্পের যোগ্য হতে পারেন তা জানুন এবং সঠিক আবেদন পোর্টাল খুঁজুন।',
      heroSubheadline:
        'আপনার পরিস্থিতি সহজ বাংলা, ইংরেজি, হিন্দি বা বাংলিশে লিখুন। যোজনামিত্র প্রকাশিত নিয়ম যাচাই করে, প্রয়োজনীয় নথির তালিকা তৈরি করে এবং শুধুমাত্র সরকারি .gov.in ও .nic.in পোর্টালের লিংক দেয়।',
      searchPlaceholder:
        'উদাহরণ: আমার বয়স ১৯ বছর, আমি পশ্চিমবঙ্গে বি.টেক প্রথম বর্ষে পড়ছি। পরিবারের বার্ষিক আয় প্রায় ২ লক্ষ টাকা...',
      searchButton: 'উপযুক্ত প্রকল্প খুঁজুন',
      tryDemoButton: 'ছাত্র ডেমো প্রোফাইল দেখুন',
      buildProfileButton: 'ধাপে ধাপে প্রোফাইল তৈরি করুন',
      demoNote: 'পশ্চিমবঙ্গের ১৯ বছর বয়সী বি.টেক ছাত্রের প্রোফাইলে প্রকৃত যোগ্যতা যাচাই করে।',
      categoriesTitle: 'প্রকল্পের বিভাগসমূহ',
      categoriesSubtitle: 'অনুসন্ধান শুরু করতে একটি বিভাগ নির্বাচন করুন অথবা সব বিভাগে একসাথে খুঁজুন।',
      howItWorksTitle: 'যোজনামিত্র কীভাবে কাজ করে',
      steps: [
        {
          title: '০১. নিরাপদে তথ্য দিন',
          desc: 'আপনার শিক্ষা, পেশা, আয় বা রাজ্যের তথ্য লিখুন। কখনও আধার নম্বর, ওটিপি বা ব্যাংক তথ্য দেবেন না।',
        },
        {
          title: '০২. সরকারি উৎস যাচাই',
          desc: 'প্রতিটি সুপারিশ নির্দিষ্ট নিয়ম এবং .gov.in / .nic.in সরকারি পোর্টাল ভিত্তিক অনুসন্ধানের মাধ্যমে যাচাই করা হয়।',
        },
        {
          title: '০৩. স্বচ্ছ যোগ্যতা ও নথিপত্র',
          desc: 'কোন শর্ত মিলেছে, কোন তথ্য অজানা এবং প্রয়োজনীয় সার্টিফিকেট কোথা থেকে পাবেন তা স্পষ্টভাবে দেখুন।',
        },
        {
          title: '০৪. সরকারি পোর্টালে আবেদন',
          desc: 'ধাপে ধাপে নির্দেশিকা অনুসরণ করুন এবং আবেদনের আগে সরকারি পোর্টাল থেকে সর্বশেষ নিয়ম যাচাই করুন।',
        },
      ],
      verificationTitle: 'কঠোর উৎস যাচাই ও নির্ভুলতা নীতি',
      verificationBody:
        'যোজনামিত্র অননুমোদিত ব্লগ বা ভুয়া ওয়েবসাইট প্রত্যাখ্যান করে। কোনো প্রকল্পের আবেদনের সময়সীমা যাচাই করা না গেলে তা স্পষ্টভাবে "যাচাইকৃত নয়" হিসেবে দেখানো হয়।',
      privacyTitle: 'তথ্যের গোপনীয়তা সুরক্ষা',
      privacyBody:
        'আপনার তথ্য শুধুমাত্র আপনার ব্রাউজার সেশনে থাকে। আমরা কখনও আধার নম্বর, পাসওয়ার্ড, ওটিপি বা ব্যাংক অ্যাকাউন্ট নম্বর চাই না।',
      fraudTitle: 'ভুয়া প্রকল্প প্রতারণা থেকে সতর্ক থাকুন',
      fraudBody:
        'আসল সরকারি ওয়েবসাইট .gov.in বা .nic.in দিয়ে শেষ হয়। কোনো দালালকে টাকা বা ব্যাংকের ওটিপি দেবেন না।',
    },
    profile: {
      title: 'প্রোফাইল ও যোগ্যতা নির্ণায়ক',
      subtitle: 'সকল ঘর ঐচ্ছিক। কেবল প্রাসঙ্গিক প্রকল্প খুঁজতে সাহায্যকারী তথ্য দিন।',
      modeDescribe: 'নিজের পরিস্থিতি লিখুন',
      modeGuided: 'ধাপে ধাপে ফর্ম',
      voiceStart: 'বলে লিখুন',
      voiceStop: 'শোনা বন্ধ করুন',
      voiceUnsupported: 'এই ব্রাউজারে ভয়েস ইনপুট সমর্থিত নয়।',
      stepLabels: ['ব্যক্তিগত ও অবস্থান', 'আয় ও বিভাগ', 'শিক্ষা ও পেশা', 'বিশেষ প্রয়োজন'],
      privacyNotice: 'অনুগ্রহ করে আধার নম্বর, ওটিপি, পাসওয়ার্ড বা ব্যাংক অ্যাকাউন্ট নম্বর লিখবেন না।',
      sensitiveWhy: 'সামাজিক বিভাগ ও আয়ের পরিসীমা শুধুমাত্র সংরক্ষিত বা আয়-সীমিত সরকারি প্রকল্প যাচাইয়ের জন্য ঐচ্ছিকভাবে চাওয়া হয়।',
      skipStep: 'এই ধাপ এড়িয়ে যান',
      previous: 'পূর্ববর্তী',
      next: 'পরবর্তী ধাপ',
      submitFind: 'যোগ্যতা যাচাই ও প্রকল্প খুঁজুন',
      fields: {
        age: 'বয়স (বছর)',
        ageRange: 'অথবা বয়সের সীমা',
        gender: 'লিঙ্গ (যেখানে প্রাসঙ্গিক)',
        maritalStatus: 'বৈবাহিক অবস্থা',
        familySize: 'পরিবারের সদস্য সংখ্যা',
        dependents: 'নির্ভরশীল সদস্য',
        state: 'রাজ্য / কেন্দ্রশাসিত অঞ্চল',
        district: 'জেলা',
        residenceType: 'বসবাসের এলাকা',
        pinCode: 'পিন কোড (ঐচ্ছিক)',
        annualIncomeRange: 'বার্ষিক পারিবারিক আয়',
        annualIncomeExact: 'অথবা আনুমানিক বার্ষিক আয় (₹)',
        bplStatus: 'বিপিএল (BPL) অবস্থা',
        rationCard: 'রেশন কার্ড আছে কি?',
        socialCategory: 'সামাজিক বিভাগ',
        highestQualification: 'সর্বোচ্চ শিক্ষাগত যোগ্যতা',
        currentCourse: 'বর্তমান পাঠ্যক্রম / কোর্স',
        yearOfStudy: 'পড়াশোনার বর্ষ',
        institutionType: 'প্রতিষ্ঠানের ধরন',
        previousPercentage: 'পূর্ববর্তী পরীক্ষার নম্বর (%)',
        occupation: 'প্রধান পেশা / অবস্থা',
        ownsAgriLand: 'কৃষি জমি বা বর্গাদার রেকর্ড আছে?',
        disabilityStatus: 'বিশেষ চাহিদাসম্পন্ন (PwD)',
        housingSituation: 'বাসস্থানের অবস্থা',
        assistanceNeed: 'প্রয়োজনীয় সহায়তার ধরন',
      },
      options: {
        selectOptional: 'নির্বাচন করুন (ঐচ্ছিক)',
        preferNotToSay: 'জানাতে ইচ্ছুক নই',
        yes: 'হ্যাঁ',
        no: 'না',
        unknown: 'নিশ্চিত নই',
        rural: 'গ্রামীণ (গ্রাম পঞ্চায়েত)',
        urban: 'শহর (পৌরসভা / কর্পোরেশন)',
        male: 'পুরুষ',
        female: 'মহিলা',
        other: 'অন্যান্য',
      },
    },
    results: {
      title: 'আপনার জন্য প্রকল্পের ফলাফল',
      subtitle: 'শক্তিশালী যাচাইকৃত মিল অনুযায়ী সাজানো প্রাথমিক যোগ্যতা মূল্যায়ন।',
      profileSummaryLabel: 'প্রোফাইল সারাংশ',
      questionsToConfirmTitle: 'যোগ্যতা নিশ্চিত করতে প্রয়োজনীয় তথ্য',
      refineProfile: 'প্রোফাইল সম্পাদনা',
      searchFilterPlaceholder: 'প্রকল্পের নাম বা শব্দ দিয়ে খুঁজুন...',
      filterAllLevels: 'সব স্তর',
      filterCentral: 'কেন্দ্রীয় সরকার',
      filterState: 'রাজ্য সরকার',
      filterAllEligibility: 'সব অবস্থা',
      filterAllCategories: 'সব বিভাগ',
      groundingVerifiedLabel: 'লাইভ সার্চ যাচাই সক্রিয়',
      groundingUnavailableLabel: 'রেফারেন্স তালিকা মোড (লাইভ সার্চ অনুপলব্ধ)',
      retrievedAtLabel: 'সংগৃহীত',
      loadingTitle: 'সরকারি প্রকল্প যাচাই করা হচ্ছে...',
      loadingSubtitle: 'যোগ্যতার শর্তাবলী ও .gov.in / .nic.in তথ্য সংগ্রহ করা হচ্ছে।',
      emptyTitle: 'উপযুক্ত কোনো প্রকল্প পাওয়া যায়নি',
      emptySubtitle: 'অনুগ্রহ করে প্রোফাইলের তথ্য পরিবর্তন করুন অথবা ফিল্টার সরিয়ে আবার চেষ্টা করুন।',
      errorTitle: 'যাচাই সম্পন্ন করা যায়নি',
      retryButton: 'আবার চেষ্টা করুন',
      maxEightNote: 'অপ্রাসঙ্গিক প্রকল্প বাদ দিয়ে সর্বোচ্চ ৮টি সবচেয়ে উপযুক্ত প্রকল্প দেখানো হচ্ছে।',
      eligibilityLabels: {
        LIKELY_ELIGIBLE: 'সম্ভবত যোগ্য',
        POSSIBLY_ELIGIBLE: 'সম্ভাব্য যোগ্য (যাচাই প্রয়োজন)',
        NOT_ENOUGH_INFORMATION: 'পর্যাপ্ত তথ্য নেই',
        NOT_MATCHING: 'বাধ্যতামূলক শর্ত পূরণ হয়নি',
      },
      appStatusLabels: {
        OPEN: 'আবেদন খোলা (যাচাইকৃত)',
        CLOSED: 'বন্ধ',
        UPCOMING: 'আসন্ন',
        NOT_VERIFIED: 'অবস্থা যাচাইকৃত নয়',
      },
      card: {
        whyMatch: 'মিলে যাওয়া শর্ত',
        missingInfo: 'অসম্পূর্ণ তথ্য',
        unmetCriteria: 'অপূর্ণ শর্ত',
        exclusions: 'গুরুত্বপূর্ণ ব্যতিক্রম',
        benefits: 'মূল সুবিধা',
        financialAssistance: 'যাচাইকৃত আর্থিক সহায়তা',
        documentsCount: 'প্রয়োজনীয় নথি',
        applicationMode: 'আবেদনের মাধ্যম',
        applicationStatus: 'আবেদনের অবস্থা',
        officialSource: 'সরকারি উৎস',
        lastVerified: 'যাচাইয়ের তারিখ',
        unverifiedDate: 'লাইভ যাচাইকৃত নয়',
        viewDetails: 'বিস্তারিত দেখুন',
        checkEligibility: 'যোগ্যতা দেখুন',
        viewDocs: 'নথিপত্র',
        howToApply: 'আবেদন পদ্ধতি',
        verifyOnPortal: 'সরকারি পোর্টালে যাচাই করুন',
        saveScheme: 'সংরক্ষণ করুন',
        savedScheme: 'সংরক্ষিত',
        compareAdd: 'তুলনা করুন',
        compareAdded: 'তুলনায় যুক্ত',
      },
    },
    details: {
      backToResults: 'ফলাফলে ফিরে যান',
      verifyOnOfficialPortal: 'সরকারি পোর্টালে যাচাই করুন',
      mandatoryDisclaimer:
        'AI-দ্বারা প্রদত্ত তথ্য শুধুমাত্র সহায়তার জন্য। প্রকল্পের নিয়ম, যোগ্যতা ও সময়সীমা পরিবর্তিত হতে পারে। আবেদন করার আগে সর্বদা সরকারি পোর্টাল থেকে সর্বশেষ তথ্য যাচাই করুন।',
      tabs: {
        overview: 'বিবরণ ও সুবিধা',
        eligibility: 'কেন যোগ্য / শর্তাবলী',
        documents: 'প্রয়োজনীয় নথিপত্র',
        apply: 'আবেদনের ধাপসমূহ',
      },
      matchedHeading: 'পূরণ হওয়া শর্তাবলী',
      unmetHeading: 'পূরণ না হওয়া শর্তাবলী',
      unknownHeading: 'নিশ্চিতকরণ প্রয়োজন এমন শর্ত',
      exclusionsHeading: 'গুরুত্বপূর্ণ ব্যতিক্রমসমূহ',
      conflictHeading: 'সরকারি উৎসে ভিন্ন তথ্য পাওয়া গেছে',
      overlapHeading: 'একাধিক প্রকল্পের সুবিধা গ্রহণের নিয়ম',
      officialStepBadge: 'সরকারি নির্দেশিকা',
      generalGuidanceBadge: 'সাধারণ নির্দেশিকা',
      helpdeskHeading: 'দপ্তর যোগাযোগ / হেল্পডেস্ক',
      sourcesHeading: 'সরকারি উৎস ও যাচাই তথ্য',
      readAloud: 'শুনুন',
      stopReading: 'থামান',
      noOfficialUrlWarning: 'এই প্রকল্পের জন্য যাচাইকৃত .gov.in বা .nic.in লিংক নিশ্চিত করা যায়নি। অনুগ্রহ করে সরাসরি india.gov.in বা myscheme.gov.in দেখুন।',
    },
    documents: {
      title: 'নথিপত্র প্রস্তুতি সহায়ক',
      subtitle: 'আপনার কাছে থাকা নথি চিহ্নিত করুন, কোন নথি নেই তা দেখুন এবং সরকারিভাবে কীভাবে পাবেন তা জানুন।',
      combinedTab: 'সম্মিলিত নথির তালিকা',
      perSchemeTab: 'প্রকল্প অনুযায়ী',
      progressLabel: 'নথি প্রস্তুতি অগ্রগতি',
      missingDetectorTitle: 'আবেদন আটকে থাকা অনুপস্থিত বাধ্যতামূলক নথি',
      missingDetectorEmpty: 'আপনার প্রকল্পগুলিতে কোনো বাধ্যতামূলক নথি অনুপস্থিত চিহ্নিত নেই।',
      status: {
        not_obtained: 'সংগ্রহ করা হয়নি',
        obtained: 'সংগৃহীত হয়েছে',
        needs_updating: 'নবায়ন প্রয়োজন',
      },
      types: {
        mandatory: 'বাধ্যতামূলক',
        conditional: 'শর্তসাপেক্ষ',
        optional: 'ঐচ্ছিক',
      },
      whatItIs: 'এটি কী',
      whyRequired: 'কেন প্রয়োজন',
      issuingAuthority: 'প্রদানকারী কর্তৃপক্ষ',
      whereToObtain: 'কোথা থেকে পাবেন',
      officialServiceLink: 'সরকারি পরিষেবা পোর্টাল',
      renewalNote: 'মেয়াদ / নবায়ন তথ্য',
      emptyTitle: 'এখনও কোনো প্রকল্প লোড হয়নি',
      emptySubtitle: 'ব্যক্তিগত নথির তালিকা তৈরি করতে প্রথমে প্রকল্প খুঁজুন বা সংরক্ষণ করুন।',
    },
    compare: {
      title: 'প্রকল্পের পাশাপাশি তুলনা',
      subtitle: 'সুবিধা, যোগ্যতা, নথিপত্র এবং সরকারি পোর্টালের ভিত্তিতে সর্বোচ্চ ৪টি প্রকল্পের তুলনা করুন।',
      emptyTitle: 'তুলনার জন্য প্রকল্প নির্বাচন করুন',
      emptySubtitle: 'তুলনা করতে ফলাফল বা সংরক্ষিত পৃষ্ঠা থেকে যেকোনো প্রকল্প কার্ডে "তুলনা করুন" ক্লিক করুন।',
      removeScheme: 'সরান',
      rows: {
        levelAuthority: 'স্তর ও দপ্তর',
        eligibility: 'প্রাথমিক যোগ্যতা',
        benefits: 'সুবিধাসমূহ',
        financialSupport: 'আর্থিক সহায়তা',
        mandatoryDocs: 'বাধ্যতামূলক নথি',
        applicationMode: 'আবেদনের মাধ্যম',
        applicationStatus: 'আবেদনের অবস্থা',
        overlapNotes: 'একাধিক সুবিধা নিয়ম',
        officialSource: 'সরকারি পোর্টাল',
      },
    },
    saved: {
      title: 'সংরক্ষিত প্রকল্প (বর্তমান সেশন)',
      subtitle: 'এই ব্রাউজার সেশনে বুকমার্ক করা প্রকল্পসমূহ।',
      emptyTitle: 'এখনও কোনো প্রকল্প সংরক্ষিত নেই',
      emptySubtitle: 'নথি ট্র্যাক করতে এবং তুলনা করতে ফলাফল থেকে প্রাসঙ্গিক প্রকল্প সংরক্ষণ করুন।',
      overlapWarningTitle: 'সম্ভাব্য সুবিধা ওভারল্যাপ পরীক্ষা',
      removeSaved: 'সরান',
    },
    assistant: {
      title: 'বহুভাষিক AI সহায়ক',
      subtitle: 'বাংলা, ইংরেজি, হিন্দি বা বাংলিশে আপনার প্রকল্প সম্পর্কে প্রশ্ন করুন।',
      inputPlaceholder: 'যোগ্যতা, আয়ের শংসাপত্র বা আবেদন পদ্ধতি সম্পর্কে জিজ্ঞাসা করুন...',
      sendButton: 'পাঠান',
      suggestedLabel: 'প্রস্তাবিত প্রশ্ন',
      suggestions: [
        'BDO বা e-District পোর্টাল থেকে কোন সার্টিফিকেট আগে সংগ্রহ করতে হবে?',
        'আমি কি SVMCM এবং কেন্দ্রীয় বৃত্তির জন্য একসাথে আবেদন করতে পারি?',
        'আয়ের শংসাপত্রের নিয়ম সহজ ভাষায় বুঝিয়ে দিন।',
      ],
      privacyReminder: 'আধার নম্বর, ব্যাংক অ্যাকাউন্ট নম্বর, পাসওয়ার্ড বা ওটিপি শেয়ার করবেন না।',
      groundingTag: 'সরকারি উৎস',
    },
    settings: {
      title: 'ভাষা, গোপনীয়তা ও সেশন নিয়ন্ত্রণ',
      subtitle: 'ভাষা পরিবর্তন করুন, সেশন তথ্য দেখুন এবং প্রতারণা থেকে সুরক্ষিত থাকুন।',
      languageHeading: 'পছন্দের ভাষা',
      profileHeading: 'বর্তমান সেশন প্রোফাইল',
      privacyHeading: 'গোপনীয়তা সুরক্ষা নীতি',
      privacyPoints: [
        'শুধুমাত্র সেশন স্টোরেজ: সেশন বন্ধ করলে সার্ভারে কোনো স্থায়ী প্রোফাইল থাকে না।',
        'আধার, ওটিপি, ব্যাংক নম্বর বা ইউপিআই পিন কখনও চাওয়া হয় না।',
        'টেক্সটে সম্ভাব্য ১২-অঙ্কের আইডি নম্বর স্বয়ংক্রিয়ভাবে মুছে ফেলা হয়।',
      ],
      fraudHeading: 'প্রতারণা সচেতনতা ও নিরাপত্তা নির্দেশিকা',
      fraudPoints: [
        'শুধুমাত্র .gov.in বা .nic.in দিয়ে শেষ হওয়া সরকারি ওয়েবসাইটে ভরসা করুন।',
        'সরকারি বৃত্তি বা প্রকল্পের আবেদনের জন্য কোনো দালালকে টাকা বা ইউপিআই পাঠাবেন না।',
        'অচেনা কলকারীকে কখনও ওটিপি বা ব্যাংকের পাসওয়ার্ড দেবেন না।',
      ],
      clearSessionButton: 'সব সেশন তথ্য মুছে ফেলুন',
      clearSessionConfirm: 'প্রোফাইল, ফলাফল, সংরক্ষিত প্রকল্প ও চেকলিস্ট মুছে ফেলা হয়েছে।',
      sessionClearedNotice: 'সেশন সফলভাবে পরিষ্কার করা হয়েছে।',
    },
    categories: {
      'Education and scholarships': 'শিক্ষা ও বৃত্তি',
      'Employment and skill development': 'কর্মসংস্থান ও দক্ষতা',
      'Agriculture and farming': 'কৃষি ও কৃষক সহায়তা',
      'Women empowerment': 'নারী ক্ষমতায়ন',
      Healthcare: 'স্বাস্থ্যসেবা',
      'Housing and sanitation': 'আবাসন ও স্যানিটেশন',
      'Financial assistance': 'আর্থিক সহায়তা',
      'Pension and senior citizen benefits': 'পেনশন ও প্রবীণ নাগরিক',
      'Disability assistance': 'প্রতিবন্ধী সহায়তা',
      'Entrepreneurship and business': 'উদ্যোক্তা ও ব্যবসা',
      'Social welfare': 'সমাজকল্যাণ',
      'Rural development': 'গ্রামীণ উন্নয়ন',
    },
  },
};
