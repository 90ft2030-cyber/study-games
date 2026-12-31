export const MAP = {}, SITES = [], MULTI = [], siteQs = () => [];
export const GROUPS = [
  { l: ["d", "7"], t: ["Toxic metabolites", "كل سم ومصدره"], r: ["Look at the atom that carries the danger: P, S, N or C–Cl.", "شف الذرة: **P** مبيد، **S⁺** مثلث، **N** باراسيتامول، **C–Cl** كلورامفينيكول."], m: [
    ["Paraoxon", "", "From parathion", "oxon = O", ["P=S became P=O", "Inhibits acetylcholinesterase"]],
    ["NAPQI", "", "From acetaminophen", "quinone imine", ["Contains C=N and C=O on the ring", "Forms after N-hydroxylation and loss of water"]],
    ["Episulfonium ion", "", "From 1,2-dichloroethane and GSH", "مثلث S⁺", ["A three-membered ring with S⁺", "Glutathione helps to form it"]],
    ["Oxamyl chloride derivative", "", "From chloramphenicol", "CO–CO–Cl", ["Two carbonyls next to each other, ending in Cl", "Water turns it into an oxamic acid derivative"]],
    ["Phosgene", "", "From chloroform", "COCl₂", ["Water turns it into HCl and CO₂"]]
  ] },
  { l: ["d", "7"], t: ["What leaves?", "وش يطلع بالسهم؟"], r: ["Halogen gives HCl. N–OH gives water. An amine chain gives CH₃ then N.", "فيه Cl؟ يطلع **HCl**. فيه N–OH؟ تطلع **H₂O**."], m: [
    ["Chloramphenicol", "", "Loses HCl", "فيه Cl", ["After hydroxylation it loses HCl"]],
    ["Acetaminophen", "", "Loses H₂O", "فيه N–OH", ["After hydroxylation it loses water"]],
    ["Brompheniramine", "", "Loses CH₃, CH₃, then N", "يقلع", ["Loses two methyl groups, then the amino group"]],
    ["Isoniazid", "", "Is cut into two parts by water", "مقص", ["Water splits it into two fragments"]]
  ] },
  { l: ["7"], t: ["Which atom is oxidized?", "وين تركب الأكسدة؟"], r: ["The name of the reaction starts with the atom.", "أول حرف بالتفاعل هو **الذرة**: N- أو S- أو O-."], m: [
    ["Dapsone", "", "N-hydroxylation", "دم أزرق", ["Its N-hydroxy derivative causes methaemoglobinaemia"]],
    ["Cimetidine", "", "S-oxidation", "S بالنص", ["Its major metabolite is a sulfoxide"]],
    ["Phenacetin", "", "O-dealkylation", "يطلع paracetamol", ["It loses an ethyl group and becomes paracetamol"]],
    ["Valproic acid", "", "ω and ω-1 carbon oxidation", "آخر السلسلة", ["It is oxidized at the end of its chain"]]
  ] },
  { l: ["8"], t: ["Which cofactor?", "أي سيارة توصيل؟"], r: ["Match the letters of the cofactor with the group.", "آخر الحروف: PAP**S** سلفات، UDP**GA** glucuronic acid، **SAM** ميثيل."], m: [
    ["UDPGA", "", "Gives glucuronic acid", "GA", ["It gives glucuronic acid"]],
    ["PAPS", "", "Gives sulfate", "S بالآخر", ["It gives sulfate"]],
    ["SAM", "", "Gives methyl", "يوزع CH₃", ["It gives a methyl group"]],
    ["Acetyl-CoA", "", "Gives acetyl", "اسمه عليه", ["It gives an acetyl group"]]
  ] },
  { l: ["8"], t: ["Which animal?", "أي حيوان؟"], r: ["Dog has no acetylation. Cat has poor glucuronidation.", "الكلب ما **يأستل**، والقطة ما **تغلكر**."], m: [
    ["Dog", "", "No NAT", "Dog = Doesn’t acetylate", ["Cannot acetylate aromatic amines", "Makes the R-(+)-m product of phenytoin"]],
    ["Cat", "", "Poor UGT", "ما تحب السكر", ["Poor at glucuronidation of phenols"]],
    ["Guinea pig", "", "Deficient in sulfotransferase", "بدون سلفات", ["Deficient in sulfotransferase"]],
    ["Human", "", "Slow for phenylbutazone", "3 أيام", ["Phenylbutazone half-life is about 3 days", "Makes the S-(−)-p product of phenytoin"]]
  ] },
  { l: ["9"], t: ["What was added?", "وش ركبنا عليه؟"], r: ["Charged adds water. Long chain adds time.", "مشحون = **موية**. سلسلة طويلة = **وقت**. Palmitate = **طعم**."], m: [
    ["Succinate", "", "Chloramphenicol, water solubility", "S = Soluble", ["Makes chloramphenicol soluble for injection"]],
    ["Palmitate", "", "Chloramphenicol, taste", "P = Palatable", ["Hides the taste of chloramphenicol"]],
    ["Decanoate", "", "Fluphenazine, long action", "فرشة دهن", ["Makes fluphenazine last longer"]],
    ["Pivaloyl", "", "Epinephrine, lipophilicity", "دهن للعين", ["Makes epinephrine more lipophilic for the eye"]],
    ["Lysine", "", "Oestrone, water solubility", "L = Liquid", ["Makes oestrone more soluble in water"]]
  ] },
  { l: ["9"], t: ["Four kinds of design", "أربع أنواع"], r: ["Who switches it on or off?", "يصحى؟ **prodrug**. ينطفي؟ **soft**. ما يتأثر؟ **hard**."], m: [
    ["Carrier-prodrug", "", "Released by hydrolysis", "معه راكب", ["Inactive drug joined to a temporary group"]],
    ["Bioprecursor", "", "Changed by redox", "ما معه راكب", ["Inactive drug activated by oxidation or reduction, with no carrier"]],
    ["Soft drug", "", "Predictable deactivation", "ينطفي بنظام", ["Active drug with a predictable, fast deactivation"]],
    ["Hard drug", "", "Hardly metabolized", "معاند", ["Compound that is not metabolized"]]
  ] },
  { l: ["1"], t: ["Three ways in", "ثلاث طرق"], r: ["Ask two questions: a carrier? ATP?", "اسأل سؤالين: فيه **بواب**؟ فيه **بنزين**؟"], m: [
    ["Passive diffusion", "", "No carrier, no ATP", "زحليقة", ["No carrier and no ATP", "Its graph is a straight line"]],
    ["Facilitated diffusion", "", "Carrier, no ATP", "باب دوار", ["A carrier but no ATP"]],
    ["Active transport", "", "Carrier and ATP", "مضخة", ["A carrier and ATP", "Can go against the gradient"]]
  ] },
  { l: ["3"], t: ["Three constants", "الثوابت الثلاثة"], r: ["Electronic, fatty, or bulky?", "كهرب **σ**، دهن **π**، حجم **Es**."], m: [
    ["σ", "", "Hammett, electronic", "Shock", ["Comes from the ionization of benzoic acids", "Its symbol belongs to Hammett"]],
    ["π", "", "Hansch, lipophilic", "Partition", ["Equals log Px − log Ph", "Its symbol belongs to Hansch"]],
    ["Es", "", "Taft, steric", "فيل بالباب", ["Comes from the hydrolysis of esters", "Its symbol belongs to Taft"]]
  ] },
  { l: ["3"], t: ["Four substituents", "أربع مجموعات"], r: ["Two signs: π for fat, σ for electrons.", "إشارتين بس: **π** دهن، و **σ** يسحب أو يعطي."], m: [
    ["CF₃", "", "+π and +σ", "مع الهالوجينات", ["Hydrophobic and electron withdrawing"]],
    ["CH₃", "", "+π and −σ", "كريم ودهني", ["Hydrophobic and electron donating"]],
    ["CN", "", "−π and +σ", "يسحب ويسبح", ["Hydrophilic and electron withdrawing"]],
    ["OH", "", "−π and −σ", "يعطي ويسبح", ["Hydrophilic and electron donating"]]
  ] },
  { l: ["4"], t: ["Who is on the receptor?", "مين على الكرسي؟"], r: ["Effect? Same site? Can it leave?", "له **مفعول**؟ نفس **المكان**؟ **ينفك**؟"], m: [
    ["Agonist", "", "Affinity and efficacy", "يشغل", ["Has affinity and efficacy"]],
    ["Competitive antagonist", "", "Same site, reversible", "كراسي موسيقية", ["Reversed by more messenger"]],
    ["Irreversible antagonist", "", "Covalent", "غرا", ["Forms a covalent bond"]],
    ["Allosteric antagonist", "", "Another site", "مكان ثاني", ["Binds another site on the receptor"]]
  ] },
  { l: ["5"], t: ["Isomer words", "كلمات تتشابه"], r: ["Mirror or not? Better or worse?", "مراية؟ **enantiomer**. أحسن؟ **eutomer**. خليط؟ **racemate**."], m: [
    ["Enantiomers", "", "Mirror images", "يدينك", ["Stereoisomers that are mirror images"]],
    ["Diastereoisomers", "", "Not mirror images", "إخوان مو توأم", ["Stereoisomers that are not mirror images"]],
    ["Racemate", "", "50:50", "خليط", ["Equal parts of both enantiomers"]],
    ["Eutomer", "", "More active", "زين", ["The more active enantiomer"]],
    ["Distomer", "", "Less active", "ديسلايك", ["The less active enantiomer"]]
  ] }
];
export const diffQs = (gs) => gs.flatMap((g) => {
  const gi = GROUPS.indexOf(g);
  return g.m.flatMap((m, mi) => m[4].map((c, ci) => {
    const o = [m, ...g.m.filter((x) => x !== m)];
    return { q: `Which one fits: **${c}**?`, o: o.map((x) => x[0]), a: 0, w: `${m[3]}. ${g.r[1]}`, x: o.map((x) => x[2]), src: "🔀 " + g.t[1], id: `df-${gi}-${mi}-${ci}`, lec: g.l[0] };
  }));
});
