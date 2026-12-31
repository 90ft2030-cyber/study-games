// germ -> disease lists (classmates' summary, checked line by line against the slides) and look-alikes with what tells them apart
// MAP row: [germ, B|V, [diseases], the one sign in Arabic]
export const MAP = {
3: [
  ['Staphylococcus aureus', 'B', ['Impetigo', 'Cellulitis', 'Abscess', 'Furuncles (boils)', 'Carbuncles', 'Scalded skin syndrome', 'Toxic shock syndrome', 'Food poisoning', 'Pneumonia (rare)', 'Meningitis', 'Osteomyelitis', 'Acute bacterial endocarditis', 'Septic arthritis'], 'صديد متجمع + سموم'],
  ['Streptococcus pyogenes', 'B', ['Impetigo', 'Erysipelas', 'Cellulitis', 'Necrotising fasciitis', 'Pharyngitis', 'Scarlet fever', 'Streptococcal toxic shock syndrome'], 'أحمر ينتشر بسرعة'],
  ['Clostridium perfringens', 'B', ['Gas gangrene (clostridial myonecrosis)'], 'غاز بالعضل'],
  ['Cutibacterium acnes', 'B', ['Acne'], 'اسمه فيه acne'],
  ['Mycobacterium leprae', 'B', ['Leprosy'], 'leprae = leprosy'],
  ['Human papillomavirus (HPV)', 'V', ['Warts', 'Cervical cancer'], 'ثآليل'],
  ['Herpes simplex virus (HSV-1, HSV-2)', 'V', ['Cold sores', 'Genital herpes'], 'فوق وتحت'],
  ['Varicella-zoster virus (VZV)', 'V', ['Chickenpox (varicella)', 'Shingles (zoster)'], 'V أول، Z بعدين']],
5: [
  ['Streptococcus pyogenes', 'B', ['Pharyngitis and tonsillitis', 'Scarlet fever', 'Rheumatic fever', 'Acute glomerulonephritis', 'Pneumonia'], 'حلق، وبعده قلب أو كلى'],
  ['Haemophilus influenzae', 'B', ['Pharyngitis and tonsillitis', 'Acute otitis media', 'Acute sinusitis', 'Acute epiglottitis', 'Meningitis', 'Osteomyelitis', 'Exacerbation of chronic bronchitis'], 'بكتيريا، مو الإنفلونزا. epiglottitis حقته'],
  ['Streptococcus pneumoniae', 'B', ['Acute otitis media', 'Acute sinusitis'], 'أذن وجيوب'],
  ['Rhinovirus', 'V', ['Common cold'], 'زكام بس'],
  ['Coronavirus', 'V', ['Common cold'], 'زكام بس'],
  ['Adenovirus', 'V', ['Common cold', 'Pharyngitis and tonsillitis', 'Pharyngoconjunctival fever'], 'حلق + عين'],
  ['Parainfluenza virus', 'V', ['Common cold', 'Croup', 'Bronchitis', 'Bronchiolitis', 'Pneumonia'], 'ينزل درجة درجة، و Croup حقه'],
  ['Respiratory syncytial virus (RSV)', 'V', ['Common cold', 'Acute otitis media'], 'أشهر فيروس للأذن'],
  ['Influenza virus', 'V', ['Pharyngitis and tonsillitis'], 'فيروس'],
  ['SARS-CoV-2', 'V', ['Pharyngitis and tonsillitis'], 'كوفيد'],
  ['Epstein–Barr virus (EBV)', 'V', ['Infectious mononucleosis (glandular fever)', 'Pharyngitis'], 'مرض البوسة'],
  ['Cytomegalovirus (CMV)', 'V', ['Glandular fever-like illness', 'Congenital CMV', 'Interstitial pneumonitis', 'Colitis', 'Hepatitis', 'Retinitis', 'CNS lesions'], 'جنين أو مناعة طايحة'],
  ['Herpes simplex virus (HSV)', 'V', ['Painful oral ulcers'], 'قرح تعوّر بالفم'],
  ['Enterovirus', 'V', ['Painful oral ulcers'], 'قرح تعوّر بالفم'],
  ['Mumps virus', 'V', ['Parotitis (mumps)', 'Orchitis', 'Pancreatitis'], 'POP']],
6: [
  ['Corynebacterium diphtheriae', 'B', ['Diphtheria'], 'غشاء رمادي'],
  ['Bordetella pertussis', 'B', ['Pertussis (whooping cough)'], 'شهقة whoop'],
  ['Streptococcus pneumoniae', 'B', ['Pneumonia', 'Otitis media'], 'رقم 1 بالـCAP'],
  ['Haemophilus influenzae', 'B', ['Pneumonia'], 'CAP، ومع CF'],
  ['Klebsiella pneumoniae', 'B', ['Pneumonia'], 'مخاطي mucoid، برا المستشفى وداخله'],
  ['Staphylococcus aureus', 'B', ['Pneumonia'], 'HAP (MRSA) ومع CF'],
  ['Pseudomonas aeruginosa', 'B', ['Pneumonia', 'Burn infections', 'Sepsis', 'Endocarditis', 'Malignant otitis externa', 'Urinary tract infection', 'Diabetic foot ulcer'], 'أزرق مخضر وريحة عنب'],
  ['Acinetobacter baumannii', 'B', ['Hospital-acquired pneumonia', 'Line-associated bacteraemia', 'Burn and wound infections', 'Catheter-associated UTI'], 'مستشفى بس، ومقاوم'],
  ['Chlamydia trachomatis', 'B', ['Neonatal interstitial pneumonia'], 'مولود من أمه'],
  ['Mycoplasma pneumoniae', 'B', ['Atypical pneumonia'], 'بدون جدار'],
  ['Chlamydophila pneumoniae', 'B', ['Atypical pneumonia'], 'من إنسان'],
  ['Chlamydophila psittaci', 'B', ['Atypical pneumonia'], 'من طيور'],
  ['Coxiella burnetii', 'B', ['Q fever', 'Atypical pneumonia'], 'Q. مشطوبة بنسخة محددة'],
  ['Legionella pneumophila', 'B', ["Legionnaires' disease", 'Pontiac fever'], 'موية ومكيفات'],
  ['Mycobacterium tuberculosis', 'B', ['Tuberculosis'], 'سل'],
  ['Parainfluenza virus', 'V', ['Croup', 'Pneumonia', 'Upper respiratory tract infection'], 'Croup'],
  ['Influenza virus', 'V', ['Croup', 'Viral pneumonia'], 'رئة، وبعده بكتيريا'],
  ['Respiratory syncytial virus (RSV)', 'V', ['Croup', 'Bronchiolitis', 'Common cold', 'Pneumonia'], 'رضيع = bronchiolitis'],
  ['SARS-CoV', 'V', ['Viral pneumonia'], 'كورونا'], ['MERS-CoV', 'V', ['Viral pneumonia'], 'كورونا'], ['SARS-CoV-2', 'V', ['Viral pneumonia'], 'كورونا'],
  ['Adenovirus', 'V', ['Atypical pneumonia'], 'عسكر'],
  ['Hantavirus', 'V', ['Atypical pneumonia'], 'atypical'],
  ['Herpes simplex virus (HSV)', 'V', ['Interstitial pneumonia'], 'interstitial']]
};
// GROUPS: l lectures, t title, r rule, m members [name, B|V|'', who it is (EN), hook (AR), clues that fit only this one]
const G = (l, t, r, m) => ({ l, t, r, m });
export const GROUPS = [
G(['5', '6'], ['The three "influenza" names', 'ثلاثة اسمهم influenza'], ['Haemophilus is the only bacterium. Para- goes with croup.', 'Haemophilus = بكتيريا وسرقت الاسم. **Para** = ‏**Croup**‏. وفيروس الإنفلونزا = الإنفلونزا نفسها.'], [
  ['Haemophilus influenzae', 'B', 'Bacterium: epiglottitis, ear, sinus, meningitis', 'هيموفيلس يقفل **لسان المزمار**', ['Acute epiglottitis', 'Small Gram-negative rod that needs X and V factors', 'Exacerbation of chronic bronchitis (noncapsulated strains)', 'Prevented by the Hib vaccine']],
  ['Influenza virus', 'V', 'Virus: pharyngitis, croup, viral pneumonia', 'فيروس يضرب الرئة، وتدخل بعده بكتيريا', ['Primary viral pneumonia, types A or B, with bacterial coinfection']],
  ['Parainfluenza virus', 'V', 'Virus: croup, and any level from cold to pneumonia', '**Para = Croup**، وينزل من الأنف للرئة', ['First virus listed as a cause of croup', 'Pneumonia in children below 5 years, types 1–4', 'One virus: cold in the nasopharynx, croup in the larynx, bronchiolitis in the bronchioles']]]),
G(['5', '6'], ['The "pneumoniae" family', 'عائلة pneumoniae'], ['Strep and Klebsiella are typical. Mycoplasma and Chlamydophila are atypical.', '**S و K** = عاديين، ينشافون بالصبغة. **M و C** = atypical، متخفين. وLegionella اسمها **pneumophila** ومن الموية.'], [
  ['Streptococcus pneumoniae', 'B', 'Gram + diplococci: the major cause of CAP, and otitis media', '**رقم 1**، حبتين جنب بعض، ومعه الأذن', ['The major cause of community-acquired pneumonia', 'Gram-positive diplococci, alpha-hemolytic', 'Prevented by PCV and PPV vaccines']],
  ['Klebsiella pneumoniae', 'B', 'Gram − rod, mucoid: CAP and HAP', '**K = كريمة** مخاطية', ['Gram-negative capsulated rod with mucoid growth']],
  ['Mycoplasma pneumoniae', 'B', 'No cell wall: atypical pneumonia', '**بدون جدار**، فما ينصبغ', ['Lacks a cell wall, so the Gram stain cannot show it', 'Smallest self-replicating organism, membrane has sterol', 'Attaches with protein P1 and makes the CARDS toxin']],
  ['Chlamydophila pneumoniae', 'B', 'Obligate intracellular: atypical pneumonia', '**ساكن جوا الخلية**، ما عنده ATP', ['Obligate intracellular, cannot make ATP', 'Life cycle with elementary and reticulate bodies']]]),
G(['6'], ['Where did the atypical germ come from?', 'الـatypical: من وين جاك؟'], ['Ask about the source: mother, person, bird or water.', 'اسأل عن **المصدر**: أم؟ إنسان؟ طير؟ موية؟'], [
  ['Chlamydia trachomatis', 'B', 'From the mother at birth: neonatal interstitial pneumonia', '**مولود** من أمه', ['Interstitial pneumonia in a neonate whose mother has genital infection']],
  ['Chlamydophila pneumoniae', 'B', 'From people: atypical pneumonia', 'من **إنسان**', ['A Chlamydophila that is a human pathogen, not acquired from animals']],
  ['Chlamydophila psittaci', 'B', 'From birds: atypical pneumonia', '**psittaci = ببغاء**', ['Atypical pneumonia in a man who keeps parrots', 'Acquired by inhalation from birds']],
  ['Legionella pneumophila', 'B', "From water: Legionnaires' disease, Pontiac fever", '**موية ومكيف ونافورة**', ['Aerosol from showers, fountains and air conditioning', 'Lives inside amoeba in water, then in alveolar macrophages']],
  ['Coxiella burnetii', 'B', 'From animals: Q fever', '**Q** fever', ['Q fever']]]),
G(['6'], ['Two faces of Legionella', 'وجهين Legionella'], ['Pneumonia = Legionnaires. Flu that ends in a week = Pontiac.', '**Pontiac** = سيارة سريعة، تجي وتروح بأسبوع. **Legionnaires** = جيش يحتل الرئة.'], [
  ["Legionnaires' disease", '', 'Pneumonia in the elderly and immunocompromised', 'رئة + كبير سن', ['Pneumonia with confusion, diarrhea and hyponatremia', 'Community-acquired pneumonia in the elderly and immunocompromised']],
  ['Pontiac fever', '', 'Flu-like, sudden, resolves within a week', 'زي الإنفلونزا وتروح', ['Headache, muscle ache and fever that resolve within a week']],
  ['Q fever', '', 'Coxiella burnetii', 'Coxiella، مو Legionella', ['Caused by Coxiella burnetii']]]),
G(['6'], ['Three hospital bacteria', 'ثلاثة المستشفى'], ['Shared: hospital pneumonia. Look for the sign that belongs to one.', 'الثلاثة يسوون **HAP**، فلا تعتمد عليها. دوّر العلامة: **لون وريحة** = Pseudomonas، **line** = Acinetobacter، **مخاط** = Klebsiella.'], [
  ['Pseudomonas aeruginosa', 'B', 'Burns, cystic fibrosis, diabetic foot, malignant otitis, endocarditis', '**سودو = أزرق مخضر وريحة عنب**', ['Blue-green pigment and a grape-like odor', 'Malignant otitis in an elderly diabetic', 'Pneumonia in a patient with cystic fibrosis', 'Diabetic foot ulcer leading to osteomyelitis', 'Endocarditis in an IV drug user']],
  ['Acinetobacter baumannii', 'B', 'HAP, line-associated bacteraemia, wounds, catheter UTI', 'يعيش على **الأسطح** والـ**line**', ['Line-associated bacteraemia', 'Aerobic Gram-negative coccobacillus that survives long on hospital surfaces']],
  ['Klebsiella pneumoniae', 'B', 'Pneumonia: CAP and HAP', '**مخاطي**، وبرا المستشفى بعد', ['Non-motile Gram-negative rod with mucoid colonies']]]),
G(['5', '6'], ['The child who cannot breathe', 'الطفل اللي ما يقدر يتنفس'], ['Seal cough, blocked throat, grey membrane or whoop.', '**كحة فقمة** = Croup. **حرارة وصوت مبحوح ويختنق** = Epiglottitis. **غشاء رمادي** = Diphtheria. **شهقة** = Pertussis.'], [
  ['Croup', '', 'Parainfluenza virus (also influenza, RSV)', '**نباح فقمة** + stridor', ['Barking cough like a seal with inspiratory stridor', 'Starts as a cold in a child of 6 months to 3 years, then hoarseness and stridor']],
  ['Acute epiglottitis', '', 'Haemophilus influenzae type b', '**لسان المزمار** يقفل، يبيله أنبوب', ['Severe sore throat, high fever, croaky voice, and needs intubation', 'Caused by H. influenzae type b']],
  ['Diphtheria', '', 'Corynebacterium diphtheriae', '**غشاء رمادي** + قلب وأعصاب', ['Greyish pseudomembrane in the throat', 'Exotoxin damages the heart and nerves']],
  ['Pertussis', '', 'Bordetella pertussis', '**whoop** بعد نوبة كحة', ['Catarrhal, paroxysmal, then convalescent stage', 'Tracheal cytotoxin destroys ciliated epithelium']]]),
G(['5'], ['Viruses of the nose and throat', 'فيروسات الأنف والحلق'], ['Add the organ: eye, ear, larynx, or nothing.', 'كلهم زكام، فاسأل **وش زاد؟** عين = Adeno. أذن = RSV. حنجرة = Para. ولا شي = Rhino.'], [
  ['Rhinovirus', 'V', 'Common cold only', '**Rhino = أنف** وبس', ['In the lecture it causes the common cold only']],
  ['Adenovirus', 'V', 'Cold, pharyngitis, pharyngoconjunctival fever', '**حلق + عين**', ['Pharyngoconjunctival fever', 'Atypical pneumonia in the military']],
  ['RSV', 'V', 'Cold, otitis media, bronchiolitis in infants', '**أذن**، ورضيع يصفّر', ['The virus most linked to acute otitis media', 'Bronchiolitis in infants but a common cold in adults']],
  ['Mumps virus', 'V', 'Parotitis, orchitis, pancreatitis', '**خد منفوخ** (POP)', ['Painful swollen parotid gland', 'Orchitis as a complication in adults']]]),
G(['5'], ['Glandular fever: EBV or CMV?', 'EBV ولا CMV؟'], ['Healthy teenager = EBV. Fetus or weak immunity = CMV.', '**EBV** = مرض البوسة، شاب صاحي. **CMV** = ‏Congenital، جنين أو مناعة طايحة. **Mumps** = خد، مو غدد.'], [
  ['EBV', 'V', 'Infectious mononucleosis; infects B cells by CD21', '**بوسة** + طحال + B cells', ['Kissing disease in a teenager with splenomegaly', 'Enters B lymphocytes through CD21']],
  ['CMV', 'V', 'Congenital infection; severe disease in low immunity', '**جنين** أو مناعة طايحة', ['Congenital infection with growth restriction and CNS damage', 'Retinitis in a patient with AIDS', 'Interstitial pneumonitis after a transplant', 'Treated with ganciclovir']],
  ['Mumps virus', 'V', 'Parotitis; prevented by the MMR vaccine', '**خد** منفوخ', ['Prevented by the live attenuated MMR vaccine']]]),
G(['3', '5'], ['The herpes relatives', 'عيال الهربس'], ['Where is the vesicle? Lip, genital, whole body, or one strip.', '**1 فوق** الشفة، **2 تحت**. **V** حبوب بكل الجسم، ويرجع **Z** شريط واحد. **HPV** مو هربس: ثؤلول.'], [
  ['HSV-1', 'V', 'Saliva: cold sores', '**1 = فوق**، الشفة', ['Cold sore on the lip, spread by saliva and kissing']],
  ['HSV-2', 'V', 'Sexual contact: genital herpes', '**2 = تحت**', ['Genital herpes spread by sexual intercourse']],
  ['VZV', 'V', 'Chickenpox first, shingles later', '**V أول، Z بعدين**', ['Painful vesicles on one dermatome in an elderly man', 'Itchy rash in crops: macules, vesicles, pustules and scabs together']],
  ['HPV', 'V', 'Warts, cervical cancer', '**ثؤلول** وعنق الرحم', ['Skin warts', 'Associated with cervical cancer']]]),
G(['3'], ['S. aureus or S. pyogenes?', 'Staph ولا Strep بالجلد؟'], ['Pus in one place = aureus. Red and spreading = pyogenes.', '**aureus** = يجمع الصديد بكيس. **pyogenes** = يركض وينتشر. **المشترك**: impetigo و cellulitis و toxic shock، فلا تفرق بها.'], [
  ['Staphylococcus aureus', 'B', 'Abscess, furuncle, carbuncle, scalded skin, food poisoning', '**كيس صديد** + coagulase', ['Furuncles and carbuncles', 'Scalded skin syndrome', 'Catalase and coagulase positive, cells in clusters']],
  ['Streptococcus pyogenes', 'B', 'Erysipelas, necrotising fasciitis, scarlet fever', '**يركض**: من الجلد للـfascia', ['Erysipelas', 'Necrotising fasciitis', 'Group A beta-hemolytic, with M protein']],
  ['Clostridium perfringens', 'B', 'Gas gangrene', '**غاز** يفرقع تحت اليد', ['Anaerobic spore-former with crepitus in muscle', 'Alpha toxin (lecithinase)']],
  ['Cutibacterium acnes', 'B', 'Acne', '**حب شباب**', ['Comedones at puberty']]]),
G(['3'], ['How deep is the infection?', 'العدوى وصلت لوين؟'], ['Each layer down is deeper and more dangerous.', 'انزل الدرج: ‏Impetigo ← Erysipelas ← Cellulitis ← Necrotising fasciitis ← Gas gangrene. كل درجة أعمق وأخطر.'], [
  ['Impetigo', '', 'Epidermis: S. aureus, S. pyogenes', '**سطح** وقشور', ['Epidermis: blisters that break and crust in a child of 2–5 years']],
  ['Erysipelas', '', 'Dermis: S. pyogenes', '**الأدمة**', ['Dermis only: red, hot, swollen skin caused by S. pyogenes']],
  ['Cellulitis', '', 'Dermis and subcutaneous tissue: both', '**الدهن** تحت الجلد', ['Dermis and subcutaneous tissue']],
  ['Necrotising fasciitis', '', 'Fascia: S. pyogenes, sometimes anaerobes', '**fascia**: أحمر ← بنفسجي ← أزرق', ['Fascia: skin turns red, purple, then blue with bullae']],
  ['Gas gangrene', '', 'Muscle: C. perfringens', '**عضل + فرقعة**', ['Muscle: gas bubbles felt as crepitus']]]),
G(['3', '5'], ['Which toxin did it?', 'أي سم سواها؟'], ['Match each syndrome to its toxin.', '**Exfoliatin** = يقشّر. **TSST-1** = اسمه toxic shock. **Erythrogenic** = أحمر = Scarlet.'], [
  ['Scalded skin syndrome', '', 'Exfoliatin, S. aureus', '**يقشّر** زي الحرق', ['Exfoliatin', 'An infant whose skin peels like a burn']],
  ['Staphylococcal toxic shock syndrome', '', 'TSST-1, S. aureus', '**ضغط نازل** + طفح', ['TSST-1', 'Sudden fever, hypotension, rash, then peeling of palms and soles']],
  ['Scarlet fever', '', 'Erythrogenic toxin, S. pyogenes', '**لسان أحمر** + حلق', ['Erythrogenic toxin', 'Sore throat, red rash, flushed cheeks and swollen red tongue']],
  ['Gas gangrene', '', 'Alpha toxin, C. perfringens', '**ألفا** تذوب الخلية', ['Alpha toxin that breaks membrane lipids']]]),
G(['5'], ['After S. pyogenes', 'بعد التهاب الحلق'], ['Toxin on skin, antibodies on heart, complexes in kidney.', '**سم** = جلد أحمر. **أجسام مضادة** = قلب. **immune complex** = كلى.'], [
  ['Scarlet fever', '', 'Toxin: skin rash', '**سم** على الجلد', ['Pyrogenic toxin localizes in the skin']],
  ['Rheumatic fever', '', 'Cross-reactive antibodies: heart, joints', '**قلب ومفاصل**، بعد الحلق بس', ['Cross-reactive antibodies against the heart', 'Follows pharyngitis only', 'Myocarditis, arthritis and chorea']],
  ['Acute glomerulonephritis', '', 'Immune complexes: kidney', '**كلى**: بول دم', ['Immune complexes deposited in glomeruli', 'Hematuria, proteinuria and edema 1–2 weeks after infection']]]),
G(['3', '6'], ['The two Mycobacteria', 'TB ولا Leprosy؟'], ['Lung = tuberculosis. Cool skin and nerves = leprosy.', '**TB** = رئة. **leprae** = يحب البرد: جلد وأعصاب. **TT** مناعة قوية وبكتيريا قليلة، **LL** مناعة ضعيفة ووجه أسد.'], [
  ['Tuberculosis', '', 'M. tuberculosis: lung', '**رئة** + عرق ليل', ['Chronic cough, night sweats and weight loss', 'Droplet nuclei reach the alveoli, then caseating granuloma']],
  ['Tuberculoid leprosy (TT)', '', 'M. leprae with strong immunity', '**مناعة قوية**: بقع ما تحس', ['Strong immunity, few organisms, anesthetic skin patches']],
  ['Lepromatous leprosy (LL)', '', 'M. leprae with weak immunity', '**L = Lion** وجه أسد', ['Weak immunity, numerous bacteria, leonine face']]])
];
export const diffQs = gs => gs.flatMap(g => { const gi = GROUPS.indexOf(g); return g.m.flatMap((m, mi) => m[4].map((c, ci) => { const o = [m, ...g.m.filter(x => x !== m)]; return { q: `Which one fits: **${c}**?`, o: o.map(x => x[0]), a: 0, w: `${m[3]}. ${g.r[1]}`, x: o.map(x => x[2]), src: '🔀 ' + g.t[1], id: `df-${gi}-${mi}-${ci}`, lec: g.l[0] }; })); });
// where each disease belongs, by the lecture that teaches it. SITES: [key, icon, EN, AR, [[part EN, part AR, [[disease, cause]]]]]
export const SITES = [
['S', '🖐️', 'Skin', 'الجلد', [
  ['Epidermis', 'السطح', [['Impetigo', 'S. aureus, S. pyogenes']]],
  ['Dermis', 'الأدمة', [['Erysipelas', 'S. pyogenes']]],
  ['Subcutaneous tissue', 'الدهن تحت الجلد', [['Cellulitis', 'S. aureus, S. pyogenes']]],
  ['Fascia', 'الغلاف فوق العضل', [['Necrotising fasciitis', 'S. pyogenes']]],
  ['Muscle', 'العضل', [['Gas gangrene', 'C. perfringens']]],
  ['Hair follicle', 'بصيلة الشعر', [['Furuncle and carbuncle', 'S. aureus'], ['Acne', 'C. acnes']]],
  ['Toxin on the skin', 'سم على الجلد', [['Scalded skin syndrome', 'S. aureus']]],
  ['Skin and nerves', 'جلد وأعصاب', [['Leprosy', 'M. leprae'], ['Shingles', 'VZV']]],
  ['Viral skin lesions', 'فيروسات الجلد', [['Warts', 'HPV'], ['Cold sores', 'HSV-1'], ['Chickenpox', 'VZV']]]]],
['U', '👃', 'Upper respiratory tract', 'العلوي: فوق الحنجرة', [
  ['Nose', 'الأنف', [['Common cold', 'Rhinovirus, coronavirus, adenovirus, parainfluenza, RSV']]],
  ['Throat', 'الحلق', [['Pharyngitis and tonsillitis', 'S. pyogenes, H. influenzae, adenovirus, influenza, SARS-CoV-2'], ['Infectious mononucleosis', 'EBV'], ['Pharyngoconjunctival fever', 'Adenovirus']]],
  ['Mouth', 'الفم', [['Painful oral ulcers', 'HSV, enterovirus']]],
  ['Salivary gland', 'الغدة اللعابية', [['Parotitis', 'Mumps virus']]],
  ['Ear', 'الأذن', [['Acute otitis media', 'RSV, S. pneumoniae, H. influenzae']]],
  ['Sinuses', 'الجيوب', [['Acute sinusitis', 'S. pneumoniae, H. influenzae']]],
  ['Epiglottis', 'لسان المزمار', [['Acute epiglottitis', 'H. influenzae type b']]]]],
['L', '🫁', 'Lower respiratory tract', 'السفلي: من الحنجرة وتحت', [
  ['Larynx and trachea', 'الحنجرة والقصبة', [['Croup', 'Parainfluenza, influenza, RSV']]],
  ['Taught in the LRTI lecture', 'محطوطة بمحاضرة LRTI', [['Diphtheria', 'C. diphtheriae'], ['Pertussis', 'B. pertussis']]],
  ['Bronchioles', 'الشعيبات', [['Bronchiolitis', 'RSV in infants']]],
  ['Lung, typical', 'الرئة، العادي', [['Community-acquired pneumonia', 'S. pneumoniae, H. influenzae, K. pneumoniae'], ['Hospital-acquired pneumonia', 'Pseudomonas, Klebsiella, Acinetobacter, S. aureus (MRSA)']]],
  ['Lung, atypical', 'الرئة، atypical', [['Atypical pneumonia', 'M. pneumoniae, C. pneumoniae, C. psittaci'], ["Legionnaires' disease", 'L. pneumophila'], ['Q fever', 'C. burnetii']]],
  ['Lung, chronic', 'الرئة، مزمن', [['Tuberculosis', 'M. tuberculosis']]]]]];
