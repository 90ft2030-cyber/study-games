import { t } from "./en.js";
import { F, TF, FT } from "./q.js";
export default {
  id: "8",
  title: "Phase II",
  ar: "ربط الدواء والعوامل",
  color: "#5c9c6a",
  theme: "kidney",
  hero: "mol:morphine",
  scope: "سلايدات **Metabolism** من 48 إلى 92",
  objectives: [
    [t("What is phase II?", "وش هي Phase II؟"), t("It links an endogenous molecule, the **endocon**, to the drug or to its phase I metabolite.", "تعلق على الدواء شنطة من الجسم.")],
    [t("Name the six conjugation reactions.", "عدد الستة"), t("**Glucuronidation, sulfation, acetylation, glycine, methylation, glutathione**.", "ستة أنواع، ولكل واحد شنطته.")],
    [t("Which two do not raise water solubility?", "مين الاثنين اللي ما يزيدون الذوبان؟"), t("**Acetylation** and **methylation**.", "الشنطتين الصغار الدهنية.")],
    [t("What is special about GSH?", "وش يميز GSH؟"), t("It needs **no activated enzyme or substrate**, and it traps **electrophiles**.", "يشتغل بدون تجهيز، ويمسك المركبات النشطة.")],
    [t("Name factors that affect drug metabolism.", "وش يغير سرعة الأيض؟"), t("Age, diet, health, gender, genetics, species, competition, induction, route.", "تسعة عوامل بسلايد 77.")]
  ],
  zubda: [
    ["🎒", t("Phase II = the bag", "Phase II = الشنطة"), t("**Transferase** + cofactor + endocon", "إنزيم ينقل، وسيارة توصيل، والشنطة")],
    ["🥇", t("Glucuronidation", "أشهر وحدة"), t("Cofactor **UDPGA**. α turns into **β**: inversion", "يدخل ألفا ويطلع بيتا")],
    ["💉", t("Morphine", "المورفين له وجهين"), t("**3**-glucuronide = weak antagonist. **6**-glucuronide = **strong agonist**", "ثلاثة ضعيف، ستة قوي")],
    ["👶", t("Newborns", "المواليد"), t("Poor glucuronidation → **gray baby** and hyperbilirubinemia", "مصنع الشنط ما فتح للحين")],
    ["🧂", t("Sulfation", "السلفات"), t("Cofactor **PAPS**. Wins at **low** doses of phenols", "يغلب بالجرعات الصغيرة")],
    ["🍬", t("Glycine", "الجلايسين"), t("Benzoic → **hippuric**. Salicylic → **salicyluric**", "أكثر حمض أميني ينربط")],
    ["🛡️", t("Glutathione", "الحارس"), t("Its **SH** is a nucleophile, so it catches **electrophiles**", "يمسك الناقص إلكترونات")],
    ["🎭", t("Isoniazid", "الايزونيازيد"), t("**Rapid** acetylators → hepatitis. **Slow** → neuropathy", "السريع كبده، والبطيء أعصابه")],
    ["📈", t("Inducers", "المسرعات"), t("Phenobarbital, tobacco, chronic ethanol, glucocorticoids", "يزيدون الإنزيم")],
    ["📉", t("Inhibitors", "المبطئات"), t("**Cimetidine**, **grapefruit juice** on CYP3A4", "يوقفون الإنزيم")]
  ],
  links: [
    ["mol:morphine", "Morphine: 6 = Six stars", "الـ **6**-glucuronide خمس نجوم وزيادة: **strong agonist**. والـ 3 أقل، فهو **weak antagonist**."],
    ["mol:glutathione", "GSH = الحارس أبو SH", "الـ **SH** ماسك عصا إلكترونات. يدور **electrophile** ويمسكه من رقبته."],
    ["mol:phenytoin", "Phenytoin: P = People", "الإنسان يطلع **para**. والكلب يطلع **meta**. مكتوب عليها 100% بملفك."],
    ["mol:isoniazid", "Slow = Sensation, Rapid = يرقان", "الـ **S**low تتأثر أعصابه **S**ensation. والـ Rapid يتأثر كبده."],
    ["mol:hippuric", "Hippuric = hippo أكل بنزين", "**Benzoic** + glycine = **hippuric**. الفرس أكل البنزين ومعه حلا."],
    ["mol:felodipine", "Grapefruit يقفل باب 3A4", "الـ **felodipine** يتجمع بالدم، فيزيد توسع الأوعية و**ينزل الضغط**."],
    ["mol:procainamide", "Procainamide تطلع لك NAPA", "الـ **N**-acetyl هو أول حرف: **N**APA."]
  ],
  microbes: [
    { id: "mol:morphine", n: "Morphine", tag: "سلايد 55", shape: "**O-glucuronidation** on two OH groups", dis: "3-O-glucuronide and 6-O-glucuronide", key: t("3 = weak antagonist. 6 = **strong agonist**", "رقم 6 هو القوي") },
    { id: "mol:sulfinpyrazone", n: "Sulfinpyrazone", tag: "سلايد 57", shape: "**C-glucuronidation**", dis: "C-glucuronide", key: t("It is a **1,3-dicarbonyl** drug", "الكربون بين 2 C=O، عشان كذا يقدر يمسك") },
    { id: "mol:hippuric", n: "Benzoic acid", tag: "سلايد 63", shape: "**Glycine** conjugation, amide bond", dis: "**Hippuric acid**", key: t("Acid → AMP → CoA → amide", "يتجهز أول ثم ينربط") },
    { id: "mol:salicyluric", n: "Salicylic acid", tag: "سلايد 63", shape: "**Glycine** conjugation", dis: "**Salicyluric acid**", key: t("Same as benzoic acid, plus OH", "نفس البنزويك بس عليه OH") },
    { id: "mol:isoniazid", n: "Isoniazid", tag: "سلايد 71 و83", shape: "**N-acetylation** by NAT2", dis: "N-acetylisoniazid, then acetylhydrazine", key: t("Half-life: fast **70 min**, slow **180 min**", "السريع 70 والبطيء 180") },
    { id: "mol:procainamide", n: "Procainamide", tag: "سلايد 73 و74", shape: "**N-acetylation**; a trace becomes N-hydroxy", dis: "**NAPA**. The trace nitroso metabolite may cause lupus", key: t("59% leaves unchanged in urine", "أكثر من نصه يطلع زي ما هو") },
    { id: "mol:phenytoin", n: "Phenytoin", tag: "سلايد 79 · مكتوب عليها 100%", shape: "Aromatic hydroxylation, **species variation**", dis: "Man: **S-(−)-para**. Dog: **R-(+)-meta**", key: t("Same drug, different animal, different product", "نفس الدواء، بس الحيوان غير") },
    { id: "mol:felodipine", n: "Felodipine", tag: "سلايد 90", shape: "Oxidation by **CYP3A4**", dis: "With grapefruit juice its plasma level **rises**", key: t("Grapefruit inhibits CYP3A4", "العصير يقفل الإنزيم") }
  ],
  summary: [
    { h: t("The six reactions", "الستة"), t: [["Reaction", "Cofactor", "Example"], ["**Glucuronidation**", "UDPGA", "Morphine"], ["**Sulfation**", "PAPS", "Paracetamol"], ["**Amino acid**", "ATP and CoA", "Benzoic acid"], ["**Glutathione**", "None needed", "Reactive electrophiles"], ["**Acetylation**", "Acetyl-CoA", "Isoniazid"], ["**Methylation**", "SAM", "Nicotine, 6-mercaptopurine"]] },
    { h: t("Glucuronidation", "التفاصيل"), b: [t("Nucleophilic substitution with **inversion**: α in UDPGA gives a **β**-glucuronide.", "ينقلب من ألفا إلى بيتا."), t("Types: **O** (most important), then **N**, **S** and **C**.", "الـO أول، وبعده N."), t("Also removes endogenous **bilirubin** and steroids.", "حتى أشياء جسمنا تطلع فيه.")] },
    { h: t("Glutathione", "الحارس"), b: [t("A tripeptide: glutamyl, cysteinyl, glycine.", "ثلاث أحماض أمينية."), t("Final product in urine: **mercapturic acid** derivative.", "آخر شكل يطلع بالبول."), t("Exception: **1,2-dichloroethane** becomes toxic after GSH.", "هنا الحارس يخرب الدنيا.")] },
    { h: t("Isoniazid acetylators", "سريع وبطيء"), t: [["", "Rapid", "Slow"], ["**Half-life**", "70 min", "180 min"], ["**Danger**", "Hepatitis", "Peripheral neuropathy"]] },
    { h: t("Species differences", "الحيوانات"), t: [["Animal", "Weak point"], ["**Dog**", "No NAT: cannot acetylate aromatic amines"], ["**Cat**", "Poor UGT: cannot glucuronidate phenols"], ["**Guinea pig**", "Deficient in sulfotransferase"], ["**Rat**", "Often very rapid metabolizer"]] },
    { h: t("Phenylbutazone half-life", "نفس الدواء"), t: [["Species", "Half-life"], ["Rabbit", "3 hours"], ["Rat, guinea pig, dog", "About 6 hours"], ["**Human**", "**3 days**"]] }
  ],
  compare: [
    { h: t("Inducer or inhibitor?", "يسرع ولا يوقف؟"), t: [["", "Inducer", "Inhibitor"], ["**Enzyme**", "Goes up", "Goes down"], ["**Drug level**", "Falls", "Rises"], ["**Examples**", "Phenobarbital, tobacco", "Cimetidine, grapefruit"]] },
    { h: t("Does water solubility rise?", "يزيد الذوبان؟"), t: [["Yes", "No"], ["Glucuronide, sulfate", "Acetylation"], ["Glycine, glutathione", "Methylation"]] },
    { h: t("Glucuronide or sulfate for a phenol?", "مين يغلب؟"), t: [["Dose", "Winner"], ["Low", "**Sulfation**"], ["High", "**Glucuronidation**"]] }
  ],
  pairs: [["Glucuronidation", "UDPGA"], ["Sulfation", "PAPS"], ["Methylation", "SAM"], ["Acetylation", "Acetyl-CoA"], ["Benzoic acid", "Hippuric acid"], ["Salicylic acid", "Salicyluric acid"], ["Morphine 6-glucuronide", "Strong agonist"], ["Morphine 3-glucuronide", "Weak antagonist"], ["Gray baby syndrome", "Chloramphenicol"], ["Dog", "Cannot acetylate"], ["Cat", "Poor glucuronidation"], ["Phenobarbital", "Enzyme inducer"], ["Grapefruit juice", "CYP3A4 inhibitor"]],
  facts: [
    F(
      "phase II idea",
      ["Phase II reactions link the drug to:", ["An endogenous molecule (endocon)", "Another drug", "A cell membrane", "An oxygen atom only"], "**endo** = من داخل الجسم.", ["مو دواء ثاني", "الغشا ما ينربط فيه", "هذا شغل Phase I"]],
      ["The enzymes that catalyze phase II reactions are called:", ["Transferases", "Esterases", "Reductases", "Oxidases"], "ينقلون الشنطة: **transfer**.", ["تقص إسترات، Phase I", "اختزال، Phase I", "أكسدة، Phase I"]],
      ["Paracetamol already has a phenolic OH. What can happen to it?", ["It can go directly to phase II", "It must be oxidized first", "It cannot be conjugated", "It must be hydrolyzed first"], "المقبض موجود، فالشنطة تتعلق **على طول**.", ["ما يحتاج، عنده OH", "بالعكس، ينربط بسهولة", "عنده OH جاهزة"]]
    ),
    F(
      "solubility exceptions",
      ["All these conjugations increase water solubility EXCEPT:", ["Methylation", "Glucuronidation", "Sulfation", "Glycine conjugation"], "**CH₃** دهنية. تكررت كثير باختبارات قديمة.", ["شنطة كلها OH", "عليها شحنة سالبة", "فيها COOH"]],
      ["True or false: acetylation decreases the water solubility of the drug.", TF, "مكتوبة بسلايد 71.", ["صح، لأن **NH₂** تغطت بـ acetyl"]],
      ["Why are methylation and acetylation different from the other conjugations?", ["Their endocon is small and not highly polar", "They need no enzyme", "They happen only in plants", "They remove a polar sugar"], "باقي الشنط **كبيرة وقطبية**.", ["لهم transferase", "تصير فينا", "ما تشيل سكر"]]
    ),
    F(
      "glucuronidation",
      ["The cofactor of glucuronidation is:", ["UDPGA", "PAPS", "SAM", "Acetyl-CoA"], "**GA** بآخرها = **G**lucuronic **A**cid.", ["حق السلفات", "حق الميثيل", "حق الأسيتيل"]],
      ["Glucuronidation is a nucleophilic substitution with:", ["Inversion: α gives β", "Retention: α stays α", "Racemization", "No change in the sugar"], "يدخل **α** ويطلع **β**.", ["هذي نسخة الاختبار الغلط", "ما يصير خليط", "يتغير الوضع"]],
      ["True or false: glucuronidation occurs with retention of configuration, so α-D-glucuronic acid forms α-D-glucuronides.", FT, "**Inversion** مو retention. جاءت باختبار قديم.", ["بدّل retention بـ inversion والـα الثانية بـ β"]]
    ),
    F(
      "types of glucuronides",
      ["Which type of glucuronide is the most important?", ["O-Glucuronides", "N-Glucuronides", "S-Glucuronides", "C-Glucuronides"], "الـ**O** أول، والـN بعده.", ["الثاني بالأهمية", "من الـthiols", "نادر، مثل sulfinpyrazone"]],
      ["Which drug forms a C-glucuronide in humans?", ["Sulfinpyrazone", "Morphine", "Aspirin", "Nicotine"], "فيه كربون بين **2 C=O**.", ["هذا O-glucuronide", "يتكسر بالموية أول", "هذا يتميثل"]],
      ["C-Glucuronidation of sulfinpyrazone is possible because it is a:", ["1,3-Dicarbonyl drug", "Primary alcohol", "Thiol", "Quaternary amine"], "H بين **كربونيلين** تطيح بسهولة.", ["ما هو السبب", "هذا يعطي S-glucuronide", "ما له علاقة"]]
    ),
    F(
      "morphine",
      ["Morphine 6-O-glucuronide is a:", ["Strong opiate agonist", "Weak opiate antagonist", "Strong opiate antagonist", "Inactive product"], "**6 = Six stars**. بملفات قديمة محلولة غلط.", ["هذا الـ3-glucuronide", "agonist مو antagonist", "بالعكس قوي"]],
      ["Which morphine glucuronide is a weak antagonist?", ["The 3-O-glucuronide", "The 6-O-glucuronide", "Both", "Neither"], "**3** على الـphenol = ضعيف.", ["هذا strong agonist", "واحد بس", "الـ3 هو"]],
      ["True or false: phase II metabolites are always inactive.", FT, "**Morphine 6-glucuronide** أقوى دليل.", ["كلمة **always** فخ"]]
    ),
    F(
      "newborns",
      ["Gray baby syndrome results from accumulation of free:", ["Chloramphenicol", "Paracetamol", "Morphine", "Aspirin"], "الرضيع ما يقدر يسوي له **glucuronide**.", ["مو بالسلايد", "مو بالسلايد", "مو بالسلايد"]],
      ["Neonatal hyperbilirubinemia occurs because newborns have undeveloped:", ["Glucuronidation", "Glycine conjugation", "Kidney blood flow", "Hydrolysis"], "**Bilirubin** يطلع كـ glucuronide.", ["مو طريق bilirubin", "السبب إنزيم مو دم", "مو السبب"]],
      ["A newborn is given a drug cleared mainly by glucuronidation. What is expected?", ["Accumulation and possible toxicity", "Faster elimination", "No effect at all", "Immediate activation of UGT"], "المصنع ما اكتمل، فالدواء **يتراكم**.", ["بالعكس أبطأ", "بيأثر أكثر", "يحتاج وقت"]]
    ),
    F(
      "sulfation",
      ["The cofactor of sulfate conjugation is:", ["PAPS", "UDPGA", "SAM", "NADPH"], "آخر حرف **S** = **S**ulfate.", ["حق glucuronic", "حق الميثيل", "حق الأكسدة"]],
      ["At low doses, phenols are conjugated mainly by:", ["Sulfation", "Glucuronidation", "Methylation", "Acetylation"], "**S**mall dose = **S**ulfation.", ["يغلب بالجرعات العالية", "مو الرئيسي", "هذي للأمينات"]],
      ["Sulfate conjugates of N-hydroxy compounds are a concern because they:", ["Can form reactive toxic intermediates", "Are too soluble", "Cannot form in the body", "Are always sweet"], "نفس فكرة **acetylaminofluorene** و phenacetin.", ["الذوبان ما يخوف", "تتكون أحيانًا", "ما له علاقة"]]
    ),
    F(
      "amino acid conjugation",
      ["The amino acid most frequently used for conjugation is:", ["Glycine", "Phenylalanine", "Lysine", "Tryptophan"], "أصغر واحد وأكثر واحد.", ["جاءت غلط باختبار قديم", "مو بالسلايد", "مو بالسلايد"]],
      ["Benzoic acid conjugated with glycine gives:", ["Hippuric acid", "Salicyluric acid", "Mercapturic acid", "Glucuronic acid"], "**Hippo** أكل البنزين.", ["هذا من salicylic", "هذا من GSH", "هذا من السكر"]],
      ["Which functional group is needed for amino acid conjugation?", ["Carboxylic acid", "Thiol", "Primary amine", "Epoxide"], "الـ **COOH** يصير CoA ثم **amide** مع glycine.", ["يروح S-glucuronide", "يروح acetylation", "يروح GSH"]]
    ),
    F(
      "glutathione",
      ["GSH detoxifies compounds that are chemically reactive and:", ["Electrophilic", "Nucleophilic", "Hydrophilic", "Neutral salts"], "GSH هو الـ**nucleophile**، فيمسك عكسه.", ["فخ مشهور باختبار قديم", "الذوبان مو المقصود", "ما تحتاج"]],
      ["Which conjugation does NOT need an activated enzyme or substrate?", ["Glutathione conjugation", "Glucuronidation", "Acetylation", "Methylation"], "الحارس **جاهز دايم**. تكررت كثير.", ["يحتاج UDPGA", "يحتاج acetyl-CoA", "يحتاج SAM"]],
      ["The nucleophilic part of glutathione is its:", ["SH group", "COOH group", "NH₂ group", "Amide bond"], "**SH** بنص الاسم: G-**SH**.", ["مو هو اللي يهاجم", "مو هو اللي يهاجم", "هذي بس تربط"]]
    ),
    F(
      "GSH and halogens",
      ["Which halogenated aromatic is easily displaced by GSH?", ["o-Chloronitrobenzene", "m-Chloronitrobenzene", "p-Chloroanisole", "Chlorobenzene"], "**NO₂** تسحب إلكترونات، وقريبة من الـCl بـ **ortho**.", ["meta ما توصلها المساعدة", "OCH₃ تعطي إلكترونات", "ما فيه أحد يسحب"]],
      ["1,2-Dichloroethane plus GSH may give a toxic:", ["Episulfonium ion", "Sulfone", "Glucuronide", "Hydroxylamine"], "مثلث فيه **S⁺**. من رسمات الفاينل.", ["ما يتكون هنا", "تفاعل ثاني", "ما فيه N"]],
      ["True or false: GSH conjugation is always a detoxifying pathway.", FT, "**1,2-dichloroethane** هو الاستثناء.", ["انتبه لكلمة **always**"]]
    ),
    F(
      "acetylation",
      ["Acetylation is most common for drugs containing a:", ["Primary amino group", "Carboxylic acid", "Ketone", "Ether"], "**NH₂** تصير NH–CO–CH₃.", ["يروح glycine", "ما ينمسك", "ينقص بالأكسدة"]],
      ["Which group of drugs undergoes N-acetylation?", ["Isoniazid, procainamide, sulfanilamide", "Aspirin, ibuprofen, benzoic acid", "DDT, saccharin", "Diethyl ether, chloroform"], "كلهم فيهم **NH₂**.", ["هذولا أحماض", "ما ينكسرون تقريبًا", "تخدير، ما فيهم N"]],
      ["Dogs are deficient in N-acetyltransferase. So a dog cannot:", ["Acetylate aromatic amines", "Glucuronidate phenols", "Oxidize drugs", "Excrete urine"], "**Dog = Doesn’t acetylate**.", ["هذي القطة", "CYP عنده موجود", "ما له علاقة"]]
    ),
    F(
      "acetylators",
      ["Patients more likely to develop isoniazid-associated hepatitis are:", ["Rapid acetylators", "Slow acetylators", "Newborns only", "Patients without NAT"], "السريع يصنع **acetylhydrazine** أكثر. سلايد 71.", ["هذولا تتأثر أعصابهم", "مو مذكور", "هم أبطأ"]],
      ["Peripheral neuropathy with isoniazid is seen mainly in:", ["Slow acetylators", "Rapid acetylators", "Dogs", "Patients taking tobacco"], "**S**low = **S**ensation.", ["هذولا الكبد", "السؤال عن الناس", "ما له علاقة"]],
      ["True or false: slow acetylators on isoniazid are less prone to hepatitis than rapid acetylators.", TF, "صح حسب سلايد 71، حتى لو لقيتها محلولة غلط.", ["الأقل عرضة هم **slow**"]]
    ),
    F(
      "methylation",
      ["The methyl donor in methylation is:", ["SAM", "PAPS", "UDPGA", "GSH"], "**SAM** يوزع ميثيل على الكل.", ["سلفات", "glucuronic", "مو cofactor"]],
      ["COMT methylates mainly:", ["Catechols", "Alkanes", "Epoxides", "Amides"], "**C**OMT = **C**atechol.", ["ما تتميثل", "تروح GSH", "مو شغله"]],
      ["Methylation in the body also:", ["Makes adrenaline and inactivates catecholamines", "Breaks peptides", "Cuts azo bonds", "Produces CO₂"], "يصنع ويطفي **نواقل الأعصاب**.", ["ما له علاقة", "هذا azoreductase", "ما له علاقة"]]
    ),
    F(
      "species",
      ["In man, phenytoin is hydroxylated mainly to:", ["S-(−)-p-hydroxyphenytoin", "R-(+)-m-hydroxyphenytoin", "An epoxide only", "A sulfone"], "**P = People**. مكتوب عليها 100% خيارات.", ["هذا الكلب", "وسيط مو ناتج", "ما فيه S"]],
      ["The half-life of phenylbutazone in humans is about:", ["3 days", "3 hours", "6 hours", "30 minutes"], "الأرنب 3 **ساعات**، والإنسان 3 **أيام**.", ["هذا الأرنب", "هذا rat و dog", "مو بالسلايد"]],
      ["Which animal is poor at glucuronidating phenols?", ["Cat", "Rat", "Rabbit", "Monkey"], "القطة **UGT** عندها ضعيف.", ["سريع الأيض", "مو مذكور", "عنده CYP1A2 قليل"]]
    ),
    F(
      "induction and inhibition",
      ["Which is a classic enzyme inducer?", ["Phenobarbital", "Cimetidine", "Ketoconazole", "Grapefruit juice"], "يزيد كمية **CYP**.", ["مثبط", "مثبط", "مثبط"]],
      ["Grapefruit juice raises felodipine levels because it:", ["Inhibits CYP3A4", "Induces CYP3A4", "Increases kidney excretion", "Conjugates felodipine"], "الإنزيم مقفل، فالدواء **يتجمع**.", ["بالعكس، كان نزل", "كان نزل بعد", "ما له علاقة"]],
      ["A stable patient starts phenobarbital. The level of a second drug cleared by the same CYP will:", ["Fall", "Rise", "Stay the same", "Double"], "**Induction** = كسر أسرع = مستوى أقل.", ["هذا مع inhibitor", "الإنزيم تغير", "هذا عكسه"]]
    ),
    F(
      "other factors",
      ["The half-life of tolbutamide in infants compared with adults is:", ["Longer: over 40 h against about 8 h", "Shorter: 2 h against 8 h", "The same", "Zero"], "إنزيمات الأكسدة عندهم **ناقصة**.", ["بالعكس", "العمر يفرق", "ما يصير"]],
      ["Benzodiazepines cleared by conjugation have a clearance in women that is:", ["Smaller than in men", "Larger than in men", "Equal to that in men", "Absent"], "سلايد 85: الفرق موجود بس قليل الأهمية بالعيادة.", ["بالعكس", "فيه فرق", "موجود بس أقل"]],
      ["Which of these is NOT listed as a factor affecting drug metabolism?", ["Colour of the tablet", "Age", "Enzyme induction", "Genetic variation"], "تسعة عوامل، واللون مو منهم.", ["من القائمة", "من القائمة", "من القائمة"]]
    )
  ],
  cases: [
    { t: "عصير الصباح", s: "A patient on felodipine starts drinking grapefruit juice every morning and becomes dizzy.", qs: [
      ["What happened to the felodipine level?", ["It rose", "It fell", "It did not change", "It became zero"], "العصير يوقف **CYP3A4**."],
      ["Felodipine widens blood vessels. What happens to blood pressure?", ["It falls", "It rises", "It never changes", "It becomes infinite"], "دواء أكثر = توسع أكثر = **ضغط أنزل**. بملف قديم مكتوب العكس."]
    ] },
    { t: "مريض السل", s: "A patient on isoniazid is a slow acetylator.", qs: [
      ["Which side effect fits best?", ["Peripheral neuropathy", "Hepatitis from fast acetylation", "Gray baby syndrome", "Lupus from procainamide"], "**S**low = **S**ensation."],
      ["What is the expected half-life?", ["About 180 min", "About 70 min", "3 days", "8 hours"], "السريع 70 والبطيء **180**."]
    ] }
  ]
};
