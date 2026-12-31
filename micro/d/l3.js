// Built from the marked slides and the organism tables; only organism and disease are needed for the final.
export default {
"id": "3",
"title": "Skin",
"ar": "التهابات الجلد (محاضرة 3 و 4)",
"color": "#e8a27c",
"theme": "skin",
"scope": "المطلوب بالفاينل: **المسبب ومرضه بس**. مخطط علاج SSTIs مشطوب. ‏HSV و HPV أسئلتها من هالمحاضرة.",
"objectives": [
[
"وش يسوي S. aureus بالجلد؟",
"Impetigo, cellulitis, abscess, furuncle, carbuncle, **scalded skin**, **toxic shock**."
],
[
"وش يسوي S. pyogenes؟",
"Impetigo, **erysipelas**, cellulitis, **necrotising fasciitis**, scarlet fever."
],
[
"مين يسوي Gas gangrene؟",
"**Clostridium perfringens**."
],
[
"مين يسوي الثآليل وسرطان عنق الرحم؟",
"**HPV**."
],
[
"VZV وش يسوي؟",
"أول مرة **chickenpox**، ولما يصحى **shingles**."
],
[
"كل طبقة ومرضها؟",
"Epidermis: impetigo. Dermis: erysipelas. Fat: cellulitis. Fascia: necrotising fasciitis."
]
],
"zubda": [
[
"🍇",
"S. aureus = عنقود",
"Abscess, furuncle, carbuncle، و **SSSS** و **TSS**."
],
[
"🔥",
"S. pyogenes = النار",
"**Erysipelas** و **necrotising fasciitis** و **scarlet fever**."
],
[
"💨",
"C. perfringens = غاز",
"**Gas gangrene** (clostridial myonecrosis)."
],
[
"🧴",
"C. acnes = حب الشباب",
"الاسم فاضح نفسه."
],
[
"🦠",
"M. leprae",
"**Leprosy**: ‏tuberculoid و lepromatous."
],
[
"🐸",
"HPV",
"**Warts** + **cervical cancer**."
],
[
"👄",
"HSV",
"**Cold sores** + genital herpes."
],
[
"🎽",
"VZV",
"**Varicella** ثم **Zoster** (shingles)."
]
],
"summary": [
{
"h": "من فوق لتحت",
"t": [
[
"الطبقة",
"المرض",
"المسبب"
],
[
"Epidermis",
"Impetigo",
"S. aureus, S. pyogenes"
],
[
"Dermis",
"Erysipelas",
"S. pyogenes"
],
[
"Subcutaneous fat",
"Cellulitis",
"S. aureus, S. pyogenes"
],
[
"Fascia",
"Necrotising fasciitis",
"S. pyogenes ± anaerobes"
],
[
"Muscle",
"Gas gangrene",
"C. perfringens"
]
]
},
{
"h": "المسبب وأمراضه",
"t": [
[
"المسبب",
"الأمراض"
],
[
"S. aureus",
"Impetigo, cellulitis, abscess, furuncle, carbuncle, SSSS, TSS, food poisoning, osteomyelitis, endocarditis, septic arthritis"
],
[
"S. pyogenes",
"Impetigo, erysipelas, cellulitis, necrotising fasciitis, scarlet fever, strep TSS, pharyngitis"
],
[
"C. perfringens",
"Gas gangrene"
],
[
"C. acnes",
"Acne"
],
[
"M. leprae",
"Leprosy"
],
[
"HPV",
"Warts, cervical cancer"
],
[
"HSV",
"Cold sores, genital herpes"
],
[
"VZV",
"Chickenpox, shingles"
]
]
}
],
"links": [
[
"saureus",
"عنقود عنب فيه صديد",
"كل شي فيه **صديد** (abscess, furuncle, carbuncle) = **S. aureus**."
],
[
"spyogenes",
"Pyogenes = Pyro نار",
"أحمر حار ينتشر: erysipelas، والـflesh-eating."
],
[
"perfringens",
"Perfringens = Perfume فاسد",
"غاز تحت الجلد يطقطق (**crepitus**)."
],
[
"leprae",
"Leprae يحب البرد",
"ينمو أحسن **أقل من 37** ← أطراف الجسم. جات بالميد!"
],
[
"hpv",
"HPV = Has Papilloma & cerVix",
"ثآليل + سرطان عنق الرحم."
],
[
"vzv",
"VZV: ‏V ثم Z",
"**V**aricella أول، و **Z**oster بعدين. زي ترتيب الحروف."
],
[
"hsv",
"HSV = بوسة باردة",
"Cold sores على الشفة."
],
[
"acnes",
"acnes = Acne",
"هدية من الدكتور."
]
],
"microbes": [
{
"id": "saureus",
"n": "Staphylococcus aureus",
"tag": "ملك الصديد",
"dis": "Impetigo, cellulitis, abscess, SSSS, TSS",
"key": "Pus + toxins",
"shape": "Gram + cocci in clusters",
"dx": "Catalase + · coagulase +"
},
{
"id": "spyogenes",
"n": "Streptococcus pyogenes",
"tag": "آكل اللحم",
"dis": "Impetigo, erysipelas, necrotising fasciitis, scarlet fever",
"key": "Erysipelas",
"shape": "Group A beta-hemolytic strep"
},
{
"id": "perfringens",
"n": "Clostridium perfringens",
"tag": "أبو الغاز",
"dis": "Gas gangrene",
"key": "Crepitus",
"shape": "Gram + anaerobic spore-forming rod"
},
{
"id": "acnes",
"n": "Cutibacterium acnes",
"tag": "حق المراهقين",
"dis": "Acne",
"key": "Comedones",
"shape": "Gram + rod"
},
{
"id": "leprae",
"n": "Mycobacterium leprae",
"tag": "يحب البرد",
"dis": "Leprosy (tuberculoid / lepromatous)",
"key": "< 37°C"
},
{
"id": "hpv",
"n": "Human papillomavirus (HPV)",
"tag": "أبو ثآليل",
"dis": "Warts, cervical cancer",
"key": "Warts"
},
{
"id": "hsv",
"n": "Herpes simplex virus (HSV)",
"tag": "بوسة باردة",
"dis": "Cold sores, genital herpes",
"key": "Cold sores"
},
{
"id": "vzv",
"n": "Varicella-zoster virus (VZV)",
"tag": "يرجع لك بعد سنين",
"dis": "Chickenpox, then shingles",
"key": "V then Z"
}
],
"compare": [
{
"h": "S. aureus ضد S. pyogenes",
"t": [
[
"",
"S. aureus",
"S. pyogenes"
],
[
"Abscess / furuncle",
"✅",
"❌"
],
[
"Erysipelas",
"❌",
"✅"
],
[
"Necrotising fasciitis",
"❌",
"✅"
],
[
"Impetigo",
"✅",
"✅"
],
[
"Cellulitis",
"✅",
"✅"
],
[
"Scalded skin",
"✅",
"❌"
],
[
"Scarlet fever",
"❌",
"✅"
]
]
}
],
"pairs": [
[
"Staphylococcus aureus",
"Scalded skin syndrome"
],
[
"S. aureus (TSST-1)",
"Toxic shock syndrome"
],
[
"Staph. aureus",
"Furuncle and carbuncle"
],
[
"Streptococcus pyogenes",
"Erysipelas"
],
[
"S. pyogenes ± anaerobes",
"Necrotising fasciitis"
],
[
"Strep. pyogenes (toxin)",
"Scarlet fever"
],
[
"Clostridium perfringens",
"Gas gangrene"
],
[
"Cutibacterium acnes",
"Acne"
],
[
"Mycobacterium leprae",
"Leprosy"
],
[
"HPV",
"Warts + cervical cancer"
],
[
"HSV",
"Cold sores"
],
[
"VZV, first infection",
"Chickenpox"
],
[
"VZV, reactivation",
"Shingles"
]
],
"facts": [
{
"f": "Scalded skin",
"v": [
{
"q": "Staphylococcal scalded skin syndrome is caused by:",
"o": [
"Staphylococcus aureus",
"Streptococcus pyogenes",
"Clostridium perfringens",
"HSV"
],
"w": "Exfoliatin من S. aureus.",
"x": [
"",
"Erysipelas, scarlet fever, necrotising fasciitis",
"Gas gangrene",
"Cold sores, genital herpes"
]
},
{
"q": "An infant's skin peels like a burn; the cause is an exfoliative toxin. Which organism made it?",
"o": [
"Staphylococcus aureus",
"Cutibacterium acnes",
"VZV",
"Mycobacterium leprae"
],
"w": "رضيع + skin peeling.",
"x": [
"",
"Acne",
"Chickenpox, shingles",
"Leprosy"
]
},
{
"q": "Which other disease is caused by the SAME organism as scalded skin syndrome?",
"o": [
"Toxic shock syndrome",
"Erysipelas",
"Gas gangrene",
"Leprosy"
],
"w": "الاثنين سموم S. aureus.",
"x": [
"",
"S. pyogenes بالـdermis",
"C. perfringens",
"M. leprae"
]
}
]
},
{
"f": "Toxic shock",
"v": [
{
"q": "TSST-1 is produced by:",
"o": [
"Staphylococcus aureus",
"Clostridium perfringens",
"Cutibacterium acnes",
"HPV"
],
"w": "TSST-1 = S. aureus.",
"x": [
"",
"Gas gangrene",
"Acne",
"Warts, cervical cancer"
]
},
{
"q": "Sudden fever, hypotension, red rash, then peeling of palms and soles. The disease is:",
"o": [
"Toxic shock syndrome",
"Impetigo",
"Shingles",
"Acne"
],
"w": "أعضاء كثيرة + ضغط نازل.",
"x": [
"",
"S. aureus / S. pyogenes بالـepidermis",
"VZV لما يصحى",
"C. acnes"
]
},
{
"q": "Which organism, besides S. aureus, can cause a toxic shock syndrome?",
"o": [
"Streptococcus pyogenes",
"Clostridium perfringens",
"Mycobacterium leprae",
"VZV"
],
"w": "Streptococcal TSS.",
"x": [
"",
"Gas gangrene",
"Leprosy",
"Chickenpox, shingles"
]
}
]
},
{
"f": "Abscess و furuncle",
"v": [
{
"q": "Boils (furuncles) and carbuncles are caused by:",
"o": [
"Staphylococcus aureus",
"Streptococcus pyogenes",
"HPV",
"Mycobacterium leprae"
],
"w": "صديد = S. aureus.",
"x": [
"",
"Erysipelas, scarlet fever, necrotising fasciitis",
"Warts, cervical cancer",
"Leprosy"
]
},
{
"q": "A man has a cluster of connected boils on his neck. The organism is:",
"o": [
"Staphylococcus aureus",
"Cutibacterium acnes",
"HSV",
"Clostridium perfringens"
],
"w": "cluster of boils = carbuncle.",
"x": [
"",
"Acne",
"Cold sores, genital herpes",
"Gas gangrene"
]
},
{
"q": "A lesion full of pus suggests which organism rather than S. pyogenes?",
"o": [
"Staphylococcus aureus",
"Mycobacterium leprae",
"VZV",
"HSV"
],
"w": "purulent.",
"x": [
"",
"Leprosy",
"Chickenpox, shingles",
"Cold sores, genital herpes"
]
}
]
},
{
"f": "Erysipelas",
"v": [
{
"q": "Erysipelas is caused by:",
"o": [
"Streptococcus pyogenes",
"Staphylococcus aureus",
"Clostridium perfringens",
"Cutibacterium acnes"
],
"w": "Dermis + S. pyogenes بس.",
"x": [
"",
"Impetigo, abscess, SSSS, TSS",
"Gas gangrene",
"Acne"
]
},
{
"q": "A red, hot, swollen area involves the dermis only. The disease and organism are:",
"o": [
"Erysipelas, S. pyogenes",
"Impetigo, S. pyogenes",
"Cellulitis, S. aureus",
"Necrotising fasciitis, anaerobes"
],
"w": "dermis = erysipelas.",
"x": [
"",
"epidermis.",
"الدهون.",
"fascia."
]
},
{
"q": "Which disease is NOT caused by S. aureus?",
"o": [
"Erysipelas",
"Impetigo",
"Cellulitis",
"Scalded skin syndrome"
],
"w": "erysipelas حصري لـ S. pyogenes.",
"x": [
"",
"S. aureus / S. pyogenes بالـepidermis",
"الدهون تحت الجلد",
"S. aureus (exfoliatin)"
]
}
]
},
{
"f": "Necrotising fasciitis",
"v": [
{
"q": "Necrotising fasciitis is caused by:",
"o": [
"S. pyogenes, sometimes with anaerobes",
"C. acnes",
"HPV",
"M. leprae"
],
"w": "fascia.",
"x": [
"",
"Acne.",
"Warts.",
"Leprosy."
]
},
{
"q": "One day after surgery, a diabetic's skin turns red, purple, then blue with bullae. The disease is:",
"o": [
"Necrotising fasciitis",
"Erysipelas",
"Acne",
"Shingles"
],
"w": "سريع ومدمر.",
"x": [
"",
"S. pyogenes بالـdermis",
"C. acnes",
"VZV لما يصحى"
]
},
{
"q": "Which layer is the target in necrotising fasciitis?",
"o": [
"Fascia",
"Epidermis",
"Dermis",
"Hair follicle"
],
"w": "الاسم يقول.",
"x": [
"",
"impetigo.",
"erysipelas.",
"furuncle."
]
}
]
},
{
"f": "Impetigo",
"v": [
{
"q": "Which two bacteria cause impetigo?",
"o": [
"S. aureus and S. pyogenes",
"S. pyogenes and C. perfringens",
"S. aureus and M. leprae",
"C. acnes and HPV"
],
"w": "الاثنين.",
"x": [
"",
"gas gangrene.",
"leprosy.",
"acne و warts."
]
},
{
"q": "A 4-year-old has blisters that break and leave crusts on the face. The disease is:",
"o": [
"Impetigo",
"Shingles",
"Leprosy",
"Gas gangrene"
],
"w": "أطفال + crust.",
"x": [
"",
"VZV لما يصحى",
"M. leprae",
"C. perfringens"
]
},
{
"q": "Bullous impetigo is mediated by a toxin of:",
"o": [
"Staphylococcus aureus",
"Streptococcus pyogenes",
"VZV",
"HSV"
],
"w": "Exfoliative toxin.",
"x": [
"",
"Erysipelas, scarlet fever, necrotising fasciitis",
"Chickenpox, shingles",
"Cold sores, genital herpes"
]
}
]
},
{
"f": "Gas gangrene",
"v": [
{
"q": "Gas gangrene is caused by:",
"o": [
"Clostridium perfringens",
"Staphylococcus aureus",
"Streptococcus pyogenes",
"Cutibacterium acnes"
],
"w": "Clostridial myonecrosis.",
"x": [
"",
"Impetigo, abscess, SSSS, TSS",
"Erysipelas, scarlet fever, necrotising fasciitis",
"Acne"
]
},
{
"q": "A deep dirty wound is painful and crackles when touched. The organism is:",
"o": [
"Clostridium perfringens",
"Mycobacterium leprae",
"Streptococcus pyogenes",
"HSV"
],
"w": "crepitus = غاز.",
"x": [
"",
"Leprosy",
"Erysipelas, scarlet fever, necrotising fasciitis",
"Cold sores, genital herpes"
]
},
{
"q": "The same organism can also cause:",
"o": [
"a diarrheal illness by enterotoxin",
"cervical cancer",
"shingles",
"scarlet fever"
],
"w": "ربط مع محاضرة 9.",
"x": [
"",
"HPV.",
"VZV.",
"S. pyogenes."
]
}
]
},
{
"f": "Leprosy",
"v": [
{
"q": "Leprosy is caused by:",
"o": [
"Mycobacterium leprae",
"Cutibacterium acnes",
"Staphylococcus aureus",
"Clostridium perfringens"
],
"w": "M. leprae.",
"x": [
"",
"Acne",
"Impetigo, abscess, SSSS, TSS",
"Gas gangrene"
]
},
{
"q": "Tuberculoid and lepromatous are two forms of:",
"o": [
"Leprosy",
"Impetigo",
"Acne",
"Shingles"
],
"w": "TT و LL.",
"x": [
"",
"S. aureus / S. pyogenes بالـepidermis",
"C. acnes",
"VZV لما يصحى"
]
},
{
"q": "Why does M. leprae affect superficial, cooler parts of the body?",
"o": [
"It grows best below 37°C",
"It needs sunlight",
"It is killed by sebum",
"It is anaerobic"
],
"w": "نفس فكرة سؤال الدكتور بالميد.",
"x": [
"",
"لا.",
"لا.",
"C. perfringens."
]
}
]
},
{
"f": "HPV",
"v": [
{
"q": "Warts are caused by:",
"o": [
"HPV",
"HSV",
"VZV",
"Staphylococcus aureus"
],
"w": "HPV.",
"x": [
"",
"Cold sores, genital herpes",
"Chickenpox, shingles",
"Impetigo, abscess, SSSS, TSS"
]
},
{
"q": "Which virus is linked to cervical cancer?",
"o": [
"HPV",
"HSV",
"VZV",
"EBV"
],
"w": "HPV.",
"x": [
"",
"Cold sores, genital herpes",
"Chickenpox, shingles",
"Infectious mononucleosis"
]
},
{
"q": "A patient has both skin warts and a history of cervical cancer. One virus explains both:",
"o": [
"HPV",
"VZV",
"HSV",
"CMV"
],
"w": "ربط الاثنين.",
"x": [
"",
"Chickenpox, shingles",
"Cold sores, genital herpes",
"Congenital CMV"
]
}
]
},
{
"f": "HSV",
"v": [
{
"q": "Cold sores are caused by:",
"o": [
"HSV",
"HPV",
"VZV",
"Streptococcus pyogenes"
],
"w": "HSV.",
"x": [
"",
"Warts, cervical cancer",
"Chickenpox, shingles",
"Erysipelas, scarlet fever, necrotising fasciitis"
]
},
{
"q": "Painful vesicles return on the same spot of the lip with stress. The virus is:",
"o": [
"HSV",
"VZV",
"HPV",
"Mumps virus"
],
"w": "يتخبى ويرجع.",
"x": [
"",
"Chickenpox, shingles",
"Warts, cervical cancer",
"Parotitis, orchitis"
]
},
{
"q": "Which disease besides cold sores is caused by HSV?",
"o": [
"Genital herpes",
"Warts",
"Shingles",
"Chickenpox"
],
"w": "HSV-2 غالبًا.",
"x": [
"",
"HPV",
"VZV لما يصحى",
"VZV أول مرة"
]
}
]
},
{
"f": "VZV",
"v": [
{
"q": "Chickenpox and shingles are caused by:",
"o": [
"VZV",
"HSV",
"HPV",
"EBV"
],
"w": "VZV الاثنين.",
"x": [
"",
"Cold sores, genital herpes",
"Warts, cervical cancer",
"Infectious mononucleosis"
]
},
{
"q": "A 65-year-old has a painful band of vesicles on one side of the chest. He had chickenpox as a child. The disease is:",
"o": [
"Shingles",
"Cold sores",
"Impetigo",
"Leprosy"
],
"w": "Zoster = صحوة.",
"x": [
"",
"HSV",
"S. aureus / S. pyogenes بالـepidermis",
"M. leprae"
]
},
{
"q": "Primary infection with VZV gives:",
"o": [
"Chickenpox",
"Shingles",
"Warts",
"Cold sores"
],
"w": "V ثم Z.",
"x": [
"",
"VZV لما يصحى",
"HPV",
"HSV"
]
}
]
},
{
"f": "Acne",
"v": [
{
"q": "Acne is caused by:",
"o": [
"Cutibacterium acnes",
"Staphylococcus aureus",
"Clostridium perfringens",
"Mycobacterium leprae"
],
"w": "C. acnes.",
"x": [
"",
"Impetigo, abscess, SSSS, TSS",
"Gas gangrene",
"Leprosy"
]
},
{
"q": "A teenager has comedones and inflamed sebaceous follicles. The organism is a Gram-positive rod named:",
"o": [
"Cutibacterium acnes",
"Clostridium perfringens",
"Staphylococcus aureus",
"Streptococcus pyogenes"
],
"w": "بلوغ + sebum.",
"x": [
"",
"Gas gangrene",
"Impetigo, abscess, SSSS, TSS",
"Erysipelas, scarlet fever, necrotising fasciitis"
]
},
{
"q": "Scarlet fever, unlike acne, is caused by:",
"o": [
"Streptococcus pyogenes",
"Cutibacterium acnes",
"Staphylococcus aureus",
"HPV"
],
"w": "erythrogenic toxin.",
"x": [
"",
"Acne",
"Impetigo, abscess, SSSS, TSS",
"Warts, cervical cancer"
]
}
]
}
]
};
