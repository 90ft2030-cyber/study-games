import { t } from "./en.js";
import { F, TF, FT } from "./q.js";
export default {
  id: "2",
  title: "Ionization & log P",
  ar: "الحسابات",
  color: "#b06fb0",
  theme: "throat",
  lab: [["Type", "نوعه"], ["Remember", "تذكر"]],
  hero: "mol:ibuprofen",
  scope: "سلايدات **المقدمة** من 64 إلى 107",
  calc: ["ion", "ion2", "frag"],
  objectives: [
    [t("Which form crosses the membrane?", "أي شكل يعبر؟"), t("The **un-ionized** form.", "بدون شحنة = يعبر.")],
    [t("How do I calculate % ionized?", "كيف أحسبها؟"), t("Acid: 100 / (1 + 10^(pKa − pH)). Base: 100 / (1 + 10^(pH − pKa)).", "الحمض pKa أول، والقاعدة pH أول.")],
    [t("What is log P?", "وش هو log P؟"), t("How much the drug prefers **organic** over **water**.", "يحب الدهن ولا الموية؟")],
    [t("How do I add up log P?", "كيف أجمعه؟"), t("Add the value of every **fragment**.", "اجمع قطع الليقو.")],
    [t("Specific or non-specific drug?", "متخصص ولا عام؟"), t("Specific: low dose and a receptor. Non-specific: high dose and physical properties.", "واحد له مفتاح، وواحد يغرق المكان.")]
  ],
  zubda: [
    ["🚶", t("Un-ionized crosses", "اللي بدون شحنة"), t("Ionized = **water-soluble**. Un-ionized = **crosses**", "المشحون يغرق بالموية")],
    ["⚖️", t("pH = pKa", "تعادل"), t("Always **50%** ionized", "لا تحسب، اكتب خمسين")],
    ["🍋", t("Acid in acid", "مع ربعه"), t("Mostly **un-ionized**, so it is absorbed", "الحمض بالمعدة مرتاح")],
    ["2️⃣", t("Two units", "قاعدة الدرجتين"), t("2 pH units away: about **99%** or **1%**", "درجتين = تقريبًا كله أو ولا شي")],
    ["📏", t("log P numbers", "أرقام"), t("1 = 10:1. 0 = 1:1. **−1 = 1:10**, organic to water", "السالب يحب الموية")],
    ["🧠", t("Best log P for the brain", "المخ"), t("About **2**", "اثنين زي نصين المخ")],
    ["👄", t("Best log P by mouth", "الفم"), t("About **1.8**", "أقل من المخ شوي")],
    ["📈", t("Overton–Meyer", "أوفرتون"), t("Higher **P** → higher effect", "دهن أكثر، مفعول أكثر")],
    ["💨", t("Ferguson X", "فيرجسون"), t("X from **1 to 0.1** = non-specific. Under **0.1** = specific", "كبير = عام، صغير = متخصص")],
    ["🧩", t("Fragments", "القطع"), t("C 0.5 · phenyl 2 · Cl 0.5 · OH −1 · N −1 · COOH −0.7", "احفظ هالستة")]
  ],
  links: [
    ["mol:ibuprofen", "الحمض pKa يجلس قدام", "**A**cid: pK**a** أول. والقاعدة تعكسها: pH أول."],
    ["mol:amphetamine", "القاعدة بالمعدة تلبس شحنة", "وسط حامض يعطيها **H⁺**، فتصير مشحونة وما تنمتص."],
    ["mol:chloroform", "Ferguson = غرقان بالغاز", "المخدر الغازي ما له مستقبل، لازم **كمية كبيرة**. X قريب من 1."],
    ["mol:benzene", "log P = ليقو", "كل قطعة لها رقم، **اجمع** وبس."],
    ["mol:diclofenac", "السالب سبّاح", "log P سالب = **hydrophilic** = يسبح. والموجب دهني يغوص بالغشا."]
  ],
  microbes: [
    { id: "mol:phenobarbital", n: "Phenobarbital", tag: "سلايد 85", shape: "**Polyprotic acid**: pKa₁ 7.4", dis: "50% ionized at pH 7.4 for the first proton", key: t("The second proton is harder to lose, pKa₂ about 12 to 13", "الثاني أصعب") },
    { id: "mol:amphetamine", n: "Amphetamine", tag: "سلايد 86", shape: "**Weak base**, pKa 9.8", dis: "Nearly 100% ionized at pH 2.8 and 6.8", key: t("At pH 9.8 it is 50% ionized", "عند 9.8 نص نص") },
    { id: "mol:meperidine", n: "Meperidine", tag: "سلايد 87", shape: "**Weak base**, pKa 8.7, given i.v.", dis: "Fully ionized when pH is below **6.7**", key: t("8.7 minus 2 = 6.7", "نقص درجتين وبس") },
    { id: "mol:methamphetamine", n: "Methamphetamine", tag: "سلايد 88", shape: "**Weak base**, pKa 9.87 at pH 7.87", dis: "**99%** ionized", key: t("Difference of 2 units", "الفرق درجتين") },
    { id: "mol:barbital", n: "Diethylbarbituric acid", tag: "سلايد 89", shape: "**Weak acid**, pKa 8 at pH 7", dis: "**9.09%** ionized", key: t("Difference of 1 unit", "الفرق درجة") },
    { id: "mol:ibuprofen", n: "Ibuprofen", tag: "من مسائل الميد", shape: "6 aliphatic C, phenyl, carboxyl", dis: "log P = 3 + 2 − 0.7 = **4.3**", key: t("Count 6 carbons, not 5", "عدهم ستة") }
  ],
  summary: [
    { h: t("pH-partition hypothesis ⭐", "النظرية"), b: [t("Biological membranes act as **lipid barriers**.", "الغشا دهن."), t("The **un-ionized** form is absorbed.", "بدون شحنة."), t("Most drugs cross by **passive diffusion**.", "زحليقة."), t("More lipophilic → **faster** absorption.", "دهني أكثر = أسرع."), t("Weak acids and neutral drugs may be absorbed from the **stomach**. Bases are not.", "الحمض والمتعادل بالمعدة، والقاعدة لا.")] },
    { h: t("% ionized ⭐", "الجدول اللي تحفظه"), t: [["pH − pKa", "Acid", "Base"], ["+2", "99%", "1%"], ["+1", "90.9%", "9.1%"], ["**0**", "**50%**", "**50%**"], ["−1", "9.1%", "90.9%"], ["−2", "1%", "99%"]] },
    { h: t("Strength", "القوة"), b: [t("Acid: **smaller** pKa = stronger.", "الحمض: أصغر = أقوى."), t("Base: **larger** pKa = stronger.", "القاعدة: أكبر = أقوى."), t("pKa + pKb = **14**.", "مجموعهم 14.")] },
    { h: t("Fragment values", "سلايد 99"), t: [["Fragment", "Value"], ["Aliphatic C", "+0.5"], ["Phenyl", "+2.0"], ["Cl", "+0.5"], ["Br", "+0.7"], ["S", "0"], ["Intramolecular H bond", "+0.65"], ["Carboxyl, ester, amide", "−0.7"], ["O or N alone", "−1.0"], ["Aromatic NO₂", "−0.28"]] },
    { h: t("Best log P", "سلايد 98"), t: [["Place", "log P"], ["CNS", "2 ± 0.7"], ["Oral", "1.8"], ["Intestinal", "1.35"], ["Colonic", "1.32"], ["Sublingual", "5.5"], ["Percutaneous", "2.6"]] }
  ],
  compare: [
    { h: t("Specific or non-specific ⭐", "متخصص ولا عام"), t: [["", "Non-specific", "Specific"], ["**Depends on**", "Physical properties", "Chemical structure"], ["**Dose**", "High", "Low"], ["**Small change**", "No effect", "Big effect"], ["**Example**", "Gaseous anaesthetics", "Drugs with a receptor"]] },
    { h: t("Two old theories", "نظريتين"), t: [["Theory", "Says"], ["**Overton–Meyer**", "Higher P, higher effect"], ["**Ferguson**", "X = Pt / P₀ or St / S₀"]] },
    { h: t("Acid and base in the stomach", "بالمعدة"), t: [["", "Weak acid", "Weak base"], ["**Form**", "Un-ionized", "Ionized"], ["**Absorbed?**", "Yes", "No"]] }
  ],
  pairs: [["pH = pKa", "50% ionized"], ["log P = 1", "10:1 organic to water"], ["log P = 0", "1:1"], ["log P = −1", "1:10 organic to water"], ["CNS", "log P about 2"], ["Oral", "log P about 1.8"], ["Sublingual", "log P 5.5"], ["Phenyl", "+2.0"], ["Hydroxyl", "−1.0"], ["Carboxyl", "−0.7"], ["Overton–Meyer", "Partition ratio"], ["Ferguson", "Thermodynamic activity"]],
  facts: [
    F(
      "which form crosses",
      ["Drugs pass through membranes in which form?", ["Un-ionized (undissociated)", "Ionized", "Dissociated", "Charged"], "بدون شحنة = **يعبر**.", ["يذوب بالموية ويوقف", "نفس ionized", "يوقف عند الدهن"]],
      ["True or false: drugs pass through membranes in the dissociated form but act as ions.", FT, "**Undissociated**. شالوا un وغيروا الجواب. سلايد 67.", ["انتبه للـ **un**"]],
      ["Why does ionization reduce absorption?", ["Ions prefer water over the lipid membrane", "Ions are always larger proteins", "Ions are destroyed", "Ions have no pKa"], "المشحون **يمسك الموية**.", ["لا", "لا", "لا"]]
    ),
    F(
      "stomach",
      ["Which drugs may be absorbed from the stomach?", ["Weak acids and neutral drugs", "Weak bases", "Quaternary amines", "None"], "الحمض بوسط حامض **بدون شحنة**.", ["تصير مشحونة", "مشحونة دايم", "الأحماض تنمتص"]],
      ["In the acidic stomach a weak base is mostly:", ["Ionized", "Un-ionized", "50% ionized", "Precipitated"], "تاخذ **H⁺** وتنشحن.", ["هذا الحمض", "بس لو pH = pKa", "لا"]],
      ["Antacids raise stomach pH. The absorption of a weak acid from the stomach will:", ["Decrease", "Increase", "Not change", "Stop all drugs"], "pH أعلى = الحمض ينشحن = **أقل** عبور.", ["بالعكس", "يتأثر", "لا"]]
    ),
    F(
      "50 percent",
      ["When pH equals pKa, the drug is:", ["50% ionized", "100% ionized", "0% ionized", "99% ionized"], "10 أس صفر = 1، و 100 على 2 = **50**.", ["لا", "لا", "يحتاج درجتين"]],
      ["A base with pKa 7.4 at blood pH 7.4 is ionized by:", ["50%", "99%", "9%", "1%"], "متساوين = **50**. جاءت بكويز.", ["فرق درجتين", "فرق درجة", "فرق درجتين"]],
      ["At which pH is amphetamine, pKa 9.8, half ionized?", ["9.8", "2.8", "6.8", "7.4"], "**pH = pKa**.", ["كله مشحون", "كله مشحون تقريبًا", "أغلبه مشحون"]]
    ),
    F(
      "acid calculation",
      ["The formula for % ionized of a weak acid is:", ["100 / (1 + 10^(pKa − pH))", "100 / (1 + 10^(pH − pKa))", "100 × pKa / pH", "pKa + pH"], "**A**cid = pK**a** أول.", ["هذي القاعدة", "لا", "لا"]],
      ["Barbital is an acid with pKa 8. Its % ionized at pH 7 is about:", ["9.09%", "90.9%", "50%", "99%"], "100 / (1 + 10) = **9.09**. سلايد 89.", ["لو كان قاعدة", "لو متساوين", "فرق درجتين"]],
      ["A weak acid has pKa 5.4. At pH 7.4 it is mostly:", ["Ionized, about 99%", "Un-ionized, about 99%", "50% ionized", "Neutral"], "pH **فوق** الـpKa بدرجتين.", ["هذي القاعدة", "لازم يتساوون", "مشحون"]]
    ),
    F(
      "base calculation",
      ["The formula for % ionized of a weak base is:", ["100 / (1 + 10^(pH − pKa))", "100 / (1 + 10^(pKa − pH))", "100 × pH", "pKa − pH"], "القاعدة **تعكس**: pH أول.", ["هذا الحمض", "لا", "لا"]],
      ["Methamphetamine is a base with pKa 9.87. At pH 7.87 it is ionized by about:", ["99%", "1%", "50%", "9%"], "pH **تحت** الـpKa بدرجتين = كله مشحون.", ["لو كان حمض", "لا", "لا"]],
      ["Meperidine is a base with pKa 8.7. For full ionization in an injection the pH should be:", ["Below 6.7", "Above 10.7", "Exactly 8.7", "Above 8.7"], "**8.7 − 2 = 6.7**. سلايد 87.", ["يصير بدون شحنة", "نص نص", "أغلبه بدون شحنة"]]
    ),
    F(
      "strength",
      ["A stronger acid has a:", ["Smaller pKa", "Larger pKa", "Larger pH", "Zero Ka"], "الحمض: **أصغر** أقوى.", ["هذي القاعدة", "الـpH للمحلول", "بالعكس كبير"]],
      ["If the pKa is 9.45, the pKb is:", ["4.55", "9.45", "14", "23.45"], "**14 − 9.45**. مثال propranolol.", ["مو نفسه", "هذا المجموع", "جمعت بدل ما تطرح"]],
      ["The stronger the acid, the conjugate base is:", ["Weaker", "Stronger", "The same", "Absent"], "**عكس بعض**.", ["بالعكس", "لا", "لا"]]
    ),
    F(
      "log P meaning",
      ["log P is a measure of:", ["Lipophilicity", "Acidity", "Size", "Taste"], "**P**artition: دهن ولا موية.", ["هذا pKa", "هذا Es أو MR", "لا"]],
      ["A drug with log P = −1 is:", ["Hydrophilic", "Lipophilic", "Equal in both phases", "Insoluble in water"], "السالب **سبّاح**. بكويز قديم محلولة غلط.", ["لازم موجب", "هذا الصفر", "بالعكس يذوب"]],
      ["A drug has log P = 1. For every molecule in water, octanol holds:", ["10", "1", "0.1", "100"], "10 أس 1 = **10**.", ["هذا الصفر", "هذا −1", "هذا 2"]]
    ),
    F(
      "best log P",
      ["The optimum log P for CNS penetration is around:", ["2", "5.5", "0", "−1"], "المخ **نصين** = 2.", ["هذا sublingual", "قليل", "محب للموية ما يعبر"]],
      ["The optimum log P for oral absorption is around:", ["1.8", "5.5", "−1.8", "10"], "تحت المخ شوي.", ["sublingual", "ما يعبر", "لا"]],
      ["Which route needs the highest log P on the slide?", ["Sublingual", "Oral", "Intestinal", "Colonic"], "**5.5** أعلى رقم.", ["1.8", "1.35", "1.32"]]
    ),
    F(
      "absorption and lipophilicity",
      ["True or false: the more hydrophobic the drug, the faster its absorption.", TF, "سلايد 64. بملف ميد قديم محلولة غلط.", ["السلايد يقولها بالحرف"]],
      ["Still, a drug must have some water solubility because it must:", ["Dissolve and be distributed in plasma", "Become a protein", "Avoid the kidney", "Lose its charge"], "لازم **توازن** بين الاثنين.", ["لا", "لا", "لا"]],
      ["Activity plotted against log P gives a parabola. This means there is:", ["An optimum log P", "No effect of log P", "Always more activity", "Only toxicity"], "يطلع ثم **ينزل**.", ["له تأثير", "بعد القمة ينزل", "لا"]]
    ),
    F(
      "fragments",
      ["The fragment value of a phenyl ring is:", ["+2.0", "−1.0", "−0.7", "+0.5"], "الحلقة **أكبر** رقم.", ["O و N", "carboxyl", "كربون عادي"]],
      ["Ibuprofen has 6 aliphatic C, one phenyl and one carboxyl. Its log P is:", ["4.3", "3.8", "5.7", "1.3"], "3 + 2 − 0.7 = **4.3**.", ["عديت 5 كربونات", "نسيت carboxyl بالسالب", "نسيت الكربونات"]],
      ["Which fragment lowers log P the most?", ["Amine N", "Cl", "Phenyl", "Br"], "**−1** والباقي موجب.", ["+0.5", "+2", "+0.7"]]
    ),
    F(
      "Overton and Ferguson",
      ["The Overton–Meyer hypothesis links pharmacological effect to:", ["The partition ratio P", "pKa", "The number of rings", "Taste"], "**P** أعلى = مفعول أعلى.", ["لا", "لا", "لا"]],
      ["A Ferguson constant X between 1 and 0.1 means:", ["High thermodynamic activity, non-specific", "Low activity, specific", "A covalent bond", "No effect"], "كبير = **غرقان** = عام.", ["هذا تحت 0.1", "لا", "لا"]],
      ["A drug works at very low concentration and X is 0.001. It is most likely:", ["Structurally specific", "Structurally non-specific", "A gaseous anaesthetic", "An antiseptic"], "تحت **0.1** = له مستقبل.", ["X كبير", "X كبير", "X كبير غالبًا"]]
    ),
    F(
      "specific drugs",
      ["Structurally non-specific drugs act by their:", ["Physical properties", "Exact chemical structure", "Stereochemistry", "Receptor shape"], "مثل **diethyl ether** والكلوروفورم.", ["هذا specific", "هذا specific", "هذا specific"]],
      ["In structurally specific drugs, minor changes in structure:", ["Greatly change activity", "Have no effect", "Always increase activity", "Only change colour"], "غير سن بالمفتاح **ما يفتح**.", ["هذا non-specific", "مو دايم", "لا"]],
      ["Two stereoisomers of a drug differ greatly in activity. The drug is:", ["Structurally specific", "Structurally non-specific", "A gas", "A disinfectant"], "المستقبل **يفرق** اليمين من اليسار.", ["ما يفرق معه", "لا", "لا"]]
    )
  ],
  cases: [
    { t: "أسبرين بالمعدة", s: "Aspirin is a weak acid with pKa about 3.5. The stomach pH is about 1.5 and blood pH is 7.4.", qs: [
      ["In the stomach most of it is:", ["Un-ionized", "Ionized", "A salt", "A base"], "pH **تحت** الـpKa بدرجتين."],
      ["In blood it is:", ["More than 99% ionized", "50% ionized", "1% ionized", "Un-ionized"], "pH فوق الـpKa بـ 4 درجات تقريبًا."]
    ] },
    { t: "غرفة العمليات", s: "A gaseous anaesthetic works only at high concentration, and small changes in its structure do not matter.", qs: [
      ["What type of drug is it?", ["Structurally non-specific", "Structurally specific", "An agonist with a receptor", "A prodrug"], "**كمية كبيرة** وما يهمه الشكل."],
      ["Its Ferguson constant is probably:", ["Between 1 and 0.1", "Under 0.001", "Negative", "Zero"], "عالي = **High thermodynamic activity**."]
    ] }
  ]
};
