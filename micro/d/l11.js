// Lecture 11: STI. Every fact comes from the marked slides. In every question option 0 is the right one (shuffled when shown).
export default {
id:'11', title:'STI', ar:'الأمراض المنقولة جنسيًا', color:'#a678d8', theme:'virus',
scope:'معك: **Syphilis** و **Chlamydia** و **Gonorrhea** و **HIV**. الدكتور شطب: genital herpes، genital warts، **علاج** gonorrhea، والأمراض المصاحبة للـAIDS. وكتب «الفروقات مهمة».',
objectives:[
["كيف شكل Treponema؟","**Spirochete** طويلة وملفوفة، تتحرك بـ **endoflagella**، وما تنزرع. تشوفها بـ **dark-field**."],
["وش مراحل Syphilis؟","Primary: قرحة **ما توجع**. Secondary: طفح على **الكفوف والأقدام**. Latent: ولا شي. Tertiary: **gummas** ومخ وقلب."],
["وش شكلين Chlamydia؟","**EB** = معدي وبرا الخلية. **RB** = يتكاثر جوا الخلية."],
["كيف تفرق Gonorrhea عن Chlamydia؟","Gonorrhea: صديد **أصفر كريمي**. ‏Chlamydia: ‏**nonpurulent**."],
["وش جينات HIV الثلاث؟","**gag** = structural، ‏**pol** = enzymes، ‏**env** = ‏gp160."],
["كيف يدخل HIV؟","**CD4** + ‏**CCR5 أو CXCR4**. ‏gp120 يمسك و gp41 يدمج."]],
zubda:[
["🌀","Syphilis = زنبرك","**T. pallidum**، ‏dark-field، وعلاجها **Penicillin G** بكل المراحل."],
["🔴","Chancre ما توجع","Primary: ‏**painless hard chancre**. تروح لحالها بس **المرض باقي**."],
["✋","كفوف وأقدام","Secondary: ‏maculopapular rash + ‏**condylomas**."],
["🫀","Tertiary","بعد سنين: ‏**gummas**، ‏neurosyphilis، ‏aortitis و aneurysm."],
["🥶","Jarisch–Herxheimer","حرارة ورجفة **بعد** المضاد من موت البكتيريا. مو حساسية."],
["🔋","Chlamydia بدون بطارية","ما تصنع **ATP** ← لازم تسكن جوا الخلية."],
["🥚","EB و RB","**E** = Enter/Elementary، ‏**R** = Replicate."],
["🫘","Gonorrhea حبتين فاصوليا","Gram − **diplococci**، ‏oxidase + catalase +، ‏**Thayer-Martin**."],
["🟡","لون الإفراز يفضح","أصفر كريمي = Gonorrhea. ‏شفاف = Chlamydia."],
["👁️","عين المولود","Gonorrhea ← ‏**ophthalmia neonatorum** (عمى بسرعة). ‏Chlamydia ← ‏**inclusion conjunctivitis**."],
["🧬","HIV","Enveloped ssRNA **retrovirus**، يصيد **CD4+ T-helper**."]],
summary:[
{h:"Syphilis بالمراحل",t:[["المرحلة","متى","العلامة"],["Primary","2–10 أسابيع","Painless hard chancre"],["Secondary","2–10 أسابيع بعد ما تطيب","Rash (palms + soles), condylomas"],["Latent","—","No symptoms, serology +"],["Tertiary","سنين","Gummas, neurosyphilis, aortitis"]],b:["**Congenital**: من المشيمة ← miscarriage, stillbirth, interstitial keratitis.","العلاج: **Penicillin G** لكل المراحل."]},
{h:"Chlamydia",b:["Obligate intracellular، ما تصنع ATP، و Gram stain ما يفيد.","رجال: ‏nongonococcal urethritis + epididymitis.","حريم: ‏urethritis, cervicitis, **PID** ← sterility أو ectopic pregnancy.","**LGV**: ‏papule ما يوجع ← ‏**buboes** توجع.","مولود: ‏inclusion conjunctivitis أو pneumonia.","العلاج: **doxycycline** للكبار، و **azithromycin** للرضع والحوامل."]},
{h:"Gonorrhea",b:["Gram − diplococci زي الفاصوليا، ‏nonmotile، ‏oxidase + و catalase +.","رجال: ‏acute urethritis + صديد **أصفر كريمي**.","حريم: ‏endocervix ← ‏**salpingitis** ← عقم 20%.","منتشر: جلد + tenosynovitis + ‏**suppurative arthritis**.","مولود: ‏**ophthalmia neonatorum**."]},
{h:"HIV",t:[["الجين","يصنع"],["gag","Structural proteins"],["pol","Reverse transcriptase, integrase, protease"],["env","gp160 → gp120 + gp41"]],b:["Acute ← ‏Chronic (CD4 ينزل بهدوء) ← ‏**AIDS**."]}],
big:[
{h:"١. T. pallidum",b:["Long, slender, helically coiled spirochetes، من **6 إلى 14** لفة وأطراف مدببة.","تتحرك وتلف حول **endoflagella (axial filaments)** بالـperiplasmic space.","تركيبها Gram − بس تنصبغ ضعيف بـ aniline dyes ← ‏**dark-field, immunofluorescence, silver**.","Obligate human pathogen، ما انزرعت continuously على artificial media.","تلصق بأطرافها، وعندها **glycosaminoglycan coat** ← molecular mimicry تتخفى فيه.","ما تطلع exotoxins تقليدية."]},
{h:"٢. مراحل Syphilis بالتفصيل",b:["تدخل من mucous membrane سليم أو جلد مجروح، وتنتشر بالـlymphatics والدم.","**Primary**: ‏hard chancre قاعدتها نظيفة، وتطيب لحالها. Healing **لا يعني** الشفاء.","**Secondary**: ‏red maculopapular rash، و **condylomas** (broad, moist, painless) بالأماكن الرطبة. وممكن meningitis, hepatitis, chorioretinitis, nephritis.","**Latent**: ‏serology موجبة. يبقى كذا، أو يرجع secondary، أو يصير tertiary.","**Tertiary**: ‏gummas (granulomatous) بالجلد أو العظم، ‏neurosyphilis، ‏aortitis أو aortic aneurysm.","**Congenital**: ‏miscarriage, stillbirth, neonatal death، ومرض خلقي مع **interstitial keratitis**."]},
{h:"٣. Chlamydia بالتفصيل",b:["بكتيريا صغيرة. دورتها **biphasic**: ‏EB يدخل ← يصير RB ← يتكاثر ← يرجع EB ويطلع.","EB: ‏infectious, environmentally stable. ‏RB: ‏replicative, metabolically active.","تصيب **eye, genitals, lung** حسب serovar.","LGV: ‏initial painless papule أو ulcer تطيب ← ‏inguinal nodes تكبر وتوجع (**buboes**) ← abscess وتطلع صديد."]},
{h:"٤. Gonorrhea: الأسلحة",t:[["السلاح","وش يسوي"],["Pili","Attachment + resist phagocytosis"],["Por proteins","Pores, invasion, block phagosome–lysosome fusion"],["Opa proteins","Adherence + invasion, opaque colonies"],["LOS","Endotoxin, ciliary loss in fallopian tubes"],["IgA1 protease","Splits mucosal IgA1"],["Antigenic variation","Switches pili, Opa, LOS"]],b:["Fastidious aerobe على **chocolate agar** أو **modified Thayer-Martin**.","LOS = ‏LPS بدون long O antigen."]},
{h:"٥. Gonorrhea: الرحلة",b:["تلصق على **non-ciliated** cells ← ‏LOS يخرب cilia الجيران ← ‏endocytosis.","تعيش وتتكاثر داخل vacuole ← تعبر الخلية ← ‏subepithelial tissue ← التهاب.","ممكن توصل الدم: ‏hemorrhagic papules و pustules، ‏tenosynovitis، ‏suppurative arthritis (ركبة، كاحل، رسغ).","❌ العلاج مشطوب (كان ceftriaxone)."]},
{h:"٦. HIV: التكاثر ست خطوات",b:["**1 Attachment**: ‏gp120 يمسك CD4 + CCR5/CXCR4.","**2 Fusion**: ‏gp41 يدمج الغشائين.","**3 Reverse transcription**: ‏RNA ← DNA.","**4 Integration**: ‏integrase يدخل DNA، وممكن latency.","**5 Synthesis & assembly**.","**6 Budding & maturation**: ‏**protease** ينضج الفيروس.","الانتقال: ‏sexual، ‏blood، ومن الأم (pregnancy, delivery, breastfeeding)."]}],
links:[
["treponema","زنبرك ما يوجع","قرحة **صلبة** وما توجع. ‏**S**yphilis = **S**piral = **S**ilent sore."],
["treponema","1 قرحة، 2 كفين، 3 قلب","واحد = قرحة وحدة. اثنين = كفين وقدمين. ثلاثة = خراب ثلاثي: جلد، مخ، قلب."],
["chlamydia","Chlamydia = طفيلي بدون شاحن","ما عندها ATP، تسرق شحنك من **جوا** الخلية."],
["chlamydia","EB و RB","**E** = Entry. ‏**R** = Reproduce."],
["gonorrhoeae","Gono = جونو أصفر","حبتين فاصوليا وصديد كريمي أصفر. وهي **P**urulent."],
["gonorrhoeae","Pili Por Opa","**P**ili تمسك، ‏**Por** تفتح pore، ‏**Opa** تخلي المستعمرة **opa**que."],
["hiv","gag pol env","**gag** = غلاف الأكل (الهيكل)، ‏**pol** = بوليس الإنزيمات، ‏**env** = envelope."],
["hiv","120 قبل 41","الكبير **120** يمسك الباب، والصغير **41** يدخلك."]],
microbes:[
{id:'treponema',n:'Treponema pallidum',tag:'الزنبرك المتخفي',shape:'Spirochete, 6–14 turns, endoflagella',dis:'Syphilis (primary, secondary, latent, tertiary, congenital)',tr:'Sexual, transplacental',dx:'Dark-field, immunofluorescence, silver. Never cultured',rx:'Penicillin G (all stages)',key:'Painless chancre'},
{id:'chlamydia',n:'Chlamydia trachomatis',tag:'بدون شاحن',shape:'Obligate intracellular · EB + RB',dis:'Nongonococcal urethritis, PID, LGV, neonatal conjunctivitis / pneumonia',tr:'Sexual, mother to infant at birth',dx:'Gram stain not useful',rx:'Doxycycline (adults), azithromycin (infants, pregnant)',key:'No ATP'},
{id:'gonorrhoeae',n:'Neisseria gonorrhoeae',tag:'حبتين فاصوليا',shape:'Gram − kidney-bean diplococci · nonmotile',dis:'Purulent urethritis, salpingitis, arthritis, ophthalmia neonatorum',tr:'Exclusively sexual (and birth)',dx:'Oxidase + · catalase + · chocolate / MTM agar',rx:'مشطوب من الدكتور',key:'Yellow creamy pus'},
{id:'hiv',n:'HIV',tag:'صياد الـCD4',shape:'Enveloped ssRNA retrovirus',dis:'Acute → chronic → AIDS',tr:'Sexual, blood, mother to child',dx:'gag, pol, env',rx:'—',key:'CD4 + CCR5 / CXCR4'}],
compare:[
{h:"⭐ Gonorrhea ضد Chlamydia",t:[["","Gonorrhea","Chlamydia"],["الشكل","Gram − diplococci","Obligate intracellular, Gram variable"],["الزراعة","Chocolate / MTM","Cells only"],["Discharge","Yellow, creamy, purulent","Nonpurulent"],["الحريم","Salpingitis, 20% infertility","PID, sterility, ectopic"],["عين المولود","Ophthalmia neonatorum","Inclusion conjunctivitis"],["زيادة","Arthritis","LGV, neonatal pneumonia"]]},
{h:"قرحة توجع ولا لا؟",t:[["","Syphilis","LGV"],["البداية","Painless hard chancre","Painless papule / ulcer"],["العقد","—","Painful buboes"],["بعدين","Rash on palms + soles","Abscess, pus"]]},
{h:"EB ضد RB",t:[["","EB","RB"],["Infectious","✅","❌"],["Replicates","❌","✅"],["المكان","Outside, stable","Inside the cell"]]},
{h:"gp120 ضد gp41",t:[["","gp120","gp41"],["الوظيفة","Attachment to CD4","Fusion"],["من وين","gp160 (env)","gp160 (env)"]]}],
facts:[
{f:"شكل Treponema",v:[
 {q:"Treponema pallidum is a:",o:["helically coiled spirochete","Gram-negative diplococcus","Gram-positive rod","naked RNA virus"],w:"زنبرك.",x:["","Neisseria.","لا.","لا."]},
 {q:"Which method is used to see T. pallidum?",o:["Dark-field microscopy","Ordinary Gram stain","Chocolate agar culture","Acid-fast stain"],w:"تنصبغ ضعيف ← dark-field أو silver أو immunofluorescence.",x:["","ضعيف.","ما تنزرع.","mycobacteria."]},
 {q:"Why can the laboratory not grow T. pallidum for sensitivity testing?",o:["It has never been cultured continuously on artificial media","It dies in the presence of ATP","It needs 6.5% NaCl","It is a virus"],w:"Obligate human pathogen.",x:["","لا.","Enterococcus.","بكتيريا."]}]},
{f:"حركة وتخفي Treponema",v:[
 {q:"T. pallidum moves by means of:",o:["endoflagella in the periplasmic space","a single polar flagellum","swarming flagella","pili"],w:"axial filaments جوا.",x:["","Vibrio.","Proteus.","للالتصاق."]},
 {q:"The glycosaminoglycan coat of T. pallidum helps it to:",o:["evade the immune system by molecular mimicry","split IgA1","produce exotoxin","make ATP"],w:"لابس لبسنا فما نعرفه.",x:["","Neisseria.","ما عنده.","لا."]},
 {q:"Tissue damage in syphilis is NOT due to traditional exotoxins. Which statement follows?",o:["Fever after treatment comes from products of dying spirochetes","The bacterium is harmless","Antitoxin is the treatment","It needs a plasmid toxin"],w:"Jarisch–Herxheimer.",x:["","لا.","Botulism.","لا."]}]},
{f:"Primary syphilis",v:[
 {q:"The lesion of primary syphilis is a:",o:["painless hard chancre","painful shallow ulcer","maculopapular rash","gumma"],w:"صلبة وما توجع.",x:["","herpes.","secondary.","tertiary."]},
 {q:"A patient's genital ulcer healed by itself after a month, so he refuses treatment. The best answer is:",o:["Healing does not mean the infection is cured","He is now immune for life","Healing proves it was not syphilis","Only the partner needs treatment"],w:"السلايد: Healing does not mean the infection is cured.",x:["","لا.","لا، هذي طبيعته.","لا."]},
 {q:"The chancre appears after exposure by about:",o:["2–10 weeks","1–6 hours","1–2 days","several years"],w:"2–10 أسابيع.",x:["","food poisoning.","Rota.","tertiary."]}]},
{f:"Secondary syphilis",v:[
 {q:"A red maculopapular rash on the palms and soles indicates:",o:["secondary syphilis","primary syphilis","latent syphilis","disseminated gonorrhea"],w:"اثنين = كفين.",x:["","قرحة.","ولا شي.","hemorrhagic pustules."]},
 {q:"Condylomas in secondary syphilis are:",o:["broad, moist, painless lesions in warm areas","dry painful ulcers","bone granulomas","lymph nodes full of pus"],w:"broad + moist + painless.",x:["","لا.","gummas.","buboes."]},
 {q:"Why can secondary syphilis cause hepatitis or meningitis?",o:["The bacteria spread through the blood to any organ","The chancre grows inwards","A toxin blocks acetylcholine","T-helper cells are destroyed"],w:"multiply and spread via the blood.",x:["","لا.","Botulism.","HIV."]}]},
{f:"Latent و Tertiary",v:[
 {q:"In latent syphilis:",o:["the patient has no symptoms but serology is positive","the rash is at its peak","serology is negative","the infection is gone"],w:"نايم مو ميت.",x:["","secondary.","موجبة.","still present."]},
 {q:"Gummas are:",o:["granulomatous lesions of skin or bone in tertiary syphilis","vesicles of herpes","painful inguinal nodes","painless ulcers of primary syphilis"],w:"3 = gumma.",x:["","لا.","LGV.","chancre."]},
 {q:"A 60-year-old with positive syphilis serology has an aortic aneurysm. This is:",o:["tertiary syphilis","latent syphilis","congenital syphilis","secondary syphilis"],w:"قلب ومخ بعد سنين.",x:["","بدون أعراض.","مولود.","طفح."]}]},
{f:"Congenital وعلاج syphilis",v:[
 {q:"Congenital syphilis is transmitted:",o:["across the placenta","by breast milk only","by droplets","by contaminated food"],w:"transplacental.",x:["","لا.","لا.","لا."]},
 {q:"The drug of choice for ALL stages of syphilis is:",o:["Penicillin G","Doxycycline","Ceftriaxone","Azithromycin"],w:"Penicillin G.",x:["","Chlamydia.","gonorrhea.","Chlamydia بالحامل."]},
 {q:"A child is born with interstitial keratitis after the mother had untreated disease. The mother's infection was:",o:["syphilis","gonorrhea","Chlamydia","HIV"],w:"interstitial keratitis = congenital syphilis.",x:["","ophthalmia neonatorum.","inclusion conjunctivitis.","لا."]}]},
{f:"Jarisch–Herxheimer",v:[
 {q:"The Jarisch–Herxheimer reaction is caused by:",o:["products released from dying spirochetes","allergy to penicillin","a superinfection","HIV replication"],w:"تموت وترمي زبالتها.",x:["","تشبهها بس لا.","لا.","لا."]},
 {q:"Hours after the first penicillin dose for syphilis a patient has fever and chills but no rash or wheeze. Most likely:",o:["Jarisch–Herxheimer reaction","penicillin anaphylaxis","tertiary syphilis","treatment failure"],w:"حرارة ورجفة بس.",x:["","ضيق نفس وطفح.","سنين.","بالعكس، البكتيريا تموت."]},
 {q:"This reaction shows that the antibiotic is:",o:["killing the spirochetes","not working","contaminated","blocking folate"],w:"dying or killed spirochetes.",x:["","يشتغل.","لا.","لا."]}]},
{f:"Chlamydia: ليش جوا الخلية",v:[
 {q:"Chlamydia is an obligate intracellular bacterium because it:",o:["cannot synthesize its own ATP","has no DNA","needs iron from transferrin","is killed by oxygen"],w:"بدون شاحن.",x:["","عنده.","لا.","لا."]},
 {q:"Why is Gram stain not useful for Chlamydia?",o:["The result is variable","It is a spirochete","It is a virus","It has no envelope"],w:"Gram variable رغم إن الجدار يشبه Gram −.",x:["","لا.","بكتيريا.","لا."]},
 {q:"A urethral discharge shows neutrophils but no bacteria on Gram stain, and nothing grows on chocolate agar. Think of:",o:["Chlamydia trachomatis","Neisseria gonorrhoeae","E. coli","Enterococcus"],w:"جوا الخلايا ما تطلع بالصبغة ولا الأقار.",x:["","diplococci وتنمو.","تنمو.","تنمو."]}]},
{f:"EB ضد RB",v:[
 {q:"The infectious form of Chlamydia is the:",o:["elementary body","reticulate body","Dane particle","endospore"],w:"E = Entry.",x:["","يتكاثر.","HBV.","لا."]},
 {q:"A drug stops only the metabolically active, dividing form of Chlamydia. Which form is hit?",o:["Reticulate body","Elementary body","Both equally","Axial filament"],w:"R = Reproduce.",x:["","خامل ومستقر.","لا.","Treponema."]},
 {q:"Which order is correct in the Chlamydia cycle?",o:["EB enters → RB multiplies → EB released","RB enters → EB multiplies → RB released","EB multiplies outside → RB dies","RB survives outside for months"],w:"EB ← RB ← EB.",x:["","معكوس.","لا.","EB هو المستقر."]}]},
{f:"Chlamydia سريريًا",v:[
 {q:"In men Chlamydia typically causes:",o:["nongonococcal urethritis with nonpurulent discharge","creamy yellow discharge","a painless hard chancre","rash on the palms"],w:"nonpurulent.",x:["","gonorrhea.","syphilis.","syphilis."]},
 {q:"PID after Chlamydia may lead to:",o:["sterility or ectopic pregnancy","aortic aneurysm","gastric cancer","gummas"],w:"PID ← أنابيب تخرب.",x:["","syphilis.","H. pylori.","syphilis."]},
 {q:"A 3-week-old has mucopurulent conjunctivitis; later pneumonia develops. The mother most likely had:",o:["Chlamydia","gonorrhea","syphilis","HIV"],w:"عين + رئة = Chlamydia.",x:["","عين وعمى سريع.","keratitis.","لا."]}]},
{f:"LGV",v:[
 {q:"Lymphogranuloma venereum is caused by:",o:["Chlamydia trachomatis","Treponema pallidum","Neisseria gonorrhoeae","HSV-2"],w:"LGV = Chlamydia.",x:["","chancre.","لا.","لا."]},
 {q:"The buboes of LGV are:",o:["enlarged, painful, tender inguinal nodes","painless broad warts","skin granulomas","shallow ulcers of the colon"],w:"painful + inguinal.",x:["","condyloma.","gumma.","Shigella."]},
 {q:"A painless genital papule healed; two weeks later painful groin nodes drain pus. How is this different from syphilis?",o:["In syphilis the chancre is not followed by painful suppurating buboes","In syphilis the ulcer is painful","Syphilis never affects skin","LGV shows rash on the soles"],w:"buboes بصديد = LGV.",x:["","painless.","غلط.","syphilis."]}]},
{f:"علاج Chlamydia",v:[
 {q:"In a pregnant woman with Chlamydia the preferred drug is:",o:["azithromycin","doxycycline","penicillin G","tetracycline"],w:"حامل ورضيع = azithromycin.",x:["","للكبار بس.","syphilis.","نفس عائلة doxy."]},
 {q:"Doxycycline for Chlamydia is used:",o:["only in adults","in newborns","in pregnancy","in all ages"],w:"use only for adults.",x:["","لا.","لا.","لا."]},
 {q:"Doxycycline belongs to the:",o:["tetracyclines","macrolides","cephalosporins","fluoroquinolones"],w:"tetracycline.",x:["","azithromycin.","ceftriaxone.","cipro."]}]},
{f:"شكل Neisseria gonorrhoeae",v:[
 {q:"N. gonorrhoeae is a:",o:["Gram-negative kidney bean-shaped diplococcus","Gram-positive diplococcus","Gram-negative motile rod","spirochete"],w:"فاصوليتين Gram −.",x:["","pneumococcus.","لا.","Treponema."]},
 {q:"Which medium suits N. gonorrhoeae?",o:["Modified Thayer-Martin agar","Alkaline peptone water","6.5% NaCl broth","None, it cannot be cultured"],w:"chocolate أو MTM.",x:["","Vibrio.","Enterococcus.","Treponema."]},
 {q:"A colony is oxidase-positive and catalase-positive; microscopy shows nonmotile Gram-negative diplococci. The patient has:",o:["gonorrhea","syphilis","Chlamydia infection","cholera"],w:"oxidase + catalase +.",x:["","ما تنزرع.","ما تنزرع بالأقار.","comma."]}]},
{f:"أسلحة Gonorrhea ١",v:[
 {q:"Which gonococcal factor gives colonies an opaque look and promotes invasion?",o:["Opa proteins","Por proteins","Pili","IgA1 protease"],w:"Opa = Opaque.",x:["","pores.","مسك.","يقص IgA."]},
 {q:"Gonococci survive inside neutrophils because phagosome–lysosome fusion is blocked by:",o:["Por proteins","LOS","Opa proteins","IgA1 protease"],w:"Por.",x:["","endotoxin.","التصاق.","mucosa."]},
 {q:"A gonococcus without pili would mainly fail to:",o:["attach to host cells and resist phagocytosis","split IgA1","kill ciliated cells","grow on chocolate agar"],w:"pili = مسك + مقاومة البلع.",x:["","protease.","LOS.","ينمو."]}]},
{f:"أسلحة Gonorrhea ٢",v:[
 {q:"Ciliary loss in the fallopian tubes is due to:",o:["LOS","Opa proteins","IgA1 protease","catalase"],w:"LOS = endotoxin.",x:["","لا.","لا.","لا."]},
 {q:"LOS differs from LPS because it lacks:",o:["long O-antigen side chains","lipid A","toxicity","a core"],w:"نفس السم بدون O.",x:["","موجود.","سام.","موجود."]},
 {q:"Why can the same person get gonorrhea again and again?",o:["Antigenic variation of pili, Opa and LOS","The bacteria hide in ganglia","Vaccination weakens immunity","It integrates into DNA"],w:"يغير ملابسه كل مرة.",x:["","HSV.","لا.","HIV و HBV."]}]},
{f:"رحلة Gonorrhea",v:[
 {q:"Gonococci attach first to:",o:["non-ciliated epithelial cells","ciliated epithelial cells","CD4+ T cells","hepatocytes"],w:"يمسك non-ciliated، ويخرب ciliated جنبها.",x:["","تتضرر بالـLOS.","HIV.","hepatitis."]},
 {q:"After attachment, the gonococcus enters the cell by:",o:["endocytosis","fusion through gp41","M cell transport","breaking tight junctions"],w:"endocytosis ← vacuole.",x:["","HIV.","Salmonella.","لا."]},
 {q:"Where do gonococci cause the main inflammation?",o:["Subepithelial connective tissue","Dorsal root ganglia","Periplasmic space","Bile ducts"],w:"تعبر الخلية وتنزل تحت.",x:["","HSV.","لا.","لا."]}]},
{f:"Gonorrhea سريريًا",v:[
 {q:"The urethral discharge of gonorrhea is:",o:["yellow, creamy and purulent","clear and nonpurulent","bloody","absent"],w:"أصفر كريمي.",x:["","Chlamydia.","لا.","لا."]},
 {q:"A sexually active woman has fever, skin pustules and a hot swollen knee. The likely cause is:",o:["disseminated gonococcal infection","tertiary syphilis","LGV","chronic HIV"],w:"جلد + مفصل.",x:["","سنين.","groin.","لا."]},
 {q:"About 20% of women with gonococcal salpingitis develop:",o:["infertility","aneurysm","AIDS","liver cancer"],w:"الأنابيب تتندب.",x:["","لا.","لا.","لا."]}]},
{f:"عين المولود",v:[
 {q:"Ophthalmia neonatorum is caused by:",o:["N. gonorrhoeae","T. pallidum","HPV","HIV"],w:"وتعمي بسرعة.",x:["","keratitis.","لا.","لا."]},
 {q:"Which newborn eye infection can rapidly cause blindness if untreated?",o:["Ophthalmia neonatorum","Inclusion conjunctivitis","Interstitial keratitis","Chorioretinitis"],w:"Gonorrhea أخطر على العين.",x:["","Chlamydia.","syphilis.","secondary syphilis."]},
 {q:"Both gonorrhea and Chlamydia reach the newborn:",o:["during birth","through the placenta early in pregnancy","by droplets after birth","by breast milk"],w:"وقت الولادة. أما syphilis من المشيمة.",x:["","syphilis.","لا.","HIV."]}]},
{f:"HIV: التعريف",v:[
 {q:"HIV is a:",o:["enveloped single-stranded RNA retrovirus","naked DNA virus","bacterium without ATP","dsRNA reovirus"],w:"retro = يرجع RNA إلى DNA.",x:["","لا.","Chlamydia.","Rota."]},
 {q:"The main target cell of HIV is the:",o:["CD4+ T-helper cell","hepatocyte","enterocyte","red blood cell"],w:"CD4.",x:["","HBV.","Rota.","لا."]},
 {q:"Which is NOT a route of HIV transmission in the lecture?",o:["Sharing food","Breastfeeding","Blood exposure","Sexual contact"],w:"الأكل ما ينقل.",x:["","ينقل.","ينقل.","ينقل."]}]},
{f:"جينات HIV",v:[
 {q:"The pol gene of HIV encodes:",o:["reverse transcriptase, integrase and protease","gp120 and gp41","the capsid only","CCR5"],w:"pol = إنزيمات.",x:["","env.","gag.","بروتين الإنسان."]},
 {q:"A drug binds the product of the env gene. Which protein could it be?",o:["gp41","integrase","reverse transcriptase","protease"],w:"env ← gp160 ← gp120 + gp41.",x:["","pol.","pol.","pol."]},
 {q:"The gag gene encodes:",o:["structural proteins","viral enzymes","envelope glycoproteins","T-cell receptors"],w:"gag = الهيكل.",x:["","pol.","env.","لا."]}]},
{f:"دخول HIV",v:[
 {q:"Which HIV protein binds CD4?",o:["gp120","gp41","integrase","protease"],w:"120 يمسك.",x:["","يدمج.","DNA.","نضج."]},
 {q:"A person's T cells have CD4 but no functional CCR5 or CXCR4. HIV would:",o:["fail to enter the cells","enter faster","integrate without entry","bud normally"],w:"لازم CD4 **ومعه** coreceptor.",x:["","لا.","لا.","لا."]},
 {q:"The role of gp41 is:",o:["membrane fusion","binding to CD4","making DNA from RNA","cutting viral proteins"],w:"41 يدخلك.",x:["","gp120.","RT.","protease."]}]},
{f:"تكاثر HIV",v:[
 {q:"Which is the correct order?",o:["Attachment → fusion → reverse transcription → integration → assembly → budding","Fusion → attachment → integration → reverse transcription → budding","Attachment → integration → fusion → budding → assembly","Budding → fusion → attachment → integration"],w:"امسك، ادخل، اقلب، اندمج، اصنع، اطلع.",x:["","الترتيب غلط.","لا.","لا."]},
 {q:"HIV latency becomes possible after:",o:["integration of viral DNA into host DNA","binding of gp120","budding","release of LOS"],w:"يتخبى بـDNA الخلية.",x:["","بداية.","نهاية.","Neisseria."]},
 {q:"Blocking the viral protease would give:",o:["immature, non-functional virions","no attachment to CD4","no viral DNA","destruction of gp41"],w:"protease enables maturation.",x:["","gp120.","RT.","لا."]}]},
{f:"مراحل HIV",v:[
 {q:"The chronic stage of HIV is marked by:",o:["few symptoms with gradual CD4+ decline","a painless chancre","sudden loss of all CD4+ cells in a day","complete viral clearance"],w:"هادي بس CD4 تنزل.",x:["","syphilis.","لا.","لا."]},
 {q:"AIDS is defined by:",o:["severe immunodeficiency with defining illnesses","the first positive test","a sore throat","a high CD4 count"],w:"المرحلة 3.",x:["","لا.","لا.","لا."]},
 {q:"A man with HIV feels well for years without treatment. What is happening?",o:["CD4+ cells are slowly decreasing","The virus has been cleared","He is immune","The virus became a DNA virus outside cells"],w:"Often asymptomatic; gradual CD4+ decline.",x:["","لا.","لا.","لا."]}]}],
cases:[
{t:"قرحة ما توجع",s:"A 28-year-old man has one firm, clean-based genital ulcer. It does not hurt. Dark-field microscopy shows moving spiral organisms.",qs:[["The diagnosis?",["Primary syphilis","Gonorrhea","LGV","Secondary syphilis"],"Painless hard chancre."],["The treatment?",["Penicillin G","Azithromycin","Acyclovir","Doxycycline only"],"كل المراحل."],["If untreated, the next sign in weeks is:",["Rash on palms and soles","Aortic aneurysm","Painful buboes","Creamy discharge"],"Secondary."]]},
{t:"صديد ولا شفاف؟",s:"Two men have dysuria. Mr A has thick yellow creamy discharge with Gram-negative diplococci. Mr B has a clear discharge and no bacteria are seen.",qs:[["Mr A has:",["Gonorrhea","Chlamydia","Syphilis","LGV"],"أصفر + diplococci."],["Mr B's organism depends on host cells because it lacks:",["ATP synthesis","a cell membrane","DNA","ribosomes"],"Chlamydia."],["A suitable drug for Mr B (an adult) is:",["Doxycycline","Penicillin G","Oral vancomycin","Nitrofurantoin"],"adults."]]},
{t:"عين المولود",s:"A 2-day-old baby has severe swollen eyes full of pus. The mother had no antenatal care. Gram stain shows Gram-negative diplococci.",qs:[["The condition is:",["Ophthalmia neonatorum","Inclusion conjunctivitis","Interstitial keratitis","Glaucoma"],"diplococci = gonorrhea."],["The main danger is:",["Blindness","Pneumonia","Deafness","Infertility"],"بسرعة."],["Which bacterial enzyme destroys mucosal antibody here?",["IgA1 protease","Urease","Reverse transcriptase","Coagulase"],"يقص IgA1."]]},
{t:"دم ملوث",s:"A 35-year-old was exposed to infected blood years ago. He is well, but his CD4+ count is falling slowly.",qs:[["The virus enters T cells using CD4 plus:",["CCR5 or CXCR4","sialyl Lewis X","HBGAs","HBsAg"],"coreceptor."],["He is in which stage?",["Chronic infection","AIDS","Acute infection","Latent syphilis"],"بدون أعراض و CD4 تنزل."],["Which enzyme turned the viral RNA into DNA?",["Reverse transcriptase","Integrase","Protease","DNA gyrase"],"RT."]]}]
};
