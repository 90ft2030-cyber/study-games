import { t } from "./en.js";
export const FIN = [
  { h: "📌 مكتوب عليها «فاينل»", n: "ابدأ بهالثلاثة.", items: [
    {
      id: "ls",
      h: "Lethal synthesis",
      s: "Metabolism 9",
      b: [t("**Lethal synthesis**: metabolism changes a nontoxic compound into a toxic one.", "الجسم بنفسه يسوي السم."), t("Example: **parathion** (nontoxic) → **paraoxon** (toxic).", "S تطلع و O تدخل."), t("Paraoxon is a potent **acetylcholinesterase inhibitor**.", "يوقف الإنزيم اللي يكسر Acetylcholine.")],
      k: "para**oxon** = دخل الـ**ox**ygen.",
      w: "Define lethal synthesis and give an example.",
      f: [["d", 9]],
      sc: "pt",
      q: [["In parathion → paraoxon, which change takes place?", ["P=S becomes P=O", "P=O becomes P=S", "NO₂ becomes NH₂", "An ethyl group is lost"], "الـ**S** تطلع والـ**O** تدخل."], ["Paraoxon is toxic because it inhibits:", ["Acetylcholinesterase", "Monoamine oxidase", "Cytochrome P450", "Xanthine oxidase"], "Potent **acetylcholinesterase** inhibitor، سلايد 9."]]
    },
    { id: "br", h: "Brompheniramine", s: "Metabolism 26", b: [t("Main chain: remove CH₃, remove CH₃, then **aldehyde → acid → glycine conjugate**.", "يشيل ميثيل مرتين، ثم aldehyde، ثم acid، ثم glycine."), t("Side path: direct **N-oxide**.", "طريق جانبي من الدواء نفسه.")], k: "جا رسم بفاينل قديم، وعليه 7 درجات.", w: "Draw the metabolic pathway of brompheniramine.", f: [["d", 0], ["d", 1], ["d", 2]], sc: "br" },
    { id: "cp", h: "Chloramphenicol", s: "Metabolism 28", b: [t("Hydroxylation of the **CHCl₂** carbon, then loss of **HCl** gives a reactive **oxamyl chloride**.", "يدخل OH، ويطلع HCl، ويصير مركب نشيط."), t("The dehalogenated carbonyl compound may lead to **toxic reactions**.", "هذا سبب السمية.")], k: "جا «اشرح» بفاينل قديم، وعليه 6 درجات.", w: "Explain: dehalogenated carbonyl compounds may lead to toxic reactions.", f: [["d", 3], ["d", 4]], sc: "cp" }
  ] },
  { h: "💯 مكتوب عليها «100%»", n: "هذي ما انكتب عليها «فاينل»، بس انكتب 100%.", items: [
    {
      id: "im",
      h: "Implications of drug metabolism",
      s: "Metabolism 6",
      b: [t("**T**ermination of drug action", "ينهي مفعول الدواء."), t("**A**ctivation of prodrug", "يشغّل الـprodrug."), t("**B**ioactivation and toxication", "يطلع شي نشيط أو سام."), t("**C**arcinogenesis", "يسبب سرطان.")],
      k: "**TABC**، احفظها زي اسمك.",
      w: "List the four implications of drug metabolism.",
      f: [],
      q: [["Which one is NOT among the four implications of drug metabolism on the slide?", ["Improvement of taste", "Termination of drug action", "Activation of prodrug", "Carcinogenesis"], "الأربعة: **TABC**. والطعم مو منها."], ["In the four implications (TABC), the letter B stands for:", ["Bioactivation and toxication", "Bioavailability", "Binding to plasma proteins", "Blood flow"], "**B** = Bioactivation and toxication."], ["An inactive prodrug that becomes active in the body is an example of:", ["Activation of prodrug", "Termination of drug action", "Carcinogenesis", "Excretion"], "**A** في TABC."]]
    },
    {
      id: "tw",
      h: "Two categories hardly metabolized",
      s: "Metabolism 7",
      b: [t("1. Highly **hydrophilic**: saccharin, strong acids or bases.", "يحب الموية مرة، يطلع زي ما هو."), t("2. Highly **lipophilic polyhalogenated**: DDT.", "مليان هالوجين، يجلس بالدهن.")],
      k: "الطرفين ما يتغيرون: **S**accharin بالموية، و**D**DT بالدهن.",
      w: "Name the two categories of xenobiotics hardly metabolized, with an example each.",
      f: [["7", 2]],
      q: [["DDT is hardly metabolized because it is:", ["Highly lipophilic and polyhalogenated", "Highly hydrophilic", "A strong acid", "A strong base"], "**DDT** = دهن + هالوجينات كثيرة."], ["Saccharin and DDT are both easily metabolized.", ["False", "True"], "الاثنين **hardly** metabolized."]]
    },
    { id: "ph", h: "Phenytoin: man and dog", s: "Metabolism 79", b: [t("Man: **S-(−)-p**-hydroxyphenytoin", "الإنسان: para."), t("Dog: **R-(+)-m**-hydroxyphenytoin", "الكلب: meta.")], k: "**P** = **P**eople.", f: [["8", 13]] },
    { id: "oe", h: "Lysine ester of oestrone", s: "Metabolism 105", b: [t("Increases **water solubility**, so better oral absorption.", "يذوب بالموية ويمتص أحسن."), t("Hydrolysis in blood releases oestrone and a **nontoxic amino acid**.", "يطلع lysine، وهو آمن.")], k: "Lysine فيه NH₂، يعني يحب الموية.", f: [["9", 5]] },
    { id: "fl", h: "Fluphenazine fatty ester", s: "Metabolism 107", b: [t("Intramuscular injection, concentrated in **fatty tissue**, **slowly released**.", "إبرة عضل، يتخزن بالدهن ويطلع شوي شوي.")], k: "ذيل دهني طويل = مفعول طويل.", f: [["9", 6]] },
    { id: "az", h: "Azathioprine", s: "Metabolism 108", b: [t("Slow conversion to **6-mercaptopurine**, so a longer lifetime.", "يتحول ببطء ويجلس أطول."), t("It masks a polar group and **reduces the rate of excretion**.", "يغطي الـSH ويقلل الطرح.")], k: "Aza → 6-MP، بس على مهله.", f: [["9", 7]] }
  ] },
  { h: "✍️ مكتوب عليها «مقالي» أو «كتابة»", n: "إذا اختبارك بدون كتابة، خلها آخر شي. نفسها ممكن تجي خيارات.", items: [
    {
      id: "dx",
      h: "Is metabolism always detoxification?",
      s: "Metabolism 5",
      b: [t("Traditionally regarded as **detoxification**, but it is **not always** detoxifying.", "مو دايم ينظف السم."), t("Some metabolites are **chemically active** and harm the body.", "بعض النواتج أخطر من الدواء.")],
      k: "تذكر Parathion، هو الدليل.",
      w: "Is drug metabolism always a detoxification process? Explain.",
      f: [],
      q: [["Drug metabolism reactions are always detoxifying.", ["False", "True"], "كلمة **always** هي الفخ. بعض النواتج سامة."], ["Many toxic side effects of drugs are attributed to the formation of:", ["Chemically active metabolites", "Water-soluble conjugates", "Unchanged drug in urine", "Plasma protein complexes"], "**Active metabolites** تأذي الجسم، سلايد 5."]]
    },
    {
      id: "lv",
      h: "Why the liver?",
      s: "Metabolism 11",
      b: [t("**Blood flow** through the liver is high.", "الدم يمر عليه كثير."), t("**Hepatocytes** contain numerous metabolic enzymes.", "خلاياه مليانة إنزيمات.")],
      k: "دم كثير + إنزيمات كثيرة.",
      w: "Why is the liver the chief organ for drug metabolism?",
      f: [["7", 3]],
      q: [["The liver is the chief organ of drug metabolism because of high blood flow and:", ["Numerous metabolic enzymes in hepatocytes", "Its low pH", "Its thick membranes", "Its high fat content"], "سببين: **دم** و **إنزيمات**."]]
    },
    { id: "pp", h: "Phase I and phase II", s: "Metabolism 12", b: [t("Phase I = **functionalization**: oxidation, reduction, hydrolysis.", "يضيف أو يكشف مجموعة قطبية."), t("Phase II = **conjugation**: glucuronic acid, sulfate, glycine and amino acids, glutathione, acetylation, methylation.", "يربط الدواء بشي من الجسم."), t("**Acetylation** and **methylation** do not increase water solubility.", "هالاثنين هم الاستثناء.")], k: "Phase II ستة. والشاذين **AM**: Acetylation و Methylation.", w: "Define phase I and phase II, and list the six conjugations.", f: [["7", 1], ["8", 1]] },
    {
      id: "fw",
      h: "Free–Wilson approach",
      s: "Introduction 151",
      b: [t("For: no physicochemical constants or tables, and useful for **unusual substituents**.", "ما يحتاج جداول."), t("Against: needs a **large number of analogues**, and effects **may not be additive**.", "يبي مركبات كثيرة.")],
      k: "**Free** = حر من الجداول، بس يدفعها مركبات.",
      w: "Compare the advantages and disadvantages of the Free–Wilson approach.",
      f: [["3", 10]],
      q: [["A disadvantage of the Free–Wilson approach is that it:", ["Needs a large number of analogues", "Needs tables of constants", "Cannot handle unusual substituents", "Works for one compound only"], "يبي **analogues** كثيرة، سلايد 151."]]
    }
  ] }
];
export const finPartQs = FIN.flatMap((g) => g.items.flatMap((x) => (x.q || []).map(([q, o, w], i) => ({ q, o, w, a: 0, id: `fin-${x.id}-${i}`, lec: "d", src: x.s, fi: x.id }))));
