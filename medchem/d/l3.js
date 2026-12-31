import { t } from "./en.js";
import { F, TF, FT } from "./q.js";
export default {
  id: "3",
  title: "QSAR",
  ar: "معادلة Hansch",
  color: "#d07a3a",
  theme: "lungs",
  lab: [["What", "وش يسوي"], ["Remember", "تذكر"]],
  hero: "mol:nitrobenzoic",
  scope: "سلايدات **المقدمة** من 108 إلى 159 · أكثر جزء معلّم عليه Important",
  calc: ["pi", "eq"],
  objectives: [
    [t("What are σ, π and Es?", "وش الرموز الثلاثة؟"), t("**σ** electronic (Hammett). **π** lipophilic (Hansch). **Es** steric (Taft).", "كهرب، دهن، حجم.")],
    [t("What does the sign of σ mean?", "إشارة سيجما؟"), t("**Positive** withdraws electrons. **Negative** donates.", "موجب يسحب، سالب يعطي.")],
    [t("Write the Hansch equation.", "المعادلة؟"), t("log 1/C = K₁π + K₂σ + K₃Es + K₄ + ε", "كل رمز له ثابت.")],
    [t("When is the equation reliable?", "متى أثق فيها؟"), t("When **r** is above **0.9**.", "تسعين وفوق، زي A.")],
    [t("What is special about Free–Wilson?", "وش يميزها؟"), t("No physicochemical constants, but **many analogues** are needed.", "بدون جداول، بس شغل كثير.")]
  ],
  zubda: [
    ["⚡", t("σ = Hammett", "سيجما"), t("+ withdraws: **NO₂**. − donates: **CH₃**", "يسحب ولا يعطي؟")],
    ["🧈", t("π = Hansch", "باي"), t("+ hydrophobic: **Cl, CF₃**. − hydrophilic: **OH, CONH₂**", "دهن ولا موية؟")],
    ["🐘", t("Es = Taft", "الحجم"), t("H = 0. Bulkier → **more negative**", "أضخم = أسالب")],
    ["🚫", t("No ortho", "ممنوع ortho"), t("σ is valid for **meta** and **para** only", "ortho زحمة تخرب الرقم")],
    ["🧮", t("Hansch equation ⭐", "المعادلة"), t("log 1/C = K₁**π** + K₂**σ** + K₃**Es** + K₄", "1/C = القوة")],
    ["🎯", t("r", "قوة المعادلة"), t("Far below **0.9** = not reliable", "تحت التسعين لا تثق")],
    ["🏋️", t("Slide 143 ⭐⭐", "مكتوب عليها بالاختبار"), t("Phosphonate esters: **bulkier** groups **decrease** inhibition", "الضخم يضعف التثبيط")],
    ["➕", t("Free–Wilson ⭐", "حاضر أو غايب"), t("Group present = **1**, absent = **0**", "تفتيش حضور")],
    ["🗺️", t("Craig plot", "خريطة"), t("**π** against **σ**, pick one from each quadrant", "أربع زوايا")],
    ["🪜", t("Topliss", "سلم"), t("Start with H, then **4-Cl**", "مركب مركب")]
  ],
  links: [
    ["mol:nitrobenzoic", "NO₂ مكنسة، CH₃ كريم", "**NO₂** يشفط الإلكترونات فإشارته **+**. و **CH₃** يوزع فإشارته **−**."],
    ["mol:chlorobenzene", "P مع P", "**P**i مع **P**artition، يعني حب الدهن. و **S**igma مع **S**hocks، كهرب."],
    ["mol:tbutylbenzene", "Es = فيل بالباب", "**t-butyl** فيل: −2.78. و H نملة: صفر."],
    ["mol:toluene", "ortho = جار ملزق", "قريب مرة ويزاحم، فقيمة σ حقته **ما تنحسب**."],
    ["mol:phosphonate", "سلايد 143: البدين ما يدخل", "الإنزيم بابه ضيق. كل ما **كبرت** R **قل** التثبيط."],
    ["mol:benzene", "Topliss = لعبة أكثر، أقل، نفسه", "4-Cl **أحسن**؟ زد Cl ثانية. **نفسه**؟ جرب CH₃. **أسوأ**؟ جرب OMe."]
  ],
  microbes: [
    { id: "mol:nitrobenzoic", n: "NO₂ group", tag: "سلايد 109 و115", shape: "Electron **withdrawing**, σ para = **+0.778**", dis: "Benzoic acid becomes a **stronger** acid", key: t("Stabilizes the negative charge", "يريح السالب") },
    { id: "mol:toluene", n: "CH₃ group", tag: "سلايد 110 و123", shape: "Electron **donating**, σ para = **−0.17**", dis: "π = **+0.52**", key: t("Donates electrons and likes fat", "يعطي ودهني") },
    { id: "mol:chlorobenzene", n: "Cl group", tag: "سلايد 123", shape: "π = **+0.71**, σ positive", dis: "log P of chlorobenzene = 2.13 + 0.71 = **2.84**", key: t("Withdraws and likes fat", "يسحب ودهني") },
    { id: "mol:phenol", n: "OH group", tag: "سلايد 123", shape: "π = **−0.67**", dis: "σ para = **−0.37**", key: t("Donates at para and likes water", "يعطي ومائي") },
    { id: "mol:benzamide", n: "CONH₂ group", tag: "سلايد 124", shape: "π = **−1.49**", dis: "The most hydrophilic in the slide table", key: t("m-Chlorobenzamide: 2.13 + 0.71 − 1.49 = 1.35", "مثال السلايد") },
    { id: "mol:tbutylbenzene", n: "t-Butyl group", tag: "سلايد 123 و128", shape: "Es = **−2.78**, π = **+1.68**", dis: "Large resistance to hydrolysis", key: t("Bulky and very fatty", "ضخم ودهني") }
  ],
  summary: [
    { h: t("Three constants ⭐", "احفظ الجدول"), t: [["Symbol", "Measures", "Scientist"], ["**σ**", "Electronic effect", "Hammett"], ["**π**", "Lipophilicity", "Hansch"], ["**Es**", "Steric effect", "Taft"]] },
    { h: t("How each is defined ⭐", "التعريف"), b: [t("σ = log Kx − log Kh, from **benzoic acids**.", "من تأين حمض البنزويك."), t("π = log Px − log Ph.", "فرق log P."), t("Es comes from the **acid hydrolysis of esters**.", "من سرعة تكسير الإستر."), t("**MR**, molar refractivity: volume of an atom or group.", "مقياس حجم ثاني.")] },
    { h: t("Reading an equation", "كيف تقرأها"), t: [["You see", "It means"], ["+π", "Hydrophobic groups raise activity"], ["−σ", "Electron donors raise activity"], ["+σ", "Electron withdrawers raise activity"], ["+Es", "Bulky groups **lower** activity"], ["−π²", "A parabola, so an optimum exists"]] },
    { h: t("Marked equations ⭐", "المعادلات المعلّم عليها"), t: [["Drug", "Equation"], ["Phenols, slide 142", "log 1/C = 0.684 log P − 0.921σ + 0.268"], ["Phosphonates, slide 143", "log K = −0.152π − 1.68σ + 4.053Es + 7.212"], ["Adrenergic blockers, slide 141", "log 1/C = 1.22π − 1.59σ + 7.89"]] },
    { h: t("Choosing substituents ⭐", "سلايد 152"), b: [t("A **range** of values for each property.", "قيم متنوعة."), t("Values must **not be correlated**.", "ما يمشون مع بعض."), t("At least **5 structures** for each parameter.", "خمسة لكل صفة.")] },
    { h: t("Craig quadrants", "أربع زوايا"), t: [["", "σ positive", "σ negative"], ["**π positive**", "Cl, Br, CF₃", "CH₃, t-butyl"], ["**π negative**", "NO₂, CN, CONH₂", "OH, OCH₃, NH₂"]] }
  ],
  compare: [
    { h: t("Free–Wilson: good and bad ⭐", "مكتوب عليها مقارنة وخيارات"), t: [["Advantages", "Disadvantages"], ["No constants or tables", "Needs a large number of analogues"], ["Good for unusual substituents", "Hard to explain why a group is good"], ["Measures features Hansch cannot", "Effects may not be additive"]] },
    { h: t("Hansch or Free–Wilson?", "الفرق"), t: [["", "Hansch", "Free–Wilson"], ["**Uses**", "π, σ, Es", "Presence 1 or absence 0"], ["**Explains why**", "Yes", "Difficult"]] },
    { h: t("Topliss after 4-Cl", "وش بعده؟"), t: [["Result", "Next"], ["**More** active", "3,4-Cl₂"], ["**Equal**", "4-CH₃"], ["**Less** active", "4-OCH₃"]] }
  ],
  pairs: [["σ", "Hammett"], ["π", "Hansch"], ["Es", "Taft"], ["NO₂", "Electron withdrawing"], ["CH₃", "Electron donating"], ["CONH₂", "Most hydrophilic"], ["t-Butyl", "Large steric resistance"], ["Craig plot", "π against σ"], ["Topliss", "Step-by-step scheme"], ["Free–Wilson", "Group present or absent"], ["r above 0.9", "Reliable equation"], ["Parabola", "Optimum log P"]],
  facts: [
    F(
      "sigma sign",
      ["A positive Hammett σ means the substituent is:", ["Electron withdrawing", "Electron donating", "Bulky", "Hydrophilic"], "**+** يسحب. NO₂ مثلًا.", ["هذا السالب", "هذا Es", "هذا π سالب"]],
      ["Which substituent is electron donating?", ["CH₃", "NO₂", "CF₃", "CN"], "σ para = **−0.17**. بميد قديم معكوسة.", ["يسحب بقوة", "يسحب", "يسحب"]],
      ["An X group makes benzoic acid a stronger acid. The σ of X is:", ["Positive", "Negative", "Zero", "Impossible to know"], "Kx أكبر من Kh = **log موجب**.", ["كان أضعف", "هذا H", "نعرف من K"]]
    ),
    F(
      "sigma source",
      ["σ is measured from the dissociation of substituted:", ["Benzoic acids", "Phenols", "Amines", "Alkanes"], "سلايد 108.", ["لا", "لا", "ما تتأين"]],
      ["σ values are invalid for which position?", ["Ortho", "Meta", "Para", "Both meta and para"], "**زحمة** steric.", ["صحيحة", "صحيحة", "صحيحة"]],
      ["Which constant is electronic?", ["σ", "π", "Es", "MR"], "**S**igma = **S**hock.", ["دهن", "حجم", "حجم"]]
    ),
    F(
      "pi",
      ["The Hansch constant π is a measure of:", ["Lipophilicity", "Electron withdrawal", "Size", "Acidity"], "**Pi** مع **P**artition. مكتوب عليها Important.", ["هذا σ", "هذا Es", "هذا pKa"]],
      ["π is defined as:", ["log Px − log Ph", "log Kx − log Kh", "log k/k₀", "pKa − pH"], "فرق **P**.", ["هذا σ", "هذا Es", "هذا تأين"]],
      ["Which substituent increases water solubility the most: CF₃ 1.07, Br 0.94, OCH₃ −0.02, CH₂OH −1.03?", ["CH₂OH", "CF₃", "Br", "OCH₃"], "أكثر واحد **سالب**. سؤال سلايد 125.", ["أكثر دهني", "دهني", "قريب من الصفر"]]
    ),
    F(
      "log P from pi",
      ["log P of benzene is 2.13 and π of Cl is 0.71. log P of chlorobenzene is:", ["2.84", "1.42", "2.13", "0.71"], "**اجمع**: 2.13 + 0.71.", ["طرحت", "نسيت Cl", "نسيت benzene"]],
      ["log P of m-chlorobenzamide, with π of CONH₂ = −1.49, is:", ["1.35", "4.33", "2.84", "−1.49"], "2.13 + 0.71 − 1.49.", ["جمعت السالب كموجب", "نسيت CONH₂", "هذي القطعة بس"]],
      ["π of F on an aromatic ring is +0.14. Adding F makes benzene:", ["Slightly more lipophilic", "Much more hydrophilic", "A base", "Unchanged in every way"], "موجب صغير. **الهالوجينات موجبة**.", ["لازم سالب كبير", "لا", "يتغير شوي"]]
    ),
    F(
      "Es",
      ["The Taft constant Es describes:", ["Steric effects", "Electronic effects", "Lipophilicity", "Taste"], "**E**s = **s**teric.", ["σ", "π", "لا"]],
      ["The reference substituent with Es = 0 is:", ["H", "CH₃", "t-Butyl", "Phenyl"], "أصغر واحد.", ["−1.24", "−2.78", "−3.82"]],
      ["Which group has the greatest steric resistance?", ["t-Butyl, −2.78", "CH₃, −1.24", "H, 0", "F, −0.46"], "**أسالب** = أضخم.", ["أصغر منه", "المرجع", "صغير"]]
    ),
    F(
      "QSAR definition",
      ["QSAR is best described as:", ["A mathematical relation between activity and physicochemical parameters", "A method to synthesize drugs", "A type of receptor", "A list of side effects"], "**Q** = quantitative، أرقام. مكتوب عليها Important.", ["لا", "لا", "لا"]],
      ["QSAR helps to predict activity:", ["Before pharmacological evaluation", "Only after marketing", "Only in animals", "Never"], "يوفر عليك **التجارب**.", ["لا", "لا", "لا"]],
      ["In QSAR, potency is expressed as:", ["log 1/C", "log C²", "pH", "r"], "**C أقل** = 1/C أكبر = أقوى.", ["لا", "لا", "هذا قوة المعادلة"]]
    ),
    F(
      "Hansch equation",
      ["Which equation is the Hansch equation?", ["log 1/C = K₁π + K₂σ + K₃Es + K₄", "log 1/C = Σ aᵢxᵢ + μ", "pH = pKa + log [A]/[HA]", "X = Pt / P₀"], "**π و σ و Es** مع بعض.", ["هذي Free–Wilson", "هذي Henderson", "هذا Ferguson"]],
      ["In the Hansch equation, C is the:", ["Concentration that gives a standard effect", "Number of carbons", "Correlation", "Colour"], "**تركيز** الدواء الفعال.", ["لا", "هذي r", "لا"]],
      ["In a Hansch equation the value of r is 0.60. The equation is:", ["Not reliable", "Perfect", "Reliable", "Proved"], "لازم قريب من **0.9** وفوق.", ["لا", "لا", "لا"]]
    ),
    F(
      "reading signs",
      ["log 1/C = 1.22π − 1.59σ + 7.89. Activity rises with groups that are:", ["Hydrophobic and electron donating", "Hydrophilic and electron withdrawing", "Hydrophobic and electron withdrawing", "Bulky only"], "**+π** دهن، و **−σ** يعطي. سلايد 141.", ["عكس الاثنين", "σ معكوسة", "ما فيها Es"]],
      ["log 1/C = 0.684 log P − 0.921σ + 0.268. To raise the activity choose:", ["Lipophilic, electron donating groups", "Hydrophilic groups", "Strong electron withdrawers", "No groups"], "phenols، سلايد **142**. Important.", ["P موجبة", "σ سالبة، فيضعف", "لا"]],
      ["The coefficient of σ is positive. Which substituent helps activity?", ["NO₂", "CH₃", "OCH₃", "NH₂"], "موجب × موجب = **يزيد**.", ["σ سالبة", "σ para سالبة", "σ سالبة"]]
    ),
    F(
      "phosphonates",
      ["In the phosphonate ester example, bulkier groups:", ["Decrease cholinesterase inhibition", "Increase inhibition", "Have no effect", "Change the colour"], "**⭐ مكتوب عليها Important in the exam**. سلايد 143.", ["بالعكس", "Es أكبر معامل", "لا"]],
      ["log K = −0.152π − 1.68σ + 4.053Es + 7.212. Which effect is most important?", ["Steric", "Lipophilic", "Electronic", "None"], "معامل **4.053** هو الأكبر.", ["أصغر معامل", "الثاني", "لا"]],
      ["Es of a bulky group is −2.78. Multiplied by +4.053 it makes log K:", ["Smaller", "Larger", "Zero", "Unchanged"], "سالب × موجب = **سالب** = أقل.", ["بالعكس", "لا", "لا"]]
    ),
    F(
      "parabola",
      ["A −(log P)² term in the equation means there is:", ["An optimum log P", "A straight line", "No effect of lipophilicity", "A covalent bond"], "**Parabola** = قمة.", ["بدون تربيع", "له تأثير", "لا"]],
      ["Very lipophilic compounds reach the target slowly because they:", ["Stay in the first membranes they meet", "Dissolve in urine", "Have no mass", "Are always ionized"], "**يعلقون** بالدهن.", ["لا", "لا", "لا"]],
      ["log P° is the:", ["log P with the highest activity", "log P of water", "Lowest log P", "Error of the equation"], "رأس **القمة**.", ["لا", "لا", "هذا ε"]]
    ),
    F(
      "Free-Wilson",
      ["An advantage of the Free–Wilson approach is that it needs:", ["No physicochemical constants", "Only two compounds", "No synthesis", "A Craig plot"], "مكتوب عليها **مهم، مقارنة وخيارات**.", ["بالعكس كثير", "يحتاج", "لا"]],
      ["A disadvantage of Free–Wilson is that:", ["Many analogues must be synthesized", "It needs π tables", "It cannot treat unusual substituents", "It uses no activity data"], "كل مجموعة وكل مكان لازم له **مركب**.", ["ما يحتاج، هذي ميزته", "بالعكس ينفع لها", "يستخدم"]],
      ["In log 1/C = Σ aᵢxᵢ + μ, xᵢ equals 1 when the group is:", ["Present", "Absent", "Bulky", "Ionized"], "**حاضر 1، غايب 0**.", ["هذا صفر", "لا", "لا"]]
    ),
    F(
      "choosing substituents",
      ["For each parameter studied, the minimum number of structures is:", ["5", "1", "2", "100"], "**خمسة** لكل صفة. Important.", ["قليل", "قليل", "كثير"]],
      ["Values of different properties should be:", ["Not correlated (orthogonal)", "Highly correlated", "All zero", "All equal"], "لو مشوا مع بعض ما نعرف **مين السبب**.", ["هذي المشكلة", "لا", "لا"]],
      ["Why is the series H, methyl, ethyl, propyl, butyl a poor choice?", ["π and MR rise together", "They are toxic", "They have no π", "They are all ionic"], "الاثنين يزيدون **سوا**.", ["لا", "لهم", "لا"]]
    ),
    F(
      "Craig plot",
      ["A Craig plot compares:", ["Two physicochemical properties of substituents", "Dose and response", "Time and concentration", "Two receptors"], "غالبًا **π مع σ**.", ["منحنى ثاني", "لا", "لا"]],
      ["Which group is hydrophobic and electron withdrawing?", ["CF₃", "OH", "NH₂", "CH₃"], "**+π +σ**: مع الهالوجينات.", ["مائي ويعطي", "مائي ويعطي", "دهني بس يعطي"]],
      ["To keep properties independent, choose a substituent from:", ["Each quadrant", "One quadrant only", "The centre only", "Outside the plot"], "واحد من **كل زاوية**.", ["بيتشابهون", "لا", "لا"]]
    ),
    F(
      "Topliss",
      ["The Topliss scheme is used when:", ["Compounds are made one by one", "Thousands are made at once", "No activity is measured", "The target is DNA only"], "التصنيع **صعب وبطيء**.", ["هذا شي ثاني", "لازم نقيس", "لا"]],
      ["The first aromatic analogue made after H is:", ["4-Cl", "4-OCH₃", "2-Cl", "4-NH₂"], "**+π و +σ** مع بعض.", ["هذا لو قلت الفعالية", "لا", "لا"]],
      ["4-Cl is more active than H. The next compound is:", ["3,4-Cl₂", "4-CH₃", "4-OCH₃", "H again"], "نفع؟ **زد منه**.", ["هذا لو تساوت", "هذا لو قلت", "لا"]]
    )
  ],
  who: [
    { n: "σ", clues: ["I am an electronic constant", "Hammett made me", "I am positive for NO₂"], dis: "Hammett" },
    { n: "π", clues: ["I measure lipophilicity", "Hansch made me", "I am negative for OH"], dis: "Hansch" },
    { n: "Es", clues: ["I measure bulk", "Taft made me", "I am zero for H"], dis: "Taft" },
    { n: "Free–Wilson", clues: ["I need no physicochemical constants", "I give each group 1 or 0", "I need many analogues"], dis: "حاضر أو غايب" },
    { n: "Topliss scheme", clues: ["I work one compound at a time", "After H, I make 4-Cl"], dis: "سلم" },
    { n: "Craig plot", clues: ["I am a map with four quadrants", "I draw π against σ"], dis: "خريطة" }
  ],
  cases: [
    { t: "مختبر التصميم", s: "A team finds log 1/C = 1.22π − 1.59σ + 7.89 with r = 0.918.", qs: [
      ["Can they trust it?", ["Yes, r is above 0.9", "No, r must be 1", "No, r is negative", "They cannot know"], "**0.918** فوق 0.9."],
      ["Which substituent fits best?", ["CH₃", "NO₂", "CONH₂", "CN"], "دهني **ويعطي**: +π و −σ."]
    ] },
    { t: "سلم Topliss", s: "A student makes the 4-Cl analogue and the activity goes down.", qs: [
      ["What should come next?", ["4-OCH₃", "3,4-Cl₂", "4-Cl again", "2,4-Cl₂"], "اعكس الاتجاه: **−π و −σ**."],
      ["What does the drop suggest?", ["+π or +σ is unfavourable", "Everything is favourable", "The drug is a gas", "r is wrong"], "4-Cl فيه **الاثنين موجبين**."]
    ] }
  ]
};
