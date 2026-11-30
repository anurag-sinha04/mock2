/* ==========================================================================
   CLAT GK SECTION TEST — Current Affairs & General Knowledge  (js/questions.js)
   Exact CLAT GK pattern: passage-based MCQs, 28 questions, +1 / -0.25.
   Timer: 15 minutes.

   TO EDIT: change/add passages below. Each passage = { title, paras[], qs[] }.
   Each question = { q: 'question', o: [A, B, C, D], a: index of correct option (0-3) }.
   The number of questions and passage sizes are counted automatically.
   Optional: add  source: 'Extracted from ...'  inside a passage to print it under the passage.
   ========================================================================== */

export const EXAM_TITLE = 'CLAT GK SECTION TEST';
export const TOTAL_EXAM_SECONDS = 15 * 60; // 15 minutes

const GK_PASSAGES = [
  /* ------------------------------ PASSAGE 1 ------------------------------ */
  {
    title: 'End-of-Life Care Jurisprudence',
    paras: [
      'The Supreme Court’s recent intervention in cases involving prolonged incapacitation has intensified constitutional debates on medical autonomy, with the Bench directing premier medical institutions to formulate palliative care protocols while invoking fundamental rights protections established in the 2018 Common Cause judgment. The Court emphasized that withdrawal of life support must preserve patient dignity through robust pain management, urging legislative action to prevent socio-economic biases from influencing end-of-life decisions. This judicial trajectory aligns with global precedents where jurisdictions like the Termination of Life on Request and Assisted Suicide Act in 2002—and Belgium have formalized regulatory frameworks for physician-assisted dying, while Switzerland permits assisted suicide without active euthanasia authorization.',
      'The Union Ministry’s draft guidelines on withdrawal of life support in terminally ill patients, currently under stakeholder consultation, attempt to operationalize these constitutional principles through procedural safeguards including mandatory medical board assessments and living will registries. Critics argue that absent comprehensive legislation, patients remain vulnerable to arbitrary determinations, while proponents contend that the evolving jurisprudence recognizes the intrinsic connection between dignity and autonomy under the right to life protections. The Court’s insistence on institutionalized palliative care rather than ad-hoc determinations reflects broader anxieties about medical ethics in resource-constrained environments, where familial and financial pressures may compromise patient welfare.'
    ],
    qs: [
      {
        q: 'The Supreme Court directed which institution to admit Harish Rana to its palliative care department and formulate an end-of-life care plan?',
        o: [
          'Post Graduate Institute of Medical Education and Research (PGIMER), Chandigarh',
          'All India Institute of Medical Sciences (AIIMS), Delhi',
          'Safdarjung Hospital, Delhi',
          'Christian Medical College, Vellore'
        ],
        a: 1
      },
      {
        q: 'The Draft Guidelines for Withdrawal of Life Support were released by which ministry?',
        o: [
          'Ministry of Law and Justice',
          'Union Health Ministry',
          'Ministry of Social Justice',
          'Ministry of Home Affairs'
        ],
        a: 1
      },
      {
        q: 'The Supreme Court urged the Union Government to enact which of the following?',
        o: [
          'A law on passive euthanasia and end-of-life care',
          'A law banning all forms of euthanasia',
          'A law on active euthanasia only',
          'A law on organ donation'
        ],
        a: 0
      },
      {
        q: 'Which Article of the Constitution was invoked to recognise the right to die with dignity?',
        o: ['Article 14', 'Article 19', 'Article 21', 'Article 25'],
        a: 2
      },
      {
        q: 'Harish Rana was suffering from which medical condition for over 13 years?',
        o: [
          'Brain death',
          'Permanent Vegetative State',
          'Coma',
          'Locked-in syndrome'
        ],
        a: 1
      },
      {
        q: 'Which of the following countries was the first in the world to legalize euthanasia?',
        o: ['Belgium', 'Switzerland', 'Netherlands', 'Luxembourg'],
        a: 2
      }
    ]
  },

  /* ------------------------------ PASSAGE 2 ------------------------------ */
  {
    title: 'Removal of CEC',
    paras: [
      'Constitutional provisions safeguarding the independence of electoral oversight bodies have drawn renewed parliamentary attention, with opposition mobilization seeking to initiate formal removal proceedings against current officeholders through mechanisms requiring rigorous evidentiary standards equivalent to those applied to judicial removals. Article 324’s framework ensures that electoral commissioners can only be displaced through address-based proceedings in either legislative chamber, with threshold requirements of fifty members in the upper house or one hundred in the lower house, thereby insulating the institution from executive caprice. This procedural architecture mirrors the removal mechanisms for superior court judges under Article 124, reflecting the constitutional vision of electoral integrity as foundational to democratic legitimacy.',
      'Historical precedents reveal sporadic attempts to initiate such proceedings, though none have culminated in successful removal, underscoring the high evidentiary burden of proving misbehavior or incapacity. The current controversy involves allegations of electoral management irregularities in subnational jurisdictions, with opposition parties gathering signatures to formalize impeachment-style motions. Constitutional scholars emphasize that such procedural safeguards, while protecting institutional autonomy, also risk creating accountability gaps when commissioners face credible allegations of partisan bias. The debate illuminates persistent tensions between independence and accountability in electoral governance, with proposals for reform ranging from fixed tenure modifications to enhanced transparency in decision-making processes.'
    ],
    qs: [
      {
        q: 'Which of the following is the correct ground for the removal of the Chief Election Commissioner?',
        o: [
          'Difference of opinion with the government',
          'Proved misbehaviour or incapacity',
          'Completing five years in office',
          'Political party affiliation'
        ],
        a: 1
      },
      {
        q: 'The motion for removal of the CEC can be introduced in:',
        o: [
          'Only Lok Sabha',
          'Only Rajya Sabha',
          'Either House of Parliament',
          'Only in a joint sitting'
        ],
        a: 2
      },
      {
        q: 'Under the Constitution, the Chief Election Commissioner can be removed only in the same manner and on the same grounds as which constitutional authority?',
        o: [
          'The Comptroller and Auditor General',
          'A judge of the Supreme Court',
          'The Attorney General of India',
          'The Chairman of the UPSC'
        ],
        a: 1
      },
      {
        q: 'The Opposition parties are gathering signatures from Members of Parliament to initiate the formal removal motion. This motion is commonly referred to as:',
        o: [
          'No-confidence motion',
          'Adjournment motion',
          'Removal motion',
          'Privilege motion'
        ],
        a: 2
      },
      {
        q: 'Who is the present Chief Election Commissioner of India?',
        o: ['Rajiv Kumar', 'Gyanesh Kumar', 'Sunil Arora', 'Om Prakash Rawat'],
        a: 1
      }
    ]
  },

  /* ------------------------------ PASSAGE 3 ------------------------------ */
  {
    title: 'Artificial Intelligence and Linguistic Sovereignty',
    paras: [
      'The confluence of technological nationalism and linguistic preservation has manifested through high-profile deliberations at the national capital’s premier convention complex, where global stakeholders converged to examine artificial intelligence applications spanning citizen welfare, environmental sustainability, and economic advancement. The gathering emphasized indigenous language technologies, including platforms documenting oral traditions of tribal communities whose dialects face extinction pressures from dominant regional languages, and real-time translation systems bridging vernacular communication barriers. These initiatives align with broader digital governance frameworks seeking to democratize access to emerging technologies while preserving cultural heritage.',
      'The computational infrastructure supporting these applications—drawing conceptual foundations from the 1956 Dartmouth Conference that formalized artificial intelligence as a disciplinary field—enables speech-to-text conversion across diverse linguistic registers, from endangered tribal tongues to major regional languages. Critical perspectives highlight the digital divide risks, noting that marginalized communities may lack infrastructure access despite technological availability, while proponents contend that AI-enabled preservation can reverse linguistic attrition through corpus building and digital archiving. The intersection of language technology with healthcare and environmental applications—ranging from AI-assisted diagnostics to climate modeling—demonstrates the integrative vision of inclusive innovation, though implementation challenges regarding data privacy, algorithmic bias, and digital literacy remain unresolved.'
    ],
    qs: [
      {
        q: 'The India-AI Impact Summit 2026 was held in which city?',
        o: ['Mumbai', 'Bengaluru', 'New Delhi', 'Hyderabad'],
        a: 2
      },
      {
        q: 'Which of the following is not one of the Seven Pillars of the IndiaAI Mission?',
        o: [
          'IndiaAI Compute',
          'IndiaAI Startup Financing',
          'IndiaAI Defence Technology',
          'Safe and Trusted AI'
        ],
        a: 2
      },
      {
        q: 'Adi Vaani platform is primarily associated with the preservation of:',
        o: [
          'Classical dance forms',
          'Tribal and endangered languages',
          'Ancient monuments',
          'Folk music only'
        ],
        a: 1
      },
      {
        q: 'BHASHINI stands for which of the following?',
        o: [
          'Bharat Hindi Sangam Interface for National Integration',
          'Bhasha Interface for India',
          'Bharatiya Heritage and Sanskriti Institute of National Importance',
          'Bhasha Samvad Interface for National Inclusion'
        ],
        a: 1
      },
      {
        q: 'Gondi language is spoken by the Gond tribal community primarily found in which Indian state?',
        o: [
          'Punjab and Haryana',
          'Tamil Nadu and Kerala',
          'Madhya Pradesh and Chhattisgarh',
          'Assam and Arunachal Pradesh'
        ],
        a: 2
      },
      {
        q: 'Who is known as the "Father of Artificial Intelligence"?',
        o: ['Alan Turing', 'John McCarthy', 'Geoffrey Hinton', 'Elon Musk'],
        a: 1
      }
    ]
  },

  /* ------------------------------ PASSAGE 4 ------------------------------ */
  {
    title: 'Digital Governance',
    paras: [
      'India’s digital governance framework has undergone a structural transformation between 2023 and 2026, anchored by two legislative pillars: the Digital Personal Data Protection Act, 2023 (DPDPA) and the IT (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules, 2026, both administered by MeitY.',
      'The constitutional foundation traces to Justice K.S. Puttaswamy v. Union of India (2017), where a nine-judge bench held the Right to Privacy to be a fundamental right under Article 21, catalysing India’s decade-long journey toward a comprehensive data protection law. Parliament enacted the DPDPA on 11 August 2023, with rules finalised on 13 November 2025, introducing key concepts of Data Fiduciaries and Data Principals, with a maximum penalty of ₹250 crore for violations. Full compliance obligations activate by May 2027.',
      'The IT Amendment Rules, notified on 10 February 2026, introduced mandatory AI-content watermarking, platform traceability obligations, and alignment with the Bharatiya Nyaya Sanhita, 2023, replacing IPC references. Safe harbour protection under Section 79 of the IT Act now depends strictly on compliance with these obligations.',
      'India now stands alongside the EU’s GDPR and Brazil’s LGPD as a jurisdiction with a comprehensive, rights-based digital governance architecture.'
    ],
    qs: [
      {
        q: 'Under the DPDPA 2023, which body is envisaged to adjudicate complaints relating to data protection violations?',
        o: [
          'Telecom Disputes Settlement and Appellate Tribunal (TDSAT)',
          'Data Protection Board of India',
          'Competition Commission of India',
          'Cyber Appellate Tribunal'
        ],
        a: 1
      },
      {
        q: 'Under the IT Amendment Rules 2026, which category of content requires the fastest removal timeline?',
        o: [
          'Hate speech targeting religious communities',
          'Deepfake pornography involving synthetic media',
          'Sedition against the state',
          'Defamation of public figures'
        ],
        a: 1
      },
      {
        q: 'When government uses AI chatbots on social media for citizen services, which principle must be ensured?',
        o: [
          'Explainable AI for transparency',
          'Human review for critical decisions',
          'Non-discrimination in responses',
          'All are mandatory principles'
        ],
        a: 3
      },
      {
        q: 'In Shreya Singhal v. Union of India (2015), what distinction did the Supreme Court make regarding online and offline speech?',
        o: [
          'Online speech deserves lesser protection',
          'Online speech deserves equal protection as offline speech',
          'Online speech requires different regulatory framework',
          'Platform-mediated speech isn’t protected speech'
        ],
        a: 1
      },
      {
        q: 'Which of the following are traditionally considered the five core pillars of e-governance?',
        o: [
          'Technology, Process, People, Resources, Leadership',
          'Connectivity, Content, Capacity, Capital, Cyber Laws',
          'Infrastructure, Services, Security, Standards, Support',
          'Hardware, Software, Network, Database, Applications'
        ],
        a: 1
      },
      {
        q: 'Consider the following statements about the Puttaswamy judgment:\n1. The judgment was unanimous — all nine judges agreed that privacy is a fundamental right.\n2. The Right to Privacy was held to be absolute and cannot be restricted under any circumstances.\n3. The judgment directly led to the enactment of the Digital Personal Data Protection Act, 2023.\nWhich of the statements given above are correct?',
        o: ['1 and 2 only', '3 only', '1 and 3 only', '1, 2 and 3'],
        a: 2
      }
    ]
  },

  /* ------------------------------ PASSAGE 5 ------------------------------ */
  {
    title: 'Jal Jeevan Mission 2.0',
    paras: [
      'The Cabinet’s decision to extend the Jal Jeevan Mission with a substantially enhanced financial outlay reflects the government’s continued focus on rural drinking water security as a cornerstone of inclusive development. Initially launched to provide tap connections to every rural household, the programme has achieved significant coverage, transforming the lives of millions of women who previously spent hours daily fetching water. Studies by various research institutions have quantified its positive impact on health outcomes, women’s economic participation, and child mortality rates.',
      'The restructured approach under JJM 2.0 emphasises not merely infrastructure creation but long-term service delivery, sustainability, and community ownership. The introduction of digital monitoring systems and unique identification for water supply schemes aims to improve transparency and accountability at the grassroots level. Annual community events are being promoted to foster collective responsibility towards maintenance and source sustainability.',
      'However, challenges related to water quality, declining groundwater levels, and operation and maintenance of assets remain significant. Experts suggest that convergence with other rural development schemes and greater involvement of local self-government institutions will be crucial for long-term success. As India moves towards its 2047 vision, ensuring reliable and safe drinking water supply in rural areas represents both a developmental necessity and a constitutional obligation towards improving quality of life across the country.'
    ],
    qs: [
      {
        q: 'What is the name of the national digital framework launched under JJM 2.0?',
        o: [
          'Digital Bharat',
          'Sujalam Bharat',
          'Har Ghar Jal App',
          'Jal Shakti Portal'
        ],
        a: 1
      },
      {
        q: 'Till which year has the Jal Jeevan Mission been extended by the Union Cabinet?',
        o: [
          'December 2026',
          'December 2028',
          'December 2030',
          'December 2025'
        ],
        a: 1
      },
      {
        q: 'Jal Jeevan Mission falls under which ministry?',
        o: [
          'Ministry of Rural Development',
          'Ministry of Jal Shakti',
          'Ministry of Health',
          'Ministry of Environment'
        ],
        a: 1
      },
      {
        q: 'JJM 2.0 targets certification of all Gram Panchayats as:',
        o: [
          'Swachh Gaon',
          'Har Ghar Jal',
          'Jal Samridh Gaon',
          'Sujal Gram'
        ],
        a: 1
      },
      {
        q: 'Which organization estimated that JJM has prevented 400,000 diarrheal deaths?',
        o: [
          'World Health Organization',
          'UNICEF',
          'NITI Aayog',
          'World Bank'
        ],
        a: 0
      }
    ]
  }
];

/* ---------- Section blueprint (counted automatically from the passages) ---------- */
const TOTAL_Q = GK_PASSAGES.reduce((n, p) => n + p.qs.length, 0);

export const CLAT_SECTIONS = [
  {
    id: 'gk',
    name: 'Current Affairs & GK',
    shortName: 'Current Affairs & GK',
    startQ: 1,
    endQ: TOTAL_Q,
    count: TOTAL_Q,
    passageSizes: GK_PASSAGES.map((p) => p.qs.length)
  }
];

function buildQuestionBank() {
  const sec = CLAT_SECTIONS[0];
  const out = [];
  let n = 1;
  GK_PASSAGES.forEach((p, pi) => {
    const start = n, end = n + p.qs.length - 1;
    p.qs.forEach((item) => {
      out.push({
        id: n,
        sectionId: sec.id,
        sectionName: sec.name,
        passageId: `gk-p${pi + 1}`,
        passageIndex: pi + 1,
        passageTitle: p.title,
        passageRange: `Questions ${start}–${end}`,
        passageParagraphs: p.paras,
        passageSource: p.source || '',
        questionText: item.q,
        options: item.o,
        correctOption: item.a
      });
      n++;
    });
  });
  return out;
}

export const QUESTIONS = buildQuestionBank();
