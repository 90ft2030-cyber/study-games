// Lecture 8: GITI 1. Every fact comes from the marked slides. In every question option 0 is the right one (shuffled when shown).
export default {
id:'8', title:'GITI 1', ar:'التهابات الجهاز الهضمي ١', color:'#ff7a8a', theme:'gut',
scenes:['l8-1','l8-2','l8-3','l8-4','l8-5','l8-6','l8-7'],
objectives:[
["متى يمرضك الميكروب بعد ما تبلعه؟","لازم **sufficient number** ولازم **evade upper GIT defenses**."],
["كيف تعرف السبب من شكل البراز؟","**Watery** = enterotoxin بدون غزو. **Bloody / purulent** = invasive، الجدار متضرر."],
["وش أنواع E. coli اللي تسوي إسهال؟","**EPEC** بزران بدون سم، **ETEC** مسافر، **EHEC** دم و HUS، **EIEC** يقتحم زي Shigella."],
["وش يفرق Shigella عن غيرها؟","**Non-motile**، lactose −، ‏H2S −، ويكفيها **10–100** خلية."],
["وش يفرق Salmonella؟","lactose − بس **H2S +**، تدخل من **M cells**، وتسكن **gallbladder**."],
["كيف يشتغل سم الكوليرا؟","B تمسك ← A تدخل ← G protein ← adenylate cyclase ← **cAMP** يرتفع ← Cl⁻ يطلع ← المويه تلحقه."],
["وش علاج أغلبهم؟","**سوائل وأملاح أول شي**. المضاد للحالات الشديدة أو invasive، والكوليرا مختارها **doxycycline**."]],
zubda:[
["💧","مويه = سم","Watery → **enterotoxin**. بدون دم ولا حرارة."],
["🩸","دم = غزو","Bloody / purulent → **invasive**. حرارة وكريات بيضا."],
["🧳","T = Traveller","**ETEC**: ‏LT + ST، لين **20 L/day**، زي مويه الرز."],
["🍔","H = Hemorrhagic","**EHEC O157:H7**: ‏Shiga-like toxin يوقف **60S** ← **HUS**."],
["🚪","I = Invade","**EIEC**: بلازميد من Shigella، نفس مرضها."],
["👶","P = Pediatric","**EPEC**: بزران، **no toxin**، يلصق بس."],
["🔟","عشرة تكفي","**Shigella**: ‏10–100 خلية، non-motile، lactose −، ‏H2S −."],
["🥚","بيض خايس","**Salmonella**: ‏H2S +، M cells، حامل بالمرارة، rose spots."],
["🚰","الحنفية المكسورة","**Cholera**: ‏↑cAMP، ‏**1 L/hour**، ‏O1 و O139 بس."],
["💉","السوائل أول","وفيات الكوليرا من **40–60%** إلى أقل من **1%**. ‏Doxycycline."]],
summary:[
{h:"كيف يصير المرض",b:["شرطين: **sufficient number** + **evade upper GIT defenses**.","يخرب بثلاث طرق: **multiplication** (التهاب سطحي)، **toxin** (كوليرا وتسمم أكل)، **invasion** (دم أو لمف، وممكن perforation).","ما تقدر تفرق المسبب من الأعراض. التشخيص **laboratory only**."]},
{h:"الأسماء",t:[["Term","المعنى","الكلمة المفتاح"],["Gastroenteritis","غثيان + ترجيع + إسهال + انزعاج بالبطن","Syndrome"],["Diarrhoea","براز متكرر أو سائل","Fluid + electrolyte loss"],["Dysentery","دم + صديد + حرارة + مغص","Large intestine"],["Enterocolitis","التهاب الغشاء","Small + Large"]]},
{h:"E. coli وإخوانه",t:[["Type","السلاح","المرض"],["EPEC","ولا سم، يلصق","Infants"],["ETEC","Pili + LT + ST","Traveller's diarrhoea, 20 L/day"],["EHEC","Shiga-like toxin ✕ 60S","Hemorrhagic colitis, HUS"],["EIEC","Plasmid من Shigella","زي shigellosis"]],b:["العلاج: **no antibiotics**. سوائل، و **dialysis** إذا صار HUS."]},
{h:"Shigella",b:["Gram − rod، ‏**non-motile**، ‏non-capsulated، ‏lactose −، ‏H2S −.","الأنواع: S. dysenteriae، S. sonnei، S. boydii، S. flexneri.","**Human host only**، fecal–oral، ويكفيها **10–100** خلية.","‏Shiga toxin: قطعة A + خمس B. الـA توقف **60S**.","حضانة 1–4 أيام. مويه ← بعدين دم وصديد ومخاط. shallow ulcers."]},
{h:"Salmonella",b:["Gram − rod، أغلبها motile، lactose −، ‏**H2S +**.","تصنيف **Kaufmann–White**: ‏O و H و **Vi** (كبسولة، S. typhi).","Typhoidal = إنسان بس. Nontyphoidal = حيوان، والدجاج المخزن.","تدخل من **M cells** في **terminal ileum**.","‏S. choleraesuis ← sepsis. ‏Sickle cell ← osteomyelitis."]},
{h:"Cholera",b:["**Comma-shaped**، ‏polar flagellum، ‏alkaline media، ‏noninvasive.","أكثر من 200 نوع، والوباء من **O1 و O139** بس.","الجرعة 10¹⁰، وتنزل إلى 10²–10⁴ إذا قل حامض المعدة.","‏**↑cAMP** ← Cl⁻ يطلع ← لتر بالساعة ← hypokalemia + metabolic acidosis + shock.","سوائل بسرعة، و **doxycycline**."]}],
big:[
{h:"١. متطلبات العدوى وآليات الضرر",b:["بعد البلع لازم الميكروب يكون **in sufficient number** ويقدر **evade the upper GIT defenses**.","ممكن يبقى المرض داخل الـGIT فقط، أو ينتشر لأعضاء ثانية.","**Multiplication** ← local inflammation بسبب superficial microbial infection.","**Toxin production** ← pharmacological action of toxin (cholera and food poisoning).","**Invading the mucosa** ← يوصل للدم أو اللمف، وممكن **perforation of GIT mucosa**."]},
{h:"٢. Enteric bacteria والتصنيف",b:["Gram-negative، ممكن normal flora أو تسبب مرض.","العوائل: **Enterobacteriaceae, Vibrionaceae, Bacteroidaceae, Pseudomonadaceae**.","تتقسم حسب **antigenic properties** و **biochemical tests**.","**Lactose fermentation** (gas + acid): ‏E. coli و Klebsiella.","**H2S production**: ينتج من تحلل urea و gelatin و decarboxylated amino acids."],t:[["Antigen","وين؟","من وش؟"],["O","أبعد جزء من LPS","Polysaccharide chains"],["K","Capsule حول O","Polysaccharide أو protein"],["H","Flagella (motile بس)","Flagellin protein"]]},
{h:"٣. Pathogenesis: ثلاث مستويات",t:[["","No cell invasion","Epithelial invasion","Lymph / blood invasion"],["وش يصير","تلصق وتفرز enterotoxin","تدخل وتفرز cytotoxins","توصل اللمف والدم"],["البراز","Watery, no blood or pus","Blood + pus + leukocytes","Blood + WBCs"],["الجسم","No fever","Fever + abdominal pain","Fever, headache, ↑WBC, mesenteric lymphadenitis, bacteremia, sepsis"]]},
{h:"٤. Diarrhoeal diseases",b:["أكثر نوع شيوعًا من GITI.","من mild self-limiting إلى fatal.","يسبب dehydration، وهو سبب كبير للمرض والوفاة في resource-poor world.","التشخيص بالمختبر فقط لأن الأعراض تتشابه."]},
{h:"٥. E. coli بالتفصيل",b:["Enterobacteriaceae، ‏Gram −، ‏motile، ‏lactose +، وبعضها capsule.","‏normal flora، وتصير ممرضة لما تاخذ **virulence factor**.","الأمراض: diarrhea، UTI، sepsis، neonatal meningitis.","**Pili** (colonization factor) للالتصاق.","**LT و ST** ← chloride and water secretion.","**Shiga-like toxin** ← يوقف 60S.","**Endotoxin** = Lipid A of LPS.","**Siderophores** ← تسرق الحديد من transferrin و lactoferrin.","ETEC: يمنع reabsorption للـ Na⁺ و Cl⁻ ويزيد إفراز Cl⁻ و HCO₃⁻.","HUS = anemia + thrombocytopenia + renal failure.","⚠️ السلايد فيها ملاحظة: كل E. coli المرتبطة بالإسهال اسمها enteropathogenic (EPEC)، وبعدها يذكر EPEC كنوع يصيب الرضع بدون سم. إذا جاك سؤال عن النوع، امسك: infants + no toxin."]},
{h:"٦. Shigella بالتفصيل",b:["Facultative anaerobe، أفضل نمو aerobically، ‏non-spore forming.","أكثر من 40 نوع.","المرض: **shigellosis = bacillary dysentery**، وممكن HUS.","B subunit تمسك microvillus membrane في الـcolon وتدخّل A.","A = active fragment ← inactivation of 60S ← موت الخلية.","العلاج: oral or IV rehydration. المضاد للحالات الشديدة بس مع **susceptibility testing** لأن فيه MDR.","الوقاية: sanitation، sewage disposal، hand hygiene."]},
{h:"٧. Salmonella بالتفصيل",b:["أكثر سبب لـ **food-associated diarrhoea** في دول كثيرة، و **NEVER** normal flora.","الجيني: **S. enterica** (إنسان) و **S. bongori** (حيوان).","أكثر من 2,500 serovar.","تفقد H ← non-motile. تفقد O ← smooth تصير **rough**. ‏Vi تفقد جزئيًا أو كليًا. التغيير ممكن بـ transduction.","Typhoid: sustained fever, abdominal pain, hepatosplenomegaly, rose spots.","Carrier state: ‏S. typhi في gallbladder بعد الشفاء.","Cytokines و prostaglandins ← ↑cAMP ← سوائل ← إسهال.","Invasive: osteomyelitis (sickle cell), meningitis, pneumonia.","المضاد ممنوع في mild gastroenteritis لأنه **prolongs carriage**."]},
{h:"٨. Cholera بالتفصيل",b:["Endemic / epidemic / pandemic، موجودة في أكثر من 50 دولة.","السبب مويه مو نظيفة وصرف سيئ.","Shellfish و seafood من fresh أو brackish water، والإنسان primary reservoir.","Fecal–oral، و person-to-person **unlikely**.","**Choleragen** يشبه LT، لكن جينه في **chromosome** و LT في **plasmid**.","بدون علاج وفيات 40–60%، ومع السوائل أقل من 1%.","مقاومة مسجلة: tetracycline, azithromycin, ciprofloxacin, ceftriaxone. الدواء المختار بالسلايد: **doxycycline**.","التعليم والصرف الصحي = cornerstone of prevention."]}],
links:[
["ecoli","T · H · I · P","**T**raveller · **H**emorrhagic · **I**nvade · **P**ediatric. شف الحرف وجاوب."],
["lt_st","LT و ST","**L**abile = لَيّن، يخرب بالحرارة. **S**table = ستيل، ما يخرب."],
["shigella","شيقيلا مفلسة","لا حركة، لا كبسولة، لا lactose، لا H2S. بس عشرة منها تطيحك."],
["toxin_ab5","A و B","**B** = Bind تمسك الباب. **A** = Active تدخل وتخرب."],
["egg_chicken","سالمونيلا بيضة خايسة","بيض = مصدرها، خايس = H2S +. والمرارة = شقتها المفروشة."],
["salmonella","M cells","**M** = Main door، باب الدخول بنهاية ileum."],
["tap","فاصلة وحنفية","Comma + ذيل واحد. تكسر مقبض الحنفية = cAMP يعلق فوق."],
["vibrio","O1 و O139","واحد، وثلاثة، وتسعة. ‏1-3-9: كل رقم ضرب ثلاثة!"],
["ribosome60","مين يوقف 60S؟","كل شي اسمه **Shig**: ‏**Shig**a و **Shig**a-like. أما LT والكوليرا فـ cAMP."],
["hourglass","20 باليوم و 1 بالساعة","ETEC عشرين **باليوم**. ‏Cholera واحد **بالساعة** (يعني 24 باليوم، أخطر)."],
["kidney","HUS","**H** هيموقلوبين نازل، **U** يوريا طالعة (كلية)، **S** صفائح شحيحة."],
["gallbladder","Typhoid","ورد على البطن (rose spots)، وشقة بالمرارة (carrier)."]],
microbes:[
{id:'ecoli',n:'Escherichia coli',tag:'الطالب المؤدب اللي يصير مجرم',shape:'Gram − rod · motile · lactose +',dis:'Diarrhea, UTI, sepsis, neonatal meningitis',tr:'Ingestion (normal flora + virulence factor)',dx:'Lactose + · acid + gas',rx:'Fluids + electrolytes. No antibiotics. Dialysis for HUS',key:'T·H·I·P'},
{id:'shigella',n:'Shigella',tag:'القصير القوي',shape:'Gram − rod · NON-motile · non-capsulated',dis:'Shigellosis (bacillary dysentery), HUS',tr:'Fecal–oral, water + hands. Humans only. Dose 10–100',dx:'Lactose − · H2S − · shallow ulcers',rx:'Rehydration. Antibiotic if severe + susceptibility test',key:'10 – 100 cells'},
{id:'salmonella',n:'Salmonella',tag:'البيضة الخايسة',shape:'Gram − rod · mostly motile',dis:'Typhoid fever, carrier state, sepsis, gastroenteritis',tr:'Typhi: human feces. Nontyphoidal: uncooked meat, eggs, chicken',dx:'Lactose − · H2S + · O, H, Vi antigens',rx:'Fluids. Antibiotic only if systemic / invasive',key:'M cells + Gallbladder'},
{id:'vibrio',n:'Vibrio cholerae',tag:'الفاصلة المؤذية',shape:'Comma-shaped Gram − rod · ONE polar flagellum',dis:'Cholera',tr:'Fecal–oral, water, shellfish. Dose 10¹⁰',dx:'Alkaline media (high pH) · O1, O139',rx:'Fast fluids. Doxycycline',key:'↑ cAMP · 1 L/hour'}],
compare:[
{h:"المقارنة الذهبية",t:[["","E. coli","Shigella","Salmonella","V. cholerae"],["Motility","✅","❌","✅ أغلبها","✅ polar"],["Lactose","✅","❌","❌","ما ذكرته السلايد"],["H2S","ما ذكرته السلايد","❌","✅","ما ذكرته السلايد"],["Invasion","EIEC فقط","✅ epithelial","✅ M cells","❌"],["Toxin","LT, ST, Shiga-like","Shiga","↑cAMP بالالتهاب","Choleragen"],["Dose","—","10–100","—","10¹⁰"],["المفتاح","T·H·I·P","عشرة تكفي","بيض خايس","الحنفية"]]},
{h:"Cholera toxin ضد LT ضد Shiga",t:[["","Cholera toxin","LT (ETEC)","Shiga / Shiga-like"],["الهدف","G protein → cAMP","زي الكوليرا","60S ribosome"],["الجين","Chromosome","Plasmid","—"],["البراز","Watery","Watery","Bloody"],["التركيب","A + 5B","يشبه الكوليرا","A + 5B"]]},
{h:"مين ياخذ مضاد؟",t:[["المرض","مضاد؟","ليش"],["E. coli diarrhoea","❌","Supportive بس"],["Shigella شديدة","✅","بعد susceptibility test"],["Salmonella خفيفة","❌","Prolongs carriage"],["Salmonella invasive","✅","حسب الحساسية"],["Cholera","✅ مع السوائل","Doxycycline"]]}],
facts:[
{f:"شرطين العدوى",v:[
 {q:"After ingestion, a pathogen can cause GIT infection only if it:",o:["is in sufficient number and evades upper GIT defenses","produces spores and an enterotoxin","reaches the bloodstream through M cells","ferments lactose in the small intestine"],w:"الشرطين بالسلايد: عدد كافي + يهرب من الدفاعات.",x:["","السبورات مو شرط.","هذا يصير مع بعضهم بس.","هذا اختبار تصنيف."]},
 {q:"Two friends eat the same contaminated meal. Only the one taking antacids becomes ill. Which requirement was made easier for the pathogen?",o:["Evading the upper GIT defenses","Producing an endotoxin","Acquiring a plasmid","Fermenting lactose"],w:"حامض المعدة من دفاعات الـupper GIT. لما قل، انفتح الباب.",x:["","ما له علاقة بالحامض.","البلازميد سلاح مو دفاع.","ما له علاقة."]},
 {q:"Why does swallowing a very small number of most enteric bacteria usually cause no disease?",o:["The inoculum is not sufficient to survive the upper GIT defenses","Enteric bacteria are always normal flora","The colon has no epithelial receptors","Their toxins act only in the blood"],w:"أغلبهم يحتاجون عدد كبير. الاستثناء المشهور Shigella بـ10–100.",x:["","مو always.","غلط علميًا.","السموم تشتغل بالأمعاء."]}]},
{f:"شكل البراز يفضح",v:[
 {q:"Watery diarrhoea is typically due to:",o:["enterotoxin production","mucosal invasion","mesenteric lymphadenitis","cytotoxin-induced ulceration"],w:"مويه = سم يلعب بالأملاح بدون تكسير الجدار.",x:["","الغزو يطلع دم.","هذا مع وصول اللمف.","القرح تطلع دم."]},
 {q:"Stool microscopy shows many leukocytes and red cells, and the patient is febrile. The mechanism is most likely:",o:["invasion of epithelial cells with cytotoxin release","adherence with enterotoxin release only","neutralisation of gastric acid","chromosomal toxin raising cAMP"],w:"WBC + دم + حرارة = invasion.",x:["","هذا مويه بدون حرارة.","مو آلية إسهال.","هذي الكوليرا، بدون دم."]},
 {q:"Why does a non-invasive toxin-producing organism NOT usually cause fever?",o:["The mucosa stays intact, so there is little inflammation","The toxin destroys leukocytes","The organism lives in the gallbladder","The toxin blocks the 60S ribosome"],w:"ما دخل الخلية = ما فيه التهاب يذكر = ما فيه حرارة.",x:["","ما ذكر.","هذي S. typhi.","هذا Shiga ومعه حرارة ودم."]}]},
{f:"Dysentery",v:[
 {q:"An inflammatory intestinal disorder with blood and pus in faeces, fever and cramps, usually in the large intestine, is:",o:["Dysentery","Gastroenteritis","Enterocolitis","Diarrhoea"],w:"دم + صديد + الغليظة = Dysentery.",x:["","غثيان وترجيع وإسهال.","الصغيرة والغليظة سوا.","براز سائل بس."]},
 {q:"Which term means inflammation of the mucosa of BOTH small and large intestines?",o:["Enterocolitis","Dysentery","Gastroenteritis","Hemorrhagic colitis"],w:"Entero = صغيرة، colitis = قولون.",x:["","الغليظة غالبًا.","متلازمة أعراض.","هذا من EHEC."]},
 {q:"A patient has nausea, vomiting, diarrhoea and abdominal discomfort but no blood or pus. The best term is:",o:["Gastroenteritis","Dysentery","Enterocolitis","Bacteremia"],w:"clinical syndrome بأربع أعراض وبدون دم.",x:["","يحتاج دم وصديد.","يحتاج التهاب الاثنين.","بكتيريا بالدم."]}]},
{f:"O و K و H",v:[
 {q:"The O antigen is:",o:["the outermost polysaccharide of LPS","flagellin protein","the capsule around the LPS","lipid A"],w:"O = Outermost.",x:["","هذا H.","هذا K.","هذا الـendotoxin."]},
 {q:"A Salmonella strain stops moving on motility agar but keeps its smooth colonies. Which antigen was lost?",o:["H antigen","O antigen","Vi antigen","K antigen"],w:"H بالـflagella. بدونه non-motile. ولو راح O تصير rough.",x:["","تصير rough.","كبسولة.","كبسولة."]},
 {q:"A Salmonella colony changes from smooth to rough. Which antigen was lost?",o:["O antigen","H antigen","Vi antigen","F antigen"],w:"فقد O = smooth ← rough.",x:["","يفقد الحركة.","الكبسولة.","ما ذكر."]}]},
{f:"Lactose و H2S",v:[
 {q:"Which pair ferments lactose?",o:["E. coli and Klebsiella","Shigella and Salmonella","Salmonella and Klebsiella","Shigella and E. coli"],w:"المثالين بالسلايد: E. coli و Klebsiella.",x:["","الاثنين سالبين.","Salmonella سالبة.","Shigella سالبة."]},
 {q:"A Gram-negative rod is lactose-negative and H2S-positive. It is most likely:",o:["Salmonella","Shigella","E. coli","Klebsiella"],w:"بيض خايس = Salmonella.",x:["","H2S سالبة.","lactose موجبة.","lactose موجبة."]},
 {q:"Two lactose-negative rods are isolated. Which finding best separates Shigella from Salmonella?",o:["Shigella is H2S-negative and non-motile","Shigella is Gram-positive","Shigella ferments lactose slowly with gas","Shigella has a polar flagellum"],w:"Shigella: لا H2S ولا حركة.",x:["","Gram −.","لا تخمر.","هذا Vibrio."]}]},
{f:"Virulence factor يحول E. coli",v:[
 {q:"Nonpathogenic E. coli becomes pathogenic when it:",o:["acquires virulence factors","loses its O antigen","enters the gallbladder","stops fermenting lactose"],w:"E. coli + virulence factor = DISEASE.",x:["","يغير شكل المستعمرة.","S. typhi.","ما له علاقة."]},
 {q:"E. coli siderophores help the organism by:",o:["scavenging iron from transferrin and lactoferrin","binding the 60S ribosome","attaching to mucosal cells","raising intracellular cAMP"],w:"Sidero = حديد.",x:["","Shiga-like toxin.","هذا pili.","هذا LT."]},
 {q:"A mutant ETEC cannot colonise the intestine although it still makes LT and ST. Which structure is missing?",o:["Pili","Siderophores","Lipid A","Capsule"],w:"Pili = colonization factor. ما يمسك بالجدار = ما يسوي شي.",x:["","للحديد.","endotoxin.","بعض السلالات بس."]}]},
{f:"ETEC",v:[
 {q:"The cause of traveller's diarrhoea is:",o:["ETEC","EPEC","EIEC","EHEC"],w:"T = Traveller.",x:["","بزران.","زي Shigella.","دم و HUS."]},
 {q:"A tourist passes up to 20 litres/day of rice-water-like stool without blood. The organism's toxins are:",o:["heat-labile and heat-stable toxins","Shiga-like toxin only","choleragen encoded on a plasmid","no toxin at all"],w:"ETEC = LT + ST، و 20 L/day.",x:["","هذا EHEC وفيه دم.","choleragen بالكروموسوم.","هذا EPEC."]},
 {q:"How do the ETEC toxins produce watery stool?",o:["They inhibit Na⁺/Cl⁻ reabsorption and stimulate Cl⁻/HCO₃⁻ secretion","They kill cells by blocking the 60S ribosome","They perforate the mucosa","They reduce prostaglandins"],w:"الأملاح تطلع والمويه تلحقها بالأوزموزية.",x:["","هذا Shiga.","هذا بالغزو العميق.","بالعكس تزيد بالـSalmonella."]}]},
{f:"EHEC و HUS",v:[
 {q:"E. coli O157:H7 is associated with:",o:["Hemolytic uremic syndrome","Rose spots","Traveller's diarrhoea","Osteomyelitis"],w:"H7 ← HUS.",x:["","Typhoid.","ETEC.","Salmonella مع sickle cell."]},
 {q:"A child with bloody diarrhoea then develops anemia, thrombocytopenia and renal failure. Best management statement:",o:["Supportive care; dialysis may be required","Immediate doxycycline","Antibiotics to stop the toxin","No fluids until culture results"],w:"HUS: سوائل، وغسيل كلى إذا احتاج. المضاد مو موصى به.",x:["","هذا للكوليرا.","not recommended.","السوائل أهم شي."]},
 {q:"Why is EHEC diarrhoea bloody while ETEC diarrhoea is watery?",o:["Its verotoxin kills epithelial cells by inhibiting the 60S ribosome","Its LT raises cAMP more strongly","It has no pili","It invades M cells"],w:"خلية ميتة = جدار ينزف.",x:["","LT حق ETEC.","عنده pili.","هذي Salmonella."]}]},
{f:"EIEC",v:[
 {q:"EIEC causes a disease that resembles:",o:["Shigellosis","Cholera","Typhoid fever","Traveller's diarrhoea"],w:"I = Invade، زي Shigella.",x:["","مويه.","حرارة مستمرة.","ETEC."]},
 {q:"EIEC invades epithelial cells because it:",o:["carries a virulence plasmid shared with Shigella","has a chromosomal cholera-like toxin","expresses Vi antigen","needs only alkaline pH"],w:"shared plasmid. نقل الحل.",x:["","هذي الكوليرا.","S. typhi.","Vibrio."]},
 {q:"Stool shows blood and WBCs with fever. The isolate is a motile, lactose-fermenting Gram-negative rod. Most likely:",o:["EIEC","Shigella","ETEC","Salmonella"],w:"lactose + و motile ينفي Shigella و Salmonella، والدم مع WBC ينفي ETEC.",x:["","non-motile و lactose −.","مويه بدون دم.","lactose −."]}]},
{f:"EPEC",v:[
 {q:"Which E. coli affects infants and produces no toxin?",o:["EPEC","ETEC","EHEC","EIEC"],w:"P = Pediatric، بس يلصق.",x:["","LT و ST.","Shiga-like.","Shigella toxin."]},
 {q:"An infant has diarrhoea. The E. coli isolated adheres to small-intestinal mucosa and toxin tests are negative. It is:",o:["EPEC","EHEC","ETEC","EIEC"],w:"رضيع + adheres + no toxin.",x:["","سمه موجب.","سمه موجب.","يغزو."]},
 {q:"What best explains how EPEC differs from ETEC?",o:["EPEC only adheres, ETEC adheres and secretes toxins","EPEC invades, ETEC adheres","EPEC causes HUS, ETEC does not","EPEC affects travellers, ETEC infants"],w:"الاثنين يمسكون، بس ETEC يرمي سم.",x:["","EPEC ما يغزو.","HUS من EHEC.","بالعكس."]}]},
{f:"جرعة Shigella",v:[
 {q:"The infectious dose of Shigella is about:",o:["10–100 cells","10²–10⁴ cells","10⁶ cells","10¹⁰ cells"],w:"عشرة تكفي.",x:["","هذي الكوليرا مع حموضة قليلة.","مو مذكورة.","الكوليرا بالسليم."]},
 {q:"An outbreak spreads quickly in a nursery just by hand contact. Which feature explains it best?",o:["A very low infectious dose","A polar flagellum","Growth in alkaline media","Carriage in chickens"],w:"قليل يكفي = اليدين تنقلها.",x:["","Vibrio.","Vibrio.","Salmonella."]},
 {q:"Which prevention step most directly breaks Shigella transmission?",o:["Hand hygiene and sanitation","Cooking eggs well","Avoiding shellfish","Vaccinating chickens"],w:"Human only + fecal–oral + جرعة قليلة = اغسل يدينك.",x:["","Salmonella.","Vibrio.","Salmonella."]}]},
{f:"صفات Shigella",v:[
 {q:"Shigella is:",o:["non-motile, non-capsulated, lactose-negative, H2S-negative","motile, lactose-positive, H2S-negative","non-motile, lactose-negative, H2S-positive","motile, capsulated, H2S-positive"],w:"المفلسة: ولا شي عندها.",x:["","قريب من E. coli.","H2S موجب غلط.","قريب من Salmonella."]},
 {q:"Which organism grows only in the human host?",o:["Shigella","S. enteritidis","Vibrio cholerae in shellfish","S. bongori"],w:"السلايد: only grow in human host.",x:["","بالحيوان.","seafood ممكن يحملها.","حيوان."]},
 {q:"Which is NOT a pathogenic Shigella species?",o:["S. bongori","S. sonnei","S. boydii","S. flexneri"],w:"bongori هذي Salmonella حق الحيوان. لا يغرك حرف S.",x:["","Shigella.","Shigella.","Shigella."]}]},
{f:"Shiga toxin",v:[
 {q:"The A subunit of Shiga toxin:",o:["inactivates the 60S ribosome","binds the microvillus membrane","activates adenylate cyclase","scavenges iron"],w:"A = Active.",x:["","هذا B.","الكوليرا.","siderophore."]},
 {q:"An antibody blocks only the B subunits of Shiga toxin. The expected result is:",o:["fragment A cannot enter the cell","60S ribosomes are still inactivated","cAMP rises","the bacterium loses motility"],w:"B تدخّل A. بدونها السم برا.",x:["","ما وصلت A.","مو سم cAMP.","أصلًا non-motile."]},
 {q:"Which pair of toxins shares the same intracellular target?",o:["Shiga toxin and Shiga-like (vero) toxin","Shiga toxin and choleragen","LT and verotoxin","Choleragen and verotoxin"],w:"الاثنين 60S. و LT مع choleragen على cAMP.",x:["","cAMP.","LT على cAMP.","choleragen على cAMP."]}]},
{f:"Shigellosis سريريًا",v:[
 {q:"In shigellosis the stool is typically:",o:["watery at first, then bloody with pus and mucus","rice-water throughout","bloody at first, then rice-water","normal with constipation"],w:"مويه ثم دم وصديد ومخاط.",x:["","كوليرا.","معكوس.","لا."]},
 {q:"Colonoscopy in shigellosis shows:",o:["shallow ulcers where cells sloughed off","deep perforating ulcers in the ileum","intact mucosa","rose spots"],w:"shallow ulcers بالقولون.",x:["","مو مذكور.","هذا مع السموم بس.","بالجلد مع التيفوئيد."]},
 {q:"A patient has severe shigellosis. Before choosing an antibiotic you should:",o:["perform susceptibility testing because of MDR","give doxycycline without testing","wait because antibiotics are never used","check the gallbladder"],w:"severe بس + susceptibility.",x:["","الكوليرا.","never غلط، تستخدم بالشديدة.","S. typhi."]}]},
{f:"تصنيف Salmonella",v:[
 {q:"The Kaufmann–White scheme uses which antigens?",o:["O, H and Vi","O, K and F","A, B and C","LT, ST and O"],w:"O و H و Vi.",x:["","F مو معها.","لا.","هذي سموم."]},
 {q:"The Vi antigen of S. typhi is:",o:["a surface capsular antigen","a flagellar antigen","part of lipid A","an enterotoxin"],w:"Vi = كبسولة.",x:["","H.","endotoxin.","لا."]},
 {q:"Which species is mainly an ANIMAL pathogen by genetic classification?",o:["S. bongori","S. enterica","S. typhi","S. paratyphi"],w:"bongori = حيوان. enterica = إنسان.",x:["","إنسان.","إنسان.","إنسان."]}]},
{f:"انتقال Salmonella",v:[
 {q:"The major reservoir of nontyphoidal Salmonella is:",o:["Chickens","Humans only","Shellfish","Mosquitoes"],w:"الدجاج.",x:["","هذي typhi.","Vibrio.","لا."]},
 {q:"Which strain is restricted to humans?",o:["S. paratyphi","S. typhimurium","S. enteritidis","S. choleraesuis"],w:"typhi و paratyphi بالإنسان بس. لا يخدعك اسم typhimurium!",x:["","nontyphoidal رغم الاسم.","nontyphoidal.","nontyphoidal."]},
 {q:"Finding Salmonella in a healthy person's stool means:",o:["abnormal colonisation, since it is never normal flora","normal flora","contamination by Klebsiella","past cholera"],w:"NEVER normal flora، مثل Shigella.",x:["","لا.","لا.","لا."]}]},
{f:"دخول Salmonella",v:[
 {q:"Salmonella invades the mucosa through:",o:["M cells in the terminal ileum","microvilli of the colon","parietal cells of the stomach","gallbladder epithelium"],w:"M = Main door.",x:["","Shiga B تمسك هنا.","المعدة.","سكن بعدين."]},
 {q:"How does Salmonella raise fluid secretion?",o:["Cytokines and prostaglandins increase cAMP","A plasmid toxin blocks the 60S ribosome","It adheres without inflammation","It hydrolyses gastric acid"],w:"التهاب ← prostaglandins ← cAMP.",x:["","Shiga.","لا، فيه التهاب.","يقاوم الحامض."]},
 {q:"A child with sickle cell disease has Salmonella in the blood. Which complication is classic?",o:["Osteomyelitis","HUS","Hemorrhagic colitis","Cardiac failure from hypokalemia"],w:"sickle cell + Salmonella = عظم.",x:["","EHEC / Shigella.","EHEC.","كوليرا."]}]},
{f:"Typhoid و carrier",v:[
 {q:"Rose spots, hepatosplenomegaly and sustained fever indicate:",o:["Typhoid fever","Shigellosis","Cholera","HUS"],w:"ورد + كبد وطحال + حرارة مستمرة.",x:["","دم وصديد.","بدون حرارة.","كلية وصفائح."]},
 {q:"A recovered patient still sheds S. typhi. The organism persists in the:",o:["Gallbladder","Terminal ileum","Bone","Kidney"],w:"الشقة المفروشة.",x:["","باب الدخول.","osteomyelitis.","لا."]},
 {q:"Sepsis due to Salmonella is usually caused by:",o:["S. choleraesuis","S. typhi","S. enteritidis","S. bongori"],w:"choleraesuis ← sepsis. مو كوليرا!",x:["","typhoid.","gastroenteritis.","حيوان."]}]},
{f:"متى المضاد لـ Salmonella",v:[
 {q:"Antibiotics are not recommended in mild Salmonella gastroenteritis because they:",o:["can prolong carriage","cause HUS","raise gastric pH","destroy M cells"],w:"prolong carriage.",x:["","هذا مع EHEC ومو مذكور كذا.","لا.","لا."]},
 {q:"Which Salmonella patient should receive antibiotics?",o:["One with bacteremia","One with mild gastroenteritis","A healthy contact","One with 2 loose stools and no fever"],w:"systemic / invasive بس.",x:["","سوائل.","لا.","لا."]},
 {q:"The first step for almost every diarrhoeal infection in this lecture is:",o:["fluid and electrolyte replacement","broad-spectrum antibiotics","dialysis","colonoscopy"],w:"السوائل أول، دايم.",x:["","لا.","HUS بس.","لا."]}]},
{f:"شكل Vibrio",v:[
 {q:"Vibrio cholerae is a:",o:["comma-shaped Gram-negative rod with a polar flagellum","non-motile Gram-negative rod","Gram-positive spiral","Gram-negative coccus with pili"],w:"فاصلة بذيل واحد.",x:["","Shigella.","لا.","لا."]},
 {q:"To isolate V. cholerae, the medium should be:",o:["alkaline (high pH)","acidic (low pH)","rich in lactose only","free of salt and water"],w:"يحب القلوي ويكره الحامض.",x:["","يموت.","لا.","لا."]},
 {q:"Which V. cholerae serogroups cause epidemic cholera?",o:["O1 and O139","O157 and H7","O and Vi","all of the more than 200 serogroups"],w:"1 و 139 بس.",x:["","EHEC.","Salmonella.","لا، اثنين بس."]}]},
{f:"جرعة الكوليرا",v:[
 {q:"In healthy people the infectious dose of V. cholerae is about:",o:["10¹⁰","10–100","10³","10⁵"],w:"عدد خرافي لأن الحامض يذبحه.",x:["","Shigella.","لا.","لا."]},
 {q:"Why does a patient on acid-suppressing drugs get cholera from a smaller inoculum (10²–10⁴)?",o:["Raised gastric pH lets more bacteria survive","The drug provides chloride","The drug activates adenylate cyclase","The drug removes M cells"],w:"حامض أقل = ينجون أكثر.",x:["","لا.","هذا السم.","Salmonella."]},
 {q:"Ranking the infectious dose from lowest to highest:",o:["Shigella < V. cholerae with raised gastric pH < V. cholerae in healthy people","V. cholerae < Shigella < both equal","Healthy cholera < raised pH < Shigella","All are equal"],w:"10–100 ثم 10²–10⁴ ثم 10¹⁰.",x:["","معكوس.","معكوس.","لا."]}]},
{f:"Choleragen",v:[
 {q:"Cholera toxin increases intracellular:",o:["cAMP","cGMP by the 60S subunit","iron","H2S"],w:"G protein ← adenylate cyclase ← cAMP.",x:["","60S حق Shiga.","لا.","لا."]},
 {q:"The key difference between choleragen and E. coli LT is that choleragen is:",o:["encoded on the chromosome","encoded on a plasmid","not made of A and B subunits","active on ribosomes"],w:"Cholera = Chromosome. ‏LT = بلازميد.",x:["","هذا LT.","A + 5B.","لا."]},
 {q:"Put the steps in order after the A subunit enters the cell:",o:["G protein → adenylate cyclase → cAMP → Cl⁻ secretion → water loss","cAMP → G protein → Cl⁻ → adenylate cyclase","Adenylate cyclase → 60S → water loss","Cl⁻ secretion → cAMP → G protein → water loss"],w:"جي ← أدينيليت ← سايكلك ← كلور ← مويه.",x:["","مخربط.","60S مو هنا.","معكوس."]}]},
{f:"الكوليرا سريريًا",v:[
 {q:"Fluid loss in cholera may reach:",o:["1 L/hour","1 L/day","20 L/hour","100 mL/hour"],w:"لتر بالساعة. و 20 باليوم حق ETEC.",x:["","قليل.","لا.","قليل."]},
 {q:"A patient with rice-water stool develops arrhythmia, then shock. The metabolic picture is:",o:["hypokalemia with metabolic acidosis","hyperkalemia with alkalosis","hypercalcemia","thrombocytopenia with uremia"],w:"يفقد K⁺ و HCO₃⁻ مع المويه.",x:["","معكوس.","لا.","HUS."]},
 {q:"Which single intervention lowers cholera mortality from 40–60% to below 1%?",o:["Rapid fluid and electrolyte replacement","Doxycycline alone","Dialysis","Hand washing after onset"],w:"السوائل هي اللي تنقذ. الدوكسي مساعد.",x:["","مختار بس مو المنقذ.","HUS.","وقاية."]}]},
{f:"الكوليرا ما تغزو",v:[
 {q:"V. cholerae is described as:",o:["noninvasive, acting locally in the GIT","invasive through M cells","invasive by a shared plasmid","a bloodstream pathogen"],w:"does not reach the bloodstream.",x:["","Salmonella.","EIEC.","لا."]},
 {q:"The drug of choice for cholera in the lecture is:",o:["Doxycycline","Ceftriaxone","Ciprofloxacin","Azithromycin"],w:"Doxycycline. الباقين ذكر لهم resistance.",x:["","مقاومة.","مقاومة.","مقاومة."]},
 {q:"Blood culture from a cholera patient in shock is negative. Best explanation:",o:["The organism stays in the intestine and shock is due to fluid loss","The organism hides in the gallbladder","The blood was taken too late for Shiga toxin","The strain is lactose-positive"],w:"hypovolemic shock مو septic.",x:["","S. typhi.","لا.","لا."]}]}],
cases:[
{t:"سائح رجع من السفر",s:"A 24-year-old pharmacist returns from a trip abroad with sudden profuse watery stool, no fever, no blood. Stool culture: motile, lactose-fermenting Gram-negative rod.",qs:[["Most likely pathotype?",["ETEC","EHEC","EIEC","Shigella"],"Traveller + watery + lactose +."],["The toxins responsible?",["LT and ST","Verotoxin","Shiga toxin","Choleragen"],"LT + ST."],["Best treatment?",["Fluids and electrolytes only","Ceftriaxone","Doxycycline","Dialysis"],"Antibiotics not recommended."]]},
{t:"طفل والهمبرقر",s:"A 5-year-old ate undercooked burger. He has bloody diarrhoea and severe cramps. Five days later he is pale, with low platelets and little urine.",qs:[["The organism?",["E. coli O157:H7","S. typhi","ETEC","V. cholerae"],"EHEC."],["The complication?",["HUS","Typhoid fever","Osteomyelitis","Hypovolemic shock by cAMP"],"Anemia + thrombocytopenia + renal failure."],["The toxin target?",["60S ribosome","Adenylate cyclase","Transferrin","G protein"],"Shiga-like toxin."]]},
{t:"حضانة كاملة تمرض",s:"Eight children in one nursery develop fever and cramps, then stool with blood, pus and mucus. The isolate is non-motile, lactose-negative and H2S-negative.",qs:[["The organism?",["Shigella","Salmonella","EIEC","EPEC"],"Non-motile + سالبين."],["Why did it spread so easily?",["Infectious dose of 10–100 cells","Airborne spread","Chicken reservoir","Antacid use"],"جرعة قليلة جدًا."],["When are antibiotics used?",["Severe cases, after susceptibility testing","Always","Never","Only in carriers"],"MDR."]]},
{t:"طباخ بصحة ممتازة",s:"Several customers of one restaurant develop sustained fever, abdominal pain, big liver and spleen, and pink spots on the trunk. The cook is well but had a similar illness last year.",qs:[["The disease?",["Typhoid fever","Shigellosis","Cholera","HUS"],"Rose spots."],["Where does the organism live in the cook?",["Gallbladder","Colon ulcers","Bone marrow","Kidney"],"Carrier state."],["Which antigen is the capsule of this organism?",["Vi","H","O","K1"],"Vi في S. typhi."]]},
{t:"نازح بمخيم",s:"In a crowded camp with unsafe water, a man passes about 1 L of pale, watery stool every hour. He has sunken eyes, weak pulse, no fever.",qs:[["The organism's shape?",["Comma-shaped Gram-negative rod","Gram-negative cocci","Non-motile straight rod","Gram-positive rod"],"Vibrio cholerae."],["The second messenger raised?",["cAMP","cGMP","Calcium","IP3"],"Adenylate cyclase."],["The first thing to do?",["Rapid rehydration","Blood culture then wait","Colonoscopy","Dialysis"],"يموت من الجفاف مو من البكتيريا."]]}]
};
