import { t } from "./en.js";
import { F, TF, FT } from "./q.js";
export default {
  id: "9",
  title: "Prodrugs",
  ar: "الدواء المتنكر",
  color: "#c9a23a",
  theme: "farm",
  hero: "mol:dipivefrin",
  scope: "سلايدات **Metabolism** من 93 إلى 122",
  objectives: [
    [t("What is a prodrug?", "وش هو الـ prodrug؟"), t("A compound that undergoes **biotransformation before** it shows its effect.", "نايم، ويصحى داخل الجسم.")],
    [t("What are the two classes?", "وش النوعين؟"), t("**Carrier-prodrug** and **bioprecursor**.", "واحد راكب سيارة، وواحد يتغير شكله.")],
    [t("Why do we make prodrugs?", "ليش نسويها؟"), t("Lipophilicity, water solubility, longer action, taste, targeting, less toxicity.", "كل هدف له إضافة تناسبه.")],
    [t("What makes a good carrier?", "وش شروط الحامل؟"), t("**Non-toxic**, **rapidly excreted**, and linked **temporarily**.", "ما يضر، ويطلع بسرعة، ورابطته مؤقتة.")],
    [t("Soft drug or hard drug?", "Soft ولا Hard؟"), t("Soft: predictable **deactivation**. Hard: **not metabolized**, or gives active metabolites.", "الناعم ينطفي بنظام، والقاسي يعاند.")]
  ],
  zubda: [
    ["🎭", t("Prodrug = disguise", "متنكر"), t("Inactive outside, **active** after the enzyme", "المفتاح داخل الجسم")],
    ["🚕", t("Carrier-prodrug", "سيارة توصيل"), t("Drug + temporary pro-moiety, usually an **ester**", "يوصل، ثم ينزل الراكب")],
    ["🧬", t("Bioprecursor", "يتغير هو نفسه"), t("Changed by **oxidation or reduction**, no carrier", "ما فيه راكب، هو يتحول")],
    ["👁️", t("Dipivefrin ⭐", "قطرة العين"), t("Epinephrine + **pivalic acid**: more lipophilic", "يدخل العين، ثم esterase يفكه")],
    ["💧", t("Succinate, phosphate, lysine", "يذوب بالموية"), t("Chloramphenicol, clindamycin, **oestrone**", "فيهم شحنة أو قطبية")],
    ["⏳", t("Fatty esters", "يطول المفعول"), t("**Fluphenazine** decanoate, enocitabine", "مخزن بالدهن ويطلع شوي شوي")],
    ["👅", t("Palmitate", "يخفي الطعم"), t("Chloramphenicol palmitate: **less soluble on the tongue**", "ما يذوب باللسان، فما تحسه")],
    ["🐢", t("Azathioprine 💯", "يتحول ببطء"), t("→ **6-mercaptopurine**", "عمر أطول")],
    ["🎗️", t("Cyclophosphamide", "يتفعل بالكبد"), t("→ **phosphoramide mustard**, alkylating", "ما يضر لين يوصل الكبد")],
    ["🔁", t("Sulindac ⭐", "بالاختزال"), t("Sulfoxide **inactive** → sulfide **active**", "يطيح الـO ويصحى")]
  ],
  links: [
    ["mol:dipivefrin", "Dipivefrin = 2 pivalic + epinephRIN", "**Di** ثنتين، **piv** من pivalic. الاسم كاتب لك المكونات."],
    ["mol:azathioprine", "Azathioprine يمشي على مهله", "**A**zathioprine = **A** لين **Z**، طريق طويل. يوصل ويصير 6-mercaptopurine."],
    ["mol:fluphenazine", "Fluphenazine سكن بالدهن", "السلسلة الدهنية = **فرشة**. ينام بالعضل ويطلع قليل قليل."],
    ["mol:sulindac", "Sulindac = يفصخ الـO ويشتغل", "**Reduction** = نقص O. من sulfoxide نايم إلى sulfide صاحي."],
    ["mol:hexamine", "Hexamine يكره الحموضة", "ثابت بالدم. ولا وصل بول **حامض** pH تحت 5 انفجر وطلع **formaldehyde**."],
    ["mol:aspirin", "Aspirin لابس جاكيت", "الـ **acetyl** جاكيت على الـphenol عشان ما يخرب المعدة."],
    ["mol:succinylcholine", "Succinylcholine = Soft لأنه Succ-يص", "فيه **2 ester** تنقص بسرعة، فمفعوله قصير."],
    ["mol:estrone", "Lysine يخلي oestrone يسبح", "**L**ysine = **L**iquid. يذوب بالموية وما يتكور دهن بالأمعاء."]
  ],
  microbes: [
    { id: "mol:dipivefrin", n: "Dipivefrin", tag: "سلايد 99 · عليها نجمة", shape: "Carrier-prodrug, cut by **esterase**", dis: "**Epinephrine** + pivalic acid", key: t("Goal: more **lipophilic**", "الهدف يدخل الغشا") },
    { id: "mol:candoxatril", n: "Candoxatril", tag: "سلايد 100", shape: "**5-Indanyl** ester", dis: "Candoxatrilat, a protease inhibitor", key: t("5-Indanol is a non-toxic leaving group", "اللي يطيح ما يضر") },
    { id: "mol:azathioprine", n: "Azathioprine", tag: "سلايد 108 · مكتوب عليها 100%", shape: "Masks a polar SH, **slow conversion**", dis: "**6-Mercaptopurine**", key: t("Longer lifetime, suppresses immunity", "يثبط المناعة ويطول") },
    { id: "mol:fluphenazine", n: "Fluphenazine fatty ester", tag: "سلايد 107 · مكتوب عليها 100%", shape: "Fatty ester, **intramuscular**", dis: "Fluphenazine, released slowly", key: t("Stored in **fatty tissue**", "مخزنه الدهن") },
    { id: "mol:estrone", n: "Lysine ester of oestrone", tag: "سلايد 105 · مكتوب عليها 100%", shape: "Amino acid ester, raises **water solubility**", dis: "Oestrone + lysine", key: t("Prevents **fat globules** in the gut", "ما يتكور بالأمعاء") },
    { id: "mol:hexamine", n: "Hexamine", tag: "سلايد 111", shape: "Breaks down in **acidic urine**, pH below 5", dis: "**Formaldehyde**, antibacterial", key: t("Used for **urinary infections**", "للمسالك") },
    { id: "mol:cyclophosphamide", n: "Cyclophosphamide", tag: "سلايد 116 و117", shape: "**Bioprecursor**, oxidized by CYP450", dis: "**Phosphoramide mustard**", key: t("Non-toxic and orally active until it reaches the liver", "يصحى بالكبد") },
    { id: "mol:sulindac", n: "Sulindac", tag: "سلايد 118 · عليها نجمة", shape: "**Bioprecursor**, activated by **reduction**", dis: "The active **sulfide**", key: t("An NSAID", "مضاد التهاب") },
    { id: "mol:succinylcholine", n: "Succinylcholine", tag: "سلايد 121", shape: "**Soft drug**, cut by acetylcholinesterase", dis: "Succinic acid + choline", key: t("Predictable, fast deactivation", "ينطفي بسرعة وبنظام") },
    { id: "mol:ddt", n: "DDT", tag: "سلايد 122", shape: "**Hard drug**", dis: "Hardly metabolized", key: t("An insecticide full of chlorine", "معاند، ما ينكسر") }
  ],
  summary: [
    { h: t("Pick the carrier by the goal", "وش تبي؟ اختر الإضافة"), t: [["Goal", "Add", "Example"], ["Lipophilicity", "Pivaloyl, indanyl", "Dipivefrin, candoxatril"], ["Water solubility", "Succinate, phosphate, lysine", "Chloramphenicol succinate"], ["Longer action", "Long fatty chain", "Fluphenazine"], ["Hide the taste", "Palmitate", "Chloramphenicol palmitate"], ["Reach the brain", "Dihydropyridine", "Estradiol"]] },
    { h: t("Carrier-prodrug or bioprecursor", "النوعين"), t: [["", "Carrier", "Bioprecursor"], ["**How**", "Temporary link to a carrier", "The molecule itself is modified"], ["**Activated by**", "Hydrolysis, usually", "Oxidation or reduction"], ["**Example**", "Dipivefrin", "Cyclophosphamide, sulindac"]] },
    { h: t("Water solubility group", "مجموعة الذوبان"), b: [t("Chloramphenicol **succinate**: for i.v. use, less pain.", "للحقن بالوريد."), t("Clindamycin **phosphate**: less painful on injection.", "ألمه أقل."), t("Prednisolone **hemisuccinate** and **rolitetracycline**: more soluble forms.", "موجودين بالصور بسلايد 101 و102."), t("**Lysine** ester of oestrone: better oral absorption.", "امتصاصه أحسن.")] },
    { h: t("Targeting", "التوصيل للمكان"), b: [t("**Hexamine**: releases formaldehyde in acidic urine.", "المسالك."), t("**Sulfasalazine**: cut by azoreductase in the colon.", "القولون."), t("**Bile acid** carriers: the liver.", "الكبد."), t("**Dihydropyridine**: crosses the BBB, is oxidized, then is trapped in the brain.", "يدخل المخ وينقفل عليه.")] },
    { h: t("Aspirin", "الأسبرين"), b: [t("A prodrug of **salicylic acid**: the phenol is masked by an ester.", "يغطي الـphenol اللي يجرح المعدة.")] }
  ],
  compare: [
    { h: t("Soft and hard drugs", "الناعم والقاسي"), t: [["", "Soft drug", "Hard drug"], ["**Metabolism**", "Predictable and controllable", "Not metabolized, or gives active metabolites"], ["**Example**", "Succinylcholine, loteprednol", "DDT"]] },
    { h: t("Prodrug and soft drug", "عكس بعض"), t: [["", "Prodrug", "Soft drug"], ["**Given as**", "Inactive", "Active"], ["**Body turns it**", "**On**", "**Off**"]] },
    { h: t("Two esters of chloramphenicol", "نفس الدواء، هدفين"), t: [["", "Succinate", "Palmitate"], ["**Water solubility**", "Higher", "Lower"], ["**Goal**", "Injection", "Taste"]] }
  ],
  pairs: [["Dipivefrin", "Epinephrine"], ["Azathioprine", "6-Mercaptopurine"], ["Cyclophosphamide", "Phosphoramide mustard"], ["Sulindac", "Active sulfide"], ["Hexamine", "Formaldehyde"], ["Aspirin", "Salicylic acid"], ["Enocitabine", "Cytarabine"], ["Candoxatril", "Candoxatrilat"], ["Chloramphenicol palmitate", "Hides bad taste"], ["Chloramphenicol succinate", "Water solubility"], ["Fluphenazine fatty ester", "Longer action"], ["DDT", "Hard drug"], ["Succinylcholine", "Soft drug"]],
  facts: [
    F(
      "prodrug definition",
      ["A prodrug is a compound that:", ["Is biotransformed before it shows its effect", "Is active only outside the body", "Is never metabolized", "Kills bacteria only"], "**pro** = قبل. يتغير **قبل** ما يشتغل.", ["بالعكس", "هذا hard drug", "مو شرط"]],
      ["True or false: a prodrug undergoes biotransformation prior to exhibiting its pharmacological effect.", TF, "نص السلايد 94 بالحرف.", ["هذا هو التعريف نفسه"]],
      ["Which pair is prodrug → active drug?", ["Aspirin → salicylic acid", "Salicylic acid → aspirin", "Aspirin → benzoic acid", "Paracetamol → DDT"], "الـ **ester** ينقص ويطلع **salicylic**.", ["معكوسة", "فخ باختبار قديم: benzoic", "ما له علاقة"]]
    ),
    F(
      "carrier rules",
      ["A carrier used in prodrug design should be:", ["Non-toxic and rapidly excreted", "Toxic to the liver", "Permanently linked", "Never released"], "جاءت باختبار قديم: **صح**.", ["ما نبي نضر", "الرابطة **temporary**", "لازم يطيح"]],
      ["The link between the drug and its carrier is:", ["Temporary", "Permanent", "Metallic", "Always ionic"], "لو دايم ما طلع الدواء.", ["ما بيشتغل الدواء", "ما له علاقة", "غالبًا ester"]],
      ["Dipivefrin is cut in the eye by:", ["Esterase", "Azoreductase", "CYP3A4", "UGT"], "الرابطة **ester** = **esterase**.", ["يقص N=N", "يأكسد", "يركب"]]
    ),
    F(
      "two classes",
      ["Which is a bioprecursor, not a carrier-prodrug?", ["Cyclophosphamide", "Dipivefrin", "Chloramphenicol palmitate", "Clindamycin phosphate"], "ما عليه حامل، هو نفسه **يتأكسد**.", ["حامله pivalic", "حامله palmitate", "حامله phosphate"]],
      ["Bioprecursors are often activated by:", ["Oxidation or reduction", "Adding a carrier", "Heat", "Light"], "**Precursor** يتغير بنفسه.", ["هذا النوع الثاني", "لا", "لا"]],
      ["Sulindac has no carrier group, yet it is a prodrug. Why?", ["Its sulfoxide is reduced to an active sulfide", "It is cut by esterase", "It releases formaldehyde", "It is a soft drug"], "**Reduction** يصحيه.", ["ما فيه حامل", "هذا hexamine", "بالعكس"]]
    ),
    F(
      "lipophilicity",
      ["The best carrier to raise the lipophilicity of epinephrine is:", ["Pivaloyl", "Succinyl", "Phosphate", "Lysine"], "**(CH₃)₃C–CO** كله دهن.", ["فيه COOH، يذوب بالموية", "مشحون", "مشحون"]],
      ["Dipivefrin releases:", ["Epinephrine and pivalic acid", "Dopamine and succinic acid", "Salicylic acid", "Estradiol"], "الاسم: di-**piv**-**efrin**.", ["مو هو", "هذا aspirin", "هذا حق المخ"]],
      ["Why is dipivefrin better than epinephrine as eye drops?", ["It crosses the membrane more easily", "It is more polar", "It is never cut", "It tastes better"], "الـ OH القطبية **متغطية**.", ["بالعكس أقل", "لازم ينقص", "بالعين ما فيه طعم"]]
    ),
    F(
      "water solubility",
      ["The most suitable carrier to improve the water solubility of chloramphenicol is:", ["Succinic acid", "Palmitic acid", "Acetic acid", "Benzoic acid"], "**S**uccinic = **S**oluble. يبقى له **COOH** حرة.", ["16 كربون، للطعم", "ما يبقى فيه COOH حرة", "حلقة دهنية"]],
      ["On the slide, succinate is attached to chloramphenicol through its:", ["Primary CH₂OH", "OH next to the ring", "Nitro group", "Amide nitrogen"], "سلايد 103: على **CH₂OH**.", ["بحل قديم مرسومة هنا، والسلايد غير", "ما تمسك", "ما تمسك"]],
      ["Clindamycin phosphate is used because it is:", ["Less painful on injection", "More lipophilic", "Longer acting in fat", "Bitter"], "يذوب، فما **يحرق** وقت الإبرة.", ["بالعكس", "هذا fluphenazine", "ما له علاقة"]]
    ),
    F(
      "oestrone",
      ["Oestrone is made more water-soluble by an ester with:", ["Lysine", "Palmitic acid", "Pivalic acid", "Decanoic acid"], "**L**ysine = **L**iquid. مكتوب عليها 100%.", ["للطعم", "للدهن", "يطول المفعول"]],
      ["Higher solubility of the lysine ester of oestrone prevents:", ["Formation of fat globules in the gut", "Kidney stones", "Hydrolysis in blood", "Bitter taste"], "ما يتكور، فيلمس جدار الأمعاء **أحسن**.", ["ما له علاقة", "بالعكس ينقص بالدم", "مو الهدف"]],
      ["After absorption, the lysine ester of oestrone releases oestrone and:", ["A non-toxic amino acid", "Formaldehyde", "A mustard", "Pivalic acid"], "**Lysine** حمض أميني عادي.", ["هذا hexamine", "هذا cyclophosphamide", "هذا dipivefrin"]]
    ),
    F(
      "long action",
      ["Fluphenazine fatty ester acts longer because it:", ["Is stored in fatty tissue and released slowly", "Is very soluble in water", "Blocks the kidney", "Is excreted at once"], "**فرشة دهن**. مكتوب عليها 100%.", ["بالعكس دهني", "لا", "بالعكس"]],
      ["Fluphenazine decanoate is given by which route?", ["Intramuscular", "Oral only", "Inhaled", "Eye drops"], "إبرة **عضل**، ومنها للدهن.", ["لا", "لا", "هذا dipivefrin"]],
      ["Enocitabine is a long-acting prodrug of cytarabine because of its:", ["Long acyl chain", "Phosphate group", "Sugar", "Lysine"], "سلسلة كربون **طويلة** تحميه من deaminase.", ["هذا يذوب بالموية", "موجود بالاثنين", "مو هو"]]
    ),
    F(
      "azathioprine",
      ["Azathioprine is slowly converted to:", ["6-Mercaptopurine", "Xanthine", "Salicylic acid", "Formaldehyde"], "مكتوب عليها 100%.", ["فخ باختبار قديم", "aspirin", "hexamine"]],
      ["True or false: azathioprine is converted slowly into xanthenes.", FT, "**6-mercaptopurine**. جاءت باختبار قديم.", ["بدّل xanthenes وتصير صح"]],
      ["Why not give 6-mercaptopurine directly?", ["It is eliminated too quickly", "It is too lipophilic", "It has no SH", "It is not active"], "عمره **قصير**، و azathioprine يمده.", ["بالعكس قطبي", "فيه SH وهي المشكلة", "هو الفعال"]]
    ),
    F(
      "taste",
      ["Palmitate ester of chloramphenicol is used to:", ["Hide the bitter taste", "Allow i.v. injection", "Reach the brain", "Treat cancer"], "ما يذوب باللسان = ما **ينذاق**.", ["هذا succinate", "هذا dihydropyridine", "ما له علاقة"]],
      ["Why does the palmitate ester taste better?", ["It is less soluble on the tongue", "It is sweet", "It is more soluble in saliva", "It numbs the tongue"], "لازم **يذوب** عشان تحسه.", ["مو حالي", "بالعكس", "لا"]],
      ["A child refuses a bitter syrup of chloramphenicol. Which form helps?", ["Palmitate ester", "Succinate ester", "Free drug", "Phosphate ester"], "**P**almitate = **P**alatable، سهل ينبلع.", ["يذوب ويصير مر", "هو المر نفسه", "يذوب"]]
    ),
    F(
      "hexamine",
      ["Hexamine releases formaldehyde when the pH is:", ["Below 5", "7.4", "Above 9", "Any value"], "حامض = ينكسر.", ["ثابت بالدم", "ثابت", "لا، يحتاج حموضة"]],
      ["Hexamine is used for infections of the:", ["Urinary tract", "Lung", "Brain", "Skin"], "**البول** حامض، فيشتغل هناك بس.", ["لا", "لا", "لا"]],
      ["Why does hexamine not harm the blood?", ["It is stable at blood pH", "It is never absorbed", "Blood has no enzymes", "It is a hard drug"], "pH الدم **7.4**، وهو يحتاج تحت 5.", ["ينمتص", "فيه، بس المهم pH", "لا"]]
    ),
    F(
      "brain delivery",
      ["Which group carries estradiol across the BBB?", ["Dihydropyridine ester", "Succinate", "Phosphate", "Lysine"], "سلايد 115. جاءت باختبار قديم.", ["قطبي ما يعبر", "مشحون", "مشحون"]],
      ["Why is the estradiol carrier trapped inside the brain?", ["It is oxidized to a charged pyridinium", "It becomes more lipophilic", "It binds DNA", "It turns into gas"], "دخل دهني، وصار **مشحون**، فما يقدر يطلع.", ["بالعكس، logP نزل", "لا", "لا"]],
      ["Chemical delivery systems need:", ["Several conversion steps", "No enzymes", "Only heat", "A metal"], "**خطوات** أكثر من prodrug عادي.", ["تحتاج", "لا", "لا"]]
    ),
    F(
      "cyclophosphamide",
      ["The active alkylating product of cyclophosphamide is:", ["Phosphoramide mustard", "Acrolein only", "Epinephrine", "Sulfide"], "هو اللي يمسك **DNA**.", ["ناتج جانبي سام، مو الفعال", "لا", "هذا sulindac"]],
      ["Cyclophosphamide is first activated by:", ["Cytochrome P450 oxidation", "Azo reduction", "Esterase in saliva", "Light"], "بالكبد، **oxidative bioactivation**.", ["هذا sulfasalazine", "ما فيه ester", "لا"]],
      ["Why can cyclophosphamide be given by mouth?", ["It is non-toxic until it is activated", "It is a peptide", "It is insoluble", "It is already alkylating"], "نايم لين يوصل **الكبد**.", ["لا", "لا", "لو كان، حرق المعدة"]]
    ),
    F(
      "sulindac",
      ["Sulindac becomes active by:", ["Reduction to a sulfide", "Oxidation to a sulfone", "Hydrolysis", "Methylation"], "عليها نجمة. طاح **O**.", ["أكسدة زيادة", "ما فيه ester", "لا"]],
      ["The form of sulindac that is swallowed is:", ["An inactive sulfoxide", "An active sulfide", "An active sulfone", "A glucuronide"], "**S=O** نايم.", ["هذا الناتج", "لا", "لا"]],
      ["Cyclophosphamide and sulindac are both:", ["Bioprecursors", "Soft drugs", "Hard drugs", "Carrier-prodrugs"], "واحد بالأكسدة وواحد بالاختزال.", ["بالعكس، يصحون", "يتأيضون", "ما عندهم حامل"]]
    ),
    F(
      "soft and hard",
      ["Soft drugs have metabolism that is:", ["Predictable and controllable", "Not predictable", "Absent", "Always toxic"], "ناعم = **بنظام**.", ["فخ باختبار قديم", "هذا hard", "بالعكس nontoxic"]],
      ["An example of a hard drug is:", ["DDT", "Succinylcholine", "Loteprednol etabonate", "Dipivefrin"], "كله **Cl** وما ينكسر.", ["soft", "soft", "prodrug"]],
      ["Decamethonium is a hard neuromuscular blocker. Which analogue would be soft?", ["One with ester bonds and the same length between the two N⁺", "One with only ether bonds", "One with two ketones", "One with a longer plain chain"], "مثل **succinylcholine**: الـ ester ينقص بسهولة. بصور قديمة محدد ketone، والأقرب ester.", ["ether ما ينقص بالموية بسهولة", "ketone مو ester", "بعده ما ينقص"]]
    )
  ],
  cases: [
    { t: "قطرة العين", s: "A patient with glaucoma uses dipivefrin eye drops.", qs: [
      ["What reaches the receptor?", ["Epinephrine", "Dipivefrin", "Pivalic acid", "Dopamine"], "**Esterase** يفكه داخل العين."],
      ["Why was the drug masked?", ["To raise lipophilicity", "To raise water solubility", "To hide the taste", "To slow excretion"], "عشان **يعبر القرنية**."]
    ] },
    { t: "التهاب المسالك", s: "A patient takes hexamine for a urinary infection, but the urine pH is 8.", qs: [
      ["What will happen?", ["Little formaldehyde is released", "A lot of formaldehyde is released", "It becomes a mustard", "It turns into aspirin"], "يحتاج **pH تحت 5**."],
      ["What would help?", ["Making the urine acidic", "Making the urine basic", "Adding an esterase", "Adding lysine"], "حامض = ينكسر = يشتغل."]
    ] }
  ]
};
