// Built from the marked slides and the organism tables; only organism and disease are needed for the final.
export default {
"id": "5",
"title": "URTI",
"ar": "التنفس العلوي (محاضرة 5)",
"color": "#e06f6f",
"theme": "throat",
"scope": "المطلوب بالفاينل: **المسبب ومرضه بس**. أعمار التطعيم مو معك.",
"objectives": [
[
"مين يسوي الزكام؟",
"**Rhinovirus** و **coronavirus** أشهرهم."
],
[
"مين يسوي Croup؟",
"**Parainfluenza virus**."
],
[
"مين يسوي Mononucleosis؟",
"**EBV**."
],
[
"وش يسوي S. pyogenes بالحلق وبعده؟",
"Pharyngitis ← scarlet fever، ‏**rheumatic fever**، ‏**glomerulonephritis**."
],
[
"مين يسوي Otitis media و sinusitis؟",
"**S. pneumoniae** و **H. influenzae**."
],
[
"مين يسوي Epiglottitis؟",
"**H. influenzae type b**."
]
],
"zubda": [
[
"🤧",
"Rhino = أنف",
"**Rhinovirus** و coronavirus ← common cold."
],
[
"🐶",
"Para = كلب ينبح",
"**Parainfluenza** ← croup."
],
[
"🏊",
"Adeno = عيون المسبح",
"**Pharyngoconjunctival fever**."
],
[
"💋",
"EBV = بوسة",
"**Infectious mononucleosis**."
],
[
"🤰",
"CMV = الحامل",
"**Congenital CMV** و glandular fever-type."
],
[
"🐹",
"Mumps = خدود",
"**Parotitis**, orchitis, pancreatitis."
],
[
"❤️",
"S. pyogenes يعض القلب",
"Pharyngitis, scarlet fever, **rheumatic fever**, AGN."
],
[
"👂",
"الأذن والجيوب",
"**S. pneumoniae** + **H. influenzae**."
],
[
"🚨",
"Epiglottitis",
"**H. influenzae type b**."
]
],
"summary": [
{
"h": "الفيروسات",
"t": [
[
"المسبب",
"المرض"
],
[
"Rhinovirus, Coronavirus",
"Common cold"
],
[
"Adenovirus",
"Cold, pharyngitis, pharyngoconjunctival fever"
],
[
"Parainfluenza",
"Cold, croup, bronchitis, bronchiolitis, pneumonia"
],
[
"RSV",
"Cold, acute otitis media"
],
[
"Influenza, SARS-CoV-2",
"Pharyngitis and tonsillitis"
],
[
"Enterovirus, HSV",
"Painful oral ulcers"
],
[
"EBV",
"Pharyngitis, infectious mononucleosis"
],
[
"CMV",
"Glandular fever-type, congenital CMV"
],
[
"Mumps",
"Parotitis, orchitis, pancreatitis"
]
]
},
{
"h": "البكتيريا",
"t": [
[
"المسبب",
"المرض"
],
[
"S. pyogenes",
"Pharyngitis, scarlet fever, rheumatic fever, AGN, pneumonia"
],
[
"S. pneumoniae",
"Acute otitis media, acute sinusitis"
],
[
"H. influenzae",
"Pharyngitis, otitis media, sinusitis, epiglottitis, meningitis"
]
]
}
],
"links": [
[
"mumps",
"هامستر",
"Mumps = خدود هامستر منفوخة. ‏**P**arotid، ‏**O**rchitis، ‏**P**ancreas = **POP**."
],
[
"ebv",
"EBV = Everybody's Kissing Virus",
"تنتقل باللعاب ← mononucleosis."
],
[
"cmv",
"CMV = Congenital Mom Virus",
"من الأم للجنين."
],
[
"spyogenes",
"يلحس المفصل ويعض القلب",
"Rheumatic fever: بعد **الحلق بس**."
],
[
"pneumococcus",
"أذن وجيوب",
"Pneumo + Hib = جيران بالأذن والجيوب."
],
[
"hinfluenzae",
"سداد الحلق",
"epi**GLOTTIS** = غطا البلعوم ينفخ. Hib."
]
],
"microbes": [
{
"id": "mumps",
"n": "Mumps virus",
"tag": "الهامستر",
"dis": "Parotitis, orchitis, pancreatitis",
"key": "Parotid"
},
{
"id": "ebv",
"n": "Epstein–Barr virus (EBV)",
"tag": "فيروس البوسة",
"dis": "Infectious mononucleosis",
"key": "Saliva",
"dx": "CD21 on B cells"
},
{
"id": "cmv",
"n": "Cytomegalovirus (CMV)",
"tag": "يخاف على الجنين منه",
"dis": "Congenital CMV, glandular fever-type illness",
"key": "Congenital"
},
{
"id": "spyogenes",
"n": "Streptococcus pyogenes",
"tag": "يعض القلب",
"dis": "Pharyngitis, scarlet fever, rheumatic fever, AGN",
"key": "Rheumatic fever"
},
{
"id": "pneumococcus",
"n": "Streptococcus pneumoniae",
"tag": "حق الأذن",
"dis": "Acute otitis media, acute sinusitis",
"key": "Ear + sinus"
},
{
"id": "hinfluenzae",
"n": "Haemophilus influenzae",
"tag": "سداد الحلق",
"dis": "Otitis media, sinusitis, epiglottitis, meningitis",
"key": "Epiglottitis"
},
{
"id": "hsv",
"n": "HSV",
"tag": "قرح الفم",
"dis": "Painful oral ulcers",
"key": "Ulcers"
}
],
"compare": [
{
"h": "EBV ضد CMV",
"t": [
[
"",
"EBV",
"CMV"
],
[
"المرض",
"Infectious mononucleosis",
"Glandular fever-type"
],
[
"الجنين",
"❌",
"✅ congenital"
],
[
"الانتقال",
"Saliva",
"Saliva, urine, milk, blood, placenta"
]
]
},
{
"h": "بعد S. pyogenes",
"t": [
[
"",
"Rheumatic fever",
"AGN"
],
[
"الضرر",
"Cross-reactive antibodies",
"Immune complex"
],
[
"المكان",
"Heart, joints",
"Glomeruli"
]
]
}
],
"pairs": [
[
"Rhinovirus",
"Common cold"
],
[
"Parainfluenza virus",
"Croup"
],
[
"Adenovirus",
"Pharyngoconjunctival fever"
],
[
"EBV",
"Infectious mononucleosis"
],
[
"CMV",
"Congenital CMV"
],
[
"Mumps virus",
"Parotitis + orchitis"
],
[
"S. pyogenes (toxin)",
"Scarlet fever"
],
[
"S. pyogenes (antibodies)",
"Rheumatic fever"
],
[
"S. pyogenes (immune complex)",
"Acute glomerulonephritis"
],
[
"Streptococcus pneumoniae",
"Otitis media + sinusitis"
],
[
"H. influenzae type b",
"Acute epiglottitis"
],
[
"Enterovirus / HSV",
"Painful oral ulcers"
]
],
"facts": [
{
"f": "Common cold",
"v": [
{
"q": "The common cold is most often caused by:",
"o": [
"Rhinovirus and coronavirus",
"EBV and CMV",
"S. pyogenes",
"Mumps virus"
],
"w": "الأنف = Rhino.",
"x": [
"",
"glandular fever.",
"pharyngitis.",
"parotitis."
]
},
{
"q": "A healthy man has sneezing and runny nose with no fever. The likely agent is:",
"o": [
"Rhinovirus",
"EBV",
"Streptococcus pneumoniae",
"Mumps virus"
],
"w": "زكام.",
"x": [
"",
"Infectious mononucleosis",
"Lobar pneumonia, otitis media",
"Parotitis, orchitis"
]
},
{
"q": "Which virus's preferred site is the nasopharynx?",
"o": [
"Rhinovirus",
"CMV",
"HPV",
"Mumps virus"
],
"w": "Nasopharynx.",
"x": [
"",
"Congenital CMV",
"Warts, cervical cancer",
"Parotitis, orchitis"
]
}
]
},
{
"f": "Croup",
"v": [
{
"q": "Croup (laryngotracheitis) is caused mainly by:",
"o": [
"Parainfluenza virus",
"Rhinovirus",
"EBV",
"Adenovirus"
],
"w": "Para.",
"x": [
"",
"Common cold",
"Infectious mononucleosis",
"Pharyngoconjunctival fever"
]
},
{
"q": "A 2-year-old has a barking cough and stridor. The virus is:",
"o": [
"Parainfluenza virus",
"Mumps virus",
"CMV",
"Coronavirus"
],
"w": "نباح = croup.",
"x": [
"",
"Parotitis, orchitis",
"Congenital CMV",
"Common cold"
]
},
{
"q": "Which virus can cause a cold, croup, bronchiolitis and pneumonia?",
"o": [
"Parainfluenza virus",
"Rhinovirus",
"Mumps virus",
"EBV"
],
"w": "multiple sites.",
"x": [
"",
"Common cold",
"Parotitis, orchitis",
"Infectious mononucleosis"
]
}
]
},
{
"f": "Adenovirus",
"v": [
{
"q": "Pharyngoconjunctival fever is caused by:",
"o": [
"Adenovirus",
"Rhinovirus",
"Parainfluenza virus",
"Mumps virus"
],
"w": "Adeno.",
"x": [
"",
"Common cold",
"Croup",
"Parotitis, orchitis"
]
},
{
"q": "After swimming camp, children have sore throat, fever and red eyes. The agent is:",
"o": [
"Adenovirus",
"CMV",
"Haemophilus influenzae",
"Streptococcus pyogenes"
],
"w": "حلق + عيون.",
"x": [
"",
"Congenital CMV",
"Epiglottitis, otitis media",
"Erysipelas, scarlet fever, necrotising fasciitis"
]
},
{
"q": "Which sign makes adenovirus more likely than rhinovirus?",
"o": [
"Conjunctivitis",
"Sneezing",
"Runny nose",
"Nasal obstruction"
],
"w": "العيون.",
"x": [
"",
"زكام عادي.",
"زكام عادي.",
"زكام عادي."
]
}
]
},
{
"f": "EBV",
"v": [
{
"q": "Infectious mononucleosis is caused by:",
"o": [
"EBV",
"CMV",
"Mumps virus",
"HSV"
],
"w": "kissing disease.",
"x": [
"",
"Congenital CMV",
"Parotitis, orchitis",
"Cold sores, genital herpes"
]
},
{
"q": "A 19-year-old has fever, tonsillitis, lymph nodes and a big spleen. The virus is:",
"o": [
"EBV",
"Rhinovirus",
"Parainfluenza virus",
"VZV"
],
"w": "طحال + شاب.",
"x": [
"",
"Common cold",
"Croup",
"Chickenpox, shingles"
]
},
{
"q": "Another virus gives a glandular fever-type illness but is famous for harming the fetus. It is:",
"o": [
"CMV",
"EBV",
"Mumps virus",
"Adenovirus"
],
"w": "Congenital CMV.",
"x": [
"",
"Infectious mononucleosis",
"Parotitis, orchitis",
"Pharyngoconjunctival fever"
]
}
]
},
{
"f": "CMV",
"v": [
{
"q": "Which virus causes congenital infection with CNS damage and growth restriction?",
"o": [
"CMV",
"EBV",
"Rhinovirus",
"Parainfluenza virus"
],
"w": "CMV.",
"x": [
"",
"Infectious mononucleosis",
"Common cold",
"Croup"
]
},
{
"q": "Retinitis in a patient with AIDS suggests:",
"o": [
"CMV",
"Mumps virus",
"Rhinovirus",
"EBV"
],
"w": "مناعة ضعيفة.",
"x": [
"",
"Parotitis, orchitis",
"Common cold",
"Infectious mononucleosis"
]
},
{
"q": "A newborn is small with CNS damage after the mother had a silent infection in pregnancy. The disease is:",
"o": [
"Congenital CMV",
"Croup",
"Parotitis",
"Epiglottitis"
],
"w": "من المشيمة.",
"x": [
"",
"Parainfluenza",
"Mumps",
"H. influenzae type b"
]
}
]
},
{
"f": "Mumps",
"v": [
{
"q": "Parotitis is caused by:",
"o": [
"Mumps virus",
"EBV",
"CMV",
"Streptococcus pyogenes"
],
"w": "Mumps.",
"x": [
"",
"Infectious mononucleosis",
"Congenital CMV",
"Erysipelas, scarlet fever, necrotising fasciitis"
]
},
{
"q": "A 25-year-old man has swollen cheeks, then testicular pain. The virus is:",
"o": [
"Mumps virus",
"HPV",
"HSV",
"Adenovirus"
],
"w": "orchitis.",
"x": [
"",
"Warts, cervical cancer",
"Cold sores, genital herpes",
"Pharyngoconjunctival fever"
]
},
{
"q": "Which organ set belongs to mumps?",
"o": [
"Parotid, testis, pancreas",
"Heart, joints, skin",
"Middle ear and sinuses",
"Larynx and trachea"
],
"w": "POP.",
"x": [
"",
"rheumatic fever.",
"S. pneumoniae.",
"croup."
]
}
]
},
{
"f": "S. pyogenes بالحلق",
"v": [
{
"q": "Which bacterium causes pharyngitis with purulent tonsillar exudate and scarlet fever?",
"o": [
"Streptococcus pyogenes",
"Streptococcus pneumoniae",
"Haemophilus influenzae",
"Staphylococcus aureus"
],
"w": "GAS.",
"x": [
"",
"Lobar pneumonia, otitis media",
"Epiglottitis, otitis media",
"Impetigo, abscess, SSSS, TSS"
]
},
{
"q": "A child has sore throat, a red punctate rash and a swollen red tongue. The disease is:",
"o": [
"Scarlet fever",
"Infectious mononucleosis",
"Croup",
"Parotitis"
],
"w": "red tongue + rash.",
"x": [
"",
"EBV",
"Parainfluenza",
"Mumps"
]
},
{
"q": "The rash of scarlet fever is due to:",
"o": [
"an erythrogenic toxin",
"immune complexes",
"a virus in skin",
"cross-reactive antibodies"
],
"w": "toxin.",
"x": [
"",
"AGN.",
"لا.",
"RF."
]
}
]
},
{
"f": "Rheumatic fever",
"v": [
{
"q": "Rheumatic fever follows infection with:",
"o": [
"Streptococcus pyogenes",
"Streptococcus pneumoniae",
"Haemophilus influenzae",
"EBV"
],
"w": "بعد الحلق بس.",
"x": [
"",
"Lobar pneumonia, otitis media",
"Epiglottitis, otitis media",
"Infectious mononucleosis"
]
},
{
"q": "Two weeks after pharyngitis a boy has arthritis, chorea and myocarditis. The disease is:",
"o": [
"Rheumatic fever",
"Scarlet fever",
"Parotitis",
"Croup"
],
"w": "قلب ومفاصل.",
"x": [
"",
"S. pyogenes",
"Mumps",
"Parainfluenza"
]
},
{
"q": "Why does S. pyogenes pharyngitis damage the heart?",
"o": [
"Antibodies cross-react with heart antigens",
"Bacteria grow in the valves",
"Immune complexes block coronary arteries",
"A toxin stops acetylcholine"
],
"w": "Cross-reactive.",
"x": [
"",
"مو suppurative.",
"AGN بالكلية.",
"Botulism."
]
}
]
},
{
"f": "AGN",
"v": [
{
"q": "Hematuria, proteinuria, edema and hypertension 1–2 weeks after a streptococcal infection indicate:",
"o": [
"Acute glomerulonephritis",
"Rheumatic fever",
"Scarlet fever",
"Infectious mononucleosis"
],
"w": "كلية.",
"x": [
"",
"S. pyogenes بعد الحلق",
"S. pyogenes",
"EBV"
]
},
{
"q": "AGN is caused by which mechanism after S. pyogenes?",
"o": [
"Immune complex deposition",
"Exotoxin",
"Cross-reactive antibodies",
"Direct viral damage"
],
"w": "complex بالـglomeruli.",
"x": [
"",
"scarlet.",
"RF.",
"لا."
]
},
{
"q": "Which organism links scarlet fever, rheumatic fever and AGN?",
"o": [
"Streptococcus pyogenes",
"Staphylococcus aureus",
"Haemophilus influenzae",
"Streptococcus pneumoniae"
],
"w": "كلها وحدة.",
"x": [
"",
"Impetigo, abscess, SSSS, TSS",
"Epiglottitis, otitis media",
"Lobar pneumonia, otitis media"
]
}
]
},
{
"f": "Otitis و sinusitis",
"v": [
{
"q": "Acute otitis media is commonly caused by:",
"o": [
"S. pneumoniae and H. influenzae",
"EBV and CMV",
"Mumps virus",
"S. pyogenes and EBV"
],
"w": "جيران الأذن.",
"x": [
"",
"glandular fever.",
"parotitis.",
"حلق."
]
},
{
"q": "A child has a cold, then a painful ear with a bulging drum. Which bacterium is likely?",
"o": [
"Streptococcus pneumoniae",
"Streptococcus pyogenes",
"Bordetella pertussis",
"Clostridium perfringens"
],
"w": "otitis.",
"x": [
"",
"Erysipelas, scarlet fever, necrotising fasciitis",
"Whooping cough",
"Gas gangrene"
]
},
{
"q": "The two main bacteria of acute sinusitis are the same as those of:",
"o": [
"acute otitis media",
"scarlet fever",
"leprosy",
"croup"
],
"w": "نفس الاثنين.",
"x": [
"",
"S. pyogenes.",
"M. leprae.",
"فيروس."
]
}
]
},
{
"f": "Epiglottitis",
"v": [
{
"q": "Acute epiglottitis is caused by:",
"o": [
"H. influenzae type b",
"S. pyogenes",
"Rhinovirus",
"Mumps virus"
],
"w": "Hib.",
"x": [
"",
"حلق.",
"زكام.",
"parotitis."
]
},
{
"q": "A 3-year-old is drooling, feverish and cannot breathe well; the epiglottis is swollen. The organism is:",
"o": [
"Haemophilus influenzae",
"Parainfluenza virus",
"EBV",
"Adenovirus"
],
"w": "طوارئ.",
"x": [
"",
"Croup",
"Infectious mononucleosis",
"Pharyngoconjunctival fever"
]
},
{
"q": "The same organism may also cause:",
"o": [
"meningitis and otitis media",
"orchitis",
"warts",
"gas gangrene"
],
"w": "Hib بالـCNS.",
"x": [
"",
"mumps.",
"HPV.",
"C. perfringens."
]
}
]
}
]
};
