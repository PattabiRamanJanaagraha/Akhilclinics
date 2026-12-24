// Auto-generated verbatim from https://akhilclinics.com/ crawl (2026-12-24).
// Preserves 100% of verified clinical facts, citations, and patient education copy.

export interface ContentSection {
  heading: string;
  paragraphs: string[];
  bullets: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogArticleData {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  sections: ContentSection[];
  sources: string[];
  faqs: FaqItem[];
}

export interface ConditionDetailData {
  slug: string;
  title: string;
  heading: string;
  description: string;
  paragraphs: string[];
}

export interface ProcedureDetailData {
  conditionSlug: string;
  slug: string;
  title: string;
  description: string;
  sections: ContentSection[];
}

export const BLOG_ARTICLES_MAP: Record<string, BlogArticleData> = {
  "do-gallstones-always-need-surgery": {
    "slug": "do-gallstones-always-need-surgery",
    "title": "Do Gallstones Always Need Surgery?",
    "description": "Many gallstones cause no symptoms and need no surgery. Which ones are watched and which need gallbladder removal. Warning signs to know.",
    "datePublished": "2026-12-24",
    "sections": [
      {
        "heading": "The Short Answer",
        "paragraphs": [
          "No. Many people carry stones in the gallbladder for years and never feel a thing. When a scan shows stones but there is no pain and the gallbladder looks normal, doctors usually advise watching rather than operating. The advice changes once stones start causing attacks of upper belly pain, or lead to infection, jaundice or pancreatitis. Then removing the gallbladder is usually suggested. A few special situations may also tip the balance, even without symptoms."
        ],
        "bullets": []
      },
      {
        "heading": "Stones Seen by Chance on a Scan",
        "paragraphs": [
          "Gallstones often turn up on an ultrasound done for something else, such as a routine health check or a scan for kidney or liver concerns. Doctors call these asymptomatic gallstones , meaning stones that cause no symptoms. They are very common. The NICE guideline estimates that approximately 15% of adults in England have gallstone disease (NICE CG188, 2014), and a review notes that stones are silent in up to 80% of cases (Ibrahim et al., Cleveland Clinic Journal of Medicine 2018).",
          "The bigger question for a patient is what happens next. The European liver society reports that silent stones turn into painful ones at roughly 0.7 to 2.5% per year , and that serious problems arise in only 0.1 to 0.3% per year among people without symptoms (EASL 2016). Put simply, most people with silent stones will go through many years without any trouble from them.",
          "For this reason, NICE advises reassuring people whose stones sit in a normal gallbladder and normal bile ducts, rather than advising an operation. Every operation carries its own risks, such as bleeding, infection or injury to the bile duct, and these are weighed against a small chance of future problems.",
          "Watching does not mean ignoring. It means knowing the symptoms that matter, keeping a copy of the scan report, and seeing a doctor again if pain or other changes appear. Your surgeon may also look at the size and number of stones and the wall of the gallbladder before giving advice."
        ],
        "bullets": []
      },
      {
        "heading": "When Pain Changes the Advice",
        "paragraphs": [
          "The picture shifts once stones begin to cause attacks. The typical attack is biliary colic : a steady, gripping pain in the upper middle or upper right part of the abdomen, often after a heavy or oily meal. It can spread to the right shoulder or back, may come with nausea or vomiting, and usually settles within a few hours. Some mistake it for acidity.",
          "Once the first attack has happened, further attacks are likely. In one study cited in a 2018 review, people who had already had gallstone pain faced a 69% chance of more pain within 2 years (Thistle et al. 1984, cited in Ibrahim et al. 2018). The same European guideline that found low risk in silent stones reports that complications occur at about 1 to 3% per year after the first colic episode (EASL 2016), several times higher than in people who have never had symptoms.",
          "This is why guidelines advise gallbladder removal for people whose stones are causing symptoms, not to everyone with stones. NICE recommends keyhole surgery for symptomatic gallbladder stones and suggests it can often be done as a day procedure when the person's health allows it (NICE CG188, 2014).",
          "If you have had such pain, note when it began, how long it lasted and whether fever or yellow eyes came with it. These details help a surgeon decide whether the pain is truly from the gallbladder or from another cause, such as an ulcer or a heart problem, which needs a different plan."
        ],
        "bullets": []
      },
      {
        "heading": "Complications That Make Surgery Likely",
        "paragraphs": [
          "A small number of people with stones develop complications, and these usually lead to advice for removal. The commonest is acute cholecystitis , an inflamed and often infected gallbladder. Pain lasts longer than a usual attack, often with fever and tenderness under the right ribs. For this, NICE advises early keyhole removal within 1 week of diagnosis (NICE CG188, 2014), rather than waiting for months.",
          "Stones can also slip out of the gallbladder into the main bile duct. The European guideline reports that duct stones are present in 3 to 16% of people with gallbladder stones, depending on age (EASL 2016). A stone blocking the duct can cause obstructive jaundice , with yellow eyes, dark urine and pale stools, and can lead to infection of the bile duct.",
          "Another serious complication is gallstone pancreatitis , where a small stone blocks the opening shared by the bile duct and the pancreas. In Western countries, gallstones are the leading cause of acute pancreatitis, behind up to 40% of cases (Kundumadam et al., Korean Journal of Internal Medicine 2021). Severe pancreatitis can need a hospital stay of many days.",
          "After any of these complications, the chance of another episode is high enough that surgeons generally recommend taking the gallbladder out once the person is stable. Duct stones may first need clearing with an endoscope, known as ERCP, or during the operation. Results vary from person to person, and your surgeon will explain the risks of both surgery and delay."
        ],
        "bullets": []
      },
      {
        "heading": "Silent Stones Where Removal May Still Be Advised",
        "paragraphs": [
          "Guidelines describe a few groups in whom removing the gallbladder may be discussed even when the stones cause no symptoms. These are individual decisions, not fixed rules.",
          "The first group involves gallbladder polyps , small growths on the inner wall. The European guideline states that removal should be done when polyps measure 1 cm or more (EASL 2016), because larger polyps carry a higher chance of turning cancerous. A calcified, shell-like gallbladder wall, called a porcelain gallbladder, may also lead to an operation. People with certain blood conditions, such as sickle cell disease or hereditary spherocytosis, may be advised removal during another planned abdominal operation.",
          "The second concern is cancer risk in India. Gallbladder cancer is much more common in the Gangetic plains of North India than in the South. India's medical research council notes that 69% to 100% of people with gallbladder cancer have stones , and that stones larger than 3 cm carry a relative risk of 9.2 to 10.1 (ICMR, Gallbladder Cancer Guidelines 2014). Yet the same document records a very low cancer rate in silent stones, 0.01 to 0.02% per year , and states that consensus does not favour surgery for all silent stones.",
          "So in India, a young person with a very large stone, or someone from a high-risk region, may be advised surgery after a detailed discussion, while most others are simply watched. Your surgeon will weigh your age, general health and scan findings."
        ],
        "bullets": []
      },
      {
        "heading": "Why Tablets and Diets Rarely Clear Stones",
        "paragraphs": [
          "Many patients ask whether medicines, home remedies or a special diet can melt stones and avoid surgery. The tablet most often discussed is ursodeoxycholic acid , a bile acid that can slowly soften small cholesterol stones in some people.",
          "The evidence is not encouraging. The European guideline reports that only 27% of strictly selected patients were fully rid of stones after this tablet (EASL 2016). It works mainly in small stones without calcium, in a gallbladder that still contracts well, and it needs months of daily use. Even after success, stones come back in 25 to 64% of people within 5 years (EASL 2016). For these reasons, the guideline does not recommend dissolving stones with tablets as a routine treatment.",
          "Diet has a role in general health but not in dissolving existing stones. The same guideline notes that fibre, calcium, fruit and vegetables may help lower the chance of stones forming, and that cutting total calories may be useful. No food, juice or herbal mix has been shown to dissolve gallstones that are already present. Rapid weight loss through crash diets can even raise the chance of new stones forming.",
          "Oily meals may set off pain in people with symptomatic stones, so many choose lighter food while waiting for a decision. This can reduce attacks, but it does not change the stones. If tablets are suggested to you, ask your doctor why, for how long, and how the stones will be checked."
        ],
        "bullets": []
      },
      {
        "heading": "Warning Signs That Need Urgent Review",
        "paragraphs": [
          "Whether you are watching silent stones or waiting for a planned operation, some symptoms should not wait for a routine visit. Seek medical review the same day if you notice any of these:",
          "Fever, jaundice and pain together can point to acute cholangitis , an infection of the bile duct. It is serious, with mortality ranging from 5% to 30% depending on severity and other illnesses (Hudgi et al., Cureus 2022, citing earlier studies). The same paper notes that the classic three signs appear together in only about 36% of cases , so even one or two of them deserve attention.",
          "Any of these signs means a doctor should assess you promptly, often with blood tests and an ultrasound, before deciding on treatment. Not every pain on the right side is from the gallbladder. Pain that begins near the navel and moves to the lower right side of the abdomen may be appendicitis, which is managed very differently, often with laparoscopic appendix removal .",
          "When stones have caused attacks or complications, your surgeon may discuss laparoscopic gallbladder removal as a planned procedure. The decision is shared, and outcomes and risks differ for each person."
        ],
        "bullets": [
          "Pain in the upper belly or under the right ribs that lasts much longer than your usual attacks",
          "Fever or shivering along with abdominal pain",
          "Yellow eyes or skin, dark urine or pale stools",
          "Severe upper belly pain going through to the back, with repeated vomiting",
          "Feeling faint, confused or very unwell"
        ]
      }
    ],
    "sources": [
      "1. Gallstone disease: diagnosis and management (CG188). National Institute for Health and Clinical Excellence (NICE), UK, 2014.",
      "2. EASL Clinical Practice Guidelines on the prevention, diagnosis and treatment of gallstones. European Association for the Study of the Liver, Journal of Hepatology, 2016.",
      "3. Ibrahim M, Sarvepalli S, Morris-Stiff G, et al. Gallstones: Watch and wait, or intervene? Cleveland Clinic Journal of Medicine, 2018.",
      "4. Unisa S, Jagannath P, Dhir V, et al. Population-based study to estimate prevalence and determine risk factors of gallbladder diseases in the rural Gangetic basin of North India. HPB (Oxford), 2011.",
      "5. Guidelines for Management of Gallbladder Cancer. Indian Council of Medical Research (ICMR), 2014.",
      "6. Kundumadam S, Fogel EL, Gromski MA. Gallstone pancreatitis: general clinical approach and the role of ERCP. Korean Journal of Internal Medicine, 2021.",
      "7. Hudgi A, Cartelle AL, Ahmed A, et al. Tokyo Guidelines (TG18) for Acute Cholangitis Provide Improved Specificity and Accuracy Compared to Fellow Assessment. Cureus, 2022."
    ],
    "faqs": [
      {
        "question": "Can gallstones go away on their own?",
        "answer": "Stones rarely vanish once formed. Very fine sludge sometimes clears after pregnancy or illness, but true stones usually stay. A repeat ultrasound is the only reliable way to know whether anything has changed."
      },
      {
        "question": "Is it safe to live with gallstones that cause no pain?",
        "answer": "For most people, yes. Silent stones in a normal gallbladder are commonly left alone, with a plan to see a doctor if symptoms appear. Your surgeon may suggest otherwise if scans show polyps, a thick wall or very large stones."
      },
      {
        "question": "Will removing the gallbladder affect my digestion?",
        "answer": "Most people eat normally afterwards because the liver keeps making bile. A few notice loose motions or bloating after fatty meals for some weeks. These usually settle, though experiences differ between individuals."
      },
      {
        "question": "Should I have surgery for stones found during pregnancy?",
        "answer": "Silent stones found in pregnancy are usually just observed. If painful attacks or infection occur, a surgeon and obstetrician decide together, and the second trimester is generally considered the safer window for an operation."
      },
      {
        "question": "How often should silent stones be rechecked?",
        "answer": "There is no fixed schedule for everyone. Many doctors repeat a scan only if new symptoms appear. People with polyps or a thickened gallbladder wall may be asked to return at set intervals."
      }
    ]
  },
  "is-every-breast-lump-serious": {
    "slug": "is-every-breast-lump-serious",
    "title": "Is Every Breast Lump Serious? What a Fibroadenoma Is",
    "description": "Many breast lumps are not cancer, and fibroadenoma is a common cause in younger women. How a lump is checked. Why every new lump needs a doctor.",
    "datePublished": "2026-12-24",
    "sections": [
      {
        "heading": "The Short Answer",
        "paragraphs": [
          "No. Most breast lumps turn out to be harmless. In Indian hospital studies, three out of four or more were benign. In women under 35, the usual reason is a fibroadenoma, a solid lump of gland and fibrous tissue that tends to move under the fingers. Fluid cysts, hormonal lumpiness and infection explain many others. Still, nobody can tell what a lump is just by feeling it. Each new lump, whatever your age, should be examined, scanned and sometimes sampled with a needle."
        ],
        "bullets": []
      },
      {
        "heading": "How often is a breast lump harmless?",
        "paragraphs": [
          "Finding a lump in the breast is frightening, and the first thought for many women is cancer. The numbers tell a calmer story. A Pune hospital reviewed 902 people with a palpable swelling, tested with fine needle aspiration cytology (FNAC) between 2002 and 2013. In that group, 773 lumps, or 85.69 per cent, were benign (Chandanwale 2014). A newer study from Secunderabad, Telangana, followed 100 women aged 15 and above with palpable lumps. There, 74 per cent of the lumps were benign and 26 per cent were malignant (More 2025). So most lumps tested in Indian hospitals are harmless, but a real share are cancer, which is why each one is checked. The two figures differ because the studies drew patients from different places and age groups. A hospital that sees more older women will find more cancers. Age matters a great deal here. In the Pune series, 44.11 per cent of the benign lumps were found in people aged 21 to 30. Cancers, on the other hand, clustered in the 40s and 50s. These are group results, not a forecast for any one woman. A lump in a 22-year-old is still examined properly, and a lump in a 55-year-old is not assumed to be serious before tests are done. The answer for each person comes from the checks, not from averages, and a doctor will explain what the results mean for that individual."
        ],
        "bullets": []
      },
      {
        "heading": "Common harmless causes of a breast lump",
        "paragraphs": [
          "The breast is made of glands, ducts, fat and supporting tissue, and each of these can form a lump that is not cancer. In the Pune series of 902 people, the most frequent finding was a fibroadenoma , seen in 389 patients, followed by fibrocystic change in 177 (Chandanwale 2014). Fibrocystic change means lumpy, sometimes tender breast tissue that often swells before a period and settles after it. Doctors see it as a normal variation driven by hormones rather than a disease. A breast cyst is a small sac filled with fluid. Breast Cancer Now states that cysts most often affect women aged 35 to 50 who still have periods (Breast Cancer Now 2024). They can feel smooth and may get bigger just before a period. When a cyst is large or sore, the fluid can be drawn off with a fine needle, and the lump usually goes away. Infection is another cause. Mastitis and breast abscess made up 7.76 per cent of lumps in the Pune study (Chandanwale 2014), and one in five of those mastitis cases was due to tuberculosis, which is still seen in India. Infection tends to cause redness, warmth, pain and sometimes fever, and is common during breastfeeding. Each of these causes is harmless in itself, yet any of them can feel like a cancer to touch, so only tests can tell them apart. Men can get breast lumps too, most often from gynaecomastia, which is enlargement of male breast tissue."
        ],
        "bullets": []
      },
      {
        "heading": "What a fibroadenoma is and how it behaves",
        "paragraphs": [
          "A fibroadenoma is a solid, non-cancerous growth made of gland tissue and the firm stromal tissue around it. It grows from a breast lobule and responds to female hormones. StatPearls, a medical reference on the US National Library of Medicine bookshelf, estimates that about 10 per cent of women worldwide have a fibroadenoma once in a lifetime (StatPearls 2025). It is most common in teenage girls and women in their 20s and 30s. Patient.info, a UK clinical reference, notes that new cases peak between the ages of 20 and 24. To touch, a fibroadenoma usually feels smooth, firm and rubbery, and it slides easily beneath the skin. Most measure about 1 to 3 cm, according to Breast Cancer Now. Their behaviour over time is mostly quiet. The breast unit at the Royal United Hospitals Bath, UK, reports that in the year after diagnosis about 50 per cent stay the same size, 25 per cent shrink and 25 per cent grow (RUH Bath NHS). Some disappear completely over a few years. A simple fibroadenoma does not turn into cancer and does not usually raise the risk of breast cancer. A complex type may raise that risk slightly. Many women simply keep a confirmed fibroadenoma under watch with periodic check-ups. Others choose fibroadenoma removal when the lump grows, is large or causes worry. That decision comes only after the diagnosis is certain, and it is made together with the surgeon."
        ],
        "bullets": []
      },
      {
        "heading": "Signs that make a lump more worrying",
        "paragraphs": [
          "Some features make doctors move faster. The UK's NICE guideline on suspected cancer (NG12), summarised by Macmillan Cancer Support, advises an urgent hospital appointment within two weeks for people aged 30 and over with an unexplained breast lump, with or without pain (NICE NG12 2015). It gives the same urgency for people aged 50 and over with changes in one nipple, such as discharge or the nipple pulling inwards, called nipple retraction . Skin changes at any age, and an unexplained lump in the armpit from age 30, also call for a quick referral. The NHS lists a few signs to watch for: dimpled skin, bloodstained discharge from the nipple, a nipple turning inwards, and any new swelling in the breast or armpit. Other worrying features include a lump that feels hard, has an irregular edge, is fixed to the skin or chest wall, or keeps growing over weeks. Age shapes the risk as well. In the Pune study, 31.93 per cent of cancers were in people aged 41 to 50 (Chandanwale 2014), and 28.57 per cent in those aged 51 to 60. None of these signs proves cancer, and a smooth, mobile lump does not rule it out, so the feel of a lump is never the final word. Pain is a poor guide too. Many cancers cause no pain at all, while cysts and infections often hurt. A lump that comes with fever and redness is more likely an infection, though it still needs a doctor's examination."
        ],
        "bullets": []
      },
      {
        "heading": "How a new lump is checked: triple assessment",
        "paragraphs": [
          "The standard way to check a breast lump has three parts, together called triple assessment . First, the doctor takes a history and examines both breasts and both armpits. Second comes imaging. Women under about 40 usually have an ultrasound, because younger breast tissue is dense and shows less clearly on a mammogram. Older women usually have a mammogram as well. Third, if needed, a sample of cells or tissue is taken with a fine needle (FNAC) or a slightly wider core needle, usually under local anaesthesia. The sample goes to a pathologist, who studies it under a microscope. Each part alone can miss things. The Secunderabad study found that clinical examination by itself detected 73.08 per cent of cancers, while the three steps together detected 100 per cent in that group (More 2025), with a specificity of 98.65 per cent. The strength of triple assessment comes from combining the three results, not from any single test. When all three agree that a lump is benign, the answer is reliable. When they disagree, the doctor usually advises more tests or removal of the lump to be sure. According to the NHS, these tests are often done in one visit, and results usually come within about two weeks. Women under 25 with a typical fibroadenoma on ultrasound are less likely to need a biopsy, as Breast Cancer Now notes. The exact plan depends on age and on what the scan shows."
        ],
        "bullets": []
      },
      {
        "heading": "Why every new lump still needs a doctor",
        "paragraphs": [
          "It is tempting to wait and see, especially for a young woman who has been told that lumps at her age are usually harmless. That reasoning has a gap. Breast cancer in India tends to appear at a younger age than in Western countries. At an Indian tertiary cancer centre, 1,445 of 8,634 breast cancers, or 16.7 per cent, were in women aged 40 or younger (Bajpai 2021). The same paper notes that such young-onset cancer makes up 2 to 6 per cent of cases in the West but 10 to 20 per cent in Asia. No age is too young for a new breast lump to be examined, and no lump should be judged by touch alone. Early checking helps in both directions. If the lump is benign, the worry ends sooner and the woman knows what changes to look out for. If it is cancer, finding it while small usually means more treatment options. A repeat visit also makes sense when a known lump changes. A fibroadenoma that suddenly grows, a cyst that comes back in a new place, or a lump that stays after a period has passed should all be seen again. Men who notice a breast lump should be checked too. Results vary between people, and every test and treatment carries some risk, which the doctor will discuss openly. The first step is simple: a clinical examination by a general surgeon or a family doctor, with any old scan reports taken along."
        ],
        "bullets": []
      }
    ],
    "sources": [
      "1. Chandanwale SS et al. Pattern of palpable breast lesions on fine needle aspiration: a retrospective analysis of 902 cases. Journal of Mid-Life Health, 2014.",
      "2. More RS, Dumbre S, Dikle AM. Efficacy of modified triple assessment in diagnosing breast lesions: a prospective observational study. Cureus, 2025.",
      "3. Bajpai J et al. Challenges and outcomes of young women with breast cancer at an Indian tertiary cancer centre. The Breast, 2021.",
      "4. Ajmal M, Khan M, Van Fossen K. Breast Fibroadenoma. StatPearls, NCBI Bookshelf, US National Library of Medicine, 2025.",
      "5. Breast Cancer Now. Fibroadenoma. Reviewed 2024.",
      "6. Breast Cancer Now. Breast cysts. Reviewed 2024.",
      "7. Royal United Hospitals Bath NHS Foundation Trust, Breast Unit. Fibroadenomas.",
      "8. NICE. Suspected cancer: recognition and referral (NG12), 2015, as summarised by Macmillan Cancer Support.",
      "9. NHS. Breast lump. Reviewed 2026.",
      "10. Patient.info. Benign breast disease. Updated 2022.",
      "---"
    ],
    "faqs": [
      {
        "question": "Can a fibroadenoma turn into breast cancer?",
        "answer": "A simple fibroadenoma is a benign growth and is very unlikely to become cancer. A complex type carries a slightly higher long-term risk, so doctors may suggest regular follow-up visits or removal after discussing the findings."
      },
      {
        "question": "Does a painful breast lump mean it is not cancer?",
        "answer": "Pain does not settle the question either way. Sore lumps are often cysts or infections, and cancers are frequently not tender, but some do hurt. Any new lump, tender or not, deserves an examination and a scan."
      },
      {
        "question": "Should I wait until after my period before seeing a doctor?",
        "answer": "Some hormone-related lumps soften once a period ends, so a doctor may examine again after the cycle. It is still wise to have the first check done promptly rather than waiting several months on your own."
      },
      {
        "question": "Can men get a breast lump?",
        "answer": "Yes. Men can develop lumps, most often from gynaecomastia. In the Pune study about 3 in 100 people with a lump were men. Breast cancer in men is uncommon but real, so a lump still needs checking."
      },
      {
        "question": "Is a breast lump during pregnancy or breastfeeding normal?",
        "answer": "Breast tissue changes a lot during pregnancy and feeding, and blocked ducts, milk cysts and mastitis are common reasons for lumps then. A lump that lingers, or arrives with fever, should be shown to a doctor without delay."
      }
    ]
  },
  "piles-fissure-or-fistula-how-to-tell-them-apart": {
    "slug": "piles-fissure-or-fistula-how-to-tell-them-apart",
    "title": "Piles, Fissure or Fistula: How Do You Tell Them Apart?",
    "description": "Pain, bleeding or discharge near the anus can be piles, a fissure or a fistula. How the three differ. Signs that need a surgeon soon.",
    "datePublished": "2026-12-24",
    "sections": [
      {
        "heading": "The Short Answer",
        "paragraphs": [
          "Piles are swollen blood vessel cushions that often bleed bright red but hurt little. A fissure is a small tear in the anal skin that causes sharp, cutting pain while passing stool and for some time after. A fistula is a narrow tunnel from inside the anus to the skin outside, which leaks pus or fluid and often follows an abscess. The pain pattern, the type of bleeding or leakage and a short examination usually tell them apart."
        ],
        "bullets": []
      },
      {
        "heading": "Three different problems in one small area",
        "paragraphs": [
          "The anal canal is a short passage, yet three common problems start there. Haemorrhoids , called piles, are cushions of small blood vessels that everyone has. They become a problem when they swell, slip down or bleed. A worldwide review pooled 19 Indian datasets and put the point prevalence of piles in India at 25.34% (Annals of Medicine 2025). That makes piles roughly a one-in-four problem.",
          "An anal fissure is different. It is a split or tear in the thin lining at the anal opening, usually after passing a hard stool or during a bout of diarrhoea. In a review of fissures, more than 75% occur at the back of the anus , in the midline (Clin Colon Rectal Surg 2016). A fissure that lasts for many weeks is called chronic and may form a small skin tag at its edge.",
          "An anal fistula is a small tunnel. It links a gland inside the anal canal to an opening on the skin near the anus. Most fistulas start as an abscess, a pocket of pus that bursts or is drained, leaving a track behind.",
          "In simple terms, piles are swollen vessels, a fissure is a tear and a fistula is a tunnel. This difference matters because each one behaves, feels and is managed in its own way. People often use the word \"piles\" for all three, which can delay the right advice."
        ],
        "bullets": []
      },
      {
        "heading": "How each one feels: the pain pattern",
        "paragraphs": [
          "Pain is often the clearest clue. With a fissure, the pain is sharp, tearing or like passing glass. It starts as the stool passes and can last for hours afterwards, because the anal sphincter muscle goes into spasm around the tear. In a large group of 876 fissure patients described in a 2016 review, 90.8% reported pain (Clin Colon Rectal Surg 2016). Many people then hold back stools, which makes the next one harder.",
          "Internal piles usually do not hurt much. They may cause a feeling of fullness, itching or a lump that comes out while straining and goes back in. The exception is a thrombosed external haemorrhoid , where a clot forms in a pile under the skin. This causes a sudden, tender, bluish lump at the anal edge. In this case, pain and swelling usually peak at about 48 hours (Clin Colon Rectal Surg 2016).",
          "Fistula pain feels different again. It is often a dull, throbbing ache near the anus that builds up when the outer opening blocks and pus collects. Pain tends to ease once the fluid drains out. In a study of 50 fistula patients at a hospital in Raipur, 66% had pain around the anus (Int Surg J 2018).",
          "Sharp pain with each stool points towards a fissure, while a throbbing ache that eases when pus drains points towards a fistula. Piles mostly cause discomfort rather than strong pain, unless a clot forms. Pain alone cannot confirm the diagnosis."
        ],
        "bullets": []
      },
      {
        "heading": "Blood, mucus or pus: what you may notice",
        "paragraphs": [
          "What you see on the toilet paper or in the pan also gives clues. Bleeding from internal piles is usually bright red. It may drip into the pan, streak the stool or show on the paper. It typically happens with passing stool and often comes without pain. Some people with larger piles also notice mucus on their underwear or a damp, itchy feeling.",
          "A fissure also causes bright red bleeding, but usually only a small streak on the paper or the stool, along with the sharp pain described above. In the 2016 fissure review, 71.4% of patients had bleeding (Clin Colon Rectal Surg 2016). Heavy bleeding is not typical of a fissure.",
          "A fistula is more about discharge than bleeding. People notice pus, blood-stained fluid or a watery leak from a small opening on the skin beside the anus. The leak may stain clothes and come and go over weeks or months. The external opening can look like a tiny pimple that keeps bursting. In the Raipur series, 74% of patients had discharge around the anus (Int Surg J 2018), and it was the commonest complaint.",
          "Bright red blood with little pain suggests piles, a streak of blood with sharp pain suggests a fissure, and a repeated leak of pus suggests a fistula. Dark blood, blood mixed through the stool or black stools are different signs. These point to bleeding higher in the bowel and need a doctor to check them soon."
        ],
        "bullets": []
      },
      {
        "heading": "Who tends to get each one",
        "paragraphs": [
          "All three can affect men and women at almost any age, but each has its usual pattern. Haemorrhoids become more common through adult life. A 2016 review notes that both men and women report a peak from age 45 to 65 years (Clin Colon Rectal Surg 2016). Long-term constipation, straining, a low-fibre diet and long hours on the toilet add to the risk. The worldwide review also found that pregnancy and constipation each roughly doubled the risk of piles, and many women first notice piles in late pregnancy.",
          "A fissure tends to strike younger adults. In the 2016 fissure review, fissures were seen equally often in men and women, with a mean age of onset of 39.9 years (Clin Colon Rectal Surg 2016). Hard stools and constipation are the usual triggers, but a spell of diarrhoea can cause one too. Fissures can also follow childbirth, and those at the front of the anus are more often seen in women.",
          "A fistula is much more common in men. A review of anorectal abscess, the usual starting point of a fistula, gives a male-to-female ratio of 2 to 3:1 , with most patients in their thirties (Clin Colon Rectal Surg 2023). In the Raipur series, 82% of fistula patients were men.",
          "Age, sex and bowel habits give useful hints, but none of them proves which problem you have. People with diabetes, Crohn's disease or a past abscess deserve extra attention when anal symptoms appear."
        ],
        "bullets": []
      },
      {
        "heading": "Warning signs that need a surgeon soon",
        "paragraphs": [
          "Most anal problems are not emergencies, but some signs should not wait. Any rectal bleeding after age 50 needs checking, even if you are sure it is piles. UK cancer referral guidance advises a stool blood test for unexplained rectal bleeding at age 50 and over (NICE NG12, updated 2026), and for younger adults when bleeding comes with tummy pain or weight loss. A change in bowel habit at any age, an unexplained lump in the anus or an ulcer that does not heal also needs prompt review. These signs can rarely point to colorectal cancer or anal cancer.",
          "A painful, hot, swollen lump beside the anus with fever may be an anorectal abscess . This needs drainage without delay. Even after an abscess is drained well, there is a 30 to 50% chance of developing an anal fistula (Clin Colon Rectal Surg 2023), so follow-up matters.",
          "See a surgeon soon if you have bleeding over 50, a change in bowel habit, a lump or ulcer that will not settle, or fever with anal pain. A fissure that sits to the side of the anus, or several fissures at once, is unusual. The American Society of Colon and Rectal Surgeons guideline summary notes such fissures may suggest Crohn's disease, HIV, syphilis or tuberculosis (AFP 2024). Heavy bleeding with dizziness, inability to pass urine and a fistula that keeps coming back are also reasons to be seen early."
        ],
        "bullets": []
      },
      {
        "heading": "How a surgeon examines and confirms which one it is",
        "paragraphs": [
          "The surgeon first asks about your symptoms: when pain comes, what you see on the paper and how your bowels behave. Then comes a gentle examination, usually with you lying on your left side. In many people the answer is visible at once. For a fissure, a 2016 review states that inspection is the most important step , and the tear can often be seen just by parting the skin gently (Clin Colon Rectal Surg 2016). If a fissure is very painful, the internal check is often delayed until the pain settles.",
          "For piles, a digital rectal examination is followed by a look through a short tube called a proctoscope, which shows the swollen cushions and how far they come down. The same review advises a colonoscopy for anyone over 50 without a recent one, and for younger people with risk factors.",
          "For a fistula, the surgeon looks for the outer opening and may feel a cord-like track under the skin. When the tunnel is complex or keeps returning, an MRI scan maps its path. In a 2019 study of 367 patients, MRI found the internal opening with 99% sensitivity (Sci Rep 2019). Endoanal ultrasound is another option at some centres.",
          "Once the diagnosis is clear, the choices differ for each condition. You can read about laser piles treatment , anal fissure treatment and anal fistula surgery . Results vary between people, and every procedure has some risks."
        ],
        "bullets": []
      }
    ],
    "sources": [
      "1. Esmaeilnia Shirvani A, Pakdaman K, et al. Worldwide prevalence of haemorrhoids: a systematic review and meta-analysis. Annals of Medicine, 2025.",
      "2. Beaty JS, Shashidharan M. Anal Fissure. Clinics in Colon and Rectal Surgery, 2016.",
      "3. Review of Hemorrhoid Disease: Presentation and Management. Clinics in Colon and Rectal Surgery, 2016.",
      "4. Yadu S, et al. Clinical presentation and outcome of fistula in ano cases. International Surgery Journal, 2018.",
      "5. Anorectal Abscess. Clinics in Colon and Rectal Surgery, 2023.",
      "6. Suspected cancer: recognition and referral (NG12). NICE guideline, United Kingdom, 2015, updated 2026.",
      "7. Management of Anal Fissures: Guidelines From the American Society of Colon and Rectal Surgeons. American Family Physician, 2024.",
      "8. Vo D, Phan C, Nguyen L, et al. The role of magnetic resonance imaging in the preoperative evaluation of anal fistulas. Scientific Reports, 2019."
    ],
    "faqs": [
      {
        "question": "Can I have piles and a fissure at the same time?",
        "answer": "Yes. Both often appear together because hard stools and straining trigger them. A long-standing fissure can also leave a skin flap resembling a pile, so an examination is needed to sort out which is which."
      },
      {
        "question": "Is a fistula the same as an abscess?",
        "answer": "No. An abscess is a fresh collection of pus that causes swelling and fever. A fistula is the tunnel that may remain after an abscess bursts or is drained, and it tends to leak fluid on and off."
      },
      {
        "question": "Will a fissure heal by itself?",
        "answer": "Many new fissures settle within a few weeks once stools become soft and straining stops. A tear that lingers for months, or keeps reopening, is less likely to heal without a doctor's input."
      },
      {
        "question": "Can piles turn into a fistula or cancer?",
        "answer": "Piles do not turn into a fistula, and they do not turn into cancer. However, bowel cancer can also bleed, so new bleeding, especially after 50, should be checked rather than assumed to be piles."
      },
      {
        "question": "Do I need to fast or prepare before the anal examination?",
        "answer": "Usually not for a first clinic visit. Dr. P.K. Asokan may examine you on the same day. If a colonoscopy or MRI is advised, you will get separate instructions about diet and bowel preparation."
      }
    ]
  },
  "what-decides-the-cost-of-laser-piles-surgery-in-chennai": {
    "slug": "what-decides-the-cost-of-laser-piles-surgery-in-chennai",
    "title": "What Decides the Cost of Laser Piles Surgery in Chennai?",
    "description": "Laser piles surgery cost in Chennai depends on the grade of piles, tests, hospital stay and insurance. Questions to ask before you book.",
    "datePublished": "2026-12-24",
    "sections": [
      {
        "heading": "The Short Answer",
        "paragraphs": [
          "The cost of laser piles surgery in Chennai is not one fixed figure. It changes with the grade and type of your piles, which decides how much work the surgeon must do. Tests before the procedure, the kind of anaesthesia, and whether you leave hospital on the day or stay overnight also play a part. The laser fibre and other single-use items add to it. Your health insurance policy decides how much you pay yourself. Ask for a written estimate after your examination."
        ],
        "bullets": []
      },
      {
        "heading": "How the grade of your piles shapes the procedure",
        "paragraphs": [
          "Doctors sort internal haemorrhoids into four grades. Grade I piles bleed but stay inside. Grade II piles come out during stools and slip back by themselves. Grade III piles need a push to go back, and grade IV piles stay outside. External piles lie under the skin near the anus and behave differently. The grade decides which procedure suits you, and the procedure is the biggest single factor in the final amount. Early piles often settle with fibre, water and medicines, and some need only a quick clinic procedure such as banding. A 2025 international expert panel agreed that grade II and III piles are the standard reason to choose laser on its own, with 89.71% of the panel in agreement (LHP Recommendations 2025). The same panel was less sure about grade IV piles. These may need laser combined with stitching methods, or a traditional operation. The report quotes one study in which piles came back in 50% of 12 people with grade IV piles, against 17.6% of 91 people with grade II or III (LHP Recommendations 2025). So larger piles can mean a longer procedure, more than one method, and a higher chance of further treatment later. Loose skin tags or a clot in an external pile may need separate handling in the same sitting. You can read how the procedure itself works on our laser piles treatment page."
        ],
        "bullets": []
      },
      {
        "heading": "Tests that may be needed before the procedure",
        "paragraphs": [
          "Before any procedure for piles, the surgeon examines the anal area and usually looks inside with a short tube called a proctoscope . This check is often done in the clinic. Bleeding from the back passage is not always from piles. A small tear in the lining, called a fissure, or an infected tunnel, called a fistula, can give similar symptoms and needs different treatment, such as anal fissure treatment . The tests you need depend on your age, your symptoms and your general health, and each added test changes the overall bill. Older adults, people with a family history of bowel cancer, and people with a change in bowel habit or weight loss may be advised a colonoscopy to look at the whole large bowel. A Dutch hospital review of 1,910 people with haemorrhoids who had a bowel scope over 17 years found that 54.9% had another finding as well (BMC Gastroenterology 2010). The authors noted that these extra findings were more common in older patients. Blood tests such as haemoglobin, blood sugar and clotting are often done before anaesthesia. People with heart disease may need an ECG, and some may need a physician's opinion before the procedure. Not everyone needs every test. Ask which tests are needed for you and why, and whether recent reports from another lab or hospital can be accepted."
        ],
        "bullets": []
      },
      {
        "heading": "Anaesthesia and going home the same day",
        "paragraphs": [
          "Laser procedures for piles can be done under different kinds of anaesthesia. The same 2025 panel also accepted that laser haemorrhoidoplasty can be done under local, regional or general anaesthesia (LHP Recommendations 2025). Local anaesthesia numbs only the area. Spinal anaesthesia numbs the lower half of the body, while general anaesthesia puts you to sleep. The type of anaesthesia and the length of your stay are two of the main things that change the final amount. The anaesthetist's time, the recovery room and any overnight bed all add to it. An NHS hospital leaflet from England says the procedure usually takes around 30 minutes (East and North Herts NHS 2025), and that most people go home the same day. In a study of 100 people treated with a laser method, led from a Mumbai hospital, 96% were discharged six to eight hours after the procedure (Cureus 2021). Four people in that study stayed overnight for observation after stitches were needed to stop bleeding. Other reasons to stay longer include trouble passing urine after spinal anaesthesia, illnesses such as diabetes or heart disease, or living far from the hospital. Your surgeon and anaesthetist will decide what is safe for you. Ask in advance whether a same-day discharge is planned, and how the estimate changes if you need to stay the night."
        ],
        "bullets": []
      },
      {
        "heading": "The laser method and single-use items",
        "paragraphs": [
          "In laser haemorrhoidoplasty, the surgeon passes a thin laser fibre into each pile and gives short bursts of energy. The heat shrinks the pile from inside over the following weeks. Some surgeons use a different laser method that targets the small arteries feeding the piles. Part of what you pay covers the use of the laser machine and the single-use fibre and other items that cannot be reused. These include the fibre, sterile instruments, dressings and medicines given during and after the procedure. The number of piles treated and the time taken also vary from person to person. The 2025 expert panel agreed that both 980 nm and 1470 nm lasers can be used safely, with 97.06% agreement on this point (LHP Recommendations 2025). It also advised that the energy given to one pile should not go above 350 joules (LHP Recommendations 2025). In the 2021 Mumbai-led study, the procedure took a median of 19 minutes (Cureus 2021). Hospitals use different machines and fibre types, which is one reason estimates differ between centres. A cheaper or dearer option is not automatically worse or better. What matters more is that the method suits your grade of piles and that the surgeon uses it regularly. Ask which laser and which technique will be used, and whether the estimate includes the fibre, medicines and all other consumables."
        ],
        "bullets": []
      },
      {
        "heading": "How health insurance in India treats short-stay procedures",
        "paragraphs": [
          "Many health insurance policies in India cover procedures that need less than 24 hours in hospital. Policies usually list these under a separate heading for short-stay treatment. Whether your policy pays for laser treatment of piles, and how much it pays, depends on the wording of your own policy. Read the schedule and the list of covered procedures before you fix a date. Look for a waiting period for piles or other anal conditions, a limit on room rent, a co-payment, or a fixed upper limit for this illness. Check whether the hospital is in your insurer's network, so that a cashless claim is possible. The Insurance Regulatory and Development Authority of India (IRDAI) issued a Master Circular on health insurance on 29 May 2024. It says insurers must decide on a cashless request within one hour and give final discharge approval within three hours (IRDAI Master Circular 2024). The same circular asks insurers to work towards fully cashless claim settlement. In practice, the hospital's insurance desk sends your papers to the insurer or its third-party administrator. Keep your policy card, photo identity proof and all reports ready. If your claim is partly approved, you pay the difference yourself. If you have no insurance, or the policy does not cover this procedure, ask for an itemised estimate so you can see each part of the bill."
        ],
        "bullets": []
      },
      {
        "heading": "Questions to ask before you book",
        "paragraphs": [
          "A clear conversation before the procedure helps you understand the estimate and avoid surprises. Write down your questions and take them to your appointment. Ask what the estimate includes and what it leaves out, in writing. Useful questions include the following. What grade are my piles, and is laser the right choice for that grade? Which tests do I need, and are they part of the estimate? What type of anaesthesia will be used? Is a same-day discharge planned? Are the laser fibre, medicines and follow-up visits included? What happens if I need extra treatment on the day, such as stitches or an overnight stay? Results vary and every procedure has risks, so also ask how often piles return. One trial quoted in the 2025 expert report found that piles came back in 6.7% of people after laser and 10% after standard surgery at 12 months (LHP Recommendations 2025). Ask what further treatment would involve if your piles return. If the examination finds an anal fistula as well, ask whether it will be treated at the same sitting or later, since anal fistula surgery is a separate procedure with its own recovery. Ask how soon you can return to work, when your follow-up visit is, and whom to contact if you have bleeding, fever or severe pain at home."
        ],
        "bullets": []
      }
    ],
    "sources": [
      "1. LHP Recommendation Development Group (Ambe PC, et al.). The LHP recommendations: clinical practice recommendations on laser hemorrhoidoplasty for symptomatic hemorrhoids. Techniques in Coloproctology, 2025.",
      "2. Harvitkar RU, Gattupalli GB, Bylapudi SK. The Laser Therapy for Hemorrhoidal Disease: A Prospective Study. Cureus, 2021.",
      "3. East and North Hertfordshire NHS Trust. Laser treatment for haemorrhoids, patient leaflet, version 1, 2025.",
      "4. Koning MV, Loffeld RJ. A survey of abnormalities in the colon and rectum in patients with haemorrhoids. BMC Gastroenterology, 2010.",
      "5. Insurance Regulatory and Development Authority of India. Master Circular on Health Insurance Business (IRDAI/HLT/CIR/PRO/84/5/2024), 29 May 2024."
    ],
    "faqs": [
      {
        "question": "Does health insurance in India pay for laser piles treatment?",
        "answer": "Many policies do, but it depends on your plan. Check for waiting periods, room rent limits, co-payment and any upper limit for piles. Your insurer or the hospital insurance desk can confirm before the date is fixed."
      },
      {
        "question": "Will I have to stay in hospital overnight?",
        "answer": "Most people with uncomplicated piles go home on the day of the procedure. An overnight stay may be advised if there is bleeding, trouble passing urine, other health problems or a long journey home."
      },
      {
        "question": "Can laser be used for grade IV piles?",
        "answer": "Sometimes, usually alongside another technique. Very large piles that stay outside often respond less well to laser alone. Your surgeon may suggest a combined approach or a traditional operation after examining you."
      },
      {
        "question": "Why do estimates for the same procedure differ between hospitals?",
        "answer": "Hospitals differ in the laser machine used, room charges, anaesthesia arrangements and what they include in a package. Comparing itemised estimates helps you see which parts differ and why."
      },
      {
        "question": "Is laser treatment for piles a one-time fix?",
        "answer": "No procedure for piles is certain to last forever. Piles can return, especially with ongoing constipation or straining. A high-fibre diet, enough water and not straining on the toilet help lower that chance."
      }
    ]
  },
  "what-happens-if-a-hernia-is-not-treated": {
    "slug": "what-happens-if-a-hernia-is-not-treated",
    "title": "What Happens If a Hernia Is Not Treated?",
    "description": "A hernia does not close on its own and can grow over time. What happens when it is left alone. When to wait and which signs are an emergency.",
    "datePublished": "2026-12-24",
    "sections": [
      {
        "heading": "The Short Answer",
        "paragraphs": [
          "In an adult, a hernia stays. The gap in the muscle wall does not heal over, and the bulge often gets bigger or more uncomfortable with time. Many small groin hernias in men cause few problems for years, so some people safely wait under a surgeon's watch. A small number become trapped and lose their blood supply, which needs an operation within hours. Sudden severe pain, a hard lump that will not slip back, vomiting or a swollen belly mean going to an emergency department at once."
        ],
        "bullets": []
      },
      {
        "heading": "Why a hernia does not close by itself",
        "paragraphs": [
          "A hernia is a gap or weak patch in the layer of muscle and tough tissue that holds the abdomen in. Fat, or a loop of bowel, pushes out through that gap and forms a soft swelling under the skin. The muscle edges around the opening do not grow back together, because every cough, strain and lift keeps pressing on the weak spot from inside. In adults, the opening stays open, so the swelling does not go away on its own.",
          "Babies are different. A navel hernia, called an umbilical hernia , is seen in 10% to 15% of infants and often closes on its own by about age 2 (StatPearls 2026). That happens because the ring at a baby's navel is still developing. Once the body has finished growing, no such natural closing takes place, and the gap is there for life unless it is repaired.",
          "The swelling may seem to vanish when you lie down. That only means the contents have slipped back inside for a while. The gap is still there, and the lump returns when you stand, cough or lift. Belts and trusses press on the area but do not mend it.",
          "Navel hernias are common in women after pregnancy, when the stomach muscles have been stretched. If loose, overhanging skin is also a concern, a hernia at the navel can sometimes be repaired through the same cut during tummy tuck surgery , after a proper examination and a talk about the added risks."
        ],
        "bullets": []
      },
      {
        "heading": "How a hernia changes over months and years",
        "paragraphs": [
          "Most hernias change slowly. Some stay the same size for a long time, while others widen as more tissue pushes through. A lump that was easy to push back at first may start to need more effort, and some begin to ache after a long day on your feet. Heavy lifting, a long-standing cough, constipation and extra body weight add strain and can speed this up.",
          "Symptoms tend to build up rather than settle. In a long-term follow-up of North American men with few symptoms who first chose not to have an operation, the estimated share who went on to have repair was 68% at 10 years (HerniaSurge 2018). In the original trial, growing pain was the most common reason people changed their minds (JAMA 2006). For many people, the real question is not whether the hernia will need repair, but when.",
          "An inguinal hernia in the groin can, over years, extend down into the scrotum in men and become harder to push back. A hernia through an old surgical scar often widens as the scar tissue stretches. A larger defect may need a bigger operation and a longer recovery, which is one reason timing deserves thought.",
          "Keeping a simple record helps. Note the size, any ache, and how easily the lump slips back in. A photo every few months, taken standing in the same light, gives your surgeon a clear picture of how quickly things are moving."
        ],
        "bullets": []
      },
      {
        "heading": "Watchful waiting: who it may suit",
        "paragraphs": [
          "Watchful waiting means not operating now, but seeing the surgeon at set intervals and reporting any change. It is a planned decision, not ignoring the problem.",
          "The strongest evidence comes from a trial at 5 North American centres that followed 720 men whose groin hernias caused little or no discomfort, enrolled between 1999 and 2004. Within 2 years, 23% of men in the waiting group went on to have an operation (JAMA 2006), mostly because pain increased. Serious trouble was rare: sudden trapping occurred at 1.8 per 1,000 patient-years. Reviewing this evidence, the international HerniaSurge guideline put the rate of a hernia accident across the whole group at about 0.2 per 100 person-years (HerniaSurge 2018).",
          "Waiting is a reasonable choice for a man with a small groin hernia that causes few symptoms, provided he knows the danger signs.",
          "It suits people less well when the hernia is painful, growing, hard to push back, or sits just below the groin crease. The guideline lists female sex and femoral hernias among the factors linked with a higher chance of trapping, so women with a groin bulge are usually advised repair rather than a long wait. People whose general health makes an operation riskier may also choose to wait, after a full discussion.",
          "Waiting still needs a plan. That means a follow-up date, a clear list of which changes to report, and coming back early if anything feels different. How a hernia behaves varies from person to person."
        ],
        "bullets": []
      },
      {
        "heading": "Trapped and strangulated hernias: how often they happen",
        "paragraphs": [
          "Two complications worry surgeons most. A hernia is incarcerated when the bulge gets stuck outside and cannot be pushed back. It becomes strangulated when the trapped tissue is squeezed so tightly that its blood supply is cut off. Bowel without blood begins to die within hours.",
          "How often this happens depends a great deal on the type. A study of 476 groin hernias seen at one hospital between 1987 and 1989 found the cumulative chance of strangulation for inguinal hernias was 2.8% at 3 months and 4.5% at 2 years (Br J Surg 1991). For femoral hernias , which appear just below the groin crease, it was far higher: 22% at 3 months and 45% at 21 months. In both types, the risk climbed fastest in the first 3 months after the lump appeared.",
          "A recently appeared hernia, or a femoral one, calls for an early surgical opinion rather than a long wait.",
          "When strangulation does occur, part of the bowel may have to be removed. A 2023 study of 6,165 emergency groin hernia admissions across nine hospital trusts in northern England found bowel removal was needed in 14.7% of femoral and 3.5% of inguinal cases, and the overall death rate within 30 days was 3.1 per cent (BJS Open 2023). Deaths were about three times more frequent with femoral hernias.",
          "These are averages from large groups of people, many of them elderly. Any one person's risk depends on age, general health, the hernia type and how quickly treatment starts."
        ],
        "bullets": []
      },
      {
        "heading": "Warning signs that need emergency treatment",
        "paragraphs": [
          "Some changes cannot wait for a clinic appointment. Go to the nearest emergency department straight away if you notice:",
          "These point to a trapped or strangulated hernia , where the bowel may be blocked or losing its blood supply. Do not try to force a hard, painful lump back in at home.",
          "Time matters: the longer a strangulated hernia goes untreated, the higher the chance of losing bowel. The World Society of Emergency Surgery guidelines note that symptoms lasting longer than 8 hours were linked with more complications in one analysis, and that treatment delayed beyond 24 hours was tied to higher death rates (WSES 2017). In one series of 182 people with trapped groin hernias that the guidelines cite, 15.4% needed part of the bowel removed.",
          "Delay is common in India too. In a 2024 study of 50 people treated for obstructed inguinal hernia at a teaching hospital in Surat, Gujarat, 46% reached hospital within 24 hours, while about 8% took more than 3 days (Int Surg J 2024). Distance, cost and hoping the pain will settle all slow people down. It is always safer to be checked and sent home than to arrive late."
        ],
        "bullets": [
          "sudden, severe pain at the hernia",
          "a lump that has turned hard and tender, or will not go back in",
          "skin over the lump turning red, purple or dark",
          "feeling sick or vomiting",
          "a swollen, tight belly, or no stools or wind passing",
          "fever or a racing heartbeat"
        ]
      },
      {
        "heading": "When to see a surgeon and what the visit involves",
        "paragraphs": [
          "Book a routine visit with a general surgeon if you notice a new lump in the groin, at the navel or near an old scar, even if it does not hurt. Come sooner if it is growing, aching or getting harder to push back. Women with any groin bulge, and anyone with a lump just below the groin crease, should be seen early.",
          "The visit is simple. The surgeon asks when the swelling started, what makes it worse, and about cough, constipation, passing urine, weight and past operations. They then examine you lying down and standing, and may ask you to cough while feeling the area. An ultrasound scan is sometimes requested when the diagnosis is unclear. You leave with a plan: watch and review at set dates, or arrange an operation. If repair is advised, the details of hernia repair surgery , its recovery and its risks are explained separately.",
          "Planning ahead makes a real difference. In the HerniaSurge guideline, death after planned repair was 0.2% to 0.5%, against 4% to 5.5% after emergency repair (HerniaSurge 2018). Complications followed 8% of planned repairs and 32% of emergency ones. A hernia treated on a planned date is usually far safer than one treated in an emergency.",
          "Every operation carries some risk, and outcomes differ between people. A good first visit gives you time to ask questions, understand the options, and decide at your own pace while the hernia is still soft and easy to manage."
        ],
        "bullets": []
      }
    ],
    "sources": [
      "1. International guidelines for groin hernia management. HerniaSurge Group, Hernia, 2018.",
      "2. Watchful waiting vs repair of inguinal hernia in minimally symptomatic men: a randomized clinical trial. JAMA, 2006.",
      "3. Risk of strangulation in groin hernias. British Journal of Surgery, 1991.",
      "4. 2017 update of the WSES guidelines for emergency repair of complicated abdominal wall hernias. World Journal of Emergency Surgery, 2017.",
      "5. Demographics, diagnostics, treatment, and outcomes of patients presenting with acute groin hernia: 15-year multicentre retrospective cohort study. BJS Open, 2023.",
      "6. An observational study of clinical presentation and emergency surgical management of obstructed inguinal hernia repair. International Surgery Journal, 2024.",
      "7. Umbilical Hernia. StatPearls, NCBI Bookshelf, 2026."
    ],
    "faqs": [
      {
        "question": "Can a hernia go away with exercise or yoga?",
        "answer": "No. Exercise can strengthen the muscles nearby, but it cannot close the opening. Heavy weights and straining moves may enlarge the bulge, so ask a surgeon which activities are safe for you."
      },
      {
        "question": "Is a hernia belt a safe alternative to surgery?",
        "answer": "A belt may make a soft hernia more comfortable for some people. It does not repair the opening, can rub the skin, and should never be used on a lump that has become stuck."
      },
      {
        "question": "Can I travel or keep working with an untreated hernia?",
        "answer": "Most people with a small, soft hernia can travel and work as usual. Limit heavy lifting where possible, and know where the nearest hospital is in case sudden pain or vomiting starts."
      },
      {
        "question": "Is a hernia that does not hurt dangerous?",
        "answer": "Usually not in the short term. A groin hernia without pain in a man is often watched safely. Femoral hernias and newly appeared ones carry more risk of getting stuck, so every new lump needs an examination."
      },
      {
        "question": "Can a child's navel hernia be left alone?",
        "answer": "Often yes. Many navel hernias in infants close as the child grows. A child's doctor checks it over time and advises surgery only if it stays open, is large, or causes trouble."
      }
    ]
  }
};

export const CONDITION_DETAILS_MAP: Record<string, ConditionDetailData> = {
  "anal-fissure": {
    "slug": "anal-fissure",
    "title": "Anal Fissure | Dr. P.K. Asokan",
    "heading": "Anal Fissure",
    "description": "Anal fissure explained for patients in Chennai: what this small anal tear is and why it lasts. Who tends to get one and when.",
    "paragraphs": [
      "An anal fissure is a small tear or split in the thin lining of the anal canal, the short passage at the very end of the bowel. Most tears sit in the back midline. A fissure is called acute when it has been present for less than six weeks and chronic when it lasts longer. Long-standing tears often carry a small skin tag at their outer end, called a sentinel pile, and the ring of muscle beneath tends to stay tight, which slows blood flow to the torn area. Fissures are most common between the twenties and forties and affect men and women in roughly equal numbers. A large health-plan study in New Mexico, USA, recorded about 1.1 new cases per 1,000 person-years between 2005 and 2011 (BMC Gastroenterology 2014). Hard or bulky stools, straining, long-standing diarrhoea and childbirth are known triggers. A tear that sits away from the midline can point to another bowel condition."
    ]
  },
  "anal-fistula": {
    "slug": "anal-fistula",
    "title": "Anal Fistula | Dr. P.K. Asokan",
    "heading": "Anal Fistula",
    "description": "Anal fistula explained for patients in Chennai: what this tunnel near the anus is and how it forms. Why it often follows an abscess.",
    "paragraphs": [
      "An anal fistula, also called fistula-in-ano, is a small tunnel that links the inside of the anal canal with the skin near the anus. Most anal fistulas start in the tiny glands that lie between the layers of the anal sphincter muscle. When one of these glands becomes blocked and infected, pus collects and forms an abscess. After the abscess bursts or is opened, a track may remain and keep leaking. This is called a cryptoglandular fistula. Fistulas are grouped by how they run in relation to the sphincter muscles, for example intersphincteric or transsphincteric, and as simple or complex. The type matters because the sphincter controls bowel continence. In a 2023 Danish study of 475 adults treated for an anal abscess, 164 people (34.5%) later developed a fistula (Int J Colorectal Dis 2023). Fistulas are seen more often in men and in working-age adults. Crohn's disease, tuberculosis and previous anal surgery are less common causes."
    ]
  },
  "appendicitis": {
    "slug": "appendicitis",
    "title": "Appendicitis | Dr. P.K. Asokan",
    "heading": "Appendicitis",
    "description": "Appendicitis explained for patients in Chennai: what the appendix is and why it becomes inflamed. How often appendicitis happens.",
    "paragraphs": [
      "The appendix is a narrow, finger-shaped pouch, a few centimetres long, attached to the beginning of the large intestine in the lower right part of the abdomen. Appendicitis means inflammation of this pouch. It often starts when the opening of the appendix becomes blocked, for example by a small lump of hardened stool called an appendicolith, by swollen lymph tissue or, rarely, by a growth. Bacteria then multiply inside, pressure builds and the wall swells. If the process continues, the wall can weaken, die and burst, letting infection spill into the abdomen. Appendicitis can happen at any age, but it is seen most often in teenagers and young adults, and a little more often in males than females. It is one of the commonest causes of sudden abdominal pain that needs hospital assessment. The 2020 WSES Jerusalem guidelines estimate a lifetime risk of appendicitis of 9% in the USA, 8% in Europe and 2% in Africa (WSES 2020)."
    ]
  },
  "diabetic-foot-ulcer": {
    "slug": "diabetic-foot-ulcer",
    "title": "Diabetic Foot Ulcer | Dr. P.K. Asokan",
    "heading": "Diabetic Foot Ulcer",
    "description": "Diabetic foot ulcer explained for patients in Chennai: why foot wounds form in diabetes. Who is at risk and how common foot ulcers are.",
    "paragraphs": [
      "A diabetic foot ulcer is an open wound on the foot of a person with diabetes, where the skin has broken down and does not heal in the usual way. It forms most often on the sole, under the ball of the foot, on the toes or on the heel. Two long-term effects of diabetes lie behind most of these wounds. Nerve damage reduces feeling in the feet, so small injuries and pressure from walking or tight footwear go unnoticed. Narrowed leg arteries reduce blood flow, so the skin is fragile and repairs slowly. Foot deformities, calluses, a past ulcer, long duration of diabetes and kidney disease all add to the likelihood. A large 2022 review of global data found that about 6.3% of adults with diabetes have a foot ulcer at any one time, roughly 33 million people worldwide (McDermott et al. 2022). The IWGDF estimates that between 19% and 34% of people with diabetes develop one during their lifetime."
    ]
  },
  "fibroadenoma": {
    "slug": "fibroadenoma",
    "title": "Fibroadenoma | Dr. P.K. Asokan",
    "heading": "Fibroadenoma",
    "description": "Fibroadenoma explained for patients in Chennai: what this common non-cancerous breast lump is. Who gets it and how it changes over time.",
    "paragraphs": [
      "A fibroadenoma is a benign, non-cancerous growth in the breast. It is made of two kinds of tissue: the milk-producing glandular tissue and the firm fibrous tissue that supports it. It grows from a breast lobule and responds to female hormones, which explains why it is found mostly in young women. It often begins around puberty and is seen most in women in their 20s and 30s, although it can appear at any age, including after menopause. Men can develop one, but this is very rare. The Royal Women's Hospital in Melbourne states that up to one in six women (15 per cent) have a fibroadenoma at some time in their life (The Royal Women's Hospital). Most are between 1 and 3 cm across, and some women have more than one. Doctors describe simple, complex, juvenile and giant types, named by how the cells look under a microscope or by size. The size can change with the menstrual cycle, pregnancy and breastfeeding."
    ]
  },
  "gallstones": {
    "slug": "gallstones",
    "title": "Gallstones | Dr. P.K. Asokan",
    "heading": "Gallstones",
    "description": "Gallstones explained for patients in Chennai: what they are made of and who gets them. How common gallstones are in Indian adults.",
    "paragraphs": [
      "Gallstones are small, hard deposits that form inside the gallbladder, a pear-shaped pouch that sits under the liver on the right side of the abdomen. The gallbladder stores bile, a digestive juice made by the liver, and squeezes it into the small intestine after meals to help break down fat. When bile carries too much cholesterol or bilirubin, or the pouch does not empty well, tiny crystals clump together and slowly grow into stones. They can be as fine as sand or as large as a marble, and a person may have one stone or many. Gallstones are seen more often in women, in people over 40, in those with extra body weight and around pregnancy. A large village survey of adults over 30 in Uttar Pradesh and Bihar found stones in 4.15% of people scanned, with 5.59% of women and 1.99% of men affected (Unisa et al., HPB 2011). Many people never know they have them, and stones often turn up by chance on an ultrasound done for another reason."
    ]
  },
  "hernia": {
    "slug": "hernia",
    "title": "Hernia | Dr. P.K. Asokan",
    "heading": "Hernia",
    "description": "Hernia explained for patients in Chennai: what groin, navel and scar hernias are and why they form. How common hernias are in adults.",
    "paragraphs": [
      "A hernia is a bulge that forms when fat or a loop of bowel pushes through a weak spot in the muscle wall of the abdomen. The commonest type in adults is the inguinal hernia in the groin. Others include femoral hernias just below the groin crease, umbilical hernias at the navel, and incisional hernias through an old surgical scar. Hernias develop from a mix of inborn weakness and strain from heavy lifting, chronic cough, constipation, pregnancy or excess weight. Groin hernias are far more common in men: the international HerniaSurge guidelines put the lifetime risk at 27 to 43% in men and 3 to 6% in women (HerniaSurge 2018). In adults, the weak spot does not close by itself. Most hernias stay soft and can be pushed back, but a small number become stuck, which doctors call incarcerated, and the trapped tissue can lose its blood supply, called strangulation, which is an emergency."
    ]
  },
  "loose-abdominal-skin": {
    "slug": "loose-abdominal-skin",
    "title": "Loose Abdominal Skin | Dr. P.K. Asokan",
    "heading": "Loose Abdominal Skin",
    "description": "Loose abdominal skin explained for patients in Chennai: why skin and muscle stretch after pregnancy. How common muscle separation is.",
    "paragraphs": [
      "Loose abdominal skin is extra skin, often with a layer of fat beneath it, that folds or hangs over the lower abdomen after it has been stretched and has not shrunk back. Pregnancy, large weight loss and ageing are the usual reasons, because each one weakens the elastic recoil of the skin. In many women the two long muscles at the front of the abdomen also drift apart during pregnancy, a change called rectus diastasis. A Norwegian study that followed 300 first-time mothers found this muscle gap in 60.0% at six weeks after delivery and 32.6% at twelve months (Sperstad et al., BJSM 2016). Men can have the same problem, most often after major weight loss. Skin that has lost its elasticity does not tighten again with diet or exercise alone, although those still reduce the fat underneath. Loose skin is not a disease in itself, and many people live with it without any trouble."
    ]
  },
  "piles": {
    "slug": "piles",
    "title": "Piles (Haemorrhoids) | Dr. P.K. Asokan",
    "heading": "Piles (Haemorrhoids)",
    "description": "Piles (haemorrhoids) explained for patients in Chennai: what they are and how they are graded. How common piles are in India.",
    "paragraphs": [
      "Piles, or haemorrhoids, are swollen cushions of blood vessels in the lower rectum and anal canal. Everyone has these cushions. They help control the passage of stool and gas. Piles form when the cushions stretch, slip down or become congested. Doctors divide them into internal piles, which start above the dentate line inside the anal canal, and external piles, which lie under the skin around the anus. Internal piles are graded from I to IV by how far they come down. Grade I stays inside, while grade IV stays outside and cannot be pushed back. Piles are very common in adults in every region of the world. A 2025 worldwide review pooled 150 studies and estimated a point prevalence of 25.34% in India, from 19 Indian datasets (Annals of Medicine 2025). Long-term straining, constipation, pregnancy and long hours of sitting are linked with piles. Piles are not cancer and do not turn into cancer."
    ]
  },
  "torn-earlobe": {
    "slug": "torn-earlobe",
    "title": "Torn Earlobe | Dr. P.K. Asokan",
    "heading": "Torn Earlobe",
    "description": "Torn earlobe explained for patients in Chennai: how earrings and heavy jewellery split the earlobe. Who tends to get one and why.",
    "paragraphs": [
      "A torn earlobe is a split in the soft lower part of the ear, the lobule, that usually runs downwards from a piercing hole. The split may be partial, with a thin bridge of skin still holding the lobe together, or complete, so that the lobe hangs in two separate pieces. Most tears develop slowly as heavy earrings stretch the hole over months or years, while others follow a sudden pull on an earring or an injury. In a 2022 hospital record review from Abuja, Nigeria, covering 12 split earlobes, stud earrings causing pressure damage accounted for 8 (67%) (Abubakar and Okpechi, ECAJS 2022). In a 2020 series of 75 repaired earlobes from Thiruvananthapuram, every patient was a woman, which reflects who most often wears heavy ear ornaments. The earlobe contains no cartilage, and once the raw edges of a split have healed over with skin, they will not join again by themselves."
    ]
  }
};

export const PROCEDURE_DETAILS_MAP: Record<string, ProcedureDetailData> = {
  "anal-fissure/anal-fissure-treatment": {
    "conditionSlug": "anal-fissure",
    "slug": "anal-fissure-treatment",
    "title": "Anal Fissure Treatment in Chennai | Dr. P.K. Asokan",
    "description": "Anal fissure treatment in Chennai: when creams and diet come first, and when a minor procedure helps. Recovery time, risks and follow-up.",
    "sections": [
      {
        "heading": "What anal fissure treatment means in short",
        "paragraphs": [
          "Treating an anal fissure means helping a small tear at the anal opening heal and easing the muscle spasm that keeps it open. The first step is usually softer stools, more fibre and water, and warm sitz baths. If the tear stays, medicated ointments that relax the muscle are tried for several weeks. A minor operation or an injection is kept for tears that do not settle. Most fissures are treated without surgery, and an operation is considered only after medical treatment has been given a fair trial. In the American guideline summary, simple measures such as sitz baths and stool bulking agents resolved symptoms in nearly one-half of patients with acute anal fissures (ASCRS guideline, AFP 2024). Fissures that last beyond six weeks are labelled chronic and respond less readily, so the plan steps up in stages. Each stage is reviewed at a clinic visit, where the surgeon checks whether the tear is shrinking, whether pain has eased and whether anything else, such as piles or an infection, needs attention. Outcomes differ between people, and every option, including the simplest ointment, has possible side effects that are worth talking through before starting."
        ],
        "bullets": []
      },
      {
        "heading": "Which fissures need which level of treatment",
        "paragraphs": [
          "Almost everyone with a new, acute fissure starts with diet changes, stool softeners and warm baths. Ointments suit people whose tear has lasted several weeks, provided they can use them regularly and put up with side effects such as headache. A procedure is usually discussed when a chronic tear keeps returning or has not healed despite a full course of medical treatment. A review in American Family Physician noted that about 35% of chronic fissures eventually heal, at least temporarily, without intervention (Nelson, AFP 2016), which is one reason surgeons rarely rush to operate. Dividing part of the anal muscle is not the right first choice for everyone, especially people already at higher risk of bowel leakage. This group includes women who have had difficult vaginal deliveries, older adults with weak muscle tone, and people with earlier anal operations or ongoing loose motions. A fissure that sits away from the midline, or several fissures at once, may point to Crohn's disease, an infection or another condition, and these need tests before any procedure. Pregnant and breastfeeding women usually stay on gentle local measures. People taking blood thinners or living with heart conditions should mention them, since this affects the choice of ointment and of anaesthesia."
        ],
        "bullets": []
      },
      {
        "heading": "How relaxing the anal muscle lets the tear heal",
        "paragraphs": [
          "A fissure hurts every time stools pass, and the pain makes the internal anal sphincter go into spasm. This ring of muscle tightens, presses on small blood vessels and reduces blood flow to the torn lining, so the wound struggles to close. Every treatment, from ointment to surgery, works by lowering this muscle pressure so that blood can reach the wound. Soft, regular stools remove the repeated stretch that reopens the tear. Glyceryl trinitrate (GTN) ointment releases nitric oxide, which relaxes the muscle for a few hours after each application. Diltiazem and nifedipine creams, known as calcium channel blockers, relax it by a different route, often with fewer headaches. According to the same guideline summary, topical nitroglycerin leads to healing in roughly half of people with a chronic fissure (ASCRS guideline, AFP 2024), and the creams appear to work about as well. Botulinum toxin, injected into the muscle, blocks the nerve signal and gives a temporary chemical relaxation that wears off over the following months. A lateral internal sphincterotomy divides a small, measured part of the same muscle so that resting pressure falls in a lasting way. Because the operation changes the muscle itself, it heals more tears, but it also carries the small risk of reduced control discussed further down."
        ],
        "bullets": []
      },
      {
        "heading": "What happens during a fissure procedure",
        "paragraphs": [
          "A lateral internal sphincterotomy is a short, planned operation, usually done as a day procedure. The patient lies on the back or side, and the area is numbed with local anaesthesia, a spinal injection or a general anaesthetic. The surgeon makes a small cut beside the anus, away from the fissure, finds the lower edge of the internal sphincter and divides a measured strip of it, roughly matching the length of the tear. Either an open or a closed method may be used, and the skin is left open or closed with a stitch or two. A skin tag or hard edge at the fissure may be trimmed at the same sitting. Botulinum toxin, the other procedural option, is injected through a fine needle into the muscle without any cut. Many people go home the same day once they are steady and able to pass urine. The anaesthesia choice is a balance between comfort during the operation and a quicker, simpler discharge. In a randomised study at a secondary hospital in Oddanchatram, Tamil Nadu (2009 to 2010), 4 of 42 patients (9.5%) operated under local anaesthesia had severe pain during surgery, against none under spinal anaesthesia (Manoharan et al., JCDR 2017). Healing was similar in both groups of that trial."
        ],
        "bullets": []
      },
      {
        "heading": "Getting ready and healing afterwards",
        "paragraphs": [
          "Before a procedure, the surgeon checks the fissure, asks about bowel habits, previous childbirth and earlier operations, and may order blood tests if spinal or general anaesthesia is planned. People on blood thinners or diabetes tablets are told how to adjust them, and fasting is needed when anaesthesia goes beyond a local injection. After the operation, the sharp pain of passing stools often eases within days, although the small wound can sting. A stool softener or fibre supplement, plenty of fluids and a warm sitz bath two or three times a day help the wound settle. Keeping stools soft for several weeks matters as much as the operation itself. In the Oddanchatram trial, 63 of 71 patients (88.7%) had a fully healed fissure within four weeks of sphincterotomy , and the authors report that all returned to routine work within the first week (Manoharan et al., JCDR 2017). Light spotting of blood or a little discharge for a few days is common. Heavy bleeding, fever, rising pain or trouble passing urine should be reported promptly. For people treated with ointment instead, GTN is usually applied twice a day for up to eight weeks (Patient.info 2022), with review visits to judge progress and adjust the plan."
        ],
        "bullets": []
      },
      {
        "heading": "Possible side effects of fissure treatments",
        "paragraphs": [
          "Each option carries some risk, and results vary from person to person. GTN ointment commonly causes headache; the guideline summary notes it affects at least 30% of users and leads up to 1 in 5 to stop (ASCRS guideline, AFP 2024). Calcium channel blocker creams may cause itching or a milder headache. Botulinum toxin can cause short-lived leakage, reported in 5% of cases. The main concern with sphincterotomy is incontinence , meaning reduced control of wind, mucus or stool. The guideline summary states that fecal incontinence can affect up to 30% of patients after surgery (ASCRS guideline, AFP 2024), though much of it is minor and some settles with time. Weighing a small risk of leakage against faster healing is the central decision with surgery. In a smaller Indian series of 53 patients in Ahmedabad, temporary loss of control of wind was seen in 5.7% and settled within a week, while wound infection occurred in 7.5% (Patel et al., JCDR 2013). Other possible problems include bleeding, a collection of pus, a slow-healing wound and, rarely, a fistula. Anaesthesia has its own small risks, such as headache after a spinal injection or difficulty passing urine. A fissure can also return after any approach, including surgery."
        ],
        "bullets": []
      },
      {
        "heading": "Other options and check-ups after treatment",
        "paragraphs": [
          "Medical treatment and surgery are not either-or choices; they form a ladder. Alternatives to sphincterotomy include a second course with a different ointment, botulinum toxin injection and, for selected people, fissurectomy, which removes the scarred edge, or an advancement flap that covers the tear with healthy skin. Anal stretch is no longer advised because it damages the muscle unpredictably. Set against these, the guideline summary reports that lateral internal sphincterotomy gives healing rates of at least 88% for up to six years (ASCRS guideline, AFP 2024), the highest among the options, with the trade-off of the leakage risk described above. Return of the tear after ointment alone is common; one clinical reference notes it may occur in up to half of those treated with topical GTN (Patient.info 2022). Follow-up visits matter because a fissure that looks healed can reopen if constipation returns. A typical plan includes a review a few weeks after starting treatment and again after any procedure, an examination to confirm healing, and a change of approach if symptoms persist. Long-term prevention rests on daily fibre, enough fluids, not straining and not delaying the urge to open the bowels. A fissure that never heals, bleeds heavily or looks unusual may need a colonoscopy or biopsy to rule out other conditions."
        ],
        "bullets": []
      },
      {
        "heading": "Consultation at Akhil Clinic, Anna Nagar East",
        "paragraphs": [],
        "bullets": []
      }
    ]
  },
  "anal-fistula/fistulectomy-for-anal-fistula": {
    "conditionSlug": "anal-fistula",
    "slug": "fistulectomy-for-anal-fistula",
    "title": "Anal Fistula Surgery in Chennai | Dr. P.K. Asokan",
    "description": "Anal fistula surgery (fistulectomy) in Chennai: who needs it, how the tract is removed and healing time. Risks, recurrence and follow-up.",
    "sections": [
      {
        "heading": "Fistulectomy in plain words",
        "paragraphs": [
          "Fistulectomy is an operation that removes the whole fistula tract , the small tunnel running from inside the anal canal to an opening on the skin outside. The surgeon cuts out the tunnel along with its lining of infected tissue and leaves the wound open to heal from the base upwards. The aim is to take away the entire tract so the infection has nothing left to grow back from. It is one of the sphincter-cutting operations, alongside fistulotomy, in which the tract is laid open rather than removed. A 2021 systematic review of 4,883 patients treated with sphincter-cutting procedures found a weighted mean success rate of 93.7% (Litta review 2021). Fistulectomy is mainly used for simple, low fistulas that pass through little or none of the sphincter muscle. Removing the tract also gives tissue that can be sent to the laboratory, which helps when tuberculosis or another unusual cause is suspected. Before surgery, the surgeon examines the area and often asks for an MRI scan to map the tract. The operation is done under anaesthesia, and the wound takes a few weeks to heal. Results differ from person to person, and the surgeon will explain whether fistulectomy is the right option or whether a muscle-sparing method fits better."
        ],
        "bullets": []
      },
      {
        "heading": "Who is suited to fistulectomy, and who may need another route",
        "paragraphs": [
          "Fistulectomy suits adults with a low fistula , where the tract runs below the sphincter or through only a small part of it. The 2022 American Society of Colon and Rectal Surgeons guideline supports laying open simple fistulas when sphincter function is normal, and the same reasoning applies to cutting the tract out. The more sphincter muscle a tract crosses, the less suitable a cutting operation becomes. Complex fistulas are common. In a 2023 network analysis of 52 randomised trials, 2,270 of 4,069 patients had complex fistulas (Network meta-analysis 2023). A fistula is usually called complex when it crosses a large part of the sphincter, has several branches, lies in front of the anus in women, follows radiation, or occurs with Crohn's disease . These patients are often better served by sphincter-saving options such as a seton, LIFT or an advancement flap. People who already have weak control of wind or stool, women who have had a difficult childbirth, and older adults need extra thought, because even a small cut of muscle can matter more for them. An active abscess usually needs draining first. People with poorly controlled diabetes may need their sugar brought down before planned surgery, as high sugar slows wound healing."
        ],
        "bullets": []
      },
      {
        "heading": "How removing the tract helps the area heal",
        "paragraphs": [
          "Most anal fistulas begin in an infected anal gland inside the anal canal. That spot becomes the internal opening. The tract then runs through or around the sphincter muscle to the external opening on the skin. While the tract stays, pus and fluid keep finding their way out, and the opening may close and reopen. Fistulectomy breaks this cycle. The surgeon finds the internal opening, passes a probe along the tract and cuts out the whole tunnel with a rim of healthy tissue. Healing then happens from the deepest part of the wound outwards, so the skin does not close over a leftover pocket. Finding the internal opening is a key step. In an Indian series of people treated for fistula with an abscess, the internal opening could not be located in 49 of 182 patients (Clin Exp Gastroenterol 2022), and these needed a set protocol to manage it. Dyes such as hydrogen peroxide or methylene blue, and preoperative magnetic resonance imaging , help the surgeon find hidden branches. Removed tissue is sent for testing, which can show tuberculosis or, rarely, other conditions. If the surgeon finds that the tract crosses more muscle than expected, the plan may change during the operation to a seton or another sphincter-sparing method."
        ],
        "bullets": []
      },
      {
        "heading": "On the day of fistula surgery",
        "paragraphs": [
          "Fistulectomy is done in an operation theatre. Most people are given spinal anaesthesia , which numbs the lower body, or a general anaesthetic. You are asked not to eat for about six hours before. The lower bowel may be cleared with an enema on the morning of surgery. You lie on your back with legs supported, in what is called the lithotomy position. The surgeon examines the anal canal, passes a fine probe through the tract and confirms the course of the fistula. The tract is then cut out, bleeding points are sealed, and the wound is left open with a soft pack or dressing. The operation usually takes well under an hour, and many people stay one or two nights. In a 2022 randomised study from Bengaluru, India, of 50 patients with simple low fistulas, fistulectomy took 31.32 minutes on average compared with 21.96 minutes for fistulotomy (Surg J 2022). Mean hospital stay in that study was 2.32 days after fistulectomy and 1.32 days after fistulotomy. All patients in that trial had subarachnoid (spinal) anaesthesia. After the operation, you are watched until the anaesthetic wears off and you can pass urine. Pain relief, stool softeners and instructions for the wound are given before you go home."
        ],
        "bullets": []
      },
      {
        "heading": "Preparing for surgery and the healing weeks after",
        "paragraphs": [
          "Before surgery, you have blood tests, a check of blood sugar, and often an MRI scan of the pelvis to map the fistula. Tell the team about every medicine, including blood thinners. Smoking slows healing, so giving up or cutting down before surgery helps. After fistulectomy, the open wound heals slowly from the inside. Expect a healing period of several weeks, with daily wound cleaning. In the Bengaluru trial, the wound took about 31 days to heal after fistulectomy , compared with about 23 days after fistulotomy (Surg J 2022). NHS leaflets note that some wounds take several weeks or months, especially larger ones. Sit in a warm water bath once or twice daily and after bowel movements. Keep the wound clean with plain water and avoid soaps or perfumed products. A pad helps with the light seepage that is normal while it heals. Some surgeons ask a nurse or the patient to run a finger gently along the wound to keep the skin from sealing too early. Take regular pain relief and stool softeners, and drink enough water. Many people return to desk work within a few days to a week, while heavy lifting and running are avoided for about the first week. Report fever, spreading redness, foul pus or heavy bleeding promptly."
        ],
        "bullets": []
      },
      {
        "heading": "Risks to weigh before fistulectomy",
        "paragraphs": [
          "Every anal operation has risks, and fistulectomy has a few specific ones. The two main concerns are a change in bowel control and the fistula coming back. Because the sphincter muscle helps hold in wind and stool, cutting any part of it can weaken control. A 2021 review of sphincter-cutting operations found some continence impairment in 12.7% of patients (Litta review 2021), with leakage of wind in 3.7% and of liquid stool in 1.1%. The risk rises with higher tracts, previous surgery and weak muscle before the operation. Recurrence can happen months or years later. One study quoted in the same review found that after fistulotomy for low fistulas, recurrence grew from 7% at 12 months to 16% at 24 months and 39% at 72 months. Short-term problems include pain, bleeding, wound infection and difficulty passing urine. In the Bengaluru trial, 4 of 25 patients (16%) had urinary retention after fistulectomy and 1 had bleeding. A larger wound than after fistulotomy is another trade-off, as more tissue is removed. Slow healing is more likely in people with diabetes, Crohn's disease or tuberculosis. Your surgeon should go through these risks with you, in the light of your own scan and examination findings."
        ],
        "bullets": []
      },
      {
        "heading": "Other fistula operations and follow-up checks",
        "paragraphs": [
          "Fistulectomy is one of several ways to treat an anal fistula. Fistulotomy lays the tract open instead of cutting it out. A 2016 meta-analysis of six randomised trials with 565 patients found no clear difference between fistulectomy and fistulotomy in healing time, recurrence or wound infection (SpringerPlus 2016). For fistulas that cross more muscle, sphincter-saving methods are often used. These include a loose seton, which is a thread left in the tract to drain it; LIFT, which ties off the tract between the muscle layers; an advancement flap; and newer methods such as laser closure or video-assisted treatment. Sphincter-saving methods protect bowel control better, but they tend to heal fewer fistulas than cutting operations. The same network analysis found that LIFT had the least effect on continence. The 2022 American guideline rates fistula plugs and fibrin glue as relatively ineffective, and long-term results of laser closure as unknown. Antibiotics alone do not close a fistula, though they help with acute infection. Follow-up visits check that the wound is healing from the base and that no new opening appears. Many NHS teams ask patients to get in touch with any concern within six months of surgery. A fresh opening, pus or recurring pain later needs review, sometimes with a repeat MRI."
        ],
        "bullets": []
      },
      {
        "heading": "Consultation at Akhil Clinic, Anna Nagar East",
        "paragraphs": [],
        "bullets": []
      }
    ]
  },
  "appendicitis/laparoscopic-appendix-removal": {
    "conditionSlug": "appendicitis",
    "slug": "laparoscopic-appendix-removal",
    "title": "Appendix Surgery in Chennai | Dr. P.K. Asokan",
    "description": "Laparoscopic appendix removal in Chennai: when appendicitis needs surgery, how it is done, recovery. Risks, warning signs and follow-up visits.",
    "sections": [
      {
        "heading": "Appendix Removal by Keyhole Surgery, in Brief",
        "paragraphs": [
          "Laparoscopic appendix removal, called laparoscopic appendicectomy , is an operation to take out an inflamed appendix through a few small cuts in the abdomen. The surgeon uses a thin camera and slender instruments instead of one larger opening. It is the standard surgical treatment for acute appendicitis, and people live normally without an appendix afterwards.",
          "Removing the inflamed appendix takes away the source of infection before it can burst and spread. Timing matters for exactly this reason. According to the 2020 World Society of Emergency Surgery (WSES) Jerusalem guidelines, perforation happens in 16% to 40% of people with appendicitis, rising to 55% to 70% in those older than 50 (WSES 2020). A burst appendix leads to a longer illness, a longer hospital stay and a higher chance of complications.",
          "Appendicitis can be an emergency. If you have severe or worsening pain in the abdomen, especially pain that starts near the navel and moves to the lower right side, with fever, vomiting or pain on walking or coughing, go to the nearest emergency department straight away. Do not wait for a routine appointment, and avoid strong painkillers or laxatives at home before you are examined.",
          "As with any operation, there are risks, and recovery differs between people. Your surgeon will explain what applies to you."
        ],
        "bullets": []
      },
      {
        "heading": "When Appendicitis Needs an Operation, and When Other Paths Fit",
        "paragraphs": [
          "Surgery is advised for most people with confirmed acute appendicitis. It is clearly needed in complicated appendicitis , which means a burst appendix, gangrene of the wall, an abscess or spreading infection of the abdominal lining, called peritonitis. The diagnosis is built from examination, blood tests, scoring systems and imaging such as ultrasound or a CT scan.",
          "For a burst appendix or spreading infection, removing the appendix promptly is the standard choice. In some adults with mild, uncomplicated appendicitis confirmed on a CT scan, antibiotics alone may be discussed instead. WSES guidance notes that people who choose to avoid surgery face a risk of the appendicitis returning of up to 39% after 5 years (WSES 2020), so this choice needs a clear conversation with the surgeon.",
          "Some situations call for a modified plan. When the body has walled off the infection into a tender lump or an abscess, the team may first treat with antibiotics and, if needed, drain the pus through the skin, deciding about later surgery once the swelling settles. Pregnancy, older age, bleeding problems and serious heart or lung illness need extra checks before anaesthesia. People who are very unstable from severe infection may need resuscitation first. Earlier abdominal operations can make the keyhole route harder, but they do not always rule it out."
        ],
        "bullets": []
      },
      {
        "heading": "How Removing the Appendix Treats Appendicitis",
        "paragraphs": [
          "The appendix has no essential job in digestion, so the body manages well without it. Once it becomes inflamed and blocked, it cannot be relied upon to settle by itself, and continued swelling can cut off its blood supply. Taking it out removes the infected tissue and stops the risk of it bursting later.",
          "In the keyhole method, a laparoscope , a slim telescope with a camera, sends a magnified picture to a screen while the surgeon works with long, thin instruments. A practical advantage is that the surgeon can also inspect the rest of the abdomen. This helps when the cause of pain is unclear, for example in young women, where ovarian cysts or pelvic infection can mimic appendicitis.",
          "Keyhole removal treats the infection at its source while giving a wider view of the abdomen through small cuts. WSES reports an overall complication rate of 8.7% after laparoscopic appendicectomy compared with 11.1% after open surgery (WSES 2020). Smaller cuts usually mean fewer wound infections and a quicker return to activity.",
          "Sometimes the operation has to be finished through a larger cut, for instance when the appendix is badly stuck down, there is heavy pus or the anatomy is unclear. In a 2005 study of 100 keyhole operations at a medical college in Burdwan, West Bengal, 6% were changed to open surgery (J Minim Access Surg 2005). This is a safety decision made during the operation."
        ],
        "bullets": []
      },
      {
        "heading": "Step by Step: The Keyhole Appendix Operation",
        "paragraphs": [
          "The operation is done under general anaesthesia , so you are fully asleep, and a dose of antibiotics is usually given through a drip before the first cut. WSES advises against delaying the operation and suggests planning it within 24 hours of admission for uncomplicated appendicitis (WSES 2020), with even faster surgery for children with complicated disease."
        ],
        "bullets": []
      },
      {
        "heading": "The usual steps are:",
        "paragraphs": [
          "A small cut is made at or near the belly button, and gas is passed into the abdomen to create room to see and work.",
          "Two more small cuts are made in the lower abdomen for instruments.",
          "The appendix is found, freed from surrounding tissue, and the small blood vessels supplying it are sealed.",
          "The base of the appendix is closed with surgical loops, clips or a stapler and the appendix is divided.",
          "It is lifted out inside a bag, any pus is washed or suctioned away, and the cuts are closed.",
          "Because a delay can let the appendix burst, the operation is usually done soon after the diagnosis is made. In the Burdwan study, the keyhole operation took a median of roughly half an hour (Burdwan study 2005), though a burst or stuck appendix can take longer.",
          "WSES guidance advises against routinely leaving a drain after removing a perforated appendix in adults, as drains were linked with more complications. The removed appendix is sent to the laboratory for examination."
        ],
        "bullets": []
      },
      {
        "heading": "Preparing for Appendix Surgery and the Days That Follow",
        "paragraphs": [
          "Because appendicitis is usually urgent, preparation is short. You will be asked to stop eating and drinking, given fluids and pain relief through a drip, and started on antibiotics. Blood tests, and a pregnancy test for women of childbearing age, are done before anaesthesia . Tell the team about your medicines, allergies and any blood thinners, and sign the consent form after your questions are answered.",
          "After surgery, expect some soreness around the cuts, bloating and pain at the tip of the shoulder from the gas for a day or two. Getting out of bed and walking early helps the bowel wake up and lowers the chance of clots. Most people can sip fluids and start light food within hours if the appendix had not burst.",
          "Recovery after uncomplicated keyhole surgery is usually quick, while a burst appendix means a longer stay and a slower return to routine. A Cochrane review of 85 studies with 9,765 people found that, compared with open surgery, adults went home about 1 day sooner and returned to normal activities about 5 days sooner after keyhole surgery (Cochrane 2018). Avoid heavy lifting and strenuous exercise until the surgeon advises, and drive only when you can brake suddenly without pain. Keep wounds clean and dry as instructed, and finish any antibiotics prescribed."
        ],
        "bullets": []
      },
      {
        "heading": "Possible Risks of Appendix Surgery",
        "paragraphs": [
          "Every operation carries some risk, and appendix surgery is no exception. Common minor problems include wound infection, bruising, nausea after the anaesthetic and temporary slowing of the bowel. Less common problems include bleeding, an intra-abdominal abscess (a pocket of pus inside the abdomen), a hernia at a port site and, rarely, injury to the bowel or bladder. Very rarely, inflammation can develop in a small stump of appendix left behind.",
          "The Cochrane review found that keyhole surgery lowered wound infections but slightly raised the chance of an abscess inside the abdomen, compared with open surgery (Cochrane 2018).",
          "Most serious problems follow a burst or gangrenous appendix, which is why delay increases danger. WSES figures show a risk of death below 0.1% in appendicitis that is not gangrenous, rising to 0.6% when gangrenous and around 5% when perforated (WSES 2020). Older age and other illnesses add to the risk. Results vary between people, and the surgeon will explain your own risk before the operation.",
          "After you go home, seek urgent medical help if you have increasing abdominal pain, fever or shivering after the first couple of days, repeated vomiting, a swollen tense abdomen, no passing of wind or stools, or redness, swelling and pus at a wound. These can be signs of an abscess or another complication that needs prompt assessment."
        ],
        "bullets": []
      },
      {
        "heading": "Other Options and Check-ups After Appendix Removal",
        "paragraphs": [
          "The main alternative to keyhole surgery is open appendicectomy through a single cut in the lower right abdomen, which is still used when keyhole equipment is unavailable or the situation calls for it. For selected adults with uncomplicated appendicitis, antibiotic treatment alone is another option.",
          "The largest long-term trial of this approach, APPAC in Finland, randomised 530 adults with CT-confirmed uncomplicated appendicitis. In that trial, 39.1% of those given antibiotics had appendicitis again within 5 years (APPAC, JAMA 2018), and most of them then had surgery. Complications over 5 years were reported in 24.4% after surgery and 6.5% after antibiotics in that study. Antibiotics can spare some people an operation, but appendicitis returns in a large share, so the choice should be made with the surgeon.",
          "Follow-up after removal usually includes a wound check in the first two weeks and a review of the laboratory report on the appendix. WSES recommends routine examination of every removed appendix, because a small number show unexpected findings, such as a tumour, that need further tests or treatment. If the appendix had burst, the surgeon may arrange extra reviews or a scan to make sure no abscess has formed. Bring your discharge summary and reports to the follow-up visit."
        ],
        "bullets": []
      },
      {
        "heading": "Consultation at Akhil Clinic, Anna Nagar East",
        "paragraphs": [],
        "bullets": []
      }
    ]
  },
  "diabetic-foot-ulcer/diabetic-foot-ulcer-treatment": {
    "conditionSlug": "diabetic-foot-ulcer",
    "slug": "diabetic-foot-ulcer-treatment",
    "title": "Diabetic Foot Ulcer Treatment in Chennai | Dr. P.K. Asokan",
    "description": "Diabetic foot ulcer treatment in Chennai: wound cleaning, dressings, offloading, when surgery is needed. Healing time and daily foot checks.",
    "sections": [
      {
        "heading": "Treating a diabetic foot ulcer: the short version",
        "paragraphs": [
          "Diabetic foot ulcer treatment is a set of steps that work together to help a broken area of skin on the foot close. They include cleaning away dead tissue, called debridement , protecting the wound with suitable dressings, taking pressure off the area, controlling infection, and improving blood flow and sugar levels. No single dressing or tablet heals an ulcer on its own. Healing depends on removing pressure from the wound and treating infection and poor circulation, not on dressings alone. Many ulcers do heal with steady treatment. In a Chennai tertiary hospital cohort of 100 people followed from 2019 to 2020, 65% of ulcers healed (Cureus 2023, Chennai), while others needed surgery or did not close. International guidance from the International Working Group on the Diabetic Foot (IWGDF) sets out how teams should assess and treat these wounds, and that framework underpins the approach described on this page. Treatment usually involves several people: a surgeon, a diabetes physician, a dressing nurse, sometimes a vascular specialist and a footwear technician. The person with diabetes and their family carry out much of the daily work at home. Results vary widely with the depth of the wound, whether infection or poor blood supply is present, and how quickly treatment begins."
        ],
        "bullets": []
      },
      {
        "heading": "Which foot wounds need this treatment, and when plans change",
        "paragraphs": [
          "Anyone with diabetes who has a break in the skin of the foot that is not improving within a few days needs assessment. This includes wounds that do not hurt, because nerve damage, called peripheral neuropathy , can hide pain completely. The standard approach suits most neuropathic ulcers, which typically sit under the forefoot or the toes. The plan changes when circulation is poor. The IWGDF notes that peripheral artery disease is present in up to 50% of people with a diabetic foot ulcer (IWGDF 2023). In these people, aggressive cutting of tissue can do harm, and a vascular opinion comes first. The guideline advises against debriding a non-infected ulcer when blood supply is severely reduced. Infection also changes the plan. According to the joint IWGDF and IDSA guideline, about half of all ulcers are clinically uninfected when first seen (IWGDF/IDSA 2023), which means the other half need antibiotics and sometimes urgent surgery. The same ulcer can need very different treatment depending on blood supply and infection, so a full assessment comes before any procedure. People with kidney failure, heart disease or very high sugar readings need closer monitoring and joint decisions with their physicians. A red, hot, swollen foot without any wound may be a different condition, Charcot foot, which also needs urgent review."
        ],
        "bullets": []
      },
      {
        "heading": "Why pressure relief, cleaning and infection control help a foot ulcer close",
        "paragraphs": [
          "A foot ulcer often stays open because the same spot is pressed again with every step. With reduced feeling, the person keeps walking on it without noticing. Offloading means shifting that pressure away so new tissue can grow. The IWGDF 2023 offloading guideline recommends a non-removable knee-high device, such as a total contact cast, as the first choice for ulcers on the sole. Pooled trials in that guideline found that non-removable knee-high devices increased the number of healed ulcers by about 24% compared with removable devices (IWGDF 2023). Removing callus and dead tissue lets the wound edges grow inward and shows the true depth of the wound. Controlling infection stops tissue destruction from spreading, and restoring blood flow brings oxygen and nutrients to the healing area. Sugar control supports the body's repair response and its ability to fight bacteria. Each of these steps tackles a different reason the wound stays open, which is why they are combined rather than used one at a time. Dressings keep the wound moist and protected but do not replace these core measures. The IWGDF advises against using antiseptic, honey, collagen or alginate dressings purely to speed healing. One specialised dressing type has some supporting evidence for selected ulcers that respond slowly."
        ],
        "bullets": []
      },
      {
        "heading": "What diabetic foot ulcer treatment involves, step by step",
        "paragraphs": [
          "Treatment begins with a full examination: the size and depth of the wound, a probe to see if bone can be felt, a pulse check, a nerve test with a fine monofilament , blood sugar and kidney tests, and often an X-ray. Wound samples are sent if infection is suspected. The ulcer is then cleaned. Sharp debridement, trimming callus and dead tissue with a scalpel, is often done in an outpatient room, and neuropathic wounds usually need no anaesthetic. Deeper or infected wounds may need an operation in theatre under regional or general anaesthesia, to drain pus or remove dead tissue, toes or infected bone. In a Jharkhand teaching hospital study of 150 people with diabetic foot ulcers, 36% needed surgical debridement (Cureus 2025, Ranchi). For moderate or severe infection, the IWGDF and IDSA suggest considering surgery within 24 to 48 hours , alongside antibiotics (IWGDF/IDSA 2023). Treatment combines clinic procedures, such as trimming and dressings, with operations only when infection or dead tissue demands them. After cleaning, an offloading device or special footwear is fitted, and dressings are changed at intervals the team decides. If circulation is poor, an angiogram and a procedure to open narrowed arteries may be arranged with a vascular specialist. Skin grafts are sometimes used to close large wounds once they are clean."
        ],
        "bullets": []
      },
      {
        "heading": "Getting ready, and what healing at home looks like",
        "paragraphs": [
          "Before any procedure, sugar levels are brought under control as far as possible, sometimes with insulin for a period. Bring all medicines, recent sugar readings and the footwear you use to the visit. Stopping smoking helps blood flow to the feet. Recovery is measured in weeks to months rather than days. In one large prospective study cited by the IWGDF and IDSA, only 46% of ulcers had healed at one year (IWGDF/IDSA 2023), which shows how slow healing can be, especially with infection or poor circulation. Steady daily effort at home, especially keeping weight off the wound, decides much of how quickly an ulcer closes. Keep the offloading device on as instructed, because a removable boot taken off to walk around the house loses much of its benefit. Keep dressings clean and dry, and attend each scheduled dressing change. Check sugar readings regularly and finish any antibiotic course as prescribed. Eat enough protein, since a healing wound draws on the body's reserves. At each review the wound is measured so progress can be tracked. If an ulcer has not shrunk meaningfully after a few weeks of proper treatment, the plan is reviewed, which may include checking circulation again or adding another therapy."
        ],
        "bullets": []
      },
      {
        "heading": "Risks of foot ulcer treatment and of a wound left untreated",
        "paragraphs": [
          "Treatment itself carries risks. Sharp debridement can cause bleeding, especially in people on blood thinners. Operations bring the usual risks of anaesthesia, wound breakdown and new infection, and removing a toe changes how pressure falls on the rest of the foot, which may create new pressure points. Casts and knee-high boots can rub and cause fresh sores, or lead to falls, so they need regular checks. Antibiotics can cause stomach upset, allergy or strain on the kidneys. The larger risk lies with an ulcer that is not treated, or is treated late. Infection can spread into deeper tissue and into bone, called osteomyelitis . In the Chennai cohort of 100 people, 19% needed a minor amputation and 12% a major amputation (Cureus 2023, Chennai). Early, consistent treatment lowers the chance that a foot wound progresses to bone infection or amputation, though it cannot remove that risk entirely. Warning signs that need same-day review include spreading redness, swelling, a foul smell, pus, blackened skin, fever or a sudden rise in sugar readings. People with diabetes may feel little pain even with serious infection, so these visible changes matter more than discomfort. Outcomes vary from person to person, and the treating team can explain which risks apply to a particular foot."
        ],
        "bullets": []
      },
      {
        "heading": "Other options, and preventing the next ulcer",
        "paragraphs": [
          "There is no real substitute for the core elements of pressure relief, wound cleaning, infection control and circulation checks, but there are choices within them. Offloading can use a total contact cast, a non-removable walker or, if those are unsuitable, a removable boot or felt padding with footwear. For ulcers that fail to heal despite sound standard treatment, the IWGDF lists add-on options such as negative pressure wound therapy after surgery, sucrose-octasulfate dressings, platelet-based patches and oxygen therapies, each for selected cases. Surgical offloading, such as lengthening the Achilles tendon, may be considered when non-surgical methods fail. Healing is not the end of the story. The IWGDF prevention guideline reports that about 40% of people develop another ulcer within 1 year of healing, and 65% within 3 years (IWGDF 2023). After an ulcer heals, regular foot checks, protective footwear and daily self-inspection are what keep the foot in remission. The guideline suggests that people at the highest risk, including anyone with a previous ulcer, have their feet examined every 1 to 3 months. At home, look at both feet every day, including between the toes, using a mirror or a family member's help. Do not walk barefoot or in thin slippers, even indoors, and report any blister, crack or colour change promptly."
        ],
        "bullets": []
      },
      {
        "heading": "Consultation at Akhil Clinic, Anna Nagar East",
        "paragraphs": [],
        "bullets": []
      }
    ]
  },
  "fibroadenoma/fibroadenoma-excision": {
    "conditionSlug": "fibroadenoma",
    "slug": "fibroadenoma-excision",
    "title": "Fibroadenoma Removal in Chennai | Dr. P.K. Asokan",
    "description": "Fibroadenoma removal in Chennai: when a breast lump is watched or removed, and how excision heals. Risks, the scar and follow-up checks.",
    "sections": [
      {
        "heading": "What fibroadenoma removal means, in brief",
        "paragraphs": [
          "Fibroadenoma removal, also called excision biopsy , is a small operation to take out a smooth, benign breast lump through a short cut in the skin. The whole lump is lifted out and sent to a laboratory, where a pathologist confirms exactly what it is. Many fibroadenomas never need an operation, because they often stay the same or shrink with time. A UK hospital breast unit reports that, in the year after diagnosis, about half stay the same size, a quarter get smaller and a quarter grow larger (RUH Bath NHS). Removal is one option among several, offered only after a new lump has been fully checked with examination, imaging and, where needed, a needle biopsy. That three-part check is known as triple assessment , and it comes first for every new breast lump, whatever the age. An operation is usually considered when a lump keeps growing, is large, looks unusual on tests, or troubles the woman enough that she prefers it gone. The decision is shared. The surgeon explains the findings, and the patient weighs the benefit of having the lump out against a small scar and a short recovery. Results vary from person to person, every operation carries some risk, and the final choice rests on the lump, its test results and personal preference."
        ],
        "bullets": []
      },
      {
        "heading": "Which breast lumps may be removed, and which can be watched",
        "paragraphs": [
          "Removal may suit women whose fibroadenoma is growing, unusually large, painful, or showing unclear features on scans or biopsy. Breast Cancer Now explains that most fibroadenomas measure about 1 to 3 cm, while giant ones grow beyond 5 cm (Breast Cancer Now 2024), and giant, complex or juvenile types are more often taken out. Some women simply prefer the lump removed for peace of mind, which is a fair reason when discussed openly with the surgeon. Many women with a small fibroadenoma confirmed on tests do not need surgery at all and can choose to watch it instead. The same charity notes that removal does not always ease breast discomfort, so pain alone is weighed on its own merits. In an Indian study of 100 women with palpable breast lumps at a Secunderabad hospital, fibroadenoma was the most common diagnosis, at 54% of cases (Cureus 2025, Secunderabad). That shows how often a lump in a younger woman turns out to be this benign growth. During pregnancy or breastfeeding these lumps may enlarge and later settle, so excision is often delayed or planned differently. Women with bleeding disorders, those taking blood thinners and those with other medical conditions need a plan tailored to them. A lump that has not yet been assessed should never be removed, or ignored, without tests first."
        ],
        "bullets": []
      },
      {
        "heading": "How taking out the lump settles the question",
        "paragraphs": [
          "Excision works by removing the entire fibroadenoma with a thin rim of normal breast tissue around it, so nothing of the lump is left behind to keep growing. The tissue then goes for histopathology , a microscope examination that gives a definite answer about the lump's nature. This matters because a needle biopsy samples only a small core, while the full specimen can be examined from end to end. Taking out the whole lump removes its physical presence and also gives a firm laboratory diagnosis. For most women the report simply confirms what the earlier tests suggested. In a Pune review of 902 palpable breast lumps examined by needle sampling, 85.69% were benign (J Mid-Life Health 2014, Pune), and fibroadenoma was the commonest of these. Once a fibroadenoma has been completely removed, it rarely returns in the same spot. A 2023 Indian review reports that regrowth after excision ranges from under 1% to around 10% (Cureus 2023 review), and a fresh fibroadenoma can still form elsewhere in either breast. Hormones influence these growths, so a new lump in another area is a separate event rather than a failure of the operation. When the lump is small, the breast usually keeps its shape well, though removing a larger one can leave a slight dip in the outline."
        ],
        "bullets": []
      },
      {
        "heading": "What happens on the day of breast lump excision",
        "paragraphs": [
          "The operation is usually a day procedure. An NHS breast unit leaflet from Liverpool states that excision of a fibroadenoma takes about 20 minutes (Liverpool NHS leaflet 2019), and most women go home a few hours later. Before starting, the lump is marked on the skin, sometimes with the help of an ultrasound scan if it is hard to feel. The surgeon then uses either general anaesthesia , where the patient is asleep, or local anaesthesia, where only the area is numbed and the patient stays awake. Local anaesthetic is common in many settings. In a Nigerian series of 107 open breast lump excisions, only 1 of 107 women had general anaesthesia (PAMJ 2018, Nigeria), and the rest had the area numbed. Next, a short cut is made, often along the edge of the darker skin around the nipple or in a natural skin crease, so the scar is less visible. The lump is freed from the surrounding tissue and lifted out whole. Bleeding is controlled, and the wound is closed with dissolvable stitches under the skin, so nothing needs removing later. The procedure is short, the lump comes out in one piece, and the wound is closed with stitches that dissolve by themselves. A dressing and sometimes adhesive strips are applied, and the removed tissue is labelled for the laboratory. An overnight stay is occasionally advised, mostly after general anaesthesia."
        ],
        "bullets": []
      },
      {
        "heading": "Getting ready for excision and healing afterwards",
        "paragraphs": [
          "Preparation is simple. Share a full list of medicines, especially blood thinners, aspirin and herbal supplements, since some may need pausing on medical advice. If general anaesthesia is planned, the team gives fasting instructions, usually no food for several hours beforehand. Wear a soft, supportive bra on the day and arrange for an adult to take you home. After the operation, mild soreness is expected and usually settles with simple painkillers such as paracetamol . The Liverpool leaflet advises removing the dressing after 48 hours, and notes that most women return to desk work in about 1 week, while avoiding heavy lifting and vigorous exercise for at least 2 weeks (Liverpool NHS leaflet 2019). It also says not to drive for at least 24 hours. A Manchester NHS leaflet adds that a sports bra can be worn from 1 to 2 weeks and suggests avoiding underwire bras early on (Manchester NHS leaflet). Most women are back to routine activities within about a week, but each recovery moves at its own pace. Bruising, swelling and a firm ridge under the scar are common while the wound heals, and they soften over the following months. Keep the wound dry for the first few days, then shower gently without soaking it. The laboratory report is usually discussed at the first review visit."
        ],
        "bullets": []
      },
      {
        "heading": "Possible problems after fibroadenoma surgery",
        "paragraphs": [
          "Breast lump excision is generally a low-risk operation, but no surgery is without risk. Most problems involve the wound. A haematoma , a collection of blood under the skin, and wound infection are the main ones. In the Nigerian series of 107 women who had open excision, wound infection affected 4.7% of women and haematoma 2.8% (PAMJ 2018, Nigeria). Infection is usually treated with antibiotics, and a large haematoma may need draining. Fluid can also gather under the wound, sometimes needing removal with a needle at a clinic visit. Every excision leaves a scar. The same Nigerian series recorded thickened, raised scars in 1.8% of women at follow-up. The Liverpool leaflet notes that numb patches around the wound improve after 2 to 3 months, and that occasional aches or twinges can last several months. Removing a larger lump can change the breast's outline. For otherwise healthy women, that leaflet puts serious complications of general anaesthesia at less than 1%. Most side effects are minor and settle with time, but infection, bleeding, scarring and a change in breast shape are real possibilities to discuss beforehand. Seek prompt review for spreading redness, fever, rapidly increasing swelling or fluid leaking from the wound. Results vary, and the surgeon can explain which risks apply to each woman's lump and health."
        ],
        "bullets": []
      },
      {
        "heading": "Other options to removal, and checks afterwards",
        "paragraphs": [
          "Watching the lump is the most common alternative. For a small fibroadenoma confirmed by triple assessment, Breast Cancer Now advises that most people need no treatment or routine follow-up, only a return visit if the lump changes (Breast Cancer Now 2024). Vacuum-assisted excision is a needle-based option under local anaesthetic, guided by ultrasound, that removes small lumps through a tiny cut. An Indian single-centre study of 113 women with 163 fibroadenomas reported complete removal at the first attempt in 98.8% of lumps, with haematoma in 3.06% (Indian J Radiol Imaging 2021). Its suitability depends on lump size and position, and not every centre provides it. Other methods, such as freezing, laser and focused ultrasound, exist in a few places but have less long-term data. The right choice between watching, needle removal and open excision depends on the lump's size, the test results and the woman's own wishes. After open surgery, a review visit usually takes place within 2 to 3 weeks to check the wound and explain the pathology report. From then on, breast awareness matters. Know how your breasts normally look and feel, and report any new lump, skin change or nipple change promptly. Each new lump deserves its own assessment, even in a woman who has had a fibroadenoma before."
        ],
        "bullets": []
      },
      {
        "heading": "Consultation at Akhil Clinic, Anna Nagar East",
        "paragraphs": [],
        "bullets": []
      }
    ]
  },
  "gallstones/laparoscopic-gallbladder-removal": {
    "conditionSlug": "gallstones",
    "slug": "laparoscopic-gallbladder-removal",
    "title": "Gallbladder Stone Surgery in Chennai | Dr. P.K. Asokan",
    "description": "Laparoscopic gallbladder removal in Chennai: who needs it for gallstones, how it is done, recovery. Risks and eating after the surgery.",
    "sections": [
      {
        "heading": "Gallbladder Removal by Keyhole Surgery, in Brief",
        "paragraphs": [
          "Laparoscopic gallbladder removal, known medically as laparoscopic cholecystectomy , is an operation to take out a gallbladder that contains stones and is causing trouble. Instead of one long opening, the surgeon works through a few small cuts, using a thin camera and fine instruments. Once the gallbladder is out, stones can no longer form inside it, and bile flows straight from the liver into the gut. Most people digest food normally without this pouch.",
          "The operation is usually suggested when stones have already caused pain attacks, an inflamed gallbladder or another problem, rather than for silent stones seen on a scan. This matters because stones that begin to cause problems tend to keep doing so. The 2020 World Society of Emergency Surgery (WSES) guidelines report that between 20% and 40% of people with gallstones develop a gallstone-related complication, at a rate of about 1% to 3% each year (WSES 2020). Such complications include an inflamed gallbladder, a stone blocking the bile duct, jaundice and inflammation of the pancreas.",
          "Keyhole surgery is the usual first approach for removing the gallbladder today, with open surgery kept for cases where it is needed. Like any operation it has risks, and recovery differs between people. A surgeon decides whether it suits you after examining you and reviewing your scans and blood reports."
        ],
        "bullets": []
      },
      {
        "heading": "Who Should Consider Gallbladder Removal, and Who May Wait",
        "paragraphs": [
          "Surgery is mainly meant for people whose stones are causing symptoms. That includes repeated attacks of biliary colic , a gripping pain in the upper right or upper middle abdomen that may spread to the back or right shoulder, often after a rich meal. It also includes people who have had acute inflammation of the gallbladder, a bile duct stone, jaundice or gallstone pancreatitis .",
          "Stones found by chance, in a gallbladder that looks normal and causes no trouble, usually do not need an operation. NICE guidance in the UK says such people can be reassured that they need no treatment unless symptoms develop.",
          "For a suddenly inflamed gallbladder, timing matters. WSES suggests early keyhole removal within 7 days of hospital admission and within 10 days from the start of symptoms (WSES 2020), as this shortens the overall hospital stay compared with waiting several weeks.",
          "Some people need a different plan. These include those with severe heart or lung disease who cannot safely have a general anaesthetic, people with advanced liver disease, and some women in late pregnancy, where timing is planned with the obstetrician. Very frail older adults may first be treated with antibiotics or a drainage tube. Earlier operations on the upper abdomen do not rule out the keyhole route, but they can make it harder. The final decision depends on your symptoms, scan findings, blood tests and general health."
        ],
        "bullets": []
      },
      {
        "heading": "What Happens Inside the Body After the Gallbladder Is Removed",
        "paragraphs": [
          "The gallbladder is a storage pouch, not an organ needed for life. The liver makes bile all day long. Normally part of it is held and concentrated in the gallbladder, then released when fatty food reaches the intestine. Because most stones form in this pouch, removing it takes away the place where they grow and where blockages usually begin.",
          "After the operation, the liver keeps producing bile, which now trickles steadily into the small intestine through the common bile duct. For most people, digestion carries on much as before.",
          "The keyhole method relies on a laparoscope , a slim telescope with a camera that sends a magnified picture to a screen. The surgeon handles the gallbladder with long, thin instruments passed through small ports in the abdominal wall. Metal or plastic clips seal the small duct and artery that connect the gallbladder before it is cut away and lifted out.",
          "In some patients the surgeon cannot finish safely through the small cuts, because of heavy scarring, severe swelling or unclear anatomy, and changes to an open operation through a larger cut. In a review of 1,233 keyhole gallbladder operations at a government medical college in Chandigarh between 1997 and 2000, 7.06% were converted to open surgery (Chandigarh study 2002). Changing to open surgery is a safety decision taken during the operation, not a failed procedure."
        ],
        "bullets": []
      },
      {
        "heading": "Step by Step: The Keyhole Gallbladder Operation",
        "paragraphs": [
          "The operation is done under general anaesthesia , so you are fully asleep, and a breathing tube is placed while you are unconscious. The UK National Health Service notes that the operation usually takes about 1 hour (NHS 2025), though difficult cases can take longer."
        ],
        "bullets": []
      },
      {
        "heading": "The usual steps are:",
        "paragraphs": [
          "A small cut is made near the belly button, and gas is passed into the abdomen to lift the wall and create working space.",
          "A few more small cuts are made in the upper abdomen for the camera and instruments.",
          "The cystic duct and cystic artery are identified, clipped and divided.",
          "The gallbladder is separated from the underside of the liver and removed, often inside a small bag, through one of the cuts.",
          "The gas is released and the cuts are closed with stitches or skin glue.",
          "Some surgeons take an X-ray picture of the bile ducts during surgery when a duct stone is suspected. If stones are also lodged in the bile duct, they need to be cleared as well, before or during the gallbladder operation. This is often done with an endoscopic procedure called ERCP. NICE advises clearing the bile duct together with gallbladder removal for people found to have duct stones.",
          "A thin drain tube is sometimes left for a day if there was bleeding or bile leakage. Planned operations are often done as day cases or with one night in hospital, depending on how you recover from the anaesthetic."
        ],
        "bullets": []
      },
      {
        "heading": "Getting Ready for Surgery and Recovering at Home",
        "paragraphs": [
          "Before surgery you will usually have blood tests, an ultrasound and sometimes an MRCP scan to check the bile ducts for stones. Heart and lung checks may be added depending on your age and health. You will be told when to stop eating and drinking beforehand. Tell the team about every medicine you take, especially blood thinners, diabetes tablets and insulin, and arrange for an adult to take you home.",
          "After the operation, mild wound soreness, bloating, tiredness and pain at the tip of the shoulder from the gas are common for a few days. Walking around soon after surgery helps the gas settle and lowers the chance of clots in the legs. Simple painkillers usually control the discomfort.",
          "Recovery after keyhole removal is usually quick, but heavy lifting and hard physical work should wait until the surgeon says it is safe. The NHS says people may be able to return to work 1 to 2 weeks after gallbladder removal (NHS 2025), depending on the job and the type of surgery. Do not drive until you can make an emergency stop without pain.",
          "Timing also shapes recovery after an inflamed gallbladder. WSES reports that early surgery led to a hospital stay about 4 days shorter, and a return to work about 9 days sooner, than delayed surgery (WSES 2020). Keep the wounds clean and dry, and follow the dressing advice you are given."
        ],
        "bullets": []
      },
      {
        "heading": "Possible Risks of Gallbladder Surgery",
        "paragraphs": [
          "Keyhole gallbladder removal is one of the most common abdominal operations, but every operation carries some risk. Minor problems include wound infection, bruising, sickness after the anaesthetic and shoulder pain from the gas. Less common but more serious problems include bleeding, a bile leak from the liver bed or the clipped duct, a stone left behind in the bile duct, injury to the bowel and a hernia at one of the port sites.",
          "The most serious complication is injury to the main bile duct, which is uncommon but may need further surgery. WSES gives general figures for keyhole gallbladder removal of bile duct injury in about 0.2% to 1.5% of cases, major complications in 6% to 9%, and death in 0.1% to 1% (WSES 2020). Risks are higher in older and sicker patients and in emergency operations. An Indian series of 950 planned operations done by one surgeon in West Bengal teaching hospitals between 2002 and 2012 reported major early complications in 1.1% of patients (Indian J Surg 2013).",
          "Some people notice loose stools, wind or bloating after surgery, which usually settle over the following weeks. Results vary between people, and your surgeon will explain your own level of risk before you agree to the operation.",
          "Seek urgent medical help if you develop increasing abdominal pain, fever with shivering, yellowing of the eyes or skin, repeated vomiting, or redness and pus leaking from a wound."
        ],
        "bullets": []
      },
      {
        "heading": "Other Options and Check-ups After Gallbladder Removal",
        "paragraphs": [
          "Surgery is not the only path. For silent stones, watchful waiting is the usual approach. During a pain attack, painkillers and lighter meals may help in the short term but do not remove the stones. People too unwell for surgery with an inflamed gallbladder may be treated with antibiotics, and some need a drainage tube placed through the skin into the gallbladder, called a percutaneous cholecystostomy . Open surgery remains an option when the keyhole route is not suitable.",
          "Avoiding surgery is possible for some people, but gallstone problems often come back. WSES describes a small trial of 33 patients followed for 14 years in which about 30% of people managed without an operation developed recurrent gallstone complications, compared with 3% after gallbladder removal (WSES 2020). The authors note the study was small and the difference was not statistically significant.",
          "After surgery, a wound check is usually arranged in the first couple of weeks, and the removed gallbladder is often sent for laboratory examination, with the report discussed at follow-up. There is usually no need for a special diet. NICE advises that people should not need to avoid the foods and drinks that triggered their symptoms before the operation. If loose stools or discomfort persist, mention them at your follow-up visit."
        ],
        "bullets": []
      },
      {
        "heading": "Consultation at Akhil Clinic, Anna Nagar East",
        "paragraphs": [],
        "bullets": []
      }
    ]
  },
  "hernia/hernia-repair-surgery": {
    "conditionSlug": "hernia",
    "slug": "hernia-repair-surgery",
    "title": "Hernia Repair Surgery in Chennai | Dr. P.K. Asokan",
    "description": "Hernia repair (hernioplasty) in Chennai: which hernias need it, how mesh repair is done, return to work. Risks, recurrence and follow-up.",
    "sections": [
      {
        "heading": "Hernia repair surgery explained simply",
        "paragraphs": [
          "Hernioplasty is an operation that puts the bulging tissue back inside and reinforces the weak area with a sheet of surgical mesh. It can be done through a cut over the hernia, called open repair, or through small keyhole incisions, called laparoscopic repair. The mesh acts as a patch that the body's own tissue grows into, so the wall ends up stronger than with stitches alone. Many people go home on the day of surgery or the next morning. Surgery is the only treatment that closes a hernia in an adult; belts and trusses only hold it in. Groin hernia repair is among the commonest operations anywhere, with more than 20 million people undergoing inguinal hernia repair annually worldwide (HerniaSurge 2018). Not every hernia needs an operation straight away, and the decision depends on symptoms, size, type and general health. The surgeon examines the swelling while the person stands and lies down, and an ultrasound scan is sometimes used when the diagnosis is unclear. Outcomes differ between people, and like any operation, hernia repair carries risks such as pain, infection and recurrence, which are covered further down this page."
        ],
        "bullets": []
      },
      {
        "heading": "Which hernias need repair and which can wait",
        "paragraphs": [
          "Repair is usually advised for hernias that cause pain, limit work or daily activity, are growing, or are hard to push back. Femoral hernias are repaired soon after diagnosis because they are more likely to trap bowel, and groin hernias in women are treated the same way for that reason. For a man with a small inguinal hernia that causes little or no discomfort, watchful waiting is a reasonable option. A groin hernia that barely troubles a man can often be watched, but most such hernias end up needing an operation over time. In a randomised trial summarised by HerniaSurge, the estimated crossover rate from watchful waiting to surgery at 10 years was 68% among men with minimal symptoms (HerniaSurge 2018). Repair may be delayed or adjusted in people with severe heart or lung disease, poorly controlled diabetes, a recent heart attack, or an untreated chronic cough or constipation, since these raise the risks or make a return of the hernia more likely. Smokers are advised to stop well before surgery. Pregnant women with a small umbilical hernia usually wait until after delivery. A hernia that suddenly becomes painful, tense or red, cannot be pushed back, or comes with vomiting needs emergency assessment."
        ],
        "bullets": []
      },
      {
        "heading": "How a mesh patch strengthens the abdominal wall",
        "paragraphs": [
          "A hernia is a hole or thin patch in the layers of muscle and tough tissue, called fascia , that hold the abdomen in. Simply stitching the edges together puts them under tension, and that kind of repair can pull apart. Mesh spreads the load over a wider area. Most meshes are a light, flexible net made of polypropylene or a similar material. Over the weeks after surgery, the body lays down scar tissue through the holes in the net, fixing it in place and forming a strong new layer. Mesh lowers the chance of the hernia coming back compared with stitching alone. The 2023 HerniaSurge update states that one hernia recurrence was prevented for every 46 mesh repairs compared with non-mesh repairs (HerniaSurge update 2023). In open repair, the mesh is placed in front of the muscle layer, as in the Lichtenstein technique. In laparoscopic repair, known as TEP or TAPP, the mesh sits behind the muscle wall, where pressure inside the abdomen presses it firmly against the defect. For umbilical and incisional hernias, mesh can be placed in different layers of the wall depending on the size of the gap, and very small defects may sometimes be closed with stitches alone."
        ],
        "bullets": []
      },
      {
        "heading": "What happens in open and keyhole hernia repair",
        "paragraphs": [
          "In an open Lichtenstein repair , a cut is made over the groin crease. The surgeon frees the hernia sac, returns its contents to the abdomen and stitches a flat mesh over the back wall of the groin canal before closing the skin. This can be done under local, spinal or general anaesthesia. In laparoscopic repair, the surgeon makes a few small cuts, inflates the space with carbon dioxide gas and uses a camera to place the mesh from the inside. TAPP passes through the abdominal cavity, while TEP stays in the layer just outside it. Keyhole repair needs general anaesthesia and is well suited to hernias on both sides at once. Open and keyhole mesh repair are both accepted standard methods, and the choice depends on the hernia, the patient and the surgeon's experience. In one comparison quoted by HerniaSurge, laparoscopic TAPP/TEP took 65.7 minutes against 55.5 minutes for Lichtenstein repair (HerniaSurge 2018). The guidelines recommend day surgery for the majority of groin hernia repairs, provided support after discharge is organised. Umbilical and incisional repairs follow similar principles, with the mesh size matched to the defect and the approach chosen for the location."
        ],
        "bullets": []
      },
      {
        "heading": "Before the operation and the weeks after it",
        "paragraphs": [
          "Preparation usually includes blood tests, a heart tracing for older adults and a review of all medicines. Blood thinners and antiplatelet tablets may need to be paused on medical advice, and fasting instructions are given before spinal or general anaesthesia. Treating a chronic cough or constipation beforehand helps protect the repair. After surgery, walking the same day is encouraged. Pain is usually controlled with tablets for a few days, and the wound is kept clean and dry as advised. HerniaSurge recommends that patients resume normal activities without restrictions as soon as they feel comfortable. Most people can get back to normal routines as soon as they feel comfortable, guided by their surgeon. In a study of 60 men at an Air Force hospital in Kanpur (2020 to 2022), men managed their own daily personal tasks again after 2.7 days with TEP and 3.7 days with Lichtenstein repair , and returned to light work after about 14 to 16 days (Varshney et al., Cureus 2024). A study of 60 men in Karachi reported return to work after a mean of 5.3 days with TAPP and 6.8 days with Lichtenstein repair (Hakeem et al., Cureus 2023). Heavy manual work may take longer, and timing varies with the job and the hernia."
        ],
        "bullets": []
      },
      {
        "heading": "Complications to know about before hernia surgery",
        "paragraphs": [
          "Hernia repair is a common and generally safe operation, but problems can occur and recovery differs between people. Early issues include bruising, a seroma , which is a fluid collection under the wound, wound infection and difficulty passing urine after anaesthesia. Pooled studies in the HerniaSurge guidelines found more seromas but fewer wound infections and haematomas after laparoscopic repair than after open repair. Less common risks include injury to the bowel, bladder or blood vessels, and swelling or pain in the testicle on the operated side. Long-lasting groin pain is the most important late risk to discuss before surgery. HerniaSurge reports that the incidence of clinically significant chronic pain is in the 10 to 12% range, decreasing over time , while pain that disturbs daily activities or work affects 0.5 to 6% (HerniaSurge 2018). Laparo-endoscopic techniques are linked with less chronic pain and faster recovery than the Lichtenstein repair (HerniaSurge update 2023). The hernia can recur with any technique, more so with large hernias, smoking, obesity and repeated straining. Mesh infection is rare but may need removal of the mesh. Anaesthesia carries its own small risks, which are reviewed at the pre-operative check."
        ],
        "bullets": []
      },
      {
        "heading": "Waiting, supports and check-ups after repair",
        "paragraphs": [
          "For people who are not ready for surgery, or who have a groin hernia with minimal symptoms, watchful waiting with regular review is the main alternative. A truss or hernia belt may make a bulge more comfortable, but it does not repair the defect and is not advised as long-term treatment. Weight loss, treating a cough and avoiding constipation reduce strain but will not close the gap. Waiting is a safe choice for many people only when it comes with clear warning signs and planned reviews. In the long-term watchful waiting trial cited by HerniaSurge, the incidence of a hernia accident for the entire cohort was 0.2 per 100 person-years over 10 years of follow-up (HerniaSurge 2018). For umbilical and epigastric hernias, European Hernia Society guidance quotes a probability of needing emergency repair of 0.8% at one year under watchful waiting (EHS 2020). After an operation, a review visit checks the wound once it has begun to settle. Further visits are arranged if pain persists, a new lump appears, or the wound looks red or swollen. Anyone who notices a fresh bulge at the site should be examined, because a recurrent hernia is assessed again before deciding on a second repair."
        ],
        "bullets": []
      },
      {
        "heading": "Consultation at Akhil Clinic, Anna Nagar East",
        "paragraphs": [],
        "bullets": []
      }
    ]
  },
  "loose-abdominal-skin/abdominoplasty": {
    "conditionSlug": "loose-abdominal-skin",
    "slug": "abdominoplasty",
    "title": "Tummy Tuck Surgery in Chennai | Dr. P.K. Asokan",
    "description": "Tummy tuck (abdominoplasty) in Chennai: who it may suit, how loose skin and fat are removed, recovery. Risks, the scar and follow-up visits.",
    "sections": [
      {
        "heading": "What a tummy tuck is, in plain words",
        "paragraphs": [
          "A tummy tuck, or abdominoplasty , is an operation that removes a band of loose skin and fat from the lower abdomen. The remaining skin is pulled down so that it lies flatter. In most cases the surgeon also stitches the stretched front muscles closer together. The belly button stays in place and is brought out through a new opening in the tightened skin. A tummy tuck reshapes the abdomen; it is not a weight-loss operation, and your weight may barely change afterwards.",
          "This is a major operation, done under general anaesthesia in an operating theatre. In a United States database of 55,596 patients operated on between 2015 and 2022, the overall complication rate was 2.1% (Chaker et al., Aesthet Surg J 2024). Smaller studies that track every minor issue, such as fluid collections, report higher numbers, and results vary from person to person.",
          "It leaves a long scar low across the abdomen, usually placed where underwear will cover it. Stretch marks on the skin that is left behind stay as they are. Choosing it is a personal decision that only makes sense if the loose skin troubles you, not to please someone else or to match a picture. An examination first helps tell apart loose skin, a muscle gap, stored fat and a hernia, because each is handled differently."
        ],
        "bullets": []
      },
      {
        "heading": "Who may consider it and who should wait",
        "paragraphs": [
          "A tummy tuck may suit adults whose weight has stayed steady for some months, who are in good general health, who do not smoke, and whose loose skin has not improved with time. It also suits people who have finished having children, because a later pregnancy can stretch the skin and muscles again. The safest candidates are healthy, at a stable weight and realistic about what surgery can and cannot change.",
          "Some factors raise the chance of problems. A study of 25,478 abdominoplasties in the CosmetAssure insurance database found a higher risk with a body mass index of 30 or more (relative risk 1.3), age 55 or over (1.4) and male sex (1.8) (CosmetAssure study, Plast Reconstr Surg 2015). Smoking matters too: one series quoted in a 2017 review reported wound infection in 12.7% of smokers against 5% of non-smokers (Vidal et al., Arch Plast Surg 2017).",
          "It is usually better to wait if you are still losing weight, plan another pregnancy, have diabetes that is not under control, or have heart or lung disease that makes a long anaesthetic risky. People who want to lose weight rather than remove skin are better served by diet, exercise or a weight-loss programme first. A surgeon may also advise against it when expectations are higher than any operation can meet."
        ],
        "bullets": []
      },
      {
        "heading": "How removing skin and tightening muscle changes the abdomen",
        "paragraphs": [
          "The operation works in three ways. First, a cut is made low across the abdomen and the skin with its fat layer is lifted off the muscle wall, up towards the ribs. Second, if the two front muscles have separated, they are drawn together with strong stitches, a step called plication , which flattens a bulging lower abdomen. Third, the lifted skin is stretched downwards, the extra part is cut away, and the edges are joined.",
          "The tissue removed is mostly skin and the fat attached to it. In an Egyptian study of 67 women, the removed tissue weighed about 2.56 kg on average, ranging from 0.79 to 4.68 kg (Ghnnam et al., World J Plast Surg 2016). That weight is small next to total body weight, which is why the change is in shape rather than on the scale. The fat stored deep inside the abdomen, around the bowel and liver, is not touched by this operation.",
          "There are several versions. A mini tummy tuck uses a shorter cut and treats only skin below the belly button. An extended tummy tuck carries the cut round towards the hips. After very large weight loss, a vertical cut may be added as well, giving an inverted-T scar. Some surgeons combine the operation with liposuction of the flanks. The version suggested depends on how much loose skin there is, where it sits and the state of the muscles."
        ],
        "bullets": []
      },
      {
        "heading": "What happens on the day of the operation",
        "paragraphs": [
          "Before the operation the surgeon marks the planned cut while you stand, so the scar sits low and even. General anaesthesia is then given, so you are asleep throughout. The cut usually runs from hip to hip just above the pubic hair. A second small cut frees the belly button. The skin and fat are lifted, the muscles are tightened if needed, and the extra skin is trimmed. The belly button is stitched into its new opening, the wound is closed in layers, and thin tubes called drains may be left under the skin to remove fluid. A compression garment is put on at the end.",
          "Operating time depends on body size and how much is done. In the same Egyptian series, the operation took 80 to 180 minutes, about 124 minutes on average, and longer in women with a BMI above 30 (Ghnnam et al., World J Plast Surg 2016). Longer and combined operations carry more risk, so very long sessions are usually avoided. A 2017 review cited data showing that procedures lasting four hours or more had higher odds of complications (Vidal et al., Arch Plast Surg 2017).",
          "Most patients stay in hospital for at least one night, and some stay longer when drains are in or the operation was extensive. You are helped to sit up and walk on the same day or the next morning, which helps blood flow in the legs."
        ],
        "bullets": []
      },
      {
        "heading": "Getting ready and the weeks after surgery",
        "paragraphs": [
          "Preparation starts weeks ahead. Stopping smoking is the single most useful step, because nicotine narrows the small vessels that feed the healing skin. Blood sugar should be well controlled in people with diabetes. The team will review all medicines, including blood thinners, painkillers and herbal products, and some may be paused. Arranging help at home for the first few days makes the early weeks much easier.",
          "After surgery you will walk slightly bent forward for a few days so the stitched skin is not under strain. Pain is managed with tablets, and the compression garment is usually worn for several weeks. If drains were placed, they come out once the fluid slows; in the Egyptian series drains stayed in for 6.5 days on average, ranging from 3 to 18 days (Ghnnam et al., World J Plast Surg 2016).",
          "An article from the American Society of Plastic Surgeons describes a typical course: driving and light errands after a week or two, avoiding lifting and squatting for the first few weeks, and taking up to a month off work, with most patients feeling more normal at about eight weeks (ASPS 2019). Swelling and bruising can take up to three months to settle, and numbness or a pulling feeling near the scar can last for weeks or months. Your own timeline depends on your health, your job and the extent of the operation."
        ],
        "bullets": []
      },
      {
        "heading": "Possible problems after a tummy tuck",
        "paragraphs": [
          "Every operation carries risks, and a tummy tuck has a fairly long list. The commonest is a seroma , a pocket of clear fluid under the skin. A 2021 review of 143 studies with 27,834 patients worldwide put the pooled rate at 10.9% (seroma meta-analysis, Aesthetic Plast Surg 2021). Seromas are usually drained with a needle in the clinic, sometimes more than once.",
          "Bleeding under the skin (haematoma) and wound infection are less frequent. In the large United States database, haematoma occurred in 0.7%, infection in 0.6%, and clots in the leg or lung in about 0.2% each (Chaker et al., Aesthet Surg J 2024). Clots are the most serious risk, which is why early walking, leg stockings and sometimes blood-thinning injections are used.",
          "Other problems include slow healing or a small area of skin loss along the wound, which a 2017 review placed at 3% to 4.4% and noted is about three times more likely in smokers (Vidal et al., Arch Plast Surg 2017). The same review reported thick or raised scars in 1% to 3.7%. Numbness of the lower abdomen, uneven scar ends (dog ears), and a belly button that heals poorly can also occur. Most problems are minor and settle with treatment, but some need a second, smaller operation. Overall, the review estimated local problems at 10% to 20% and general medical problems at under 1%."
        ],
        "bullets": []
      },
      {
        "heading": "Other options and check-ups after surgery",
        "paragraphs": [
          "A tummy tuck is not the only route. If the main issue is fat rather than loose skin, steady weight loss and exercise come first. Liposuction alone can remove fat where the skin still has good tone, but it does not tighten loose skin. Physiotherapy exercises can improve how a muscle gap after pregnancy works, even if they do not close it completely. A hernia at the belly button or in an old scar may need its own repair. Supportive garments are a simple non-surgical choice for some people.",
          "When surgery is chosen, smaller versions may be enough. In the 2024 United States database, the complication rate was 1.81% after a mini tummy tuck and 2.11% after a conventional one (Chaker et al., Aesthet Surg J 2024), although a mini version suits only a small excess of skin under the navel.",
          "Regular review visits in the first weeks catch fluid collections and wound problems early. In the Egyptian series, seromas appeared one to three weeks after surgery and were treated by repeated drainage with a syringe (Ghnnam et al., World J Plast Surg 2016). Stitches or clips are checked or removed, drains are taken out, and the scar is reviewed over the following year as it slowly flattens and fades. Keeping your weight steady helps the result hold."
        ],
        "bullets": []
      },
      {
        "heading": "Consultation at Akhil Clinic, Anna Nagar East",
        "paragraphs": [],
        "bullets": []
      }
    ]
  },
  "piles/laser-piles-treatment": {
    "conditionSlug": "piles",
    "slug": "laser-piles-treatment",
    "title": "Laser Piles Treatment in Chennai | Dr. P.K. Asokan",
    "description": "Laser piles treatment in Chennai: which grades of piles suit laser, how it is done and how recovery goes. Risks, follow-up and other options.",
    "sections": [
      {
        "heading": "Laser piles treatment explained simply",
        "paragraphs": [
          "Laser piles treatment uses a thin laser fibre to shrink swollen haemorrhoids from the inside. The surgeon passes the fibre into each pile and fires short bursts of energy. The heat seals the small blood vessels supplying the pile, so it shrinks and scars down over the following weeks. Laser treatment aims to shrink piles without cutting away the skin of the anal canal, so the wound is very small. In one NHS hospital leaflet, the procedure usually takes around 30 minutes (East and North Herts NHS 2025) and most people go home the same day. Different centres use different laser methods. The commonest is laser haemorrhoidoplasty , often shortened to LHP, where the fibre goes inside the pile. Another method aims the laser at the small arteries above the pile. In India, the term \"laser haemorrhoidectomy\" is often used loosely for both. Laser is not right for every pile. It is mainly used for internal piles of grades II and III that have not settled with diet changes, medicines or banding. Very large piles with a lot of loose skin may still need standard surgery. Results vary from person to person, and some piles return over time. Your surgeon will examine you, grade your piles and explain whether laser is a sensible choice for you."
        ],
        "bullets": []
      },
      {
        "heading": "Which piles respond to laser and which may not",
        "paragraphs": [
          "Laser suits adults with internal haemorrhoids that bleed or come down during stools and go back in by themselves or with a push. These are grade II and grade III piles. Many surgeons consider laser after simple measures such as fibre, fluids and stool softeners have not given enough relief. The 2024 American Society of Colon and Rectal Surgeons guideline places office banding first for most grade I and II piles, and surgical excision for grade III and IV piles with prolapse. Laser sits between these choices. Laser works less well for grade IV piles that stay outside all the time. In one study quoted by a 2025 international expert panel, symptoms came back in 50% of 12 grade IV patients, against 17.6% of 91 grade II to III patients (Tech Coloproctol 2025). Laser may also not suit people with large external skin tags, an acutely painful thrombosed external pile, an anal fissure or fistula needing separate surgery, active inflammatory bowel disease, or a bleeding disorder. People on blood thinners need a plan made with the doctor who prescribed them. Rectal bleeding is not always from piles. Older adults, people with a family history of bowel cancer and those with a change in bowel habit may need a colonoscopy before any piles procedure."
        ],
        "bullets": []
      },
      {
        "heading": "How laser energy shrinks a haemorrhoid",
        "paragraphs": [
          "A haemorrhoid is a cushion of small blood vessels held in loose tissue. In laser haemorrhoidoplasty , the surgeon makes a tiny entry point at the outer edge of the pile and slides a fine fibre into its centre. Laser energy is released in short pulses as the fibre is drawn back. A 2024 review by Indian authors describes diode lasers run at 12 to 15 watts in pulsed mode (Surya and Gharde 2024), often at a wavelength of 1470 nm. The heat closes the blood supply inside the pile and makes the tissue contract, so the pile shrinks while the lining over it stays intact. Over the following weeks, the treated tissue firms up with scarring, which also helps hold the anal cushions back in place. A second method, sometimes called the haemorrhoidal laser procedure or HeLP, aims at the arteries instead. A Doppler probe finds the small branches of the superior rectal artery about 4 cm above the dentate line, and each branch is sealed with laser. In a Mumbai-led series of 100 patients, a median of nine branches were treated per person (HeLP series 2021). Because both methods avoid a large open wound, recovery is usually quicker than after cutting surgery, but the body still needs time to heal fully."
        ],
        "bullets": []
      },
      {
        "heading": "What happens on the day of laser treatment",
        "paragraphs": [
          "Laser treatment for piles is usually a day-case procedure . You are asked to come with an empty stomach if a general or spinal anaesthetic is planned. Some centres give a small enema on the morning of treatment to clear the lower bowel. The type of anaesthesia differs between centres. An NHS leaflet describes general anaesthesia, published reviews describe spinal anaesthesia, and in one Indian series of 100 patients most procedures were done without any anaesthesia. You lie on your back with legs raised, or face down, depending on the surgeon's preference. The surgeon gently places a short tube called a proctoscope in the anus to see each pile. The fibre is then placed into every pile in turn and the laser is fired. An ice pack or a soft dressing may be applied afterwards. The treatment itself is short, and most people walk home within hours. In a 174-patient study of grade III piles, mean operating time was 13 minutes for laser against 18 minutes for open excision (Langenbecks Arch Surg 2023). In the Indian series, 96% of people went home six to eight hours after treatment. You are watched until you pass urine and can walk comfortably, and then given pain relief, stool softeners and written instructions for home."
        ],
        "bullets": []
      },
      {
        "heading": "Getting ready and recovering after laser",
        "paragraphs": [
          "Before treatment, the team checks your blood count, blood sugar and any heart or lung problems. Tell them about every medicine, especially anticoagulants and antiplatelet tablets, as these may need to be paused under medical advice. Start fibre and plenty of water a few days before, so the first stool after treatment is soft. Most people return to light daily activity within a few days, but full healing inside the anal canal takes longer. In the same 174-patient study, people returned to daily activity in a mean of 2.1 days after laser, compared with 5.8 days after open surgery (Langenbecks Arch Surg 2023). Some bleeding with stools was common early on in that study, reported by 41.9% of laser patients on day 1 and 25.8% on day 3, with none after day 7. Mild swelling, a sense of fullness and some mucus leakage are also common in the first week. Warm water sitz baths two or three times a day can ease soreness. Take pain relief and stool softeners as advised, and avoid straining or sitting on the toilet for long periods. Avoid heavy lifting and cycling for about two weeks. Seek help quickly for heavy bleeding, fever, rising pain or difficulty passing urine."
        ],
        "bullets": []
      },
      {
        "heading": "Possible side effects of laser for piles",
        "paragraphs": [
          "Laser treatment is less invasive than cutting surgery, but it is still a procedure with risks. Bleeding, a painful clot in a pile and return of piles are the main risks to know about. A 2025 international consensus on laser haemorrhoidoplasty summarised published reports and found bleeding after treatment in 0 to 7.6% of patients and acute thrombosis in 4 to 10% (Tech Coloproctol 2025). Thrombosis means a clot forms in a treated pile, causing a tender lump that usually settles with medicines and sitz baths. Other possible effects include swelling of the anal skin, short-term difficulty passing urine after spinal anaesthesia, infection, and a small burn of the skin near the entry point. Uncommon but serious problems have been reported. In one study of 50 patients described in a 2024 review, 9 people (18%) had complications, including two fistulas and one case of incontinence. Recurrence also matters. One retrospective series cited by the consensus panel found piles had returned in 9.4% of patients at 12 months and 21.6% at 24 months. Results depend on the grade of the piles, the technique and energy used, and bowel habits afterwards. Your surgeon should explain these risks in relation to your own piles before you agree to treatment."
        ],
        "bullets": []
      },
      {
        "heading": "Other choices for piles and follow-up visits",
        "paragraphs": [
          "Laser is one option among several. Changes in diet and bowel habit come first for most people: fibre, fluids and not straining. A Cochrane review summarised in American Family Physician found that more fibre reduced persistent symptoms by 53% (AFP 2025). For grade I to II piles, rubber band ligation in the outpatient clinic is a common next step. In a 2024 randomised trial of 70 adults with grade II piles, laser and banding gave similar recurrence at one year, though laser patients returned to normal activity sooner (BMC Surg 2024). For large piles of grades III and IV, open haemorrhoidectomy or stapled surgery remain standard choices. Excision surgery hurts more early on, but it keeps prolapse from returning more reliably than laser. In the 174-patient study, prolapse came back in 18.9% after laser against 1.1% after open surgery over about two years. A small randomised trial of 60 patients found recurrence of 6.7% after laser and 10% after haemorrhoidectomy at 12 months. A review visit is usually planned a few weeks after treatment to check healing and bowel habits. Return sooner if bleeding, pain or a lump persists. Keeping stools soft over the long term helps protect against new piles forming."
        ],
        "bullets": []
      },
      {
        "heading": "Consultation at Akhil Clinic, Anna Nagar East",
        "paragraphs": [],
        "bullets": []
      }
    ]
  },
  "torn-earlobe/earlobe-repair": {
    "conditionSlug": "torn-earlobe",
    "slug": "earlobe-repair",
    "title": "Torn Earlobe Repair in Chennai | Dr. P.K. Asokan",
    "description": "Torn earlobe repair in Chennai: how a split earlobe is stitched under local anaesthesia and how it heals. When you can pierce the ear again.",
    "sections": [
      {
        "heading": "Earlobe repair explained simply",
        "paragraphs": [
          "Earlobe repair is a small operation that joins the two edges of a split earlobe so that it heals as one piece again. The ear is numbed with an injection, the thin skin that has grown over each edge of the split is trimmed away, and the fresh edges are stitched together. It is a short day procedure under local anaesthesia, and most adults go home soon after.",
          "The operation is quick. In an Indian series of 75 repaired earlobes from a government medical college, the mean operating time was 20 minutes per earlobe (Sadasivan and Kochunarayanan, Cureus 2020). Both ears can often be repaired at the same sitting.",
          "In many techniques the old piercing track is closed completely and the ear is pierced again later, a little away from the scar. Some surgeons instead keep a small channel open with a fine plastic tube while the lobe heals, so that a light earring can be worn afterwards. A thin scar remains on the front and back of the lobe and along its lower border.",
          "Results vary. The repaired lobe can split again if heavy earrings are worn through the same weak spot, and a small notch can form at the lower edge as the scar matures. Talking through the type of tear, your earring habits and your plans for piercing helps the surgeon choose the right closure technique for you."
        ],
        "bullets": []
      },
      {
        "heading": "Who can have a split earlobe stitched",
        "paragraphs": [
          "Earlobe repair suits most people with a complete split, a partial split, or a piercing hole that has stretched into a long slit. It also suits people with gauged or stretched lobes who want them closed. Adults are usually treated under local anaesthesia while awake. Children can also be treated, though young children usually need a general anaesthetic so they keep still. In the Nigerian record review, 9 of the 12 patients (75%) were children aged two years or younger, and they were repaired under general anaesthesia (Abubakar and Okpechi, ECAJS 2022).",
          "Some people may need to wait or take extra precautions. An ear that is red, swollen or discharging pus should be treated for infection first. People who take blood thinners should discuss them with the surgeon before the day, and should not stop them on their own. A metal allergy that caused the original damage needs to be kept in mind when choosing future earrings.",
          "People who have formed a keloid , a thick, overgrown scar, after an earlier piercing or wound need special thought, because surgery on the ear can set off another one. A 2019 Chinese study of earlobe keloids noted that the incidence of earlobe keloids after ear piercing has been estimated at 2.5% (Liu and Yuan, Arch Dermatol Res 2019). If you have had keloids before, tell the surgeon at the first visit."
        ],
        "bullets": []
      },
      {
        "heading": "Why the two edges must be freshened before stitching",
        "paragraphs": [
          "Once a split has been present for a few weeks, each inner edge is covered by a layer of healed skin, called epithelium . Skin-covered surfaces cannot stick to each other, so stitching them as they are would fail. The repair therefore starts by trimming a thin strip from each edge to expose raw tissue that can knit together. Removing that healed lining is what allows the two halves to join into one lobe.",
          "How the edges are cut matters for the final shape. A plain straight-line closure tends to tighten as the scar contracts, which can pull up the lower border and leave a small notch or a groove. To spread this pull, surgeons use shaped cuts: a Z-plasty, an L-plasty, an inverted V, or a small triangular flap that breaks up the line of the scar.",
          "The choice depends on whether the tear is partial or complete. In the Thiruvananthapuram series, 33 of the 75 earlobes had a complete split, while 37 had a partial one (Sadasivan and Kochunarayanan, Cureus 2020), and the authors matched the technique to each type. A 10-year American review of 43 patients repaired with a Z-plasty found that one patient developed notching that needed revision (Narasimhan and Jackson, Eur J Plast Surg 2010). Partial tears with a thin bridge are often converted into a complete split first so the edges can be lined up neatly."
        ],
        "bullets": []
      },
      {
        "heading": "Steps of the procedure under local anaesthesia",
        "paragraphs": [
          "The ear is cleaned and the planned cuts are marked. Numbing medicine is then injected. In the Indian series, a nerve block near the great auricular nerve, which supplies the lower ear, was combined with local injection around the lobe (Sadasivan and Kochunarayanan, Cureus 2020). You stay awake and can talk during the procedure, but you should feel only pressure, not sharp pain.",
          "The surgeon trims the skin-covered edges of the split and shapes the cut according to the chosen technique. The raw surfaces are brought together and stitched on the front, the back and the lower border, usually with very fine stitches. Some techniques add a small flap or a tube to keep a piercing channel. A light dressing or tape is applied at the end.",
          "The whole visit is short, and you can usually travel home the same day. A Cleveland Clinic patient guide states that an earlobe repair takes less than an hour to complete (Cleveland Clinic 2025). Stitches that do not dissolve come out within about a week: on the fifth day after surgery in the Indian series (Cureus 2020) and on the seventh day in a small Korean series (Park et al., Arch Craniofac Surg 2017). Pain after the anaesthetic wears off is usually mild and managed with simple tablets. Ask the team which painkiller suits you, since some can increase bleeding."
        ],
        "bullets": []
      },
      {
        "heading": "Before the repair and while the ear heals",
        "paragraphs": [
          "Before the repair, remove all earrings from the affected ear and let any irritation settle. For people with gauged lobes, one American case series advised removing the jewellery at least one month before repair (Scott et al., J Cutan Aesthet Surg 2021), so the stretched tissue can shrink a little. Tell the surgeon about any blood thinners, allergies and past keloids. Eat normally on the day, since no general anaesthetic is used for adults.",
          "In the first days, mild swelling and bruising are common and usually settle within a few days. Sleeping with your head raised on pillows for the first few nights helps. Keep the wound clean and dry as advised, and avoid sleeping on that side. Protecting the lobe from pulls and pressure while it heals reduces the chance of the split opening again. In a Korean series, the scar was taped for two weeks after the stitches came out and a silicone scar ointment was used for six months (Park et al., Arch Craniofac Surg 2017).",
          "Advice on wearing earrings again varies between surgeons. The Thiruvananthapuram authors allowed a weightless earring from three to six weeks, and normal earrings after six weeks (Cureus 2020). A Z-plasty review advised waiting at least one month before piercing again (Eur J Plast Surg 2010), while the Cleveland Clinic guide mentions three to six months. Your surgeon will give a timeline based on the technique used."
        ],
        "bullets": []
      },
      {
        "heading": "Problems that can follow an earlobe repair",
        "paragraphs": [
          "Earlobe repair is a minor procedure, but problems can still occur. The most common concern is the shape of the scar. In the Thiruvananthapuram series followed for 12 months, notching at the lower border occurred in 2.6%, a bulge in 4% and a groove along the scar in 2.7% (Sadasivan and Kochunarayanan, Cureus 2020). A small notch or groove is the most likely problem, and it can usually be corrected with a minor revision.",
          "The tear can also come back. In the same series, the split recurred in 3 earlobes (4%) , two of them in people who went back to wearing ornaments made of non-gold metal. Heavy earrings and sudden pulls remain the main reasons a repaired lobe splits again.",
          "Infection and bleeding are uncommon. In the Z-plasty review mentioned above, one patient had a collection of blood with infection that settled on antibiotics (Narasimhan and Jackson, Eur J Plast Surg 2010). Other possible problems include a slight difference in size or shape between the two lobes, temporary numbness, sensitivity, and a visible scar. A hypertrophic scar or keloid can form in people prone to them, and keloids may need separate treatment such as steroid injections. Report increasing pain, redness, swelling or discharge to the team promptly."
        ],
        "bullets": []
      },
      {
        "heading": "Other choices and review visits",
        "paragraphs": [
          "Surgery is not the only choice. Some people decide to leave a split lobe as it is and wear clip-on earrings instead. Small stretched holes from gauges may shrink by themselves: an American case series noted that gauged holes under 10 mm generally close without surgery (Scott et al., J Cutan Aesthet Surg 2021), although shrinking can take months to years. Lighter earrings and earring supports, small adhesive patches worn behind the lobe, can reduce further stretching of a lobe that has not yet split.",
          "Once a lobe has split completely, however, it will not rejoin without an operation. Repair is the only way to make a fully split earlobe one piece again. An existing keloid on the lobe needs its own treatment plan, which may combine surgery with other measures, and is planned separately from a simple tear.",
          "Review visits follow the repair. The first is usually about a week later to check the wound and remove stitches. Further visits check how the scar is settling and whether any notch is forming. In the Indian series, follow-up continued for 12 months (Sadasivan and Kochunarayanan, Cureus 2020). Choosing gold or other well-tolerated metals, avoiding heavy ornaments on the repaired lobe and taking earrings off before sleep all lower the chance of another tear."
        ],
        "bullets": []
      },
      {
        "heading": "Consultation at Akhil Clinic, Anna Nagar East",
        "paragraphs": [],
        "bullets": []
      }
    ]
  }
};
