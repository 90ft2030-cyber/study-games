// Lecture 9: GITI 2. Every fact comes from the marked slides. In every question option 0 is the right one (shuffled when shown).
export default {
id:'9', title:'GITI 2', ar:'التهابات الجهاز الهضمي ٢', color:'#c9704a', theme:'liver',
scope:'كلها معك، ما عدا صفحة **HBV serology** وصفحة **علاج HBV**، وأعمار وجرعات التطعيم. الدكتور شطبها.',
objectives:[
["وش الفرق بين Rotavirus و Norovirus؟","**Rota** = بزران أقل من سنتين، ‏dsRNA، وله تطعيم. **Noro** = كبار ومدارس وسفن، ‏ssRNA، ويكفيه **≤18** فيروس."],
["متى يجيك C. difficile؟","بعد مضاد واسع يذبح الـnormal flora. ‏**Toxin A** إسهال، و **Toxin B** يذبح خلايا القولون."],
["وش الفرق بين Food poisoning و Food infection؟","Poisoning = **سم جاهز**، 1–6 ساعات. Infection = **بكتيريا حية**، 12–48 ساعة."],
["كيف يشل Botulinum؟","يوقف خروج **acetylcholine** ← **flaccid paralysis**. والعسل للرضيع."],
["كيف تعيش H. pylori بالحامض؟","**Urease** يعادل الحامض، وبعدها flagella ثم outer membrane protein تلصق."],
["وش علاج H. pylori؟","**Quadruple** = PPI + bismuth + مضادين. **Triple** = PPI + مضادين. **Concomitant** = PPI + ثلاث مضادات. لين 14 يوم."],
["وش يفرق فيروسات الكبد؟","**A** بالفم. **B** هو الـ**DNA** الوحيد. **C** يصير مزمن 75–85% وما له تطعيم. **D** ما يقدر بدون B."]],
zubda:[
["👶","Rota = رضيع","‏**dsRNA** naked، ‏**Reoviridae**. يكسر enterocytes ← villous atrophy. بدون دم."],
["🚢","Noro = سفينة","‏**ssRNA**، ‏**Caliciviridae**، يمسك **HBGAs**، ويكفيه **≤18** فيروس."],
["💊","المضاد فتح الباب","**C. difficile**: ‏pseudomembranous colitis. العلاج oral **vancomycin** أو **fidaxomicin**."],
["⏱️","سم جاهز = بسرعة","تسمم: **1–6 ساعات**. عدوى أكل: **12–48 ساعة**."],
["🤮","S. aureus","سمه **heat stable**، والترجيع خلال **3–6 ساعات**."],
["🍚","B. cereus والرز","Emetic = **cereulide** ثابت بالحرارة + رز معاد تسخينه. Diarrheal = سم **heat-labile** + لحم وخضار."],
["🍯","Botulism = رخو","يوقف **acetylcholine**. رضيع + **عسل**. علب منفوخة؟ ارمها."],
["🌀","H. pylori = Urease","سبب **90%** من القرح اللي مو من الأدوية. **CagA** و **VacA**."],
["🅰️","HAV = أكل","‏+ssRNA naked، ‏fecal–oral، ‏**HAV IgM**."],
["🧬","HBV = DNA الوحيد","‏ds circular DNA، ‏enveloped، والفيروس الكامل اسمه **Dane particle**."],
["🧟","HDV = طفيلي على B","ياخذ غلاف **HBsAg**. تطعيم B يحميك من D."],
["©️","HCV = Chronic","**75–85%** يصير مزمن. ما له تطعيم، بس **DAAs** تشفي أكثر من **95%**."]],
summary:[
{h:"فيروسات الإسهال",t:[["","Rotavirus","Norovirus"],["Family","Reoviridae","Caliciviridae"],["Genome","dsRNA naked","ssRNA naked, cup-like"],["العمر","Infants < 2 years","Older children + adults"],["Incubation","1–2 days","12–72 hours"],["الآلية","يكسر enterocytes ← villous atrophy","يمسك HBGAs ويخرب الامتصاص"],["Prevention","RotaTeq, Rotarix (oral)","ما فيه بالسلايد"]],b:["الاثنين fecal–oral، بدون دم وبدون غزو، والعلاج **supportive**."]},
{h:"C. difficile",b:["Gram + rod، ‏anaerobic، ‏spore-forming.","السبب: مضاد واسع زي **clindamycin, cephalosporins, fluoroquinolones**.","**Toxin A** ← diarrhea. ‏**Toxin B** ← cytotoxic to colonic cells.","العلاج: oral vancomycin أو fidaxomicin. البديل metronidazole."]},
{h:"تسمم ضد عدوى",t:[["","Food poisoning","Food infection"],["السبب","Preformed toxin","Viable microorganism"],["متى","1–6 h","12–48 h"],["مثال","S. aureus, C. botulinum","Salmonella"],["الطبخ","يذبح البكتيريا مو السم","يذبحها ويمنع المرض"]]},
{h:"بكتيريا التسمم",b:["**S. aureus**: ‏heat-stable enterotoxins، ترجيع 3–6 h.","**B. cereus**: ‏emetic (رز + cereulide) و diarrheal (لحم وخضار).","**C. botulinum**: ‏BoNT يوقف ACh ← flaccid paralysis.","**C. perfringens**: ‏gas gangrene وإسهال بـ enterotoxin."]},
{h:"H. pylori",b:["Spiral Gram −، ‏motile، ‏**urease +**.","Chronic gastritis، ‏duodenal و gastric ulcers، ويزيد خطر **gastric cancer**.","**CagA** يغير شكل الخلية (سرطان). **VacA** يسوي فقاعات ويذبح الخلية.","التشخيص: ‏urea breath test، ‏stool antigen، ‏biopsy."]},
{h:"Hepatitis",t:[["","Genome","Envelope","الانتقال","مزمن؟","تطعيم"],["HAV","+ssRNA","❌","Fecal–oral","❌","✅ inactivated"],["HBV","ds circular DNA","✅","Blood, sexual, vertical","✅","✅ recombinant HBsAg"],["HCV","+ssRNA","✅","Parenteral","✅ 75–85%","❌"],["HDV","RNA helical","من HBV","Parenteral","✅ مع B","تطعيم B"]]}],
big:[
{h:"١. Rotavirus بالتفصيل",b:["‏dsRNA naked icosahedral، ‏family **Reoviridae**.","ثمان أنواع (A–H) حسب antigenic epitope و **VP6** sequence.","حضانة 1–2 يوم. يتكاثر داخل enterocytes ويدمرها ← **villous atrophy** و flattened mucosa.","يقل امتصاص المويه والملح والglucose ← يزيد osmotic load ← إسهال.","يطلع بالبراز 10¹⁰–10¹¹ particle لكل غرام.","الأعراض: vomiting, diarrhoea, fever, abdominal pain.","**RotaTeq** = human-bovine reassortment. **Rotarix** = live attenuated. الاثنين oral.","⚠️ السلايد كاتبة secretory (osmotic) diarrhoea. الآلية المشروحة osmotic، فإذا جاك الخيارين اقرأ السؤال زين."]},
{h:"٢. Norovirus بالتفصيل",b:["اسمه القديم **Norwalk-like viruses**. ‏ssRNA naked، شكله cup-like.","أكثر سبب للإسهال بالعالم، تقريبًا **20%** من الحالات.","تفشي بالمدارس والمستشفيات والسفن ودور الرعاية. Nosocomial لأنه ثابت بالبيئة.","حضانة 12–72 ساعة، ويكفيه ≤18 viral particles.","المناعة **short-lived**، ويرجع لك بسبب genetic variability.","يتعافى خلال 24–48 ساعة غالبًا. سوائل، و antiemetics للترجيع القوي، وما فيه antiviral."]},
{h:"٣. C. difficile بالتفصيل",b:["مو من بلع ميكروب، بل من **microbiome disturbance** بعد المضاد.","ممكن يكون normal flora عند بعض الناس.","ينتقل بالـ**spores** (تتحمل heat, acid, disinfectants) وبيدين العاملين بالمستشفى.","السبورات تفتح بالقولون وتصير vegetative وتطلع السموم.","المرض: **pseudomembranous colitis**."]},
{h:"٤. Food poisoning بالتفصيل",b:["الأربع: S. aureus, B. cereus, C. botulinum, C. perfringens.","**S. aureus**: ‏50% من السلالات تطلع enterotoxins، وأكثر من 20 نوع. تتحمل الحرارة وإنزيمات المعدة.","**B. cereus**: ‏Gram + ، ‏motile، ‏spore-forming، ‏non-encapsulated، وغالبًا penicillin resistant (عكس B. anthracis).","التبريد يمنع نموه وسمه، بس **ما يذبح السبورات**.","المضاد ما يفيد لأن السبب سم. الوقاية: طبخ زين، تبريد سريع، تسخين كافي."],t:[["B. cereus","Diarrheal","Emetic"],["السم","Heat-labile enterotoxin","Heat-stable cereulide"],["الحضانة","أطول","قصيرة (سم جاهز)"],["الأكل","Meat, vegetables, sauces","Reheated / fried rice"],["العرض","Cramps + watery diarrhea","Severe vomiting"]]},
{h:"٥. Botulism بالتفصيل",b:["Rod anaerobic، ‏motile، ‏spore-forming (أفضل سبورات في sugar-free medium).","السبورات تموت: 180°C حرارة جافة 5–15 دقيقة، أو غلي 5 ساعات.","**BoNT** = polypeptide protease، من الأمعاء للدم ثم **peripheral nerve synapses**. ما يعدي الـBBB.","**Adult**: ‏diplopia, dysphagia، غثيان وترجيع، ثم ضعف عضلات ← respiratory failure.","**Infant**: عسل ← السبورات تسكن الأمعاء ← constipation أول، ثم صعوبة بلع وضعف.","**Wound botulism**: السلايد كاتبة Not related to our topic.","العلاج: **trivalent antitoxin** للسم الحر، و supportive (ventilation, nasogastric). المضاد للعدوى الثانوية بس."]},
{h:"٦. H. pylori بالتفصيل",b:["الرحلة: urease ← flagella بالمخاط ← outer membrane protein تلصق.","**لا تغزو** المخاطية، بس ترمي: mucinase, phospholipase, neutrophil-activating protein A, HSP60, CagA, VacA.","**BabA** يلصق. **SabA** يمسك sialyl Lewis X وينشط neutrophils، وممكن يكسر DNA.","**CagA**: ‏epithelial تصير mesenchymal ← سرطان.","**VacA**: ‏vacuoles و pores، ويضرب mitochondria ← موت الخلية.","البداية زي food poisoning وتستمر 1–2 أسبوع، ثم تسكن سنين."],t:[["العلاج","PPI","Bismuth","المضادات"],["Quadruple","✅","✅","Metronidazole + Amoxicillin"],["Triple","✅","❌","Clarithromycin + (Amoxicillin أو Metronidazole)"],["Concomitant","✅","❌","Clarithromycin + Amoxicillin + Metronidazole"]]},
{h:"٧. Hepatitis عمومًا و HAV",b:["Acute: أعراض زي الفلو ثم **jaundice** بعد 1–2 أسبوع بسبب bilirubin، و **ALT و AST** ترتفع.","Chronic: ‏**HBV و HCV و HDV** (اللي بالدم).","HAV: ‏+ssRNA naked، يتحمل الحرارة وحامض المعدة لأنه بدون envelope.","GIT ← دم ← hepatocyte ← bile ← براز. أغلبه asymptomatic.","Detection: ‏**HAV IgM**. العلاج supportive. الوقاية **inactivated vaccine**."]},
{h:"٨. HBV بالتفصيل",b:["‏ds **circular DNA**، ‏enveloped icosahedral، ‏42 nm.","بكل سوائل الجسم. الكامل = **Dane particle**، وعليه HBsAg و HBcAg و HBeAg.","الانتقال: دم، جنسي، ومن الأم للطفل.","ضرر الكبد من **cytotoxic T-cell** مو من الفيروس نفسه. و **immune complex** ← arthritis وجلد وكلى.","اللي مناعته ضعيفة يصير **asymptomatic carrier** لأن ما فيه هجوم.","**Fulminant** = تدمير سريع. المضاعفات: hepatocellular carcinoma (‏DNA يدخل بـDNA الخلية) و cirrhosis.","❌ مو معك: تفاصيل serology والعلاج."]},
{h:"٩. HDV و HCV بالتفصيل",b:["**HDV**: ‏RNA helical، ياخذ غلاف HBV. **Co-infection** مع B بنفس الوقت. **Superinfection** على مريض B مزمن ← fulminant و cirrhosis ووفيات أكثر.","ليش الوقاية من B تمنع D؟ لأن D ما يعدي بدون **HBsAg**.","**HCV**: ‏family **Flaviviridae**، ‏enveloped +ssRNA، اسمه القديم non-A, non-B.","**ما يدخل** بـDNA الخلية، عشان كذا ينشفى. ‏DAAs أكثر من 95%.","حضانة 2–12 أسبوع، غالبًا asymptomatic. مزمن 75–85%، و cirrhosis ‏10–15% خلال أول 20 سنة.","الجنسي ومن الأم للطفل **uncommon** (عكس HBV). **No vaccine**."]}],
links:[
["rotavirus","Rota = عجلة عربية","Rota يعني عجلة. عربية بزر = **أقل من سنتين**."],
["norovirus","Noro = No room","سفينة مليانة، ما فيه مكان. **18** واحد يكفون يمرضونها."],
["cdiff","Difficile = صعب","صعب لأن المضاد ذبح الجيران الطيبين وخلاه لحاله. **A** = Diarrhea، ‏**B** = Burns الخلايا."],
["saureus","Staph = Speedy","S و S: أسرع واحد، 3 إلى 6 ساعات وترجع."],
["bcereus","B. cereus = Be serious برز","رز بايت = ترجيع. ‏cereu**lide** ثابت، ما ينفع التسخين."],
["botulinum","Bot = بوت مطفي","سحب **ACh** من البطارية، فالجسم رخو. والعسل ممنوع للرضيع."],
["hpylori","H. pylori لابسة مظلة","المظلة = **urease**، تحت مطر الحامض. ‏**C**agA = **C**ancer، ‏**V**acA = **V**acuole."],
["hav","A = Ate","أكلت شي ملوث. حاد بس، وما يزمن."],
["hbv","B = Blood + DNA","الوحيد DNA. ‏**B** = Blood, Body fluids, Birth."],
["hcv","C = Chronic, Cirrhosis, Curable","وفيه C زيادة: **C**ancer. بس ما فيه vaccine."],
["hdv","D = Defective","لص يسرق جاكيت B (‏HBsAg). ما فيه B؟ يجلس بالبيت."],
["pill_doxy","3 وصفات H. pylori","**Quad** = فيها bismuth. **Tri** = مضادين. **Con** = كلهم سوا، ثلاث مضادات."]],
microbes:[
{id:'rotavirus',n:'Rotavirus',tag:'عجلة البزران',shape:'dsRNA naked icosahedral · Reoviridae',dis:'Watery diarrhoea in infants < 2 years',tr:'Fecal–oral',dx:'8 species A–H by VP6',rx:'Supportive. RotaTeq / Rotarix (oral)',key:'Villous atrophy'},
{id:'norovirus',n:'Norovirus',tag:'راكب السفينة',shape:'ssRNA naked, cup-like · Caliciviridae',dis:'Gastroenteritis outbreaks',tr:'Fecal–oral. Dose ≤18 particles',dx:'Binds HBGAs',rx:'Rehydration ± antiemetics. No antiviral',key:'Ships + schools'},
{id:'cdiff',n:'Clostridium difficile',tag:'اللي استغل غياب الجيران',shape:'Gram + rod · anaerobic · spores',dis:'Antibiotic-associated pseudomembranous colitis',tr:'Flora disturbance, spores in hospitals',dx:'Toxin A + Toxin B',rx:'Oral vancomycin or fidaxomicin. Alt: metronidazole',key:'After antibiotics'},
{id:'saureus',n:'Staphylococcus aureus',tag:'السريع',shape:'Heat-stable enterotoxins (>20)',dis:'Food poisoning, vomiting in 3–6 h',tr:'Preformed toxin in food',dx:'Short onset',rx:'Supportive',key:'3 – 6 hours'},
{id:'bcereus',n:'Bacillus cereus',tag:'صاحب الرز البايت',shape:'Gram + rod · motile · spores · non-encapsulated',dis:'Emetic and diarrheal food poisoning',tr:'Rice (emetic), meat + vegetables (diarrheal)',dx:'Cereulide / heat-labile enterotoxin',rx:'Fluids. Antibiotics not useful',key:'Reheated rice'},
{id:'botulinum',n:'Clostridium botulinum',tag:'مطفي العضلات',shape:'Rod · anaerobic · spores · motile',dis:'Botulism (flaccid paralysis)',tr:'Cans, vegetables, meat, fish. Honey in infants',dx:'Diplopia, dysphagia, respiratory failure',rx:'Trivalent antitoxin + ventilation',key:'Blocks ACh'},
{id:'perfringens',n:'Clostridium perfringens',tag:'أبو الغاز',shape:'Spore-forming',dis:'Gas gangrene, diarrheal illness',tr:'Food containing spores',dx:'Enterotoxin',rx:'—',key:'Gas gangrene'},
{id:'hpylori',n:'Helicobacter pylori',tag:'السباح بالحامض',shape:'Spiral Gram − rod · motile · urease +',dis:'Chronic gastritis, duodenal + gastric ulcers, cancer risk',tr:'Colonizes gastric mucosa',dx:'Urea breath test, stool antigen, biopsy',rx:'Quadruple / Triple / Concomitant, up to 14 days',key:'Urease'},
{id:'hav',n:'Hepatitis A virus',tag:'أكلة وعدت',shape:'+ssRNA naked icosahedral',dis:'Acute hepatitis, mostly asymptomatic',tr:'Fecal–oral',dx:'HAV IgM',rx:'Supportive. Inactivated vaccine',key:'A = Ate'},
{id:'hbv',n:'Hepatitis B virus',tag:'الـDNA الوحيد',shape:'ds circular DNA · enveloped · 42 nm (Dane particle)',dis:'Acute, fulminant, chronic; HCC, cirrhosis',tr:'Blood, sexual, mother to child',dx:'HBsAg, HBcAg, HBeAg on the virion',rx:'Prevention: recombinant HBsAg vaccine, donor screening',key:'T-cells injure the liver'},
{id:'hcv',n:'Hepatitis C virus',tag:'المزمن اللي ينشفى',shape:'Enveloped +ssRNA · Flaviviridae',dis:'Chronic 75–85%, cirrhosis, HCC',tr:'Parenteral',dx:'Formerly non-A, non-B',rx:'DAAs cure >95%. No vaccine',key:'C = Chronic'},
{id:'hdv',n:'Hepatitis D virus',tag:'سارق الجاكيت',shape:'RNA · helical · HBV envelope',dis:'Co-infection / superinfection with HBV',tr:'Parenteral',dx:'Needs HBsAg',rx:'None. Prevent HBV',key:'No B, no D'}],
compare:[
{h:"Rota ضد Noro",t:[["","Rotavirus","Norovirus"],["Genome","dsRNA","ssRNA"],["العمر","< 2 years","Older children + adults"],["الآلية","Destroys enterocytes","Binds HBGAs"],["Vaccine","✅","❌"],["دم؟","❌","❌"]]},
{h:"مين اللي سمم الأكل؟",t:[["الدليل","المسبب"],["ترجيع بعد 3–6 h","S. aureus"],["رز معاد تسخينه + ترجيع","B. cereus (emetic)"],["لحم وخضار + cramps","B. cereus (diarrheal)"],["عسل / علب منفوخة + شلل رخو","C. botulinum"],["إسهال بعد clindamycin","C. difficile (مو تسمم)"],["بعد 12–48 h","Salmonella (infection)"]]},
{h:"فيروسات الكبد",t:[["","HAV","HBV","HCV","HDV"],["Genome","+ssRNA","DNA","+ssRNA","RNA"],["Envelope","❌","✅","✅","من B"],["Fecal–oral","✅","❌","❌","❌"],["Chronic","❌","✅","✅ 75–85%","✅"],["Vaccine","✅","✅","❌","تطعيم B"],["يدخل DNA الخلية","❌","✅","❌","—"]]},
{h:"CagA و VacA و BabA و SabA",t:[["البروتين","وش يسوي","المفتاح"],["CagA","Epithelial → mesenchymal","C = Cancer"],["VacA","Vacuoles + pores + cell death","V = Vacuole"],["BabA","Attachment","B = Bind"],["SabA","Sialyl Lewis X + neutrophils","S = Sialyl"]]}],
facts:[
{f:"Rotavirus: العائلة والجينوم",v:[
 {q:"Rotavirus is a:",o:["naked dsRNA virus of the Reoviridae","naked ssRNA virus of the Caliciviridae","enveloped ssRNA virus of the Flaviviridae","enveloped DNA virus"],w:"Rota = Reo = dsRNA.",x:["","هذا Norovirus.","هذا HCV.","هذا HBV."]},
 {q:"The eight species of Rotavirus (A–H) are separated according to:",o:["antigenic epitope and VP6 sequence","HBGA binding","O, H and Vi antigens","toxin A and toxin B"],w:"VP6 = بصمة Rota.",x:["","Norovirus.","Salmonella.","C. difficile."]},
 {q:"A diarrhoeal virus is found to have a double-stranded RNA genome. Which patient fits it best?",o:["A 10-month-old infant","A 40-year-old cruise passenger","A patient on clindamycin","A nurse after a needle-stick"],w:"dsRNA = Rota = أقل من سنتين.",x:["","Norovirus، ‏ssRNA.","C. difficile، بكتيريا.","HBV أو HCV."]}]},
{f:"Rotavirus: الآلية",v:[
 {q:"Rotavirus causes diarrhoea by:",o:["destroying enterocytes with villous atrophy","forming a pseudomembrane","blocking acetylcholine release","invading the colon and causing ulcers"],w:"يكسر enterocytes ← سطح أقل ← امتصاص أقل.",x:["","C. difficile.","C. botulinum.","Shigella."]},
 {q:"In Rotavirus infection, unabsorbed salt and glucose stay in the lumen. The direct result is:",o:["an increased osmotic load that pulls water","a rise in bilirubin","neutralisation of gastric acid","bloody inflammatory stool"],w:"أملاح وسكر باقية = تسحب المويه.",x:["","hepatitis.","H. pylori.","ما فيه غزو ولا دم."]},
 {q:"Why is the stool in Rotavirus free of blood?",o:["The infection is non-invasive and without inflammation","The virus digests haemoglobin","The virus lives only in the liver","Neutrophils remove red cells"],w:"السلايد: No blood or inflammation (non-invasive).",x:["","لا.","لا.","لا."]}]},
{f:"تطعيم Rotavirus",v:[
 {q:"Rotarix is a:",o:["live attenuated oral vaccine","recombinant HBsAg vaccine","inactivated injectable vaccine","trivalent antitoxin"],w:"Rotarix = live attenuated، بالفم.",x:["","HBV.","HAV تطعيمه inactivated.","Botulism."]},
 {q:"Which vaccine is a human-bovine reassortant?",o:["RotaTeq","Rotarix","Hepatitis A vaccine","Hepatitis B vaccine"],w:"RotaTeq = خلطة إنسان وبقرة.",x:["","live attenuated.","inactivated.","recombinant."]},
 {q:"Which viral diarrhoea in this lecture has a vaccine?",o:["Rotavirus","Norovirus","Both","Neither"],w:"RotaTeq و Rotarix. ‏Norovirus بس supportive.",x:["","ما ذكر له تطعيم.","لا.","لا."]}]},
{f:"Norovirus: من ووين",v:[
 {q:"The most common cause of diarrhoea worldwide (about 20% of cases) is:",o:["Norovirus","Rotavirus","C. difficile","HAV"],w:"Noro = الأول بالعالم.",x:["","الأشهر بالرضع.","بعد المضاد.","كبد."]},
 {q:"Many adults on a cruise ship develop vomiting and watery diarrhoea within two days. The likely cause is:",o:["Norovirus","Rotavirus","C. botulinum","H. pylori"],w:"سفينة + كبار + 12–72 ساعة.",x:["","رضع.","شلل.","مزمن بالمعدة."]},
 {q:"Why are nosocomial Norovirus outbreaks frequent?",o:["The virus is stable in the environment","It is carried by mosquitoes","It forms spores","It needs a very high dose"],w:"environmental stability + جرعة صغيرة.",x:["","لا.","السبورات للبكتيريا.","بالعكس، ≤18."]}]},
{f:"Norovirus: جرعة ومستقبل ومناعة",v:[
 {q:"The infectious dose of Norovirus is:",o:["≤18 viral particles","10–100 cells","10¹⁰ particles","10²–10⁴ cells"],w:"18 تكفي.",x:["","Shigella.","هذي الكوليرا، أو كمية shedding حق Rota.","كوليرا مع حموضة قليلة."]},
 {q:"Norovirus attaches to:",o:["histo-blood group antigens","sialyl Lewis X","acetylcholine receptors","M cells"],w:"HBGAs.",x:["","SabA حق H. pylori.","لا.","Salmonella."]},
 {q:"A student gets Norovirus twice in one year. The best explanation is:",o:["Short-lived immunity and high genetic variability","He became a chronic carrier","The vaccine failed","Spores survived in his colon"],w:"مناعة قصيرة + فيروس يتغير.",x:["","مو مذكور.","ما فيه تطعيم.","C. difficile."]}]},
{f:"C. difficile: السبب",v:[
 {q:"C. difficile infection most often follows:",o:["broad-spectrum antibiotic use","eating reheated rice","ingestion of honey","a blood transfusion"],w:"المضاد يذبح الـflora.",x:["","B. cereus.","Botulism.","HBV / HCV."]},
 {q:"A hospital patient on clindamycin for 7 days develops diarrhoea. The basic problem is:",o:["Loss of normal intestinal microbiota","Destruction of villi by a virus","A preformed toxin in food","Bile obstruction"],w:"colonization following microbiome disturbance.",x:["","Rotavirus.","Food poisoning.","لا."]},
 {q:"Why does C. difficile spread easily between hospital rooms even after cleaning?",o:["Its spores resist heat, acid and disinfectants","It is an enveloped virus","It has a tiny infectious dose of 18 particles","It is carried in blood"],w:"Spores على الأسطح واليدين.",x:["","بكتيريا.","Norovirus.","لا."]}]},
{f:"C. difficile: السموم والعلاج",v:[
 {q:"C. difficile toxin B is mainly:",o:["cytotoxic to colonic cells","responsible for flaccid paralysis","heat-stable and emetic","a urease"],w:"A = diarrhea. B = cytotoxic.",x:["","BoNT.","cereulide.","H. pylori."]},
 {q:"The recommended treatment of C. difficile infection is:",o:["oral vancomycin or fidaxomicin","clindamycin","trivalent antitoxin","PPI with clarithromycin"],w:"oral vancomycin أو fidaxomicin، والبديل metronidazole.",x:["","هذا يسببها!","Botulism.","H. pylori."]},
 {q:"Endoscopy after antibiotic therapy shows yellow plaques of pseudomembrane. The organism is:",o:["a Gram-positive anaerobic spore-forming rod","a Gram-negative spiral rod","a Gram-positive coccus","a naked RNA virus"],w:"pseudomembranous colitis = C. difficile.",x:["","H. pylori.","S. aureus.","Noro أو HAV."]}]},
{f:"Poisoning ضد Infection",v:[
 {q:"Food poisoning (intoxication) is caused by:",o:["a preformed toxin in the food","organisms that multiply in the host","allergy to food protein","a virus in the liver"],w:"السم جاهز قبل ما تاكل.",x:["","هذا food infection.","لا.","لا."]},
 {q:"Symptoms begin 24 hours after a chicken meal. This suggests:",o:["food-associated infection such as Salmonella","S. aureus intoxication","emetic B. cereus poisoning","preformed toxin of any type"],w:"12–48 ساعة = بكتيريا حية تتكاثر.",x:["","3–6 ساعات.","قصيرة.","1–6 ساعات."]},
 {q:"Food was boiled again before serving, yet guests still vomited 4 hours later. Why?",o:["Cooking killed the bacteria but not the heat-stable toxin","Boiling activates Salmonella","Spores produce antibodies","The food was infected with HAV"],w:"السم الثابت بالحرارة باقي.",x:["","لا.","لا.","حضانته أطول."]}]},
{f:"S. aureus بالأكل",v:[
 {q:"S. aureus enterotoxins are:",o:["heat-stable and resistant to digestive enzymes","heat-labile","destroyed in the stomach","active only at nerve synapses"],w:"ثابتة، والمعدة ما تكسرها.",x:["","B. cereus diarrheal.","بالعكس.","BoNT."]},
 {q:"Vomiting starts 4 hours after eating a cream dessert left out of the fridge. Most likely:",o:["S. aureus","Salmonella","C. difficile","Norovirus"],w:"3–6 ساعات + ترجيع.",x:["","12–48 h.","بعد مضاد.","12–72 h."]},
 {q:"What percentage of S. aureus strains produce enterotoxins?",o:["50%","20%","90%","5%"],w:"نصهم.",x:["","20 هو عدد الأنواع (أكثر من 20) أو نسبة Noro.","90% للقرح من H. pylori.","لا."]}]},
{f:"B. cereus نوعين",v:[
 {q:"The emetic type of B. cereus poisoning is caused by:",o:["heat-stable cereulide in reheated rice","heat-labile enterotoxin in meat","toxin A in the colon","botulinum toxin in cans"],w:"رز + cereulide = ترجيع.",x:["","diarrheal type.","C. difficile.","C. botulinum."]},
 {q:"A man has abdominal cramps and watery diarrhoea after eating meat with sauce; the toxin is heat-labile. This is:",o:["B. cereus, diarrheal type","B. cereus, emetic type","S. aureus poisoning","Botulism"],w:"لحم وصلصة + heat-labile + مويه.",x:["","رز وترجيع.","heat-stable وترجيع.","شلل."]},
 {q:"Why does the emetic type start sooner than the diarrheal type?",o:["Its toxin is often preformed in the food","Its spores are larger","It invades the mucosa","It destroys flora"],w:"سم جاهز = أسرع.",x:["","لا.","لا.","C. difficile."]}]},
{f:"B. cereus: الصفات والوقاية",v:[
 {q:"Which feature distinguishes B. cereus from B. anthracis?",o:["B. cereus is motile and usually penicillin resistant","B. cereus is Gram-negative","B. cereus has a capsule","B. cereus forms no spores"],w:"cereus يتحرك ويقاوم البنسلين وبدون كبسولة.",x:["","Gram +.","non-encapsulated.","spore-forming."]},
 {q:"Putting cooked rice quickly in the refrigerator:",o:["prevents growth and toxin production but does not kill spores","kills all spores","destroys cereulide","has no effect"],w:"التبريد يوقف ما يذبح.",x:["","لا.","ثابت.","له تأثير كبير."]},
 {q:"Why are antibiotics not useful for typical B. cereus poisoning?",o:["The symptoms are toxin-mediated","The organism is a virus","It is always vancomycin resistant","It hides in the gallbladder"],w:"السبب سم مو تكاثر.",x:["","بكتيريا.","مو مذكور.","S. typhi."]}]},
{f:"Botulinum: كيف يشل",v:[
 {q:"Botulinum toxin acts by:",o:["blocking acetylcholine release","inactivating the 60S ribosome","raising cAMP","lysing red cells"],w:"ما فيه ACh = ما فيه انقباض.",x:["","Shiga.","Cholera.","hemolysin."]},
 {q:"The paralysis in botulism is:",o:["flaccid","spastic","limited to one leg","caused by brain inflammation"],w:"flaccid = رخو.",x:["","لا.","لا.","ما يعدي الـBBB."]},
 {q:"Why does botulinum toxin cause no direct CNS complication?",o:["It cannot cross the blood-brain barrier","It is destroyed in the stomach","It is neutralised by the liver","It binds only enterocytes"],w:"يشتغل بـperipheral nerve synapses بس.",x:["","ينمتص من الأمعاء.","لا.","لا."]}]},
{f:"Botulism: رضيع وكبير",v:[
 {q:"Infant botulism is linked to:",o:["honey","rice","shellfish","eggs"],w:"عسل فيه spores.",x:["","B. cereus.","Vibrio.","Salmonella."]},
 {q:"A 4-month-old has constipation, then weak sucking and floppy muscles. What happened in the gut?",o:["Spores colonised the gut and produced BoNT","He ate only preformed toxin","A virus destroyed the villi","Antibiotics removed the flora"],w:"الرضيع: السبورات تسكن وتصنع السم جواه.",x:["","هذا بالكبار غالبًا.","Rotavirus.","C. difficile."]},
 {q:"A man eats from a swollen can, then has double vision and difficulty swallowing. The feared cause of death is:",o:["respiratory failure","renal failure","liver failure","gastric cancer"],w:"diplopia + dysphagia ← ضعف عام ← التنفس يوقف.",x:["","HUS.","fulminant hepatitis.","H. pylori."]}]},
{f:"Botulism: العلاج والوقاية",v:[
 {q:"The specific treatment of botulism is:",o:["trivalent antitoxin","oral vancomycin","penicillin G","interferon"],w:"antitoxin للسم الحر.",x:["","C. difficile.","لا.","HBV."]},
 {q:"Antitoxin should be given early because it neutralises:",o:["only free, unbound toxin","toxin already bound at the synapse","the spores in the gut","acetylcholine"],w:"اللي مسك بالعصب خلاص.",x:["","ما يقدر.","لا.","لا."]},
 {q:"In botulism, antibiotics may be given only to:",o:["prevent secondary infection","neutralise toxin","reverse the paralysis","kill the virus"],w:"secondary infection بس.",x:["","هذا antitoxin.","لا.","مو فيروس."]}]},
{f:"H. pylori: كيف تعيش",v:[
 {q:"H. pylori survives gastric acid by producing:",o:["urease","coagulase","cereulide","mucin"],w:"Urease ← يعادل الـpH.",x:["","S. aureus.","B. cereus.","هي تكسر المخاط بـmucinase."]},
 {q:"What is the correct sequence for H. pylori colonisation?",o:["Urease → flagella through mucus → adhesion by outer membrane protein","Adhesion → invasion → bacteremia","Flagella → spores → toxin A","Capsule → M cells → gallbladder"],w:"عادل، اسبح، الصق.",x:["","ما تغزو.","C. difficile.","Salmonella."]},
 {q:"A drug blocks only the urease of H. pylori. What is expected?",o:["The bacteria die in the acid before reaching the epithelium","CagA becomes stronger","The bacteria lose their flagella","Ulcers heal by antitoxin"],w:"بدون المظلة الحامض يذبحها.",x:["","لا.","لا.","لا."]}]},
{f:"H. pylori: CagA و VacA",v:[
 {q:"Which H. pylori factor is linked to the epithelial-to-mesenchymal change and cancer?",o:["CagA","VacA","BabA","Urease"],w:"C = Cancer.",x:["","vacuoles.","attachment.","الحامض."]},
 {q:"Gastric cells show large fluid-filled bubbles and damaged mitochondria. The factor is:",o:["VacA","CagA","SabA","Mucinase"],w:"V = Vacuole.",x:["","تغيير شكل الخلية.","neutrophils.","يكسر المخاط."]},
 {q:"SabA contributes to gastric damage by:",o:["binding sialyl Lewis X and activating neutrophils","neutralising acid","blocking acetylcholine","inhibiting DNA gyrase"],w:"S = Sialyl، ويجيب neutrophils.",x:["","urease.","BoNT.","fluoroquinolones."]}]},
{f:"H. pylori: المرض والتشخيص",v:[
 {q:"About what share of ulcers not caused by medication are due to H. pylori?",o:["90%","50%","20%","10–15%"],w:"90%.",x:["","S. aureus strains.","Norovirus.","HCV cirrhosis."]},
 {q:"Which non-invasive test detects H. pylori?",o:["Urea breath test","HAV IgM","Lumbar puncture","Pap smear"],w:"تعطيه urea، وإذا فيه urease يطلع CO₂ بالنفس.",x:["","HAV.","CNS.","HPV."]},
 {q:"Which statement about H. pylori is TRUE?",o:["It damages the mucosa without invading it","It is Gram-positive and non-motile","It causes only acute disease","It is never linked to cancer"],w:"السلايد: does not invade، بس ترمي سموم.",x:["","Gram − و motile.","chronic سنين.","يزيد gastric cancer."]}]},
{f:"H. pylori: العلاج",v:[
 {q:"Which regimen contains bismuth?",o:["Quadruple therapy","Triple therapy","Concomitant therapy","All of them"],w:"Quad = PPI + bismuth + مضادين.",x:["","بدون bismuth.","ثلاث مضادات بدون bismuth.","لا."]},
 {q:"PPI + clarithromycin + amoxicillin + metronidazole is called:",o:["Concomitant therapy","Quadruple therapy","Triple therapy","Definitive therapy"],w:"PPI مع ثلاث مضادات سوا = concomitant. انتبه: أربع أدوية بس مو اسمها quadruple هنا.",x:["","لازم bismuth.","مضادين بس.","تعريف ثاني."]},
 {q:"A patient cannot take bismuth. Which regimen is still correct?",o:["PPI + clarithromycin + amoxicillin","Bismuth + metronidazole","PPI alone for 14 days","Oral vancomycin"],w:"Triple.",x:["","فيه bismuth.","لازم مضادات.","C. difficile."]}]},
{f:"HAV",v:[
 {q:"HAV is transmitted by:",o:["the fecal–oral route","blood transfusion","sexual contact mainly","mother to child at birth"],w:"A = Ate.",x:["","B و C و D.","B.","B."]},
 {q:"Which marker is used to detect hepatitis A?",o:["HAV IgM in serum","HBsAg","Urea breath test","Cloudy CSF"],w:"HAV IgM.",x:["","HBV.","H. pylori.","meningitis."]},
 {q:"Why can HAV survive stomach acid?",o:["It has no envelope","It produces urease","It forms spores","It borrows the HBV envelope"],w:"naked = أقوى.",x:["","H. pylori.","بكتيريا.","HDV."]}]},
{f:"HBV: التركيب",v:[
 {q:"Which hepatitis virus has a DNA genome?",o:["HBV","HAV","HCV","HDV"],w:"B الوحيد.",x:["","+ssRNA.","+ssRNA.","RNA."]},
 {q:"The intact infectious HBV virion is called the:",o:["Dane particle","Norwalk agent","Elementary body","HBeAg"],w:"Dane particle.",x:["","Norovirus.","Chlamydia.","antigen بس."]},
 {q:"HBV can cause hepatocellular carcinoma because:",o:["viral DNA is incorporated into the cell DNA","it produces CagA","it raises bilirubin","it has a naked capsid"],w:"DNA يدخل بـDNA. ‏HCV ما يسويها.",x:["","H. pylori.","عرض مو سبب.","enveloped."]}]},
{f:"HBV: ضرر الكبد",v:[
 {q:"Liver injury in HBV is mainly due to:",o:["cytotoxic T-cells attacking infected hepatocytes","an exotoxin","bacterial superinfection","bile acids"],w:"مناعتك هي اللي تكسر.",x:["","لا.","لا.","لا."]},
 {q:"An immunocompromised patient carries HBV with no liver symptoms. The best explanation is:",o:["Weak immunity does not attack the HBV antigens","The virus lost its DNA","He was vaccinated","He has HAV instead"],w:"ما فيه هجوم = ما فيه ضرر = carrier.",x:["","لا.","لا.","لا."]},
 {q:"A patient with HBV develops arthritis and kidney damage. The mechanism is:",o:["immune complex deposition","direct viral growth in bone","VacA pores","loss of acetylcholine"],w:"Immune complex بالمفاصل والجلد والكلى.",x:["","لا.","H. pylori.","Botulism."]}]},
{f:"HBV: الانتقال والوقاية",v:[
 {q:"HBV is transmitted by all EXCEPT:",o:["contaminated food","blood","sexual contact","mother to child"],w:"الأكل حق A.",x:["","ينقل.","ينقل.","ينقل."]},
 {q:"The HBV vaccine contains:",o:["recombinant HBsAg made in yeast","live attenuated virus","inactivated whole virus","viral DNA"],w:"surface antigen بس.",x:["","Rotarix.","HAV.","no viral DNA."]},
 {q:"Why can the HBV vaccine NOT cause infection?",o:["It has only surface antigen, with no viral DNA or capsid","It is given by mouth","It contains antibodies","It is boiled"],w:"جاكيت بدون فيروس.",x:["","لا.","لا.","لا."]}]},
{f:"HDV",v:[
 {q:"HDV can infect only in the presence of:",o:["HBsAg","HAV IgM","HCV RNA","urease"],w:"يحتاج جاكيت B.",x:["","لا.","لا.","لا."]},
 {q:"A patient with chronic HBV suddenly gets severe hepatitis from HDV. This is:",o:["superinfection","co-infection","a carrier state","relapse of HAV"],w:"فوق B مزمن = super، وأخطر.",x:["","بنفس الوقت مع B الحاد.","لا.","لا."]},
 {q:"Why does the HBV vaccine also prevent hepatitis D?",o:["HDV cannot infect without the HBV envelope","The vaccine contains HDV antigen","HDV is the same virus","HDV is destroyed by yeast"],w:"السؤال مكتوب بالسلايد: why? لأن D يعتمد على HBsAg.",x:["","لا.","لا.","لا."]}]},
{f:"HCV",v:[
 {q:"What percentage of HCV infections become chronic?",o:["75–85%","10–15%","95%","50%"],w:"C = Chronic.",x:["","هذي cirrhosis خلال 20 سنة.","نسبة الشفاء بالـDAAs.","لا."]},
 {q:"HCV can usually be cured while HBV cannot, because HCV:",o:["does not integrate into host DNA","has a vaccine","is a naked virus","infects only the gut"],w:"ما يدخل بـDNA الخلية.",x:["","ما له تطعيم.","enveloped.","كبد."]},
 {q:"Which statement about HCV is correct?",o:["It has no vaccine, and DAAs cure more than 95%","It is spread mainly by food","It is a DNA virus of the Reoviridae","It needs HBsAg to replicate"],w:"Flaviviridae، ‏no vaccine، ‏DAAs.",x:["","HAV.","لا.","HDV."]}]},
{f:"Hepatitis عمومًا",v:[
 {q:"Which hepatitis viruses cause chronic hepatitis?",o:["HBV, HCV and HDV","HAV only","HAV and HBV","All four"],w:"اللي بالدم كلهم.",x:["","حاد.","A لا.","A لا."]},
 {q:"Jaundice in acute hepatitis is due to a high level of:",o:["bilirubin","acetylcholine","urease","glucose"],w:"الكبد ما يصرف bilirubin.",x:["","Botulism.","H. pylori.","لا."]},
 {q:"Why do ALT and AST rise in viral hepatitis?",o:["Dying hepatocytes release them into the blood","The virus produces them","The kidney stops clearing them","The vaccine contains them"],w:"خلية كبد تموت = إنزيماتها تطلع.",x:["","لا.","لا.","لا."]}]}],
cases:[
{t:"رضيع يرجع ويسهل",s:"A 14-month-old has vomiting, fever and watery diarrhoea for one day. No blood is seen.",qs:[
 ["The most likely cause is:",["Rotavirus","Norovirus","EHEC","C. botulinum"],"أقل من سنتين + ترجيع + مويه."],
 ["A biopsy of the small intestine would show:",["villous atrophy","pseudomembranes","vacuoles from VacA","normal villi with rose spots"],"enterocytes تكسرت."],
 ["The main treatment is:",["fluids and electrolytes","ganciclovir","oral vancomycin","antitoxin"],"supportive."]]},
{t:"عزيمة الرز البايت",s:"Five friends eat fried rice that stayed on the counter overnight and was reheated. Two hours later all of them vomit.",qs:[
 ["The organism is:",["Bacillus cereus","Salmonella","Clostridium difficile","Helicobacter pylori"],"رز معاد تسخينه."],
 ["Reheating did not help because the toxin is:",["heat-stable cereulide","heat-labile enterotoxin","an endotoxin","urease"],"emetic toxin ثابت."],
 ["The best management is:",["supportive fluids","ciprofloxacin","fidaxomicin","trivalent antitoxin"],"سم = سوائل."]]},
{t:"شايب بالمستشفى",s:"A 70-year-old in hospital was given a cephalosporin for pneumonia. On day 8 he has fever and frequent diarrhoea. Colonoscopy shows pseudomembranes.",qs:[
 ["What allowed the organism to grow?",["Disruption of the normal gut flora","A contaminated meal","Low gastric acid","Loss of villi"],"المضاد."],
 ["Which toxin directly kills the colonic cells?",["Toxin B","Toxin A","Cereulide","BoNT"],"B = Burns."],
 ["The first choice drug is:",["oral vancomycin","IV ceftriaxone","clindamycin","amoxicillin"],"oral vancomycin أو fidaxomicin."]]},
{t:"معدة تحرق من شهور",s:"A 45-year-old has had burning stomach pain for months. He takes no medication. A urea breath test is positive.",qs:[
 ["The positive test means the organism produces:",["urease","catalase only","toxin A","an IgA protease"],"urea ← CO₂."],
 ["The doctor prescribes a PPI, bismuth, metronidazole and amoxicillin. This is:",["quadruple therapy","triple therapy","concomitant therapy","empiric monotherapy"],"bismuth = quadruple."],
 ["If untreated for years, he has a higher risk of:",["gastric cancer","hepatocellular carcinoma","flaccid paralysis","HUS"],"CagA."]]},
{t:"متبرع مرتاح وكبده تعبان",s:"A man who injects drugs is found to have high ALT. He feels well. The virus is an enveloped positive-sense RNA virus of the Flaviviridae.",qs:[
 ["The virus is:",["HCV","HAV","HBV","HDV"],"Flaviviridae + enveloped + RNA."],
 ["Without treatment, the most likely course is:",["chronic infection","complete recovery in 48 hours","respiratory failure","lifelong immunity after a week"],"75–85%."],
 ["Which advice is correct?",["Direct-acting antivirals can cure him","A vaccine will prevent progression","Only interferon and rest exist","He must avoid honey"],"أكثر من 95%."]]}]
};
