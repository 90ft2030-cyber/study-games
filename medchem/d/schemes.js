export const SCHEMES = [
  {
    id: "br",
    t: "Brompheniramine",
    slide: 26,
    tag: "🎯 من الأربع حقات الدكتور · مكتوب وفي الفاينل",
    hook: "**يقلع ملابسه قطعة قطعة:** يطيح CH₃، ثم CH₃ الثانية، ثم N كلها. وآخر شي يلبس **Glycine** ويطلع من الجسم.",
    n: { a: ["Brompheniramine", "فيه N عليها **2 CH₃**"], b: ["Desmethyl", "طاحت CH₃ وحدة، صارت **NH**"], c: ["Bisdesmethyl", "طاحت الثانية، صارت **NH₂**"], d: ["Aldehyde", "راحت الـN، صارت **CHO**"], e: ["Carboxylic acid metabolite", "صارت **COOH**"], f: ["Brompheniramine N-oxide", "الـN مسكت **O**، وباقي عليها 2 CH₃"], g: ["Glycine conjugate", "الحمض مسك **Glycine** بـ amide"] },
    s: [["a", "b", "P450", "**N-dealkylation**: شلنا CH₃ وحدة من الـN."], ["b", "c", "P450", "نفس الحركة مرة ثانية: شلنا CH₃ الثانية."], ["c", "d", "P450", "**Deamination**: طارت الـN وجا مكانها CHO."], ["d", "e", "Aldehyde dehydrogenase", "الـCHO زادت O وصارت COOH."], ["e", "g", "Glycine N-acyltransferase", "**Phase II**: الحمض مسك Glycine. الوحيد اللي مو Phase I هنا."], ["a", "f", "N-oxidation", "**فرع لحاله من أول مركب**، مو من السلسلة: O تركب على الـN."]]
  },
  {
    id: "cp",
    t: "Chloramphenicol",
    slide: 28,
    tag: "🎯 من الأربع حقات الدكتور · مكتوب وفي الفاينل",
    hook: "**OH دخلت وطردت HCl.** الباقي C=O ماسكة Cl، وهذي **قنبلة**: يا الموية تفكها، يا تنفجر بالخلية.",
    n: { a: ["Chloramphenicol", "آخره **CHCl₂**"], b: ["Hydroxylated intermediate", "الـH صارت **OH**. ارسمه بين قوسين [ ]"], c: ["Oxamyl chloride derivative", "طلع HCl، صارت **CO–Cl**"], d: ["Oxamic acid derivative", "الموية بدلت Cl بـ OH، صارت **COOH**"], x: ["Toxicity", "مسك بروتين الخلية (Tissue Nu)"] },
    s: [["a", "b", "Hydroxylation α to halogen", "**OH تركب على الكربون اللي عليه Cl.** الحلقة وباقي الجزيء ما يتغير."], ["b", "c", "– HCl", "يطلع HCl ويتكون C=O."], ["c", "d", "H₂O", "الطريق السليم: الموية تفكه."], ["c", "x", "Tissue Nu", "الطريق الخطر: يمسك nucleophile بالخلية."]]
  },
  {
    id: "in",
    t: "Isoniazid",
    slide: 72,
    tag: "🎯 من الأربع حقات الدكتور",
    hook: "**ركّب، قص، انفجر:** acetyl يركب، موية تقص الجزيء نصين، والنص الصغير هو اللي يخرب الكبد.",
    n: { a: ["Isoniazid", "pyridine عليها **CO–NH–NH₂**"], b: ["N-Acetylisoniazid", "آخره صار **NH–CO–CH₃**"], c: ["Acetylhydrazine", "النص الصغير: **CH₃CO–NH–NH₂**"], d: ["Isonicotinic acid", "النص الكبير: pyridine عليها **COOH**"], e: ["Reactive intermediates", "**CH₃CO** و **CH₃CO•** بين قوسين [ ]"], x: ["Covalent binding → Liver damage", "مسك الكبد"] },
    s: [["a", "b", "Acetylation", "CH₃CO تركب على آخر NH₂."], ["b", "c", "Hydrolysis", "الموية تقصه نصين. هذا النص الصغير."], ["b", "d", "Hydrolysis", "وهذا النص الثاني من نفس القصة. حط بينهم +."], ["c", "e", "N-Oxidation", "النص **الصغير** هو اللي يكمل ويصير نشط."], ["e", "x", "", "يمسك الكبد ويخربه."]]
  },
  {
    id: "dc",
    t: "1,2-Dichloroethane + GSH",
    slide: 68,
    tag: "🎯 من الأربع حقات الدكتور",
    hook: "**الحارس الخاين:** GSH عادة يحميك، إلا هنا. يمسك الجزيء ويسوي **مثلث** سام.",
    n: { a: ["1,2-Dichloroethane", "Cl من كل طرف"], b: ["S-(2-chloroethyl)glutathione", "Cl وحدة صارت **SG**"], c: ["Episulfonium ion", "**مثلث** فيه S⁺ وماسكة G"], x: ["Toxicity", ""] },
    s: [["a", "b", "GSH", "SG تدخل مكان Cl وحدة."], ["b", "c", "– Cl⁻", "الـS تلف على الكربون الثاني وتطرد Cl، ويصير مثلث."], ["c", "x", "Cellular macromolecule", "المثلث مشدود، فينفتح على الخلية."]]
  },
  {
    id: "pa",
    t: "Acetaminophen",
    slide: 35,
    tag: "⭐ مكتوب عليها Important",
    hook: "**باراسيتامول زيادة = NAPQI.** إذا فيه GSH ينمسك، وإذا خلص يموت الكبد.",
    n: { a: ["Acetaminophen", "amide فوق و**OH** تحت"], b: ["N-Hydroxyacetaminophen", "OH ركبت على **الـN**"], c: ["N-Acetylimidoquinone (NAPQI)", "**C=N فوق و C=O تحت**، والحلقة ما عادت aromatic"], d: ["Glutathione conjugate", "**SG** جنب الـOH"], x: ["Covalent binding → Liver necrosis", "مسك بروتينات الكبد"] },
    s: [["a", "b", "N-Hydroxylation", "OH تركب على الـN، مو على الحلقة."], ["b", "c", "– H₂O", "تطلع موية، ويصير NAPQI ناقص إلكترونات."], ["c", "d", "GSH", "**الإنقاذ**: GSH يمسكه ويبطل سميته."], ["c", "x", "Liver macromolecule", "**الكارثة**: ما فيه GSH، فيمسك الكبد."]]
  },
  {
    id: "pt",
    t: "Parathion → Paraoxon",
    slide: 9,
    tag: "⭐ مكتوب عليها Important",
    hook: "**S يطلع و O يدخل، وانتهى.** paraTHION فيه **thio** = S. paraOXON فيه **oxo** = O.",
    n: { a: ["Parathion", "**P=S**، غير سام"], b: ["Paraoxon", "**P=O**، سام: يوقف acetylcholinesterase"] },
    s: [["a", "b", "Lethal synthesis", "بدّل S بـ O بس. الباقي نفسه بالضبط."]]
  },
  {
    id: "ch",
    t: "Chloroform (احتياط)",
    slide: 28,
    tag: "✏️ مشخبط عليه بصورة القاعة، ومو مشخبط بملفك",
    hook: "نفس قصة Chloramphenicol: **OH دخلت، HCl طلع، وجا Phosgene السام.**",
    n: { a: ["Chloroform", "CHCl₃"], b: ["Hydroxylated intermediate", "الـH صارت **OH**، بين قوسين [ ]"], c: ["Phosgene", "**O=CCl₂**"], y: ["HCl + CO₂", "الموية فكته"], x: ["Toxicity", ""] },
    s: [["a", "b", "Hydroxylation", "OH على الكربون."], ["b", "c", "– HCl", "يطلع HCl."], ["c", "y", "H₂O", "الطريق السليم."], ["c", "x", "Tissue Nu", "الطريق الخطر."]]
  }
];
