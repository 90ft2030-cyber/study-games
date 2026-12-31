import { SCHEMES } from "./schemes.js";
import { t } from "./en.js";
const TF = ["True", "False"], FT = ["False", "True"];
export default {
  id: "d",
  title: "Final drawings",
  ar: "رسمات الفاينل",
  color: "#d9a441",
  theme: "brain",
  hero: "mol:brompheniramine",
  draw: SCHEMES,
  scope: "أول 4 هي حقات الدكتور. كل وحدة: **شوفها**، ثم **كمّلها**، ثم **ارسمها**.",
  zubda: [
    ["1️⃣", t("Brompheniramine", "يقلع قطعة قطعة"), t("– CH₃, – CH₃, – N, then COOH, then **glycine**. N-oxide is a side branch from the drug.", "CH₃ ثم CH₃ ثم N، ثم COOH، ثم Glycine. والـ N-oxide فرع من أول مركب.")],
    ["2️⃣", t("Chloramphenicol", "OH دخلت وطردت HCl"), t("CHCl₂ → C(OH)Cl₂ → CO–Cl → **oxamic acid** or toxicity", "الموية تفكه، أو يمسك الخلية")],
    ["3️⃣", t("Isoniazid", "ركّب، قص، انفجر"), t("Acetylation → hydrolysis → **N-oxidation** → liver damage", "النص الصغير هو اللي يخرب")],
    ["4️⃣", t("1,2-Dichloroethane", "الحارس الخاين"), t("GSH → **episulfonium ion** → toxicity", "GSH هنا يسبب السمية بدل ما يمنعها")],
    ["5️⃣", t("Acetaminophen", "باراسيتامول زيادة"), t("N–OH → – H₂O → **NAPQI** → GSH conjugate or liver necrosis", "GSH ينقذ، وبدونه يموت الكبد")],
    ["6️⃣", t("Parathion", "S يطلع و O يدخل"), t("P=S → **P=O** (lethal synthesis)", "مبيد غير سام صار سام")]
  ],
  links: SCHEMES.slice(0, 6).map((s, i) => ["mol:" + ["brompheniramine", "chloramphenicol", "isoniazid", "dichloroethane", "napqi", "parathion"][i], s.t, s.hook]),
  pairs: [["Brompheniramine", "Glycine conjugate"], ["Chloramphenicol", "Oxamyl chloride derivative"], ["Acetaminophen", "NAPQI"], ["Isoniazid", "Acetylhydrazine"], ["1,2-Dichloroethane", "Episulfonium ion"], ["Parathion", "Paraoxon"], ["Chloroform", "Phosgene"]],
  facts: [
    { p: "br", f: "brom order", v: [
      { q: "What is the FIRST step in the main chain of brompheniramine metabolism?", o: ["Loss of one methyl group from N", "Loss of the whole amino group", "Glycine conjugation", "Loss of bromine"], w: "أول شي يطيح **CH₃** وحدة: N-dealkylation بالـ P450.", x: ["", "هذي الخطوة الثالثة، بعد ما يطيحون الـ2 CH₃", "هذي آخر خطوة، لازم COOH أول", "البروم ما يتغير أبدًا بكل الرسمة"] },
      { q: "Brompheniramine is dealkylated twice. The product now carries:", o: ["A primary amine (NH₂)", "A secondary amine (NH–CH₃)", "An aldehyde", "A carboxylic acid"], w: "مرتين يعني راحوا الـ2 CH₃، فبقت **NH₂**.", x: ["", "هذا بعد مرة وحدة بس", "هذا بعد ما تروح الـN كلها", "هذا بعد الـaldehyde"] },
      { q: "True or false: the bromine atom is removed during brompheniramine metabolism on the slide.", o: FT, w: "**False.** البروم وحلقة الـpyridine ثابتين. كل الشغل بطرف الـN.", x: ["", "شف الرسمة: Br موجود بكل المركبات، حتى آخر واحد"] }
    ] },
    { p: "br", f: "brom enzymes", v: [
      { q: "Which enzyme converts the aldehyde of brompheniramine to the carboxylic acid?", o: ["Aldehyde dehydrogenase", "Glycine N-acyltransferase", "Azoreductase", "Esterase"], w: "اسمه يقول شغله: يشتغل على **aldehyde**.", x: ["", "هذا بعده: يركب Glycine على الحمض", "هذا يكسر N=N، مثل sulfasalazine", "هذا يكسر ester، وما فيه ester هنا"] },
      { q: "Which step in brompheniramine metabolism is a phase II reaction?", o: ["Acid → glycine conjugate", "Tertiary amine → N-oxide", "Amine → aldehyde", "Aldehyde → acid"], w: "Phase II = **تركيب شي من الجسم**. هنا Glycine.", x: ["", "هذي أكسدة = Phase I", "هذي deamination = Phase I", "هذي أكسدة = Phase I"] },
      { q: "Glycine attaches to the brompheniramine acid metabolite through:", o: ["An amide bond", "An ether bond", "A disulfide bond", "An ester bond"], w: "COOH من الدواء + NH₂ من Glycine = **amide**.", x: ["", "ether يعني C–O–C، وما فيه", "disulfide يعني S–S، وما فيه كبريت", "ester يحتاج OH، والـGlycine دخل بالـNH₂"] }
    ] },
    { p: "br", f: "brom N-oxide", v: [
      { q: "Brompheniramine N-oxide is formed directly from:", o: ["Brompheniramine itself", "The primary amine", "The aldehyde", "The carboxylic acid"], w: "فرع لحاله من **أول مركب**. دليلها: باقي عليها 2 CH₃.", x: ["", "ما عاد عليها CH₃، والـ N-oxide عليه ثنتين", "ما فيه N أصلًا بالطرف", "ما فيه N بالطرف"] },
      { q: "Brompheniramine N-oxide still has:", o: ["Both N-methyl groups", "One N-methyl group", "No N-methyl group", "A carboxylic acid"], w: "ما طاح منه شي، بس زاد **O** على الـN.", x: ["", "هذا الـdesmethyl", "هذا الـbisdesmethyl", "هذا الحمض بالسلسلة الثانية"] },
      { q: "True or false: N-oxide formation is an oxidation, so it is phase I.", o: TF, w: "**True.** زادت O = oxidation = Phase I.", x: ["", "زيادة O أكسدة. Phase II لازم يركب شي من الجسم مثل Glycine"] }
    ] },
    { p: "cp", f: "chloramphenicol first", v: [
      { q: "The toxicity of chloramphenicol on the slide starts with hydroxylation:", o: ["α to a halogen atom", "On the aromatic ring", "On the nitro group", "On the nitrogen"], w: "OH تركب على الكربون اللي ماسك **Cl**.", x: ["", "الحلقة ما تتغير بالرسمة", "NO₂ ثابتة ما تتغير", "هذي حركة acetaminophen مو هذا"] },
      { q: "After hydroxylation of the CHCl₂ group of chloramphenicol, what is lost?", o: ["HCl", "H₂O", "CO₂", "CH₃CHO"], w: "OH و Cl على نفس الكربون ما يثبتون، فيطلع **HCl** ويصير C=O.", x: ["", "هذي بخطوة NAPQI", "هذا يطلع من phosgene مع الموية", "هذا يطلع من phenacetin"] },
      { q: "The oxidative dehalogenation of chloramphenicol gives which reactive product?", o: ["An oxamyl chloride derivative", "An episulfonium ion", "NAPQI", "Phosgene"], w: "**Oxamyl chloride**: كربونيلين جنب بعض، وآخرهم Cl.", x: ["", "هذا من dichloroethane", "هذا من acetaminophen", "هذا من chloroform"] }
    ] },
    { p: "cp", f: "oxamyl fate", v: [
      { q: "The oxamyl chloride derivative reacts with water to give:", o: ["An oxamic acid derivative", "Paraoxon", "A glycine conjugate", "Phosgene"], w: "الموية تبدل Cl بـ OH، فيصير **acid**. هذا الطريق السليم.", x: ["", "هذا من parathion", "ما فيه Glycine بهالرسمة", "هذا من chloroform"] },
      { q: "The oxamyl chloride derivative causes toxicity by reacting with:", o: ["Tissue nucleophiles", "Water", "Oxygen", "Glucuronic acid"], w: "**Tissue Nu**: يمسك بروتين الخلية.", x: ["", "الموية هي اللي تفكه وتخليه سليم", "ما له دور بهالخطوة", "مو موجود بهالرسمة"] },
      { q: "True or false: dehalogenated carbonyl compounds may lead to toxic reactions.", o: TF, w: "**True.** نفس جملة السلايد.", x: ["", "CO–Cl نشط جدًا ويمسك بروتينات الخلية"] }
    ] },
    { p: "pa", f: "paracetamol route", v: [
      { q: "The overdose toxicity of acetaminophen is attributed to:", o: ["An N-hydroxylated metabolite", "An S-oxidized metabolite", "A glycine conjugate", "An azo compound"], w: "**N-hydroxylation** ثم يطلع H₂O ويصير NAPQI.", x: ["", "ما فيه S بالباراسيتامول", "هذا بالـ brompheniramine", "ما فيه N=N"] },
      { q: "N-Hydroxyacetaminophen loses which molecule to form NAPQI?", o: ["H₂O", "HCl", "CO₂", "NH₃"], w: "مكتوب على السهم **– H₂O**.", x: ["", "ما فيه Cl بالمركب", "ما يطلع CO₂ هنا", "الـN باقية بالمركب"] },
      { q: "Which structural change identifies NAPQI?", o: ["C=N and C=O on the ring, which is no longer aromatic", "OH on nitrogen", "SG next to the phenol", "Loss of the acetyl group"], w: "الحلقة صارت **quinone**: رابطة مزدوجة فوق للـN وتحت للـO.", x: ["", "هذا اللي قبله", "هذا اللي بعده، مع GSH", "الـacetyl باقي ما راح"] }
    ] },
    { p: "pa", f: "NAPQI fate", v: [
      { q: "NAPQI is detoxified by conjugation with:", o: ["Glutathione", "Glycine", "Sulfate", "Acetyl-CoA"], w: "**GSH** يمسك المركبات الناقصة إلكترونات.", x: ["", "يمسك أحماض COOH", "يمسك phenol نفسه، مو NAPQI", "يركب acetyl على amines"] },
      { q: "A patient takes a massive paracetamol overdose and liver glutathione runs out. What happens next?", o: ["NAPQI binds liver macromolecules and causes necrosis", "NAPQI is excreted unchanged", "Paracetamol becomes phosgene", "An episulfonium ion forms"], w: "خلص الحارس، فـNAPQI **يمسك الكبد** ويموت.", x: ["", "هو نشط، ما يطلع سليم", "هذا من chloroform", "هذا من dichloroethane"] },
      { q: "In the glutathione conjugate of acetaminophen, SG is attached:", o: ["To the ring, next to the OH", "To the nitrogen", "To the acetyl group", "In place of the OH"], w: "**جنب الـOH** على الحلقة، والـOH ترجع مكانها.", x: ["", "الـN ترجع NH عادية", "الـacetyl ما يتغير", "الـOH موجودة، والـSG جنبها"] }
    ] },
    { p: "in", f: "isoniazid order", v: [
      { q: "What is the correct order for isoniazid on the slide?", o: ["Acetylation → hydrolysis → N-oxidation", "Hydrolysis → acetylation → N-oxidation", "N-oxidation → acetylation → hydrolysis", "Acetylation → N-oxidation → hydrolysis"], w: "**ركّب، قص، انفجر.**", x: ["", "ما ينقص إلا بعد ما يركب الـacetyl", "الأكسدة آخر خطوة", "القص قبل الأكسدة"] },
      { q: "Hydrolysis of N-acetylisoniazid gives isonicotinic acid and:", o: ["Acetylhydrazine", "Glycine", "Acetaldehyde", "Pyridine"], w: "النص الصغير: **CH₃CO–NH–NH₂**.", x: ["", "ما له دخل هنا", "هذا من phenacetin", "الـpyridine باقية داخل isonicotinic acid"] },
      { q: "Which isoniazid fragment goes on to form the reactive intermediates?", o: ["Acetylhydrazine", "Isonicotinic acid", "Pyridine", "Glutathione"], w: "النص **الصغير** هو المشكلة، يتأكسد ويمسك الكبد.", x: ["", "هذا سليم ويوقف هنا", "مو ناتج بالرسمة", "مو موجود بهالرسمة"] }
    ] },
    { p: "dc", f: "dichloroethane", v: [
      { q: "GSH conjugation usually detoxifies. Which compound is the exception on the slide?", o: ["1,2-Dichloroethane", "Acetaminophen", "Styrene oxide", "Parathion"], w: "**الحارس الخاين**: GSH معه يسوي سمية.", x: ["", "GSH ينقذ منه", "GSH يفكه إلى mercapturic acid", "هذا ما يدخل GSH بالسلايد"] },
      { q: "Which reactive species forms from S-(2-chloroethyl)glutathione?", o: ["An episulfonium ion", "An arene oxide", "A quinone imine", "A phosgene"], w: "**epi** = مثلث، **sulf** = كبريت، **-onium** = شحنة موجبة.", x: ["", "هذا من البنزين", "هذا NAPQI", "هذا من chloroform"] },
      { q: "In the episulfonium ion, the positive charge is on:", o: ["Sulfur", "Chlorine", "Carbon", "Nitrogen"], w: "**S⁺** داخل مثلث، وماسكة G.", x: ["", "Cl طلع أصلًا", "السلايد حاطها على S", "ما فيه N بالمثلث"] }
    ] },
    { p: "pt", f: "lethal synthesis", v: [
      { q: '"Lethal synthesis" means metabolism that:', o: ["Converts a nontoxic compound into a toxic one", "Always detoxifies a drug", "Adds glycine to an acid", "Makes a drug more water-soluble"], w: "الجسم بنفسه **صنع السم**.", x: ["", "بالعكس، هذا مثال إن الأيض مو دايم يحمي", "هذي conjugation عادية", "هذا هدف الأيض العادي"] },
      { q: "Converting parathion to paraoxon changes:", o: ["P=S to P=O", "P=O to P=S", "NO₂ to NH₂", "OEt to OH"], w: "**thion** = S و **oxon** = O.", x: ["", "معكوسة", "NO₂ ثابتة ما تتغير", "OEt ثابتة ما تتغير"] },
      { q: "Paraoxon is a potent inhibitor of:", o: ["Acetylcholinesterase", "Cytochrome P450", "Azoreductase", "Aldehyde dehydrogenase"], w: "مبيد حشري يوقف **acetylcholinesterase**.", x: ["", "هذا إنزيم الأكسدة", "هذا يكسر sulfasalazine", "هذا بخطوة brompheniramine"] }
    ] }
  ]
};
