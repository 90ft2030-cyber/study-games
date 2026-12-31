import { t } from "./en.js";
import { F, TF, FT } from "./q.js";
export default {
  id: "5",
  title: "Stereochemistry",
  ar: "اليمين واليسار",
  color: "#8a7ad0",
  theme: "virus",
  lab: [["What", "وش هو"], ["Remember", "تذكر"]],
  hero: "mol:thalidomide",
  scope: "سلايدات **المقدمة** من 217 إلى 236",
  objectives: [
    [t("Why does stereochemistry matter?", "ليش يهم؟"), t("Drug targets are **chiral**, so they tell right from left.", "المستقبل مثل القفاز.")],
    [t("What are enantiomers?", "وش هم؟"), t("**Mirror images** that cannot be superimposed.", "يدك اليمين واليسار.")],
    [t("Eutomer or distomer?", "مين النافع؟"), t("**Eutomer** = more active. **Distomer** = less active.", "Eu طيب، Dis ضعيف.")],
    [t("Name a famous disaster.", "أشهر كارثة؟"), t("**Thalidomide**: the **S** form is teratogenic.", "S = سيئ.")],
    [t("What are cis and trans?", "وش الفرق؟"), t("**Geometric** isomers. **E**-DES is active, **Z** is not.", "نفس الذرات، اتجاه ثاني.")]
  ],
  zubda: [
    ["🧤", t("Chiral target", "قفاز"), t("Binds by **three points**", "ثلاث أصابع لازم تطابق")],
    ["🪞", t("Enantiomers", "مرايا"), t("Mirror images, **not superimposable**", "يمين ويسار")],
    ["⚖️", t("Racemate", "نص ونص"), t("**50:50** mixture of the two", "خليط")],
    ["👍", t("Eutomer", "الطيب"), t("The **more** active one", "Eu = زين")],
    ["👎", t("Distomer", "الضعيف"), t("The **less** active one", "Dis = ديسلايك")],
    ["🚨", t("Thalidomide", "الكارثة"), t("**S** teratogen. **R** safe on the slide", "S = سيئ")],
    ["🍬", t("Aspartame", "السكر"), t("**S,S** sweet. **R,R** bitter", "S = Sweet")],
    ["🌿", t("Carvone", "النعناع"), t("**R** spearmint. **S** caraway", "نفس المركب، ريحتين")],
    ["🧠", t("Dopa", "دوبا"), t("**L** active. **D** inactive with serious side effects", "L = Live")],
    ["🔀", t("Acetylcholine", "يلف حول نفسه"), t("**Gauche** → nicotinic. **Anti** → muscarinic", "شكلين، مستقبلين")]
  ],
  links: [
    ["mol:thalidomide", "Thalidomide: S = سيئ", "الـ **S** يشوه الأجنة. والـ **R** هو الآمن بالسلايد."],
    ["mol:aspartame", "Aspartame: S,S = Sweet Sweet", "الـ **S,S** حالي، والـ **R,R** مُرررر."],
    ["mol:carvone", "Carvone: S = Caraway Seeds", "الـ **S** كراوية، والـ **R** نعناع."],
    ["mol:levodopa", "L-dopa = Life", "**L** يشتغل، و **D** = Dead ما يشتغل."],
    ["mol:des", "DES: E = Estrogen", "الـ **E** يشبه estradiol فيشتغل. والـ Z نايم Zzz."],
    ["mol:ketamine", "Ketamine: S = Sleep", "الـ **S** ينوم أقوى من 2 إلى 4 مرات. والـ **R** = Restless حركة."],
    ["mol:ephedrine", "Eutomer طيب، Distomer ديسلايك", "**Eu** يعني زين. و **Dis** يعني لا."]
  ],
  microbes: [
    { id: "mol:thalidomide", n: "Thalidomide", tag: "سلايد 224 و225", shape: "Enantiomers", dis: "**S** teratogen, **R** safe on the slide", key: t("FDA approved it in 1998 under control", "رجع بضوابط") },
    { id: "mol:aspartame", n: "Aspartame", tag: "سلايد 221", shape: "Stereoisomers", dis: "**S,S** sweet, about 160 times sugar. **R,R** bitter", key: t("The tongue receptor is chiral", "حتى اللسان يفرق") },
    { id: "mol:carvone", n: "Carvone", tag: "سلايد 220", shape: "Enantiomers", dis: "**R** spearmint, **S** caraway", key: t("The nose is chiral too", "الخشم يفرق") },
    { id: "mol:ketamine", n: "Ketamine", tag: "تخدير", shape: "Enantiomers", dis: "**S** more potent anaesthetic. **R** motor activity and distress", key: t("S is 2 to 4 times stronger", "S أقوى") },
    { id: "mol:levodopa", n: "Dopa", tag: "سلايد 227", shape: "Enantiomers", dis: "**L** active. **D** inactive with serious side effects", key: t("Give the pure L form", "ناخذ L بس") },
    { id: "mol:des", n: "Diethylstilbestrol", tag: "سلايد 230", shape: "**E and Z** isomers", dis: "**E** is active, like estradiol. **Z** is inactive", key: t("The distance between the two OH groups matters", "المسافة بين الـOH") },
    { id: "mol:ephedrine", n: "Ephedrine", tag: "سلايد 235 و236", shape: "**Diastereoisomers**: ephedrine and pseudoephedrine", dis: "Most active: **D(−)-ephedrine**", key: t("Pressor activity 36, the highest in the table", "أعلى رقم 36") },
    { id: "mol:acetylcholine", n: "Acetylcholine", tag: "سلايد 232", shape: "**Gauche and anti** conformations", dis: "Gauche: nicotinic. Anti: muscarinic", key: t("It rotates, no bond is broken", "يلف بس") }
  ],
  summary: [
    { h: t("Words to know", "الكلمات"), t: [["Word", "Meaning"], ["**Chiral**", "Not the same as its mirror image"], ["**Enantiomers**", "Mirror images"], ["**Diastereoisomers**", "Stereoisomers that are not mirror images"], ["**Racemate**", "50:50 mixture"], ["**Eudismic ratio**", "Activity of eutomer over distomer"]] },
    { h: t("One name, two effects", "اسم واحد وفعلين"), t: [["Drug", "Good form", "Other form"], ["Thalidomide", "R", "S teratogen"], ["Dopa", "L", "D side effects"], ["Ketamine", "S", "R distress"], ["Aspartame", "S,S sweet", "R,R bitter"], ["DES", "E", "Z inactive"]] },
    { h: t("Ephedrine pressor activity", "سلايد 236"), t: [["Isomer", "Activity"], ["**D(−)-Ephedrine**", "36"], ["L(+)-Ephedrine", "11"], ["L(+)-Pseudoephedrine", "7"], ["D(−)-Pseudoephedrine", "1"]] },
    { h: t("Fluoxetine", "البروزاك"), b: [t("Prozac is a **racemate**.", "خليط."), t("**S**-fluoxetine prevents migraine. The racemate does not.", "S ينفع للشقيقة.")] }
  ],
  compare: [
    { h: t("Enantiomers or diastereoisomers", "فرق مشهور"), t: [["", "Enantiomers", "Diastereoisomers"], ["**Mirror images**", "Yes", "No"], ["**Physical properties**", "Same", "Different"]] },
    { h: t("Three kinds of isomers here", "ثلاث أنواع"), t: [["Kind", "Example"], ["**Optical**", "Thalidomide R and S"], ["**Geometric**", "DES E and Z"], ["**Conformational**", "Acetylcholine gauche and anti"]] }
  ],
  pairs: [["Eutomer", "More active enantiomer"], ["Distomer", "Less active enantiomer"], ["Racemate", "50:50 mixture"], ["S-Thalidomide", "Teratogen"], ["S,S-Aspartame", "Sweet"], ["R,R-Aspartame", "Bitter"], ["R-Carvone", "Spearmint"], ["S-Carvone", "Caraway"], ["E-DES", "Active estrogen"], ["Gauche acetylcholine", "Nicotinic"], ["Anti acetylcholine", "Muscarinic"], ["L-Dopa", "Active"]],
  facts: [
    F(
      "chiral targets",
      ["Enantiomers can differ in activity because drug targets are:", ["Chiral", "Flat", "Metallic", "Liquid"], "المستقبل **قفاز** يمين.", ["لا", "لا", "لا"]],
      ["The three-point interaction explains why:", ["Only one enantiomer fits all three sites", "All isomers bind equally", "Drugs dissolve", "Acids ionize"], "ثلاث أصابع **بنفس الترتيب**.", ["بالعكس", "لا", "لا"]],
      ["A drug has one chiral centre. How many enantiomers does it have?", ["2", "1", "4", "8"], "يمين و**يسار**.", ["لازم مراية", "هذا مركزين", "ثلاث مراكز"]]
    ),
    F(
      "enantiomers",
      ["Enantiomers are:", ["Non-superimposable mirror images", "Isomers with different formulas", "Identical molecules", "Always cis and trans"], "**يدينك**.", ["نفس الصيغة", "لا", "هذي geometric"]],
      ["Stereoisomers that are not mirror images are:", ["Diastereoisomers", "Enantiomers", "Racemates", "Conformers only"], "مثل ephedrine و **pseudo**ephedrine.", ["هذولا مرايا", "خليط", "لا"]],
      ["A bottle has equal amounts of R and S. It is a:", ["Racemate", "Eutomer", "Distomer", "Diastereoisomer"], "**50:50**.", ["واحد بس", "واحد بس", "لا"]]
    ),
    F(
      "eutomer",
      ["The more active enantiomer is called the:", ["Eutomer", "Distomer", "Racemate", "Epimer"], "**Eu** = زين.", ["الضعيف", "خليط", "شي ثاني"]],
      ["The eudismic ratio compares:", ["Eutomer to distomer activity", "Acid to base", "Dose to weight", "Toxic to lethal dose"], "**الطيب على الضعيف**.", ["لا", "لا", "لا"]],
      ["L-Dopa is the eutomer. D-Dopa is therefore the:", ["Distomer", "Agonist", "Racemate", "Prodrug"], "**D** = **D**istomer هنا.", ["لا", "خليط", "لا"]]
    ),
    F(
      "thalidomide",
      ["Which form of thalidomide is teratogenic on the slide?", ["S", "R", "Both equally", "Neither"], "**S** = سيئ.", ["هذا الآمن بالسلايد", "حسب السلايد S", "لا"]],
      ["Teratogenic means the drug:", ["Causes birth defects", "Lowers fever", "Is sweet", "Kills bacteria"], "يشوه **الجنين**.", ["لا", "لا", "لا"]],
      ["The thalidomide story teaches that:", ["Each enantiomer must be studied", "All mirror images act the same", "Racemates are always safe", "Chirality does not matter"], "كل يد لها **فعل**.", ["بالعكس", "بالعكس", "بالعكس"]]
    ),
    F(
      "taste and smell",
      ["Sweet aspartame is the:", ["S,S isomer", "R,R isomer", "Racemate", "E isomer"], "**S**weet **S**weet.", ["مُر", "خليط", "لا"]],
      ["R-Carvone smells like:", ["Spearmint", "Caraway", "Lemon", "Nothing"], "والـ **S** كراوية.", ["هذا S", "لا", "لا"]],
      ["Two enantiomers smell different. This proves that smell receptors are:", ["Chiral", "Achiral", "Not proteins", "Dead"], "**فرقوا** بينهم.", ["كان ما فرقوا", "لا", "لا"]]
    ),
    F(
      "ketamine",
      ["Which ketamine enantiomer is the more potent anaesthetic?", ["S", "R", "Both equal", "Neither"], "**S**leep.", ["هذا الحركة والتوتر", "لا", "لا"]],
      ["R-Ketamine is linked to:", ["Motor activity and distress", "Deeper sleep", "Sweet taste", "Birth defects"], "**R**estless.", ["هذا S", "aspartame", "thalidomide"]],
      ["Why might a company sell only S-ketamine?", ["More effect with fewer unwanted effects", "It is a racemate", "It has no activity", "It is cheaper to mix"], "ناخذ **الطيب** ونترك الثاني.", ["لا، نقي", "بالعكس", "الخليط أسهل"]]
    ),
    F(
      "fluoxetine and dopa",
      ["Which prevents migraine according to the slide?", ["S-Fluoxetine", "Racemic fluoxetine", "D-Dopa", "R-Carvone"], "الخليط **ما ينفع** للشقيقة.", ["هذا Prozac", "لا", "ريحة"]],
      ["Prozac is sold as a:", ["Racemate", "Pure S form", "Pure R form", "Mixture of E and Z"], "**خليط**.", ["لا", "لا", "لا"]],
      ["Why is D-dopa not given?", ["It is inactive and has serious side effects", "It is too strong", "It tastes sweet", "It does not exist"], "**D** = Dead.", ["بالعكس", "لا", "موجود"]]
    ),
    F(
      "geometric",
      ["Which DES isomer is active?", ["E", "Z", "Both equally", "Neither"], "**E** = **E**strogen.", ["نايم Zzz", "لا", "لا"]],
      ["E-DES is active because it resembles:", ["Estradiol", "Dopamine", "Acetylcholine", "Aspirin"], "المسافة بين الـ **OH** متشابهة.", ["لا", "لا", "لا"]],
      ["E and Z isomers are called:", ["Geometric isomers", "Enantiomers", "Conformers", "Racemates"], "حول **C=C** ما يلف.", ["مو مرايا", "يلفون بحرية", "لا"]]
    ),
    F(
      "conformation",
      ["The gauche form of acetylcholine acts on which receptors?", ["Nicotinic", "Muscarinic", "Opioid", "β receptors"], "**Gauche** مطوي زي السيجارة الملفوفة = nicotine.", ["هذا anti", "لا", "لا"]],
      ["The anti form of acetylcholine fits:", ["Muscarinic receptors", "Nicotinic receptors", "No receptor", "α receptors"], "ممدود = **muscarinic**.", ["هذا gauche", "لا", "لا"]],
      ["Changing from gauche to anti needs:", ["Rotation around a single bond", "Breaking a covalent bond", "A new atom", "An enzyme always"], "يلف **بس**.", ["ما ينكسر شي", "لا", "لا"]]
    ),
    F(
      "ephedrine",
      ["The isomer with the highest pressor activity is:", ["D(−)-Ephedrine", "L(+)-Ephedrine", "D(−)-Pseudoephedrine", "L(+)-Pseudoephedrine"], "**36** أعلى رقم.", ["11", "1", "7"]],
      ["Ephedrine and pseudoephedrine are:", ["Diastereoisomers", "Enantiomers", "The same compound", "Geometric isomers"], "مركزين chiral و **مو مرايا**.", ["مو مرايا", "لا", "ما فيه C=C"]],
      ["A drug with 2 different chiral centres has at most how many stereoisomers?", ["4", "2", "3", "6"], "**2 أس 2 = 4**.", ["هذا مركز واحد", "مو كذا بمختلفين", "لا"]]
    ),
    F(
      "racemate or pure",
      ["True or false: the two enantiomers of a drug always have the same activity.", FT, "**Thalidomide** يكفي دليل.", ["انتبه لـ **always**"]],
      ["True or false: enantiomers have the same melting point.", TF, "يفرقون بس مع شي **chiral**.", ["صح، خصائصهم الفيزيائية وحدة"]],
      ["Half of a racemic dose is often:", ["The less active distomer", "Water", "The eutomer twice", "A prodrug"], "نص الحبة **حمولة زايدة**.", ["لا", "نصها بس", "لا"]]
    )
  ],
  cases: [
    { t: "علبة قديمة", s: "A drug was sold as a racemate. Later one enantiomer was found to harm the fetus.", qs: [
      ["Which drug does this describe?", ["Thalidomide", "Aspartame", "Carvone", "Fluoxetine"], "**S** هو السيئ."],
      ["What is the harmful effect called?", ["Teratogenicity", "Tolerance", "Induction", "Ionization"], "**تشوه** الأجنة."]
    ] },
    { t: "نفس الشكل تقريبًا", s: "A chemist makes the Z isomer of DES and finds almost no estrogen activity.", qs: [
      ["Why?", ["The two OH groups are at the wrong distance", "It has more carbons", "It is a salt", "It is a racemate"], "**المسافة** ما تشبه estradiol."],
      ["Which isomer should be made?", ["E", "Z again", "R", "S"], "**E** = Estrogen."]
    ] }
  ]
};