// the same germ in more than one place: [germ, skin, upper, lower]
export const MULTI = [
  ['S. aureus', 'Impetigo, abscess, scalded skin', '—', 'Pneumonia (hospital, cystic fibrosis)'],
  ['S. pyogenes', 'Impetigo, erysipelas, necrotising fasciitis', 'Pharyngitis, then scarlet or rheumatic fever', 'Pneumonia (complication)'],
  ['S. pneumoniae', '—', 'Otitis media, sinusitis', 'Community-acquired pneumonia'],
  ['H. influenzae', '—', 'Epiglottitis, otitis media, sinusitis', 'Pneumonia'],
  ['RSV', '—', 'Common cold, otitis media', 'Croup, bronchiolitis'],
  ['Parainfluenza', '—', 'Common cold', 'Croup, pneumonia'],
  ['Influenza virus', '—', 'Pharyngitis', 'Croup, viral pneumonia'],
  ['Adenovirus', '—', 'Cold, pharyngoconjunctival fever', 'Atypical pneumonia'],
  ['HSV', 'Cold sores', 'Painful oral ulcers', 'Interstitial pneumonia']];
const ON = SITES.map(s => s[2]);
export const siteQs = () => [
  ...SITES.flatMap((s, i) => s[4].flatMap(([en, ar, ds]) => ds.map(([d, c]) => ({ q: `Where does **${d}** belong?`, o: ON, fixed: true, a: i, w: `المكان: **${ar}**. المسبب: ${c}.`, src: '📍 وين مكانه؟', id: `st-${s[0]}-${d.toLowerCase().replace(/[^a-z]+/g, '-')}`, lec: { S: '3', U: '5', L: '6' }[s[0]] })))),
  ...MULTI.flatMap((r, ri) => [1, 2, 3].filter(c => r[c] !== '—').map(c => { const others = MULTI.filter(x => x !== r && x[c] !== '—' && x[c] !== r[c]), same = [1, 2, 3].filter(k => k !== c && r[k] !== '—').map(k => r[k]); const o = [...new Set([r[c], ...same, ...SITES.filter((_, k) => k !== c - 1).map((s, k) => ['Gas gangrene', 'Parotitis', 'Tuberculosis'][SITES.indexOf(s)])])].slice(0, 4); return { q: `**${r[0]}** in the **${['skin', 'upper respiratory tract', 'lower respiratory tract'][c - 1]}** causes:`, o, a: 0, w: `نفس الميكروب، بس المكان يغير المرض. ${['الجلد', 'العلوي', 'السفلي'][c - 1]} = ${r[c]}.`, src: '📍 وين مكانه؟', id: `sm-${ri}-${c}`, lec: ['3', '5', '6'][c - 1] }; }))];
