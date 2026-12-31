import { t } from "./en.js";
import { F, TF, FT } from "./q.js";
export default {
  id: "4",
  title: "Receptors",
  ar: "المستقبلات والروابط",
  color: "#4aa8a0",
  theme: "skin",
  lab: [["What", "وش هو"], ["Remember", "تذكر"]],
  hero: "mol:epinephrine",
  scope: "سلايدات **المقدمة** من 160 إلى 216",
  objectives: [
    [t("What is a receptor?", "وش هو المستقبل؟"), t("A **protein**, mostly in the cell **membrane**, that receives a chemical message.", "بروتين يستقبل الرسالة.")],
    [t("What happens when the messenger binds?", "وش يصير لما يمسك؟"), t("**Induced fit** → signal transduction. The messenger leaves **unchanged**.", "يغير الشكل، ويوصل الإشارة، ويطلع زي ما هو.")],
    [t("Which bonds hold a drug?", "وش الروابط؟"), t("Ionic, hydrogen, dipole, hydrophobic, charge transfer, van der Waals, covalent.", "أغلبها مؤقتة، إلا covalent.")],
    [t("Agonist or antagonist?", "مشغل ولا مقفل؟"), t("Agonist: affinity **and** efficacy. Antagonist: affinity **only**.", "الاثنين يمسكون، بس واحد يشغل.")],
    [t("What is the therapeutic index?", "مقياس الأمان؟"), t("Toxic or lethal dose over effective dose: **TD50 / ED50**.", "أكبر = أأمن.")]
  ],
  zubda: [
    ["🔒", t("Receptor", "القفل"), t("A **protein**. Most are in the membrane", "بروتين بالغشا")],
    ["🧤", t("Induced fit", "قفاز"), t("The receptor **changes shape** when the messenger binds", "ياخذ شكل اليد")],
    ["📨", t("The messenger", "ساعي البريد"), t("Does **not enter** the cell and is **not changed**", "يدق الجرس ويمشي")],
    ["🧲", t("Ionic bond", "أقوى مؤقتة"), t("The **strongest non-covalent** bond", "سالب مع موجب")],
    ["💧", t("Hydrogen bond", "هيدروجينية"), t("Best angle is **180°**", "على خط واحد")],
    ["🫧", t("Hydrophobic effect", "الدهن يتجمع"), t("Water is set free → **entropy rises**", "الموية تنبسط")],
    ["⛓️", t("Covalent bond", "ما ينفك"), t("Usually **irreversible**", "لحام")],
    ["✅", t("Agonist", "يشغل"), t("Affinity + **efficacy**", "مفتاح صح")],
    ["⛔", t("Antagonist", "يقفل"), t("Affinity, **zero efficacy**", "مفتاح انكسر داخل")],
    ["⚖️", t("Therapeutic index", "الأمان"), t("**TD50 / ED50**. Bigger is safer", "المسافة بين النافع والضار")]
  ],
  links: [
    ["mol:epinephrine", "Adrenaline = فاتح كل الأبواب", "يشتغل على **α** و **β**. والـ phenylephrine **α** بس، والـ isoprenaline **β** بس."],
    ["mol:phenylephrine", "PhenylephrINE = Alpha، يقفل الخشم", "مزيل احتقان، يضيق الأوعية = **α**."],
    ["mol:isoprenaline", "Isoprenaline = Beta عشانه بدين", "مجموعته على الـ N **كبيرة**، و **B**ig = **B**eta."],
    ["mol:salbutamol", "Salbutamol = بخاخ الربو", "**β** بالرئة. **صلّب** على البخاخ وتنفس."],
    ["mol:acetylcholine", "Competitive = كراسي موسيقية", "زد الـ **messenger** يكسب الكرسي. والـ irreversible ملصق الكرسي بغرا، ما ينفع معه."],
    ["mol:morphine", "Potency مو Efficacy", "**Potency** = كم حبة تحتاج. **Efficacy** = وين يوصل أعلى مفعول."]
  ],
  microbes: [
    { id: "mol:epinephrine", n: "Adrenaline", tag: "سلايد 193", shape: "Natural messenger", dis: "Acts on **α and β** receptors", key: t("Not selective", "يفتح الاثنين") },
    { id: "mol:phenylephrine", n: "Phenylephrine", tag: "سلايد 193", shape: "**Agonist**", dis: "Selective for **α**", key: t("α only", "ألفا بس") },
    { id: "mol:isoprenaline", n: "Isoprenaline", tag: "سلايد 193", shape: "**Agonist**", dis: "Selective for **β**", key: t("Bulky group on nitrogen", "مجموعة كبيرة على الـN") },
    { id: "mol:salbutamol", n: "Salbutamol", tag: "سلايد 197", shape: "**Agonist**", dis: "A **β** agonist, used in asthma", key: t("Opens the airways", "يوسع الشعب") },
    { id: "mol:acetylcholine", n: "Acetylcholine", tag: "سلايد 232", shape: "Neurotransmitter", dis: "Binds, gives the signal, leaves **unchanged**", key: t("Its N⁺ can make an ionic bond", "موجب يمسك سالب") }
  ],
  summary: [
    { h: t("Neurotransmitter or hormone", "الفرق"), t: [["", "Neurotransmitter", "Hormone"], ["**From**", "A nerve ending", "A gland"], ["**Travels**", "A tiny gap", "In the blood"], ["**Target**", "One nearby cell", "Every cell with the receptor"]] },
    { h: t("What happens in order", "بالترتيب"), b: [t("1. The messenger binds the **binding site**.", "يمسك."), t("2. **Induced fit**: the receptor changes shape.", "يغير شكله."), t("3. **Signal transduction** inside the cell.", "توصل الإشارة."), t("4. The messenger leaves, **unchanged**.", "يطلع زي ما دخل.")] },
    { h: t("Bonds", "الروابط"), t: [["Bond", "Remember"], ["**Ionic**", "Strongest non-covalent"], ["**Hydrogen**", "Donor and acceptor, 180°"], ["**Dipole**", "Partial charges"], ["**Hydrophobic**", "Entropy increases"], ["**Van der Waals**", "Weak, needs close contact"], ["**Covalent**", "Usually irreversible"]] },
    { h: t("Hydrogen bond acceptors", "مين يستقبل زين"), t: [["Strength", "Examples"], ["**Strong**", "Carboxylate, phosphate, tertiary amine"], ["**Poor**", "S, F, Cl"]] },
    { h: t("Doses", "الأرقام"), b: [t("**ED50**: effective dose in 50%.", "نافعة لنصهم."), t("**TD50**: toxic dose in 50%.", "ضارة لنصهم."), t("**LD50**: lethal dose in 50% of animals.", "قاتلة لنص الحيوانات.")] }
  ],
  compare: [
    { h: t("Agonist or antagonist", "مشغل ومقفل"), t: [["", "Agonist", "Antagonist"], ["**Affinity**", "Yes", "Yes"], ["**Efficacy**", "Yes", "No"]] },
    { h: t("Three antagonists", "أنواع المقفلين"), t: [["Type", "Binds", "More messenger reverses it?"], ["**Competitive**", "Binding site, reversible", "**Yes**"], ["**Irreversible**", "Binding site, covalent", "No"], ["**Allosteric**", "Another site", "No"]] },
    { h: t("Potency or efficacy", "لا تخلط"), t: [["Potency", "Efficacy"], ["The dose needed", "The maximum effect"], ["Lower ED50 = more potent", "Higher top = more efficacious"]] }
  ],
  pairs: [["Agonist", "Affinity and efficacy"], ["Antagonist", "Affinity only"], ["Competitive antagonist", "Reversed by more messenger"], ["Irreversible antagonist", "Covalent bond"], ["Allosteric antagonist", "Another binding site"], ["Phenylephrine", "α agonist"], ["Isoprenaline", "β agonist"], ["Adrenaline", "α and β"], ["ED50", "Effective dose"], ["LD50", "Lethal dose"], ["Therapeutic index", "TD50 / ED50"], ["Ionic bond", "Strongest non-covalent"], ["Hydrophobic effect", "Entropy increases"]],
  facts: [
    F(
      "what a receptor is",
      ["Most drug receptors are:", ["Proteins", "Sugars", "Fats", "Salts"], "**بروتين** بالغشا.", ["لا", "الغشا نفسه دهن، مو المستقبل", "لا"]],
      ["Most receptors are found in the:", ["Cell membrane", "Nucleus only", "Stomach acid", "Cell wall of bacteria only"], "على **الباب** عشان يسمع اللي برا.", ["بعضها بس", "لا", "لا"]],
      ["A chemical messenger acts without entering the cell. How?", ["It binds a membrane receptor that passes the signal", "It breaks the membrane", "It becomes DNA", "It is eaten by the cell"], "يدق **الجرس** ويمشي.", ["ما يكسر شي", "لا", "هذا endocytosis"]]
    ),
    F(
      "induced fit",
      ["Induced fit means that binding makes the:", ["Receptor change its shape", "Messenger break", "Cell divide", "Drug ionize"], "مثل **القفاز**.", ["يطلع سليم", "مو المقصود", "لا"]],
      ["After it activates the receptor, the messenger is:", ["Released unchanged", "Always destroyed by the receptor", "Turned into a protein", "Stuck forever"], "المستقبل **مو إنزيم**.", ["هذا شغل الإنزيم", "لا", "لو علق ما يطفي"]],
      ["True or false: the receptor catalyzes a chemical change in the messenger.", FT, "هذا **إنزيم** مو receptor.", ["المستقبل يستقبل بس"]]
    ),
    F(
      "signal",
      ["The process that carries the message into the cell is:", ["Signal transduction", "Dissolution", "Conjugation", "Partition"], "**نقل** الإشارة.", ["القرص يذوب", "Phase II", "log P"]],
      ["Which messenger travels in the blood to distant cells?", ["A hormone", "A neurotransmitter", "An enzyme", "An ion pair"], "**H**ormone = **H**ighway الدم.", ["مسافة قصيرة", "مو رسالة", "لا"]],
      ["A nerve releases a substance that crosses a tiny gap to one cell. It is a:", ["Neurotransmitter", "Hormone", "Prodrug", "Vitamin"], "**Neuro** = عصب.", ["يمشي بالدم", "لا", "لا"]]
    ),
    F(
      "ionic",
      ["The strongest non-covalent bond is the:", ["Ionic bond", "Van der Waals bond", "Hydrogen bond", "Dipole–dipole bond"], "سالب وموجب **مغناطيس**.", ["أضعف وحدة", "قوية بس أقل", "أقل"]],
      ["A drug with NH₃⁺ and a receptor with COO⁻ will form a bond that is:", ["Ionic", "Hydrophobic", "Covalent", "Charge transfer"], "**+** مع **−**.", ["بين الدهون", "يحتاج تفاعل", "بين حلقات غالبًا"]],
      ["Which bond is usually irreversible?", ["Covalent", "Ionic", "Hydrogen", "Van der Waals"], "**لحام**.", ["ينفك", "ينفك", "ينفك"]]
    ),
    F(
      "hydrogen bond",
      ["The best angle for a hydrogen bond is:", ["180°", "90°", "45°", "0°"], "خط **مستقيم**.", ["مايل", "مايل", "لا"]],
      ["Which is a strong hydrogen bond acceptor?", ["Carboxylate", "Chlorine", "Sulfur", "Fluorine"], "**سالب** وعنده إلكترونات كثيرة.", ["ضعيف", "ضعيف", "ضعيف بالسلايد مع إنه إلكتروني"]],
      ["Removing an OH from a drug halves its activity. The OH probably made a:", ["Hydrogen bond with the receptor", "Hydrophobic interaction", "Charge transfer", "Metal bond"], "**O–H** يعطي ويستقبل.", ["قطبي مو دهني", "بين حلقات", "لا"]]
    ),
    F(
      "hydrophobic",
      ["Hydrophobic interactions are driven by:", ["An increase in entropy as water is released", "Full charges", "A covalent bond", "A decrease in entropy"], "الموية **تنحبس** ثم تنطلق.", ["هذا ionic", "لا", "بالعكس"]],
      ["Which bond needs the two surfaces to be very close?", ["Van der Waals", "Ionic", "Covalent only", "None"], "**ضعيفة**، فلازم يلصقون ببعض.", ["يشتغل من بعيد", "مو المقصود", "لا"]],
      ["A drug’s alkyl chain fits a greasy pocket. The main interaction is:", ["Hydrophobic", "Ionic", "Hydrogen bond", "Ion–dipole"], "دهن مع **دهن**.", ["ما فيه شحنة", "ما فيه OH", "ما فيه شحنة"]]
    ),
    F(
      "selectivity",
      ["Adrenaline acts on:", ["Both α and β receptors", "α only", "β only", "Neither"], "يفتح **كل الأبواب**.", ["هذا phenylephrine", "هذا isoprenaline", "لا"]],
      ["Which drug is selective for α receptors?", ["Phenylephrine", "Isoprenaline", "Salbutamol", "Propranolol"], "مزيل **احتقان**.", ["β", "β", "يقفل β"]],
      ["A patient with asthma needs a β agonist. Choose:", ["Salbutamol", "Phenylephrine", "Propranolol", "Atropine"], "**بخاخ** الربو.", ["α", "يقفل β، خطير هنا", "مو β"]]
    ),
    F(
      "agonist",
      ["An agonist has:", ["Affinity and efficacy", "Affinity only", "Efficacy only", "Neither"], "يمسك **ويشغل**.", ["هذا antagonist", "لازم يمسك أول", "لا"]],
      ["Affinity is the:", ["Ability to bind the receptor", "Maximum effect", "Lethal dose", "Rate of excretion"], "**حب** المستقبل.", ["هذي efficacy", "هذي LD50", "لا"]],
      ["A drug binds strongly but gives no response. It has:", ["High affinity and zero efficacy", "Low affinity and high efficacy", "No affinity", "High efficacy only"], "هذا **antagonist**.", ["مسك بقوة", "مسك", "ما فيه استجابة"]]
    ),
    F(
      "competitive",
      ["A competitive reversible antagonist can be overcome by:", ["Increasing the messenger concentration", "Decreasing the messenger", "Adding more antagonist", "Nothing"], "**كراسي موسيقية**.", ["يزيد القفل", "يزيد القفل", "هذا irreversible"]],
      ["It binds to:", ["The same binding site as the messenger", "An allosteric site", "DNA", "The membrane fat only"], "**Compete** = ينافس على نفس المكان.", ["هذا allosteric", "لا", "لا"]],
      ["Raising the dose of agonist restores the full effect. The antagonist is:", ["Competitive and reversible", "Irreversible", "Allosteric", "Covalent"], "رجع المفعول = **reversible**.", ["ما يرجع", "ما يرجع حسب السلايد", "ما يرجع"]]
    ),
    F(
      "irreversible and allosteric",
      ["An irreversible antagonist usually binds by a:", ["Covalent bond", "Hydrogen bond", "Van der Waals bond", "Dipole"], "**غرا**.", ["ينفك", "ينفك", "ينفك"]],
      ["An allosteric antagonist binds to:", ["A different site on the receptor", "The messenger’s binding site", "The messenger itself", "Water"], "**Allo** = مكان ثاني.", ["هذا competitive", "لا", "لا"]],
      ["True or false: increasing the messenger reverses an allosteric antagonist.", FT, "مكانين **مختلفين**، فما فيه منافسة.", ["هذا بس مع competitive"]]
    ),
    F(
      "potency",
      ["Drug A works at 1 mg and drug B at 100 mg, with the same maximum. A is:", ["More potent", "More efficacious", "Safer for sure", "Less potent"], "**جرعة أقل** = potency أعلى.", ["نفس القمة", "ما نعرف من هنا", "بالعكس"]],
      ["Efficacy is read from the curve as its:", ["Maximum height", "Position to the left", "Colour", "Starting time"], "**القمة**.", ["هذي potency", "لا", "لا"]],
      ["Which drug on the slide is the most potent analgesic?", ["Hydromorphone", "Morphine", "Codeine", "Aspirin"], "الترتيب: hydromorphone ثم morphine ثم codeine ثم aspirin.", ["الثاني", "الثالث", "الأخير"]]
    ),
    F(
      "therapeutic index",
      ["The therapeutic index is:", ["TD50 / ED50", "ED50 / TD50", "ED50 × TD50", "TD50 − ED50"], "**الضار فوق** والنافع تحت.", ["مقلوبة", "لا", "لا"]],
      ["A drug has TD50 = 500 mg and ED50 = 10 mg. Its index is:", ["50", "5000", "490", "0.02"], "500 / 10 = **50**.", ["ضربت", "طرحت", "قلبت"]],
      ["Which drug is safer?", ["The one with index 100", "The one with index 2", "Both the same", "The one with the lowest LD50"], "**أكبر** = أأمن.", ["قريب من السم", "لا", "LD50 صغير = أخطر"]]
    )
  ],
  who: [
    { n: "Agonist", clues: ["I bind the receptor", "I have affinity and efficacy", "I switch the receptor on"], dis: "يشغل" },
    { n: "Competitive antagonist", clues: ["I bind the receptor and give no effect", "I use the same binding site", "More messenger pushes me out"], dis: "كراسي موسيقية" },
    { n: "Irreversible antagonist", clues: ["I bind the receptor and give no effect", "I make a covalent bond", "More messenger does not help"], dis: "غرا" },
    { n: "Allosteric antagonist", clues: ["I give no effect of my own", "I bind another site", "I bind reversibly but more messenger does not help"], dis: "مكان ثاني" },
    { n: "Hormone", clues: ["I am a messenger", "I travel in the blood"], dis: "يمشي بالدم" },
    { n: "Neurotransmitter", clues: ["I am a messenger", "I come from a nerve ending", "I am short lived"], dis: "عصب" }
  ],
  cases: [
    { t: "نوبة ربو", s: "A patient with asthma takes propranolol by mistake and the airways become tight.", qs: [
      ["Propranolol at β receptors is:", ["An antagonist", "An agonist", "A messenger", "An enzyme"], "يمسك و **ما يشغل**."],
      ["Which drug opens the airways through β receptors?", ["Salbutamol", "Phenylephrine", "Aspirin", "Atropine"], "**β agonist**."]
    ] },
    { t: "منحنى الجرعة", s: "An antagonist is added. More agonist brings back the full maximum effect.", qs: [
      ["The antagonist is:", ["Competitive", "Irreversible", "Allosteric", "Covalent"], "رجعت **القمة**."],
      ["What bond is least likely here?", ["Covalent", "Hydrogen", "Ionic", "Van der Waals"], "لو covalent **ما انفك**."]
    ] }
  ]
};
