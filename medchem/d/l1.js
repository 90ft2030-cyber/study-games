import { t } from "./en.js";
import { F, TF, FT } from "./q.js";
export default {
  id: "1",
  title: "Drug basics",
  ar: "البداية والغشاء",
  color: "#4a90c0",
  theme: "gut",
  lab: [["What", "وش هو"], ["Remember", "تذكر"]],
  hero: "mol:levodopa",
  scope: "سلايدات **المقدمة** من 4 إلى 62",
  objectives: [
    [t("What does medicinal chemistry do?", "وش يسوي هذا العلم؟"), t("Discovers and designs drugs, studies their **mechanism** and **metabolism**, and builds **SAR**.", "يكتشف، ويصمم، ويفهم كيف تشتغل.")],
    [t("What are the three names of a drug?", "الأسماء الثلاثة؟"), t("**Trade**, **generic**, **chemical**.", "شركة، وجهة رسمية، وتركيب.")],
    [t("What are the three phases of drug action?", "المراحل الثلاث؟"), t("**Pharmaceutical**, **pharmacokinetic**, **pharmacodynamic**.", "يذوب، يسافر، يشتغل.")],
    [t("How do drugs cross the membrane?", "كيف يعبر الغشا؟"), t("Passive, facilitated, active, convective, ion-pair, endocytosis.", "ست طرق، وأشهرها passive.")],
    [t("Why give levodopa and not dopamine?", "ليش levodopa؟"), t("It is an amino acid, so a **carrier** takes it across the BBB.", "عنده تصريح دخول.")]
  ],
  zubda: [
    ["🏷️", t("Three names", "ثلاث أسماء"), t("Inderal = trade. **Propranolol** = generic", "الشركة تسمي التجاري")],
    ["1️⃣", t("Pharmaceutical phase", "يذوب"), t("Disintegration and **dissolution**", "القرص ينفك")],
    ["2️⃣", t("Pharmacokinetic phase", "يسافر"), t("**Body → drug**: ADME", "وش يسوي الجسم بالدواء")],
    ["3️⃣", t("Pharmacodynamic phase", "يشتغل"), t("**Drug → body**: binds the receptor", "وش يسوي الدواء بالجسم")],
    ["📦", t("LADME", "مشوار الدواء"), t("Liberation, absorption, distribution, metabolism, excretion", "بالترتيب")],
    ["🧱", t("Membrane", "الغشا"), t("Phospholipid bilayer: polar **heads** out, hydrophobic **tails** in", "الراس يحب الموية، والذيل لا")],
    ["🛝", t("Passive ✍️", "زحليقة"), t("**Non-polar**, down the gradient, no carrier, no ATP", "أغلب الأدوية كذا")],
    ["🚪", t("Facilitated ✍️", "باب دوار"), t("**Polar**, down the gradient, carrier, **no ATP**", "يحتاج بواب بدون فلوس")],
    ["⛽", t("Active ✍️", "مضخة"), t("**Polar**, against the gradient, needs **ATP**", "يدفع بنزين")],
    ["🧠", t("Levodopa", "تصريح دخول"), t("Carried across the BBB, then **decarboxylated** to dopamine", "يدخل ويتحول")]
  ],
  links: [
    ["mol:levodopa", "Levodopa لابس ثوب حمض أميني", "البواب يحسبه **amino acid** فيدخله. وأول ما يدخل المخ يشلح ويصير **dopamine**."],
    ["ribosome60", "Passive زحليقة، Facilitated باب دوار، Active سلم بالبنزين", "الأولين ينزلون **ببلاش**. والثالث يطلع فوق فيدفع **ATP**."],
    ["mol:propranolol", "Trade = Taجر", "الـ **T**rade يسميه **التاجر**. والـ Generic تسميه **WHO**."],
    ["kidney", "K بالداخل، Na برا", "**K**ing يقعد بقصره، والـ **Na**as برا الباب."],
    ["mol:diazepam", "PK و PD", "**K**inetics = الجسم يحرك الدواء. **D**ynamics = ال**D**واء يسوي بالجسم."]
  ],
  microbes: [
    { id: "mol:propranolol", n: "Propranolol", tag: "سلايد 10", shape: "Generic name", dis: "Trade name: **Inderal**", key: t("The generic name is chosen by official agencies such as WHO", "جهة رسمية") },
    { id: "mol:diazepam", n: "Diazepam", tag: "سلايد 11", shape: "Generic name", dis: "Trade name: **Valium**", key: t("A 1,4-benzodiazepine", "من الاسم الكيميائي") },
    { id: "mol:clotrimazole", n: "Clotrimazole", tag: "سلايد 12", shape: "Generic name", dis: "Trade name: **Canesten**", key: t("Contains an imidazole ring", "حلقة imidazole") },
    { id: "mol:hydrochlorothiazide", n: "Hydrochlorothiazide", tag: "سلايد 13", shape: "Generic name", dis: "Trade name: **Hydrodiuril**", key: t("Has many trade names", "اسم واحد رسمي، وتجارية كثيرة") },
    { id: "mol:levodopa", n: "Levodopa", tag: "سلايد 40 · عليها Important", shape: "**Active transport** by amino acid carriers", dis: "Decarboxylated to **dopamine** in the cell", key: t("Useful in Parkinson’s disease", "أقطب من dopamine، بس عنده ناقل") },
    { id: "mol:dopamine", n: "Dopamine", tag: "سلايد 40", shape: "**Too polar** to cross the BBB", dis: "Cannot be given for the brain directly", key: t("No carrier takes it in", "ما عنده تصريح") }
  ],
  summary: [
    { h: t("Drug names", "الأسماء"), t: [["Name", "Chosen by", "Example"], ["Trade", "The company", "Inderal"], ["Generic", "Official agencies, WHO", "Propranolol"], ["Chemical", "The exact structure", "1-Isopropylamino-3-(1-naphthyloxy)-2-propanol"]] },
    { h: t("How drugs are classified", "التصنيف"), b: [t("By **chemical structure**: penicillins, steroids.", "الشكل."), t("By **pharmacological action**: analgesics, antihypertensives.", "الفايدة."), t("By **target system**: cholinergic, adrenergic.", "الجهاز."), t("By **molecular mechanism**: anticholinesterases, β-blockers.", "الآلية.")] },
    { h: t("Three phases ⭐", "المراحل، عليها Important"), t: [["Phase", "What happens"], ["Pharmaceutical", "Dosage form breaks and dissolves"], ["Pharmacokinetic", "Absorption, distribution, metabolism, excretion"], ["Pharmacodynamic", "Drug–receptor interaction"]] },
    { h: t("The cell ⭐", "الخلية"), t: [["Part", "Job"], ["Nucleus", "Holds DNA"], ["Mitochondria", "Energy"], ["Ribosomes", "Protein factories"], ["Rough ER", "Location of protein synthesis"]] },
    { h: t("Cell membrane ⭐", "الغشا"), b: [t("Tails hold together by **van der Waals** interactions.", "ذيول تمسك بعض."), t("It is a **hydrophobic barrier**: water and polar molecules are stopped.", "يوقف الموية والقطبي."), t("Outside: high **Na⁺**. Inside: high **K⁺**.", "صوديوم برا، بوتاسيوم داخل.")] },
    { h: t("Smaller routes", "الطرق الصغيرة"), b: [t("**Convective**: small molecules, radius under about **4 Å**, through water pores.", "صغار يمرون من فتحات الموية."), t("**Ion-pair**: a large anion joins a large cation and crosses.", "سالب وموجب يمسكون يد بعض."), t("**Endocytosis and exocytosis**: macromolecules.", "الكبار ينبلعون بلع.")] }
  ],
  compare: [
    { h: t("Passive or active? ✍️", "أهم مقارنة"), t: [["", "Passive", "Active"], ["**Gradient**", "Down", "Against"], ["**ATP**", "No", "Yes"], ["**Carrier**", "No", "Yes, a pump"], ["**Saturable**", "No, a straight line", "Yes, a curve"]] },
    { h: t("Facilitated: between them", "اللي بالنص"), t: [["Like passive", "Like active"], ["Down the gradient", "Needs a carrier"], ["No ATP", "Saturable"]] },
    { h: t("Pharmacokinetics or pharmacodynamics?", "PK ولا PD؟"), t: [["PK", "PD"], ["Body affects drug", "Drug affects body"], ["ADME", "Receptor binding"]] }
  ],
  pairs: [["Inderal", "Propranolol"], ["Valium", "Diazepam"], ["Canesten", "Clotrimazole"], ["Passive diffusion", "No carrier, no ATP"], ["Facilitated diffusion", "Carrier, no ATP"], ["Active transport", "Carrier and ATP"], ["Convective absorption", "Water-filled pores"], ["Endocytosis", "Macromolecules"], ["Pharmacokinetics", "ADME"], ["Pharmacodynamics", "Receptor interaction"], ["Ribosomes", "Protein factories"], ["Mitochondria", "Energy production"]],
  facts: [
    F(
      "definition",
      ["Medicinal chemistry deals with all of these EXCEPT:", ["Selling drugs in pharmacies", "Discovery and design of drugs", "Mode of action of drugs", "Structure–activity relationship"], "علم **تصميم وفهم**، مو بيع.", ["من التعريف", "من التعريف", "من التعريف"]],
      ["SAR stands for:", ["Structure–activity relationship", "Solubility and absorption rate", "Synthetic active receptor", "Safe animal research"], "غيرت **الشكل** تغيرت **الفعالية**.", ["لا", "لا", "لا"]],
      ["Medicinal chemistry is a link between:", ["Chemistry and biology", "Physics and history", "Marketing and law", "Geology and medicine"], "مكتوبة بسلايد 7.", ["لا", "لا", "لا"]]
    ),
    F(
      "names",
      ["The generic name of a drug is chosen by:", ["Official agencies such as WHO", "The manufacturing company", "The patient", "The pharmacist"], "رسمي = **WHO**.", ["هذا trade name", "لا", "لا"]],
      ["Valium is a:", ["Trade name", "Generic name", "Chemical name", "Class name"], "الرسمي **diazepam**.", ["هو diazepam", "طويل وفيه أرقام", "لا"]],
      ["Which name describes the exact structure?", ["Chemical name", "Trade name", "Generic name", "Brand name"], "فيه **أرقام ومواقع**.", ["تختاره الشركة", "تختاره WHO", "نفس trade"]]
    ),
    F(
      "classification",
      ["β-Blockers are classified according to:", ["Mechanism at the molecular level", "Chemical structure", "Target system", "Source"], "**Blocker** = آلية.", ["مثل penicillins", "مثل cholinergic", "مو من الأربعة"]],
      ["Penicillins and steroids are examples of classification by:", ["Chemical structure", "Pharmacological action", "Target system", "Mechanism"], "أسماء **هياكل**.", ["مثل analgesics", "مثل adrenergic", "مثل anticholinesterases"]],
      ["Analgesics and antihypertensives are grouped by:", ["Pharmacological action", "Chemical structure", "Target system", "Colour"], "وش **يسوي**: يسكن، وينزل الضغط.", ["لا، أشكالهم مختلفة", "لا", "لا"]]
    ),
    F(
      "phases",
      ["Disintegration and dissolution belong to which phase?", ["Pharmaceutical", "Pharmacokinetic", "Pharmacodynamic", "Toxic"], "القرص نفسه: **pharmaceutical**.", ["بعد ما يذوب", "عند المستقبل", "مو مرحلة"]],
      ["The pharmacokinetic phase includes:", ["ADME", "Drug–receptor interaction", "Tablet disintegration", "Naming the drug"], "الجسم **يحرك** الدواء.", ["هذا PD", "هذا pharmaceutical", "لا"]],
      ["A drug binds its receptor and produces an effect. Which phase is this?", ["Pharmacodynamic", "Pharmacokinetic", "Pharmaceutical", "Liberation"], "**D** = الدواء يسوي.", ["هذا ADME", "قبل كذا بكثير", "أول خطوة"]]
    ),
    F(
      "LADME",
      ["The L in LADME stands for:", ["Liberation", "Lipophilicity", "Liver", "Ligand"], "**تحرر** من القرص.", ["خاصية مو خطوة", "عضو", "اللي يمسك المستقبل"]],
      ["Elimination of a drug means:", ["Metabolism plus excretion", "Absorption plus distribution", "Liberation only", "Receptor binding"], "مكتوبة بخط اليد على سلايد 18.", ["هذا دخول وتوزيع", "أول خطوة", "هذا PD"]],
      ["A swallowed tablet that never dissolves will fail at which step first?", ["Liberation", "Metabolism", "Excretion", "Distribution"], "ما **تحرر**، فما كمل الباقي.", ["ما وصل", "ما وصل", "ما وصل"]]
    ),
    F(
      "cell",
      ["Which organelle is the source of energy production?", ["Mitochondria", "Ribosomes", "Nucleus", "Rough ER"], "**M**itochondria = **M**otor.", ["بروتين", "DNA", "صناعة بروتين"]],
      ["Ribosomes are described as:", ["Protein factories", "Energy sources", "Genetic blueprint", "Ion channels"], "مصانع **بروتين**.", ["mitochondria", "nucleus", "بالغشا"]],
      ["Human, animal and plant cells are all:", ["Eukaryotic", "Prokaryotic", "Viral", "Without a nucleus"], "عندهم **نواة**.", ["هذي بكتيريا", "مو خلية", "عندهم نواة"]]
    ),
    F(
      "membrane",
      ["The cell membrane is mainly a bilayer of:", ["Phospholipids", "Proteins", "Sugars", "Nucleic acids"], "**Phospho** راس، **lipid** ذيل.", ["موجودة تسبح فيه بس مو الأساس", "قليلة", "لا"]],
      ["The hydrophobic tails interact with each other by:", ["Van der Waals interactions", "Ionic bonds", "Covalent bonds", "Hydrogen bonds with water"], "معلّم عليها Important.", ["ما فيهم شحنة", "لا", "يهربون من الموية"]],
      ["Why do very polar drugs cross the membrane poorly?", ["The membrane is a hydrophobic barrier", "They are too light", "The membrane is charged inside", "They have no mass"], "الوسط **دهن**.", ["الوزن مو السبب", "الوسط بدون شحنة", "لا"]]
    ),
    F(
      "ions",
      ["Which ion is high outside the cell?", ["Na⁺", "K⁺", "DNA", "ATP"], "الناس **برا**، والـ King داخل.", ["هذا داخل", "مو أيون هنا", "داخل"]],
      ["Inside the cell the concentration is high for:", ["K⁺", "Na⁺", "Neither", "Both equally"], "**K**ing بقصره.", ["هذا برا", "فيه فرق", "مو متساوي"]],
      ["A drug opens a sodium channel. Na⁺ will move by its gradient:", ["Into the cell", "Out of the cell", "Nowhere", "Into the nucleus only"], "من **الكثير** للقليل: من برا لداخل.", ["بالعكس", "فيه فرق تركيز", "لا"]]
    ),
    F(
      "passive diffusion",
      ["Most drugs cross membranes by:", ["Passive diffusion", "Active transport", "Endocytosis", "Ion-pair absorption"], "الأغلب **زحليقة**.", ["قليل", "للكبار", "قليل"]],
      ["Passive diffusion moves molecules from:", ["High to low concentration", "Low to high concentration", "Inside to outside only", "Blood to bone only"], "من **الزحمة** للفاضي.", ["هذا active", "الاتجاهين ممكن", "لا"]],
      ["True or false: most drugs are absorbed by active transport.", FT, "**Passive** هي الأغلب.", ["هذا فخ اختبار"]]
    ),
    F(
      "facilitated diffusion",
      ["Facilitated diffusion needs:", ["A carrier protein but no ATP", "ATP but no carrier", "Both a carrier and ATP", "Neither"], "**بواب ببلاش**.", ["ما يصير كذا", "هذا active", "هذا passive"]],
      ["Facilitated diffusion resembles active transport in being:", ["Saturable", "Against the gradient", "ATP-dependent", "Unlimited"], "البوابين **عددهم محدود**.", ["مع التدرج", "بدون ATP", "محدود"]],
      ["The ping-pong mechanism explains:", ["Facilitated diffusion", "Convective absorption", "Passive diffusion", "Exocytosis"], "البروتين يقلب شكله: ping ثم pong.", ["فتحات موية", "ما فيه بروتين", "حويصلة"]]
    ),
    F(
      "active transport",
      ["Active transport can move a drug:", ["Against its concentration gradient", "Only down its gradient", "Without energy", "Without a protein"], "عنده **ATP** فيطلع الدرج.", ["هذا passive", "يحتاج", "يحتاج pump"]],
      ["Which substance is actively transported?", ["Levodopa", "Diethyl ether", "Chloroform", "Benzene"], "السلايد 39: amino acids و **levodopa** و 5-FU.", ["دهني يمر لحاله", "دهني يمر لحاله", "دهني يمر لحاله"]],
      ["A graph of entry rate against concentration bends and becomes flat. This means the process is:", ["Carrier-mediated and saturable", "Passive diffusion", "Convective", "Not happening"], "خط مستقيم = passive. **منحني = تشبع**.", ["خط مستقيم", "ما هو كذا", "يصير بس وصل حده"]]
    ),
    F(
      "levodopa",
      ["Levodopa crosses the BBB because it:", ["Uses amino acid carrier proteins", "Is less polar than dopamine", "Is very small", "Is a gas"], "**أقطب** من dopamine، بس عنده ناقل.", ["بالعكس أكثر قطبية", "مو السبب", "لا"]],
      ["Inside the brain levodopa becomes dopamine by:", ["Decarboxylation", "Acetylation", "Oxidation of a ring", "Methylation"], "طاح **CO₂**.", ["لا", "لا", "لا"]],
      ["True or false: dopamine crosses the BBB by carriers and levodopa does not.", FT, "**معكوسة**. جاءت بكويز.", ["بدّل الاسمين وتصير صح"]]
    ),
    F(
      "small routes",
      ["Convective absorption is for molecules with a radius under about:", ["4 Å", "40 Å", "400 Å", "4 mm"], "صغار يمرون من **فتحات الموية**.", ["كبير", "كبير", "ينشاف بالعين!"]],
      ["Ion-pair absorption happens when a large organic anion combines with:", ["A large cation", "A protein pump", "Water only", "Another anion"], "سالب + موجب = **متعادل** ويعبر.", ["هذا active", "لا", "يتنافرون"]],
      ["A large protein enters a cell inside a vesicle. This is:", ["Endocytosis", "Passive diffusion", "Convective absorption", "Facilitated diffusion"], "**Endo** = للداخل، بلع.", ["كبير ما يعبر", "كبير على الفتحات", "كبير"]]
    )
  ],
  defs: [
    ["Compare the three ways a drug passes the membrane (slide 32)", "**Passive diffusion**: non-polar, down the gradient, no carrier, no ATP. **Facilitated diffusion**: polar, down the gradient, carrier, no ATP. **Active transport**: polar, against the gradient, needs ATP.", ["non-?polar|lipophilic|hydrophobic", "carrier|protein", "atp|energy", "gradient"]],
    ["Why is levodopa given and not dopamine?", "Dopamine is too polar to cross the blood brain barrier. Levodopa is carried across as an amino acid, then decarboxylated to dopamine.", ["polar", "carrier|amino acid|transport", "decarboxyl"]]
  ],
  who: [
    { n: "Passive diffusion", clues: ["I move from high to low concentration", "I need no carrier", "Most drugs use me"], dis: "زحليقة" },
    { n: "Facilitated diffusion", clues: ["I move from high to low concentration", "I need a carrier protein", "I use no ATP and I work like ping-pong"], dis: "باب دوار" },
    { n: "Active transport", clues: ["I need a carrier protein", "I can go against the gradient", "I burn ATP"], dis: "مضخة" },
    { n: "Convective absorption", clues: ["I am for very small molecules", "Radius under about 4 Å", "I use water-filled pores"], dis: "فتحات الموية" },
    { n: "Ion-pair absorption", clues: ["I need two partners", "A large anion and a large cation", "Together they become neutral and cross"], dis: "سالب وموجب" },
    { n: "Endocytosis", clues: ["I am for macromolecules", "I make a vesicle"], dis: "بلع" }
  ],
  cases: [
    { t: "رجفة باليد", s: "A patient with Parkinson’s disease needs more dopamine in the brain.", qs: [
      ["Which drug is given?", ["Levodopa", "Dopamine by mouth", "Epinephrine", "Propranolol"], "عنده **ناقل** يدخله المخ."],
      ["Which type of transport carries it?", ["Carrier-mediated active transport", "Convective absorption", "Passive diffusion", "Endocytosis"], "مذكور مع المواد الـ **actively transported**."]
    ] },
    { t: "تجربة بالمختبر", s: "A drug enters cells against its gradient. When ATP is blocked, entry stops.", qs: [
      ["Which mechanism is it?", ["Active transport", "Facilitated diffusion", "Passive diffusion", "Convective absorption"], "وقف **ATP** فوقف كل شي."],
      ["What will happen at very high concentrations?", ["The rate becomes constant", "The rate rises forever", "The drug becomes a gas", "The membrane dissolves"], "المضخات **امتلت** = saturation."]
    ] }
  ]
};
