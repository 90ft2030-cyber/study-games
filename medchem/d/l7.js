import { t } from "./en.js";
const TF = ["True", "False"], FT = ["False", "True"];
export default {
  id: "7",
  defs: [
    ["The four implications of drug metabolism (slide 6)", "1. **Termination** of drug action. 2. **Activation** of a prodrug. 3. **Bioactivation** and toxication. 4. **Carcinogenesis**. Remember TABC.", ["terminat", "prodrug|pro-drug|activation", "bioactivat|toxic", "carcino|cancer"]],
    ["Lethal synthesis (slide 9)", "A nontoxic compound is metabolized to a toxic one: **parathion** becomes **paraoxon**, a potent acetylcholinesterase inhibitor.", ["parathion", "paraoxon", "toxic"]],
    ["Two groups that are hardly metabolized (slide 7)", "1. Highly **hydrophilic** compounds, such as saccharin: rapidly excreted. 2. Lipophilic **polyhalogenated** compounds, such as DDT: they stay in fat.", ["hydrophilic|water", "lipophilic|halogen|fat", "saccharin|ddt"]]
  ],
  title: "Phase I",
  ar: "الأيض: تجهيز الدواء",
  color: "#c96a4a",
  theme: "liver",
  hero: "mol:sulfasalazine",
  scope: "سلايدات **Metabolism** من 1 إلى 47",
  objectives: [
    [t("What is the function of metabolism?", "وش فايدة الأيض؟"), t("To turn drugs into **water-soluble** derivatives that leave through the kidney.", "يخلي الدواء يذوب بالموية عشان يطلع مع البول.")],
    [t("What is the difference between phase I and phase II?", "وش الفرق بين Phase I و Phase II؟"), t("Phase I **adds or unveils a polar group**. Phase II **links an endogenous molecule**.", "الأول يجهز المقبض، والثاني يعلق عليه شنطة.")],
    [t("What are the three phase I reactions?", "وش تفاعلات Phase I الثلاثة؟"), t("**Oxidation, reduction, hydrolysis**.", "أكسدة، اختزال، تكسير بالموية.")],
    [t("Which enzymes do most of the work?", "مين يشتغل أكثر شي؟"), t("**Cytochrome P450**, in the liver. They metabolize **60%** of drugs.", "إنزيمات الكبد، وعليها 60% من الأدوية.")],
    [t("Is metabolism always protective?", "هل الأيض دايم يحمي؟"), t("**No.** Example: parathion → **paraoxon** (lethal synthesis).", "لا، أحيانًا يصنع السم بنفسه.")]
  ],
  zubda: [
    ["🧳", t("Phase I = the handle", "Phase I = المقبض"), t("New polar group: **OH, NH₂, COOH**", "يركب مقبض عشان Phase II يعلق عليه")],
    ["🔥", t("Oxidation", "الأكسدة"), t("Mostly **CYP450**, in the endoplasmic reticulum of the liver", "أكثر تفاعل بالجسم")],
    ["💯", t("60% of drugs", "رقم للحفظ"), t("metabolized primarily by **CYPs**", "ستين بالمية")],
    ["🌈", t("Why 450?", "ليش اسمه 450؟"), t("CO binds reduced **Fe(II)** heme and absorbs at **450 nm**", "من لون الامتصاص")],
    ["🚫", t("Hardly metabolized", "ما ينكسر تقريبًا"), t("**Saccharin** (very hydrophilic) and **DDT** (lipophilic, polyhalogenated)", "واحد مويه زيادة، وواحد دهن زيادة")],
    ["📍", t("ω and ω-1", "آخر السلسلة"), t("**ω** = last carbon. **ω-1** = the one before it", "الأخير، واللي قبله")],
    ["🎯", t("Benzylic carbon", "الكربون جنب الحلقة"), t("An **activated sp³** carbon, so it is hydroxylated easily", "جنب الحلقة = أسهل مكان")],
    ["🔵", t("Dapsone", "ازرقاق"), t("N-hydroxy metabolite → **methaemoglobinaemia**", "الـN-OH تخرب الهيموجلوبين")],
    ["✂️", t("Sulfasalazine", "مقص الـ azo"), t("**Azoreductase** → sulfapyridine + 5-aminosalicylic acid", "ينقص نصين، والاثنين شغالين")],
    ["💧", t("Hydrolysis", "التكسير بالموية"), t("**Esterase** cuts esters. **Amidase** cuts amides", "الإنزيم اسمه من اللي يقصه")]
  ],
  links: [
    ["mol:saccharin", "Saccharin + DDT = الطالبين اللي ما يذاكرون", "واحد **غرقان بالموية** وواحد **غرقان بالدهن**. الاثنين الكبد يتركهم."],
    ["mol:parathion", "paraTHIOn → paraOXOn", "**thio** = كبريت، **oxo** = أكسجين. الاسم نفسه يقول لك وش تغير."],
    ["mol:phenacetin", "Phenacetin يفصخ الشماغ ويطلع Paracetamol", "طاحت **ethyl** من على الـO، وطلع معها **acetaldehyde**."],
    ["mol:valproic", "Omega = آخر حرف", "**ω** آخر حرف يوناني، فهو **آخر كربون**. و ω-1 اللي قبله."],
    ["mol:dapsone", "Dapsone = دم أزرق", "**D**apsone سوى الـ**D**م ما يشيل أكسجين: **methaemoglobinaemia**."],
    ["mol:sulfasalazine", "Sulfasalazine = بكج 2 في 1", "الـ**azo** هو الشريط اللاصق N=N، و **azoreductase** هو المقص."],
    ["mol:cimetidine", "Cimetidine = S بالنص", "فيه S، فأول شي يتأكسد هو **S** ويصير **sulfoxide**."],
    ["mol:lidocaine", "Lidocaine فيه i قبل caine", "الأدوية اللي فيها **i** ثانية بالاسم **amide**. و Procaine ما فيه، فهو **ester**."],
    ["mol:etomidate", "Etomidate: R = Rips by water", "**R** ينقص بالموية أسرع. **S** يمسك **OH** أسرع."]
  ],
  microbes: [
    { id: "mol:valproic", n: "Valproic acid", tag: "سلايد 22", shape: "**ω** and **ω-1** oxidation", dis: "ω: 5-hydroxyvalproic acid, then 2-n-propylglutaric acid. ω-1: 4-hydroxyvalproic acid", key: t("The chain is not activated, so oxidation happens at its **end**", "السلسلة عادية، فالأكسدة تصير بآخرها") },
    { id: "mol:phenacetin", n: "Phenacetin", tag: "سلايد 27", shape: "Oxidative **O-dealkylation**", dis: "**Paracetamol** + acetaldehyde", key: t("Hydroxylation α to O gives a hemiacetal, which breaks", "OH جنب الـO، فينكسر المركب") },
    { id: "mol:styrene", n: "Styrene", tag: "سلايد 29", shape: "**Epoxidation** of C=C", dis: "Styrene oxide → GSH → mercapturic acid, or binds proteins and DNA", key: t("The epoxide is an **alkylating** metabolite", "المثلث نشط ويمسك الـDNA") },
    { id: "mol:dapsone", n: "Dapsone", tag: "سلايد 34", shape: "**N-hydroxylation**", dis: "N-hydroxy derivative", key: t("Causes **methaemoglobinaemia**", "يخرب الهيموجلوبين") },
    { id: "mol:cimetidine", n: "Cimetidine", tag: "سلايد 37", shape: "**S-oxidation**", dis: "**Sulfoxide**, the major metabolite", key: t("H₂-histamine antagonist", "دواء معدة") },
    { id: "mol:sulfasalazine", n: "Sulfasalazine", tag: "سلايد 42", shape: "**Azo reduction** by azoreductase", dis: "Sulfapyridine + 5-aminosalicylic acid", key: t("Both parts are **active**. Used in ulcerative colitis", "النصين شغالين، للقولون") },
    { id: "mol:lidocaine", n: "Lidocaine", tag: "سلايد 45 و46", shape: "**Hydrolysis** by amidase", dis: "A carboxylic acid + an aromatic amine", key: t("Lidocaine is an **amide**. Procaine is an **ester**", "هذا amide، و Procaine ester") },
    { id: "mol:etomidate", n: "Etomidate", tag: "سلايد 47 · مكتوب عليها مهم", shape: "**Stereoselective** hydrolysis", dis: "**R-(+)**: hydrolyzed faster. **S-(−)**: hydroxylated faster", key: t("Same drug, different isomer, different enzyme", "نفس الدواء، بس كل يد لها إنزيم") }
  ],
  summary: [
    { h: t("The idea", "الفكرة"), b: [t("**Biotransformation** = chemical change of a drug or **xenobiotic** in the body.", "تغيير الدواء كيميائيًا داخل الجسم."), t("Goal: **water-soluble** derivative, out through the kidney.", "الهدف يذوب بالموية ويطلع."), t("Results: end of drug action, **prodrug activation**, toxicity, carcinogenesis.", "ينهي الدواء، أو يشغله، أو يسمم.")] },
    { h: t("Phase I vs phase II", "المرحلتين"), t: [["", "Phase I", "Phase II"], ["**Name**", "Functionalization", "Conjugation"], ["**Does**", "Adds or unveils OH, NH₂, COOH", "Links an endogenous molecule"], ["**Types**", "Oxidation, reduction, hydrolysis", "Glucuronide, sulfate, glycine, GSH, acetyl, methyl"]] },
    { h: t("Where?", "وين يصير؟"), t: [["Level", "Organ"], ["High", "**Liver**"], ["Medium", "Lung, kidney, intestine"], ["Low", "Skin, testes, placenta, adrenals"], ["Very low", "Nervous system"]] },
    { h: t("Cytochrome P450", "إنزيم P450"), b: [t("A **haemoprotein** in the endoplasmic reticulum. Found in the **microsomal** fraction.", "بروتين فيه heme بالكبد."), t("Important: **CYP3A4, CYP1A2, CYP2C, CYP2D6**.", "الأربعة المهمين."), t("CYP**2D6**: 2 = family, D = subfamily, 6 = gene.", "رقم العائلة، حرف الفرع، رقم الجين.")] },
    { h: t("What each reaction makes", "وش يطلع من كل تفاعل"), t: [["Drug", "Reaction", "Product"], ["Phenacetin", "O-dealkylation", "Paracetamol"], ["Dapsone", "N-hydroxylation", "N-hydroxy (toxic)"], ["Cimetidine", "S-oxidation", "Sulfoxide"], ["Sulfasalazine", "Azo reduction", "Two active drugs"], ["Aspirin", "Ester hydrolysis", "Salicylic acid"]] }
  ],
  compare: [
    { h: t("Oxidation, reduction, hydrolysis", "الثلاثة"), t: [["Reaction", "What happens", "Enzymes"], ["**Oxidation**", "Remove electrons or H, add OH", "CYP450, oxidases"], ["**Reduction**", "Add electrons or H, remove O", "Reductases"], ["**Hydrolysis**", "Water cuts the bond", "Esterase, amidase"]] },
    { h: t("Dealkylation or deamination?", "طاح alkyl ولا طاحت N؟"), t: [["", "Lost", "Left"], ["**Dealkylation**", "An **alkyl** group", "The amine"], ["**Deamination**", "The **amino** group", "A carbonyl"]] },
    { h: t("Lidocaine and procaine", "بنجين"), t: [["", "Lidocaine", "Procaine"], ["**Bond**", "Amide", "Ester"], ["**Enzyme**", "Amidase", "Esterase"]] }
  ],
  pairs: [["Phenacetin", "Paracetamol"], ["Dapsone", "Methaemoglobinaemia"], ["Cimetidine", "Sulfoxide"], ["Sulfasalazine", "Azoreductase"], ["Valproic acid", "ω-oxidation"], ["Styrene", "Epoxide"], ["Procaine", "Ester hydrolysis"], ["Lidocaine", "Amide hydrolysis"], ["Saccharin", "Hardly metabolized"], ["Aspirin", "Salicylic acid"]],
  facts: [
    { f: "function", v: [
      { q: "The apparent function of drug metabolism is to convert drugs into:", o: ["Water-soluble derivatives", "Lipid-soluble derivatives", "Larger proteins", "Gases"], w: "يذوب بالموية ← الكلية تطلعه.", x: ["", "بالعكس، الدهني يرجع ينمتص وما يطلع", "الأيض ما يصنع بروتينات", "ما يتحول غاز"] },
      { q: "True or false: drug metabolism reactions are always detoxifying.", o: FT, w: "**False.** كلمة **always** فخ. مثال: paraoxon.", x: ["", "parathion غير سام، والجسم حوله إلى سم"] },
      { q: "Why does adding an OH group help the kidney eliminate a drug?", o: ["It lowers lipid solubility", "It raises lipid solubility", "It makes the drug a protein", "It blocks renal blood flow"], w: "**OH** قطبية، فالذوبان بالدهن ينزل والموية يزيد.", x: ["", "بالعكس، OH قطبية", "ما له علاقة", "لو وقف الدم ما طلع شي"] }
    ] },
    { f: "phase I or II", v: [
      { q: "Phase I reactions are also called:", o: ["Functionalization reactions", "Conjugation reactions", "Transferase reactions", "Acetylation reactions"], w: "يركب **functional group**.", x: ["", "هذا اسم Phase II", "هذي إنزيمات Phase II", "هذي نوع من Phase II"] },
      { q: "True or false: in phase I, an endocon is linked to a polar group of the drug.", o: FT, w: "**False.** هذا تعريف **Phase II**. انتبه، بملف الكويز محلولة غلط.", x: ["", "endocon = شي من الجسم، وتركيبه هو conjugation"] },
      { q: "Which one is NOT a phase I reaction?", o: ["Acetylation", "Oxidation", "Reduction", "Hydrolysis"], w: "**Acetylation** يركب acetyl من الجسم = Phase II.", x: ["", "من الثلاثة حقات Phase I", "من الثلاثة حقات Phase I", "من الثلاثة حقات Phase I"] }
    ] },
    { f: "hardly metabolized", v: [
      { q: "Which compound is hardly metabolized because it is very hydrophilic?", o: ["Saccharin", "DDT", "Phenacetin", "Styrene"], w: "**Saccharin** يذوب بالموية أصلًا، فما يحتاج.", x: ["", "هذا ما ينكسر بس لأنه دهني", "هذا يصير paracetamol", "هذا يصير epoxide"] },
      { q: "DDT resists metabolism because it is:", o: ["Highly lipophilic and polyhalogenated", "A strong acid", "Highly hydrophilic", "A peptide"], w: "دهني وكله **Cl**.", x: ["", "ما فيه مجموعة حمضية", "هذا وصف saccharin", "مو ببتيد"] },
      { q: "True or false: both highly hydrophilic and polyhalogenated lipophilic compounds are easily metabolized.", o: FT, w: "**False.** الاثنين **hardly**. بدّل easily بـ hardly وتصير صح.", x: ["", "كلمة easily هي الغلط"] }
    ] },
    { f: "sites", v: [
      { q: "The major site of drug metabolism is the:", o: ["Liver", "Heart", "Skin", "Brain"], w: "فيه أعلى **إنزيمات** ودمه كثير.", x: ["", "مو مذكور من أماكن الأيض", "مستواها low", "الجهاز العصبي very low"] },
      { q: "Which site has a very low level of drug metabolizing enzymes?", o: ["Nervous system", "Kidney", "Lung", "Intestine"], w: "آخر القائمة.", x: ["", "medium", "medium", "medium"] },
      { q: "The liver is the chief organ of metabolism because of its high blood flow and its:", o: ["Numerous metabolic enzymes", "Low temperature", "High fat content", "Thick membrane"], w: "سببين بالسلايد: **دم كثير + إنزيمات كثيرة**.", x: ["", "مو مذكور ولا صحيح", "مو السبب", "مو السبب"] }
    ] },
    { f: "CYP facts", v: [
      { q: "About what percentage of drugs is metabolized primarily by CYPs?", o: ["60%", "10%", "25%", "100%"], w: "**60%**.", x: ["", "قليل، الرقم 60", "قليل، الرقم 60", "فيه أدوية تروح لإنزيمات ثانية"] },
      { q: "The number 450 in cytochrome P450 comes from:", o: ["The light absorbed when CO binds the reduced heme", "The number of enzymes", "The molecular weight", "The number of drugs it metabolizes"], w: "CO يمسك **Fe(II)** ويمتص عند **450 nm**.", x: ["", "الأنواع بالسلايد 18 على الأقل", "مو وزن", "مو عدد أدوية"] },
      { q: "In the name CYP2D6, the letter D is the:", o: ["Genetic subfamily", "Genetic family", "Specific gene", "Drug name"], w: "2 عائلة، **D فرع**، 6 جين.", x: ["", "العائلة هي الرقم 2", "الجين هو الرقم 6", "الاسم وراثي، ما له علاقة بالدواء"] }
    ] },
    { f: "CYP location", v: [
      { q: "Cytochrome P450 enzymes are located mainly in the:", o: ["Endoplasmic reticulum of the liver", "Nucleus of neurons", "Blood plasma", "Cell wall"], w: "عشان كذا اسمها **microsomal enzymes**.", x: ["", "النواة فيها DNA", "مو بالبلازما", "خلايانا ما لها جدار"] },
      { q: "Cytochrome P450 is chemically a:", o: ["Haemoprotein", "Phospholipid", "Carbohydrate", "Steroid"], w: "بروتين فيه **heme** وحديد.", x: ["", "الـphospholipid هو الغشا اللي حوله", "مو سكر", "مو ستيرويد"] },
      { q: "CYPs are called microsomal enzymes because they are found in:", o: ["Small closed fragments of the endoplasmic reticulum", "Bacteria", "Mitochondria only", "The cell nucleus"], w: "لما تنطحن الكبد، قطع الـER تتقفل وتصير **microsomes**.", x: ["", "micro هنا يعني صغير، مو ميكروب", "السلايد يقول ER", "مو بالنواة"] }
    ] },
    { f: "omega", v: [
      { q: "ω-Oxidation takes place at the:", o: ["Terminal methyl group", "Carbon before the last one", "Carbon next to the ring", "Carboxylic acid carbon"], w: "**ω** آخر حرف = آخر كربون.", x: ["", "هذا ω-1", "هذا benzylic", "هذا مؤكسد خلاص"] },
      { q: "Valproic acid is converted to 4-hydroxyvalproic acid by:", o: ["ω-1 oxidation", "ω oxidation", "Azo reduction", "Hydrolysis"], w: "السلسلة 5 كربونات. **5** آخرها = ω، و **4** قبلها = ω-1.", x: ["", "هذا يعطي 5-hydroxyvalproic", "ما فيه N=N", "ما فيه ester ولا amide"] },
      { q: "A drug has a plain, non-activated alkyl chain. Where is it mainly oxidized?", o: ["At ω and ω-1", "In the middle of the chain", "At every carbon equally", "It is reduced instead"], w: "ما فيه شي ينشطه، فالإنزيم يمسك **الطرف**.", x: ["", "الوسط صعب", "مو متساوي", "سلسلة alkyl ما تختزل"] }
    ] },
    { f: "benzylic", v: [
      { q: "In butylbenzene, which carbon is hydroxylated fastest?", o: ["The CH₂ attached to the ring", "The terminal CH₃", "The middle CH₂", "A ring carbon"], w: "**Benzylic** = activated sp³. جاء باختبار قديم.", x: ["", "ω للسلسلة العادية، بس هنا الحلقة تنشط اللي جنبها", "مو منشط", "المنشط هو اللي جنب الحلقة"] },
      { q: "Which carbon is an activated sp³ carbon?", o: ["A carbon next to a double bond (allylic)", "A terminal CH₃ of a long chain", "The carbon of CCl₄", "A carbonyl carbon"], w: "جنب **حلقة** أو **رابطة مزدوجة أو ثلاثية** أو **heteroatom**.", x: ["", "عادي مو منشط", "ما عليه H أصلًا", "هذا sp² مو sp³"] },
      { q: "Hydroxylation of a carbon next to O, N or S usually ends with:", o: ["Breaking the bond (dealkylation)", "Formation of an azo bond", "Loss of the ring", "No change"], w: "OH جنب heteroatom **ما تثبت**، فتنكسر الرابطة.", x: ["", "ما لها علاقة", "الحلقة ما تتأثر", "يصير تغيير: ينقص alkyl"] }
    ] },
    { f: "phenacetin", v: [
      { q: "Oxidative O-dealkylation of phenacetin yields:", o: ["Paracetamol", "Aspirin", "Aniline", "Lidocaine"], w: "طاحت **ethyl** من الـO، فصارت OH = paracetamol.", x: ["", "aspirin ما يجي منه", "aniline من acetanilide بالسلايد 36", "مركب ثاني تمامًا"] },
      { q: "What is the second product when phenacetin becomes paracetamol?", o: ["Acetaldehyde", "Formaldehyde", "Acetic acid", "Ethane"], w: "**ethyl** كربونين ← **acetaldehyde** كربونين.", x: ["", "كربون واحد، هذا مع N-methyl", "مو اللي بالسلايد", "ما يطلع كذا"] },
      { q: "Removal of an alkyl group from an amine is called dealkylation. Removal of the amino group is called:", o: ["Deamination", "Dehydration", "Decarboxylation", "Dehalogenation"], w: "**de + amin** = شلنا الـamine.", x: ["", "شيل موية", "شيل CO₂", "شيل هالوجين"] }
    ] },
    { f: "epoxide", v: [
      { q: "Oxidation of a carbon–carbon double bond, as in styrene, gives:", o: ["An epoxide", "A sulfoxide", "An amine", "An ester"], w: "O تجلس بين الكربونين وتسوي **مثلث**.", x: ["", "هذا من S", "هذا من اختزال nitro", "ما يتكون هنا"] },
      { q: "Why can styrene oxide be dangerous?", o: ["It alkylates proteins and nucleic acids", "It is too water-soluble", "It inhibits the kidney", "It is not reactive"], w: "المثلث مشدود، فينفتح ويمسك **DNA**.", x: ["", "الذوبان بالموية يطلعه، مو يضر", "مو مذكور", "بالعكس، نشط جدًا"] },
      { q: "Which product of an arene oxide is formed with water?", o: ["Trans-dihydrodiol", "Glutathione adduct", "Macromolecular adduct", "Sulfoxide"], w: "موية = زادت **OH** ثانية = **diol**.", x: ["", "هذا مع GSH", "هذا مع بروتين الخلية", "هذا من S"] }
    ] },
    { f: "aromatic", v: [
      { q: "Aromatic hydroxylation usually occurs at which position?", o: ["Para", "Ortho", "Always meta", "On the substituent"], w: "أقل زحمة = **para**.", x: ["", "زحمة جنب المجموعة", "مو القاعدة", "السؤال عن الحلقة"] },
      { q: "Aromatic rings are first oxidized to:", o: ["An arene oxide", "A carboxylic acid", "A thiol", "An amide"], w: "أول شي **arene oxide**، وبعدها يتفرع.", x: ["", "مو من الحلقة مباشرة", "ما فيه S", "ما فيه N"] },
      { q: "Acetanilide is hydroxylated mainly at the para position because it is:", o: ["The less hindered site", "The only carbon with H", "The most crowded site", "Attached to nitrogen"], w: "**Less hindered** = أقل زحمة.", x: ["", "ortho و meta عليهم H بعد", "بالعكس", "الماسك بالـN هو الكربون الأول"] }
    ] },
    { f: "dapsone", v: [
      { q: "Methaemoglobinaemia caused by dapsone is attributed to its:", o: ["N-hydroxy derivative", "Sulfoxide", "Glucuronide", "Epoxide"], w: "**N–OH** هي السبب.", x: ["", "S عندها O₂ من البداية، مو السبب", "هذا يطلعه من الجسم", "ما فيه C=C عادية"] },
      { q: "Tertiary aliphatic amines are usually oxidized to:", o: ["N-oxides", "Nitro compounds", "Azo compounds", "Amides"], w: "ثلاثي ما عنده H، فالـO تركب مباشرة = **N-oxide**.", x: ["", "مو من هالطريق", "ما يتكون هنا", "مو أكسدة N"] },
      { q: "Primary and secondary amines are N-oxygenated to:", o: ["Hydroxylamines", "Stable N-oxides", "Esters", "Thiols"], w: "عندهم **H**، فتصير **N–OH**.", x: ["", "الـ N-oxide هنا وسيط بس، والثابت للـtertiary", "ما له علاقة بالـN", "ما فيه S"] }
    ] },
    { f: "S-oxidation", v: [
      { q: "The major metabolite of cimetidine is its:", o: ["Sulfoxide", "Epoxide", "Glycine conjugate", "Azo derivative"], w: "فيه **S** ← S-oxidation.", x: ["", "ما فيه C=C مناسبة", "ما فيه COOH", "ما يتكون"] },
      { q: "Sulfoxides may be further oxidized to:", o: ["Sulfones", "Thiols", "Sulfides", "Disulfides"], w: "S=O ثم **O=S=O** = sulfone.", x: ["", "هذا اختزال", "هذا رجوع لورا، اختزال", "هذا S–S"] },
      { q: "Mesoridazine, a sulfoxide of thioridazine, is:", o: ["10 times more active", "Inactive", "A prodrug of aspirin", "A toxic epoxide"], w: "مكتوبة بالسلايد 38: **10 times more active**.", x: ["", "بالعكس أقوى", "ما له علاقة", "هو sulfoxide مو epoxide"] }
    ] },
    { f: "sulfasalazine", v: [
      { q: "Sulfasalazine is split by which enzyme?", o: ["Azoreductase", "Esterase", "Amidase", "CYP3A4"], w: "فيه **azo** (N=N) ← **azo**reductase.", x: ["", "يقص ester", "يقص amide", "هذا يأكسد، وهنا اختزال"] },
      { q: "Reduction of sulfasalazine gives sulfapyridine and:", o: ["5-Aminosalicylic acid", "Salicylic acid", "Paracetamol", "Aniline"], w: "N=N صارت NH₂ على كل طرف، فصار **5-amino**salicylic.", x: ["", "ناقصه NH₂. هذا من aspirin", "من phenacetin", "مو ناتج هنا"] },
      { q: "Which statement about sulfasalazine is correct?", o: ["Both of its metabolites are active", "Only the parent drug is active", "It is activated by oxidation", "It is a local anaesthetic"], w: "بكج **2 في 1**.", x: ["", "السلايد يقول الاثنين نشطين", "بالـreduction مو oxidation", "هو للقولون"] }
    ] },
    { f: "reductions", v: [
      { q: "Reduction is a major metabolic route for aromatic:", o: ["Nitro and azo compounds", "Ethers", "Phenols", "Esters"], w: "**NO₂** و **N=N** ينتهون **NH₂**.", x: ["", "تنكسر بالأكسدة", "تروح Phase II", "تنكسر بالموية"] },
      { q: "Sulindac, a sulfoxide, is reduced to its:", o: ["Sulfide", "Sulfone", "Epoxide", "Amide"], w: "reduction = شلنا **O** ← sulfide.", x: ["", "هذا زيادة O = أكسدة", "ما له علاقة", "ما له علاقة"] },
      { q: "Why are reductions quantitatively less important than oxidations in humans?", o: ["The human organism is mostly aerobic", "Humans have no reductases", "Drugs have no nitro groups", "Reductions need no enzymes"], w: "جسمنا فيه أكسجين كثير، فالأكسدة تغلب.", x: ["", "عندنا، مثل azoreductase", "فيه أدوية عليها NO₂", "تحتاج reductases"] }
    ] },
    { f: "hydrolysis", v: [
      { q: "Aspirin is hydrolyzed to salicylic acid by:", o: ["Esterase", "Azoreductase", "Transferase", "Epoxide hydrase"], w: "Aspirin فيه **ester** ← esterase.", x: ["", "ما فيه N=N", "هذي Phase II", "ما فيه epoxide"] },
      { q: "Which local anaesthetic contains an amide bond?", o: ["Lidocaine", "Procaine", "Both", "Neither"], w: "L**i**doca**i**ne فيه i زيادة = **amide**.", x: ["", "هذا ester", "واحد بس", "lidocaine فيه amide"] },
      { q: "Regarding etomidate, which statement is correct?", o: ["The R-(+)-isomer is hydrolyzed more rapidly", "The S-(−)-isomer is hydrolyzed more rapidly", "Both isomers are hydrolyzed equally", "Neither isomer is metabolized"], w: "**R** = Rips by water. مكتوب عليها «مهم» بملفك.", x: ["", "الـS أسرع بالـhydroxylation", "الإنزيم يفرق بينهم", "الاثنين يتأيضون"] }
    ] }
  ],
  cases: [
    { t: "مزرعة بالخرج", s: "A farmer is exposed to parathion. Hours later he has signs of acetylcholinesterase inhibition.", qs: [
      ["Which metabolite is responsible?", ["Paraoxon", "Paracetamol", "Phosgene", "Sulfoxide"], "P=S صارت **P=O** داخل جسمه."],
      ["What is this process called?", ["Lethal synthesis", "Conjugation", "Azo reduction", "Glucuronidation"], "الجسم صنع السم بنفسه."]
    ] },
    { t: "أزرق بعد الدواء", s: "A patient taking dapsone develops bluish skin. The blood shows methaemoglobin.", qs: [
      ["Which reaction made the toxic metabolite?", ["N-hydroxylation", "S-oxidation", "Ester hydrolysis", "Glycine conjugation"], "**N–OH** من الـaromatic amine."]
    ] }
  ]
};
