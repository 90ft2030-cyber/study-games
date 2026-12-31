// Lecture 10: UTI. Every fact comes from the marked slides. In every question option 0 is the right one (shuffled when shown).
export default {
id:'10', title:'UTI', ar:'التهاب المسالك البولية', color:'#d9a441', theme:'kidney',
scope:'كلها معك ما عدا **Candida**. مكتوب على السلايد: الـ**Etiology** عليها أسئلة كثيرة بالفاينل، و **Proteus ← stone** مية بالمية، والـ**biofilm** والعلاج مهمين.',
defs:[["Empiric therapy", "Antimicrobial treatment started **before the causative organism is identified**, based on the most likely pathogens, local resistance and patient risk factors.", ["before|prior|pending|unknown|not identified", "likely|probable|common|suspected|resistance|risk"]], ["Definitive (targeted) therapy", "Antimicrobial treatment **directed at the identified pathogen**, chosen after culture and sensitivity results.", ["identified|known|specific|confirmed|after", "culture|sensitivity|susceptibility|result|test"]], ["Prophylaxis", "Giving an antimicrobial to a person **without infection to prevent** infection when the risk is high.", ["prevent|protect|avoid|stop", "before|without|no infection|healthy|risk|exposure|surgery"]]],
objectives:[
["كيف تقسم الـUTI؟","حسب المكان (cystitis, pyelonephritis…)، وحسب الحالة (**uncomplicated / complicated**)، وحسب المصدر (**community / nosocomial**)."],
["مين المسببات؟","Gram −: **E. coli, Klebsiella, Pseudomonas, Proteus**. ‏Gram +: ‏**Enterococcus, group B Strep, S. aureus, S. saprophyticus**."],
["ليش القسطرة خطيرة؟","بعد يومين يتكون **biofilm** يحمي البكتيريا، والخطر يزيد **3–10%** كل يوم."],
["وش أسلحة UPEC؟","**P fimbriae** تلصق، **K antigen** تمنع البلع، **Hemolysin** يضر الكلية."],
["كيف يسوي Proteus حصوة؟","**Urease** يكسر urea ← ‏NH₃ + CO₂ ← ‏pH يرتفع ← **stone**."],
["كيف تعالجها؟","Cystitis: ‏**3 أو 5 أيام**. ‏Pyelonephritis: ‏**10–14 يوم**. وشل القسطرة إذا تقدر."]],
zubda:[
["🔥","تحت أو فوق؟","Lower: ‏**dysuria, urgency, frequency**. ‏Upper: زيدها **fever**."],
["🥇","المسبب رقم 1","**E. coli** (‏UPEC). الثاني بالمجتمع: **S. saprophyticus**."],
["🪨","Proteus = حصوة","**Urease** ← ‏pH يرتفع ← stone. ‏**Swarming**. ‏100% بالاختبار."],
["🧗","P fimbriae","P = **P**yelonephritis pili. تتسلق وتلصق."],
["🛡️","K antigen","كبسولة تمنع **phagocytosis**، ومرتبطة بـ pyelonephritis."],
["🩸","Hemolysin","يفجر الخلايا ويضر **الكلية**."],
["🏥","Enterococcus","مستشفى، ‏Gram + pairs، يعيش في **6.5% NaCl** و **40% bile**. ‏**vanA** ← VRE."],
["💛","S. saprophyticus","بنات بعمر النشاط الجنسي. ‏**Coagulase −**. ‏95% إناث."],
["🧴","Catheter = biofilm","بعد **يومين**. ‏**3–10%** زيادة كل يوم."],
["💊","Nitrofurantoin","ما يشتغل بالبول القلوي ← **مو لـ Proteus**."],
["🎯","Empiric ضد Definitive","**Empiric** قبل ما تعرف الميكروب. **Definitive** بعد culture and sensitivity. **Prophylaxis** ما فيه عدوى أصلًا. مية بالمية بالاختبار."],
["🧪","MSU","نص البول، قبل المضاد، ويوصل المختبر خلال **ساعتين**."]],
summary:[
{h:"المكان والاسم",t:[["المكان","المرض"],["Kidney","Acute / chronic pyelonephritis"],["Bladder","Cystitis"],["Urethra","Urethritis (غالبًا STI)"],["Prostate","Prostatitis"],["Epididymis / Testis","Epididymo-orchitis"]]},
{h:"التقسيم",b:["**Uncomplicated**: شخص سليم. Lower = cystitis، ‏Upper = pyelonephritis.","**Complicated**: مشكلة بالمسالك أو المناعة (obstruction, retention, catheter).","**Community** ضد **Nosocomial** (أغلبها من القسطرة)."]},
{h:"المسببات ⭐",t:[["Gram-negative rods","Gram-positive"],["Escherichia coli","Enterococcus"],["Klebsiella pneumoniae","Group B Streptococcus"],["Pseudomonas aeruginosa","Staphylococcus aureus"],["Proteus mirabilis","Staphylococcus saprophyticus"]]},
{h:"وش يفتح الباب؟",b:["**Obstruction**: حمل، حصوة، بروستات، ورم، تضيق ← بول باقي (postvoid residual).","**Neurologic bladder** ← retention.","**Vesicoureteral reflux** ← البول يرجع لفوق، بالأطفال غالبًا.","**Catheter** ← biofilm بعد يومين."]},
{h:"الأربعة المهمين",t:[["","السلاح / الصفة","المفتاح"],["UPEC","P fimbriae, K antigen, Hemolysin","رقم 1"],["Proteus","Urease, swarming","Stone"],["Enterococcus","6.5% NaCl, 40% bile, vanA","Nosocomial"],["S. saprophyticus","Coagulase −","Young women"]]},
{h:"العلاج",t:[["الدواء","كيف يشتغل","انتبه"],["Trimethoprim","يوقف folate","مقاومة منتشرة"],["TMP–SMX","يوقف folate مرتين","First-line، أكثر سمية"],["Nitrofurantoin","Urinary antiseptic","مو لـ Proteus"],["Fluoroquinolones","DNA gyrase","ضعيف على enterococci"]],b:["Cystitis: ‏3 أو 5 أيام. ‏Complicated: ‏10–14 يوم."]}],
big:[
{h:"١. أرقام وتعريف",b:["UTI = عدوى أو التهاب بأي مكان بالمسالك.","**≥40%** من الحريم تجيهم مرة على الأقل، و **80–90%** منهم تتكرر.","ممكن تكون asymptomatic بالكبار بالسن وأصحاب القسطرة."]},
{h:"٢. دفاعات الجسم",b:["Urine flushing، ‏pH، التركيب الكيميائي، والـsphincter.","المهبل: ‏pH حوالي **5** يخلي **lactobacilli** بس تعيش.","الميكروب يحتاج: لاصق خاص، أو جروح صغيرة، أو دفاع ضعيف (tampon أو هرمونات)."]},
{h:"٣. القسطرة و biofilm",b:["البكتيريا تدخل وقت التركيب، أو تمشي **داخل lumen** أو على **السطح الخارجي**، أو من تلوث الكيس.","**≥2 days** ← biofilm يحميها من المضاد والمناعة.","الخطر يزيد 3–10% كل يوم زيادة."]},
{h:"٤. Virulence factors",b:["Adhesins, capsules, aerobactin, cytotoxic necrotizing factors, hemolysins, siderophore receptors.","إذا المسالك فيها عيب، البكتيريا **ما تحتاج** سلاح قوي."]},
{h:"٥. الأعراض بالتفصيل",b:["**Lower**: ‏dysuria (حرقان), urgency (ما تقدر تصبر), frequency (كثير).","بول عكر: **pyuria** (صديد) و **bacteriuria**، وممكن **haematuria**.","**Acute prostatitis**: حرارة + ألم أسفل الظهر والعجان. ‏Chronic غالبًا E. coli.","**Upper**: حرارة + أعراض lower.","تكرار pyelonephritis ← فقد نسيج الكلية ← **ضغط مرتفع** ← يضر الكلية أكثر.","الحصوة تسد ← **septicemia**."]},
{h:"٦. UPEC",b:["مو كل E. coli تقدر. الـUPEC غير حقات الأمعاء.","السر: **chromosomal pathogenicity islands**.","تستوطن **periurethral area** أول.","**P fimbriae** تمسك receptors على epithelial cells.","**K antigens** ← ضد neutrophils و macrophages.","**Haemolysin** ← يكسر RBCs وخلايا الجسم."]},
{h:"٧. Proteus mirabilis",b:["Gram − bacilli، ‏pleomorphic، ‏motile، ‏non-capsulated، ‏non-spore forming.","**Non-lactose fermenter**، ‏facultative anaerobe، ‏**swarming motility**.","Urease: ‏urea ← ‏NH₃ + CO₂ ← بول قلوي ← stone + pyelonephritis."]},
{h:"٨. Enterococcus",b:["**Group D** streptococci، ‏Gram + cocci في pairs أو short chains، من enteric normal flora.","أغلبها **E. faecalis** أو **E. faecium**.","ثاني إلى ثالث سبب لعدوى المستشفيات.","غير الـUTI: ‏wound infection, endocarditis, bacteremia, sepsis.","**Intrinsically resistant** لأغلب المضادات. كان ampicillin + aminoglycoside ينفع، والحين مقاومة.","**VRE** من **vanA** gene."]},
{h:"٩. S. saprophyticus",b:["شكله زي S. aureus بس **coagulase-negative**، و skin commensal.","ثاني سبب بالمجتمع بعد E. coli، و 95% بالإناث."]},
{h:"١٠. الفحوصات",b:["**Midstream urine** قبل المضاد.","يوصل خلال **ساعتين**، وإذا ما تقدر حطه بالثلاجة.","Microscopy: ‏WBC, RBC, bacteria, casts. وبعدها culture and sensitivity.","**Ultrasound** للحالات المتكررة أو complicated: حصوة، انسداد، خراج."]},
{h:"١١. العلاج والوقاية",b:["Cystitis يروح لحاله خلال 4–6 أسابيع في ~40%.","**Empirical therapy** يعتمد على: الميكروبات المنتشرة، المقاومة المحلية، عوامل المريض.","اشرب مويه كثير.","Complicated: ‏10–14 يوم وعلى حسب sensitivity، وشل القسطرة.","بعضهم يعالج صاحب القسطرة بس إذا عنده أعراض أو قبل عملية.","**Prophylaxis** بالمضاد يفيد الحريم اللي تتكرر عندهم.","القسطرة: تجنبها، قصّر المدة، **intermittent** أحسن من continuous، ‏aseptic، ‏**closed drainage**، topical antiseptic، اغسل يدينك."]}],
links:[
["proteus","Proteus = بروتوس البنّاي","معه خلاط أسمنت اسمه **urease**: ‏urea ← أمونيا ← قلوي ← **حصوة**."],
["ecoli","UPEC المتسلق","**P** fimbriae = حبال تسلق للكلية. ‏**P** = Pyelonephritis."],
["enterococcus","Entero = أمعاء + مستشفى","ياكل ملح **6.5** ويشرب مرارة **40** وما يموت. و **vanA** = فان يهرب من Vancomycin."],
["saprophyticus","Sapro = سفرة شهر العسل","بنت شابة + ثاني واحد بعد E. coli."],
["klebsiella","KEEPS","**K**lebsiella، ‏**E**. coli، ‏**E**nterococcus، ‏**P**roteus و **P**seudomonas، ‏**S**taph. اللي **يبقون** بالمسالك."],
["kidney","تحت 3، فوق 14","Cystitis = ‏3 أو 5 أيام. ‏Pyelonephritis = ‏10 إلى 14."],
["pseudomonas","Biofilm = بطانية","بعد **يومين** بالقسطرة البكتيريا تتغطى، والمضاد ما يوصلها."],
["hourglass","قاعدة الاثنين","عينة البول خلال **ساعتين**. ‏biofilm بعد **يومين**."]],
microbes:[
{id:'ecoli',n:'Uropathogenic E. coli (UPEC)',tag:'المتسلق رقم 1',shape:'Gram − rod · pathogenicity islands',dis:'Most common UTI and pyelonephritis, chronic prostatitis',tr:'Periurethral colonization, ascending',dx:'P fimbriae · K antigen · Hemolysin',rx:'TMP–SMX, nitrofurantoin, fluoroquinolones',key:'رقم 1'},
{id:'proteus',n:'Proteus mirabilis',tag:'بنّاي الحصوات',shape:'Gram − pleomorphic bacilli · motile · non-capsulated',dis:'Pyelonephritis + stones',tr:'Ascending',dx:'Swarming · non-lactose · urease +',rx:'NOT nitrofurantoin (alkaline urine)',key:'Urease → stone'},
{id:'enterococcus',n:'Enterococcus',tag:'العنيد حق المستشفى',shape:'Gram + cocci, pairs / short chains · group D',dis:'Nosocomial UTI, wound infection, endocarditis, sepsis',tr:'Enteric normal flora, hospital',dx:'Grows in 40% bile and 6.5% NaCl',rx:'Resistant to most; VRE by vanA',key:'vanA'},
{id:'saprophyticus',n:'Staphylococcus saprophyticus',tag:'الثاني بالمجتمع',shape:'Gram + cocci like S. aureus',dis:'UTI in sexually active young women',tr:'Skin commensal',dx:'Coagulase-negative',rx:'Nitrofurantoin is active',key:'Young women'},
{id:'klebsiella',n:'Klebsiella pneumoniae',tag:'من أهل القائمة',shape:'Gram − rod',dis:'UTI',tr:'—',dx:'Lactose +',rx:'By sensitivity',key:'Gram − list'},
{id:'pseudomonas',n:'Pseudomonas aeruginosa',tag:'من أهل القائمة',shape:'Gram − rod',dis:'UTI',tr:'—',dx:'—',rx:'By sensitivity',key:'Gram − list'},
{id:'gbs',n:'Group B Streptococcus',tag:'من أهل القائمة',shape:'Gram + cocci',dis:'UTI',tr:'—',dx:'—',rx:'By sensitivity',key:'Gram + list'}],
compare:[
{h:"Lower ضد Upper",t:[["","Cystitis","Pyelonephritis"],["المكان","Bladder","Kidney"],["Fever","❌","✅"],["الأعراض","Dysuria, urgency, frequency","نفسها + fever"],["المدة","3 or 5 days","10–14 days"]]},
{h:"اعرف البكتيريا من كلمة",t:[["الكلمة","البكتيريا"],["Stone / swarming / urease","Proteus"],["6.5% NaCl / vanA / pairs","Enterococcus"],["Coagulase − / young woman","S. saprophyticus"],["P fimbriae / most common","UPEC"]]},
{h:"الأدوية",t:[["الدواء","الآلية","العيب"],["Trimethoprim","Folate","Resistance"],["TMP–SMX","Dual folate","More toxic"],["Nitrofurantoin","Urinary antiseptic","Inactive in alkaline urine"],["Fluoroquinolones","DNA gyrase","Poor vs enterococci"]]}],
facts:[
{f:"أسماء حسب المكان",v:[
 {q:"Infection of the kidney is called:",o:["Pyelonephritis","Cystitis","Urethritis","Prostatitis"],w:"Pyelo = كلية.",x:["","مثانة.","إحليل.","بروستات."]},
 {q:"Which urinary infection is usually associated with sexually transmitted diseases?",o:["Urethritis","Cystitis","Pyelonephritis","Asymptomatic bacteriuria"],w:"Urethritis.",x:["","لا.","لا.","كبار وقسطرة."]},
 {q:"A man has swelling and pain of the testis with a urinary infection. The correct term is:",o:["Epididymo-orchitis","Prostatitis","Cystitis","Pyelonephritis"],w:"Orchi = خصية.",x:["","بروستات.","مثانة.","كلية."]}]},
{f:"Complicated ضد Uncomplicated",v:[
 {q:"A UTI is called complicated when there is:",o:["obstruction, catheter or impaired host response","infection by E. coli","dysuria for one day","a healthy young woman"],w:"مشكلة بالمسالك أو المناعة.",x:["","يصير بالاثنين.","لا.","هذا uncomplicated."]},
 {q:"A healthy woman without any abnormality has cystitis. Classify it.",o:["Uncomplicated lower UTI","Complicated lower UTI","Uncomplicated upper UTI","Nosocomial UTI"],w:"سليمة + مثانة.",x:["","ما فيه سبب.","upper = كلية.","ما فيه مستشفى."]},
 {q:"Why does an abnormal urinary tract get infected even by weakly virulent bacteria?",o:["Host defenses are already weakened","The urine has no urea","The bacteria produce more toxins there","The kidneys stop filtering"],w:"السلايد: bacteria do not require such a high level of virulence.",x:["","لا.","لا.","لا."]}]},
{f:"المسببات Etiology ⭐",v:[
 {q:"Which group lists only Gram-NEGATIVE causes of UTI?",o:["E. coli, Klebsiella, Pseudomonas, Proteus","E. coli, Enterococcus, Proteus, S. aureus","Group B Strep, S. aureus, Enterococcus, S. saprophyticus","Klebsiella, S. saprophyticus, Proteus, Pseudomonas"],w:"الأربع rods.",x:["","فيها اثنين Gram +.","كلها Gram +.","S. saprophyticus ‏Gram +."]},
 {q:"Which organism is a Gram-POSITIVE cause of UTI?",o:["Group B Streptococcus","Klebsiella pneumoniae","Proteus mirabilis","Pseudomonas aeruginosa"],w:"GBS مع Enterococcus والـStaph.",x:["","Gram −.","Gram −.","Gram −."]},
 {q:"The most common cause of both cystitis and pyelonephritis is:",o:["E. coli","S. saprophyticus","Proteus mirabilis","Enterococcus faecalis"],w:"UPEC دايم الأول.",x:["","الثاني بالمجتمع.","حصوات.","مستشفى."]}]},
{f:"المسببات: من القصة",v:[
 {q:"The second leading cause of community-acquired UTI is:",o:["S. saprophyticus","Enterococcus faecium","Klebsiella pneumoniae","S. aureus"],w:"بعد E. coli.",x:["","مستشفيات.","مو الثاني بالسلايد.","لا."]},
 {q:"A 21-year-old newly married woman has dysuria. Gram-positive cocci, coagulase-negative. The cause is:",o:["S. saprophyticus","S. aureus","Enterococcus","Group B Streptococcus"],w:"شابة + coagulase −.",x:["","coagulase +.","مستشفى و 6.5% NaCl.","Strep مو Staph."]},
 {q:"A hospital urine culture grows Gram-positive cocci in short chains in 6.5% NaCl. The cause is:",o:["Enterococcus","S. saprophyticus","Proteus","E. coli"],w:"ملح 6.5 = Enterococcus.",x:["","عناقيد ومجتمع.","rod.","rod."]}]},
{f:"Obstruction",v:[
 {q:"Obstruction promotes UTI mainly by increasing:",o:["postvoid residual urine","urine flushing","vaginal lactobacilli","urinary sphincter tone"],w:"بول واقف = مسبح للبكتيريا.",x:["","بالعكس يقل.","هذي تحمي.","لا."]},
 {q:"Which is NOT listed as a cause of urinary obstruction?",o:["High fluid intake","Pregnancy","Renal calculi","Prostatic hypertrophy"],w:"شرب المويه يحمي.",x:["","سبب.","سبب.","سبب."]},
 {q:"A diabetic man with nerve damage cannot empty his bladder although nothing blocks it. This is:",o:["functional obstruction from neurologic bladder dysfunction","vesicoureteral reflux","a biofilm","acute prostatitis"],w:"الأعصاب ما تأمر المثانة ← retention.",x:["","رجوع البول.","قسطرة.","فيه حرارة وألم."]}]},
{f:"Reflux",v:[
 {q:"Vesicoureteral reflux means:",o:["urine flowing backward to the ureters and kidneys","urine leaking from the urethra","stone in the bladder","pus in the urine"],w:"يرجع لفوق.",x:["","لا.","حصوة.","pyuria."]},
 {q:"Reflux is most often seen in:",o:["children with urinary tract abnormalities","elderly men","pregnant women only","catheterized patients only"],w:"الأطفال.",x:["","prostate.","obstruction.","biofilm."]},
 {q:"Why can reflux damage the kidney?",o:["It allows infection to ascend","It raises vaginal pH","It produces hemolysin","It destroys the vanA gene"],w:"ascending infection.",x:["","لا.","بكتيريا تسويه.","لا."]}]},
{f:"Catheter و Biofilm ⭐",v:[
 {q:"Biofilm formation on a catheter is promoted after:",o:["≥2 days","≥2 hours","≥14 days","≥40 days"],w:"يومين.",x:["","العينة ساعتين.","مدة علاج.","لا."]},
 {q:"The risk of UTI rises for each extra day of catheterization by about:",o:["3–10%","40%","80–90%","95%"],w:"3–10% باليوم.",x:["","نسبة الحريم.","التكرار.","S. saprophyticus بالإناث."]},
 {q:"A catheterized patient does not improve although the bacteria are sensitive to the antibiotic in the laboratory. The best explanation is:",o:["A biofilm shields the bacteria","The urine is too acidic","He has reflux","The sample was midstream"],w:"المضاد ما يوصل تحت البطانية ← شل القسطرة.",x:["","لا.","لا.","لا."]}]},
{f:"القسطرة: الوقاية",v:[
 {q:"Which is correct catheter care?",o:["Closed sterile drainage with gravity flow","Continuous rather than intermittent use","Opening the bag daily","Leaving it as long as possible"],w:"closed + gravity.",x:["","intermittent أحسن.","يلوثها.","قصّر المدة."]},
 {q:"How can bacteria reach the bladder in a catheterized patient?",o:["Through the lumen or along the outer surface","Only through the blood","Only from the kidney","Through the skin of the abdomen"],w:"من جوا الأنبوب أو من برا.",x:["","لا.","لا.","لا."]},
 {q:"In a catheterized patient, bacteria are found but he has no symptoms. Some experts would:",o:["treat only if symptomatic or before invasive procedures","always give 6 months of therapy","add a second catheter","give nitrofurantoin for life"],w:"نص السلايد.",x:["","لا.","لا.","لا."]}]},
{f:"الأعراض Lower",v:[
 {q:"Dysuria means:",o:["burning pain on passing urine","blood in urine","urgent need to urinate","pus in urine"],w:"حرقان.",x:["","haematuria.","urgency.","pyuria."]},
 {q:"The classic triad of acute lower UTI is:",o:["dysuria, urgency, frequency","fever, jaundice, rash","anemia, thrombocytopenia, renal failure","diplopia, dysphagia, weakness"],w:"حرقان، مستعجل، كثير.",x:["","لا.","HUS.","Botulism."]},
 {q:"Urine is cloudy in UTI because of:",o:["pus cells and bacteria","bilirubin","glucose","lactobacilli"],w:"pyuria + bacteriuria.",x:["","hepatitis.","لا.","لا."]}]},
{f:"الأعراض Upper",v:[
 {q:"Which finding best separates pyelonephritis from cystitis?",o:["Fever","Frequency","Urgency","Dysuria"],w:"حرارة = فوق.",x:["","بالاثنين.","بالاثنين.","بالاثنين."]},
 {q:"Repeated pyelonephritis over years may lead to:",o:["high blood pressure from loss of kidney tissue","gastric ulcer","osteomyelitis","flaccid paralysis"],w:"نسيج يروح ← ضغط ← ضرر أكثر.",x:["","H. pylori.","Salmonella.","Botulism."]},
 {q:"Which patients typically have ASYMPTOMATIC UTI?",o:["Elderly and those with indwelling catheters","Newly married women","Children with reflux","Men with prostatitis"],w:"كبار السن والقسطرة.",x:["","أعراض واضحة.","لا.","حرارة وألم."]}]},
{f:"Prostatitis",v:[
 {q:"Acute bacterial prostatitis typically shows:",o:["fever with low back and perineal pain","painless hematuria only","jaundice","no symptoms"],w:"systemic + local.",x:["","لا.","لا.","لا."]},
 {q:"Chronic prostatitis is commonly caused by:",o:["E. coli","S. saprophyticus","Enterococcus","Proteus"],w:"E. coli بعد هنا.",x:["","بنات.","لا.","حصوات."]},
 {q:"Why may recurrent infection affect the prostate and periurethral glands?",o:["It causes long-term inflammation","It lowers urine pH","It removes P fimbriae","It increases lactobacilli"],w:"long-term inflammation.",x:["","لا.","لا.","لا."]}]},
{f:"P fimbriae",v:[
 {q:"P fimbriae of UPEC are responsible for:",o:["binding to uroepithelial receptors","splitting urea","lysing red cells","vancomycin resistance"],w:"حبال التسلق.",x:["","urease.","hemolysin.","vanA."]},
 {q:"Another name for P fimbriae is:",o:["pyelonephritis-associated pili","coagulase","axial filaments","Opa proteins"],w:"P = Pyelonephritis.",x:["","Staph.","Treponema.","Neisseria."]},
 {q:"A UPEC mutant is washed out by urine flow. Which factor was lost?",o:["P fimbriae","K antigen","Hemolysin","Aerobactin"],w:"ما يمسك = ينجرف.",x:["","ضد البلع.","ضرر.","حديد."]}]},
{f:"K antigen و Hemolysin",v:[
 {q:"The K antigen of UPEC works by:",o:["inhibiting phagocytosis","raising urine pH","binding acetylcholine","splitting IgA"],w:"كبسولة = ما ينبلع.",x:["","Proteus.","لا.","Neisseria."]},
 {q:"Kidney damage during E. coli UTI is linked to:",o:["hemolysin","urease","coagulase","cereulide"],w:"membrane-damaging toxin.",x:["","Proteus.","S. aureus.","B. cereus."]},
 {q:"Neutrophils in a pyelonephritis sample fail to engulf the E. coli. The likely reason is:",o:["the capsular acid polysaccharide","the P fimbriae","the vanA gene","swarming motility"],w:"K = capsular acid polysaccharide.",x:["","يلصق بس.","Enterococcus.","Proteus."]}]},
{f:"Pathogenicity islands",v:[
 {q:"The special virulence of UPEC is due to:",o:["chromosomal pathogenicity islands","a plasmid shared with Shigella","a bacteriophage toxin only","the vanA gene"],w:"جزر بالكروموسوم.",x:["","EIEC.","لا.","Enterococcus."]},
 {q:"The first site colonised by UPEC is usually the:",o:["periurethral area","kidney","prostate","ureter"],w:"حول فتحة البول.",x:["","آخر الطريق.","لا.","بالنص."]},
 {q:"Why do most intestinal E. coli strains not cause UTI?",o:["They lack the genes for urinary colonization factors","They are Gram-positive","They cannot live with oxygen","They are killed by lactose"],w:"only certain subgroups.",x:["","Gram −.","لا.","يخمرونه."]}]},
{f:"Proteus ← Stone ⭐⭐",v:[
 {q:"Proteus mirabilis causes urinary stones because it produces:",o:["urease","hemolysin","coagulase","P fimbriae"],w:"100% بالاختبار.",x:["","E. coli.","Staph.","E. coli."]},
 {q:"The products of urea hydrolysis by urease are:",o:["ammonia and carbon dioxide","lactic acid and gas","hydrogen sulfide and water","glucose and ammonia"],w:"NH₃ + CO₂.",x:["","lactose.","H2S.","لا."]},
 {q:"A patient with recurrent stones has urine pH 8.5. What is the correct chain of events?",o:["Urea → ammonia → alkaline urine → stone","Lactose → acid → acidic urine → stone","Iron → siderophore → stone","NaCl → bile → stone"],w:"قلوي = أملاح تترسب.",x:["","Proteus non-lactose.","لا.","لا."]}]},
{f:"Proteus: الصفات",v:[
 {q:"Proteus shows which characteristic on agar?",o:["Swarming motility","Beta-hemolysis in chains","No growth without bile","Pink lactose-fermenting colonies"],w:"Swarming = يسبح أمواج.",x:["","Strep.","لا.","non-lactose."]},
 {q:"Which description fits Proteus mirabilis?",o:["Pleomorphic, motile, non-capsulated Gram-negative bacillus","Gram-positive coccus in pairs","Non-motile capsulated rod","Coagulase-negative coccus"],w:"pleomorphic + motile + non-capsulated.",x:["","Enterococcus.","لا.","S. saprophyticus."]},
 {q:"Why is nitrofurantoin a poor choice for Proteus?",o:["It is inactive in the alkaline urine Proteus creates","Proteus has vanA","It causes stones","It blocks DNA gyrase"],w:"ربط: urease ← قلوي ← الدواء يطفي.",x:["","Enterococcus.","لا.","fluoroquinolones."]}]},
{f:"Enterococcus: الصفات",v:[
 {q:"Enterococci can grow in:",o:["40% bile or 6.5% NaCl","only chocolate agar","alkaline peptone only","no artificial media"],w:"40 مرارة و 6.5 ملح.",x:["","Neisseria.","Vibrio.","Treponema."]},
 {q:"Enterococcus belongs to Lancefield group:",o:["D","A","B","C"],w:"Group D.",x:["","S. pyogenes.","S. agalactiae.","لا."]},
 {q:"Besides UTI, Enterococcus may cause:",o:["endocarditis and wound infection","gas gangrene","typhoid fever","plague"],w:"wound, endocarditis, bacteremia, sepsis.",x:["","C. perfringens.","S. typhi.","Yersinia."]}]},
{f:"VRE",v:[
 {q:"Vancomycin resistance in Enterococcus is due to:",o:["acquisition of vanA","loss of the capsule","urease","P fimbriae"],w:"vanA = Vancomycin.",x:["","لا.","لا.","لا."]},
 {q:"Which species cause most enterococcal infections?",o:["E. faecalis and E. faecium","E. coli and E. faecium","S. aureus and S. saprophyticus","E. faecalis and P. mirabilis"],w:"faecalis و faecium.",x:["","E. هنا Escherichia.","Staph.","لا."]},
 {q:"Why is treating Enterococcus difficult?",o:["It is intrinsically resistant to most antibiotics and has acquired more resistance","It lives inside cells only","It is a virus","It has no cell wall"],w:"intrinsic + acquired.",x:["","Chlamydia.","لا.","لا."]}]},
{f:"العينة",v:[
 {q:"The preferred urine sample is:",o:["midstream urine before antibiotics","first drops after antibiotics","urine from the drainage bag","any sample kept 6 hours at room temperature"],w:"MSU قبل المضاد.",x:["","تلوث + مضاد.","ملوث.","ساعتين بس."]},
 {q:"The sample cannot reach the laboratory for 5 hours. You should:",o:["refrigerate it","leave it at room temperature","add an antibiotic","warm it to 37°C"],w:"الثلاجة توقف overgrowth.",x:["","تتكاثر.","يذبحها.","تتكاثر أسرع."]},
 {q:"What would happen if urine stood 6 hours at room temperature before culture?",o:["A falsely high bacterial count","No change","All bacteria would die","Stones would form"],w:"bacterial overgrowth.",x:["","يتغير.","لا.","لا."]}]},
{f:"التصوير والمجهر",v:[
 {q:"Imaging recommended for recurrent or complicated UTI is:",o:["ultrasound","brain MRI","chest X-ray","colonoscopy"],w:"Ultrasound.",x:["","لا.","لا.","لا."]},
 {q:"Urine microscopy looks for:",o:["WBCs, RBCs, bacteria and casts","bilirubin and ALT","toxin A and B","HBsAg"],w:"أربع أشياء.",x:["","كبد.","C. difficile.","HBV."]},
 {q:"Which test decides the most effective antibiotic?",o:["Culture and sensitivity","Microscopy","Ultrasound","Urine colour"],w:"sensitivity.",x:["","يشوف بس.","تشريح.","لا."]}]},
{f:"علاج Cystitis",v:[
 {q:"Empirical therapy of uncomplicated cystitis is given for:",o:["3 or 5 days","10–14 days","4–6 weeks","6 months"],w:"3 أو 5.",x:["","complicated.","مدة الشفاء لحالها.","لا."]},
 {q:"Empirical choice for cystitis is based on all EXCEPT:",o:["the final culture result","common community pathogens","local resistance trends","patient risk factors"],w:"Empiric = قبل النتيجة.",x:["","يدخل.","يدخل.","يدخل."]},
 {q:"In about 40% of patients, uncomplicated cystitis:",o:["resolves spontaneously within 4–6 weeks","becomes septicemia","causes stones","needs a catheter"],w:"self-limiting. بس المضاد يقصرها.",x:["","لا.","Proteus.","لا."]}]},
{f:"أدوية UTI ⭐",v:[
 {q:"Trimethoprim–sulfamethoxazole acts on:",o:["the folate pathway at two steps","DNA gyrase","the 50S ribosome","cell wall synthesis"],w:"dual antimetabolite.",x:["","fluoroquinolones.","لا.","لا."]},
 {q:"Which drug class has poor activity against enterococci?",o:["Fluoroquinolones","Trimethoprim","Nitrofurantoin","None of them"],w:"نص السلايد: poor activity vs enterococci.",x:["","عيبه المقاومة.","عيبه البول القلوي.","لا."]},
 {q:"Culture shows S. saprophyticus and the urine is acidic. A suitable urinary antiseptic is:",o:["Nitrofurantoin","Ciprofloxacin","Trimethoprim","Oral vancomycin"],w:"active vs E. coli و S. saprophyticus.",x:["","مو antiseptic.","antimetabolite.","C. difficile."]}]},
{f:"علاج Complicated",v:[
 {q:"Pyelonephritis requires therapy for:",o:["10–14 days","1 day","3 days","5 days"],w:"10–14.",x:["","لا.","cystitis.","cystitis."]},
 {q:"In a hospital-acquired recurrent UTI, the antibiotic should be:",o:["tailored to the sensitivity pattern","the same as for simple cystitis","stopped after 3 days","nitrofurantoin always"],w:"ميكروبات مقاومة.",x:["","لا.","لا.","لا."]},
 {q:"The most useful step in a persistent catheter-associated UTI is:",o:["removing the catheter if possible","increasing its duration","opening the system","giving bismuth"],w:"الـbiofilm يطلع معها.",x:["","لا.","لا.","لا."]}]}],
cases:[
{t:"عروس بشهر العسل",s:"A 23-year-old woman has burning urination and frequency for two days. No fever. Gram-positive cocci in clusters, coagulase-negative.",qs:[["The diagnosis?",["Cystitis","Pyelonephritis","Prostatitis","Epididymo-orchitis"],"بدون حرارة = مثانة."],["The organism?",["S. saprophyticus","S. aureus","E. coli","Enterococcus"],"Coagulase − + شابة."],["Duration of empirical therapy?",["3 or 5 days","10–14 days","6 weeks","One year"],"Uncomplicated."]]},
{t:"أبو حصوة",s:"A 50-year-old man has fever, flank pain and a large kidney stone. Urine pH is 8.6. The culture swarms over the plate and does not ferment lactose.",qs:[["The organism?",["Proteus mirabilis","E. coli","Klebsiella pneumoniae","Enterococcus faecalis"],"Swarming + stone + non-lactose."],["The enzyme behind the stone?",["Urease","Hemolysin","Coagulase","DNA gyrase"],"Urea ← ammonia ← قلوي."],["Which drug should be avoided?",["Nitrofurantoin","A drug chosen by sensitivity","Ciprofloxacin if sensitive","TMP–SMX if sensitive"],"ما يشتغل بالبول القلوي."]]},
{t:"قسطرة من أسبوع",s:"A 74-year-old in intensive care has had a urinary catheter for 8 days. Urine grows Gram-positive cocci in pairs that grow in 6.5% NaCl and resist vancomycin.",qs:[["The organism?",["Enterococcus faecium","S. saprophyticus","Group B Streptococcus","Proteus mirabilis"],"6.5% NaCl + مستشفى."],["The resistance gene?",["vanA","P fimbriae gene","urease gene","CagA"],"VRE."],["What protects bacteria on the catheter?",["Biofilm","Endospore","Dane particle","Lactobacilli"],"بعد يومين."]]},
{t:"طفلة تتكرر معها",s:"A 4-year-old girl has a third febrile UTI. Imaging shows urine moving from the bladder back to the kidneys. The culture is E. coli.",qs:[["The abnormality?",["Vesicoureteral reflux","Renal calculi","Prostatic hypertrophy","Urethral stricture"],"رجوع البول."],["Which E. coli factor helps it bind the epithelium?",["P fimbriae","vanA","Swarming","LT"],"تتسلق."],["The first imaging test?",["Ultrasound","Colonoscopy","Pap smear","Lumbar puncture"],"Recurrent = ultrasound."]]}]
};
