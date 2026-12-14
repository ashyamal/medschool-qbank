/* Drug summary graphics. Each entry: title, svg (uses CSS vars from the page). */
window.DRUGVIZ = (() => {
  const T = (x, y, s, o = '') => `<text x="${x}" y="${y}" ${o}>${s}</text>`;
  const box = (x, y, w, h, fill, txt, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" ${o}/>` + (txt || '');
  const drug = (x, y, s) => `<g class="dv-drug"><rect x="${x - 4}" y="${y - 15}" width="${s.length * 7.3 + 8}" height="21" rx="10"/><text x="${x}" y="${y}">${s}</text></g>`;
  const ar = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2"/><path d="${(() => { const a = Math.atan2(y2 - y1, x2 - x1), L = 9; const p = (t) => `${x2 - L * Math.cos(a - t)} ${y2 - L * Math.sin(a - t)}`; return `M${x2} ${y2}L${p(.45)}L${p(-.45)}z` })()}" fill="currentColor"/>`;
  const svg = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" role="img" class="dv">${inner}</svg>`;
  const A = 'var(--accbg)', P = 'var(--panel)', O = 'var(--okbg)', B = 'var(--badbg)';
  return {
    'Diuretics': [{
      title: 'Where each diuretic acts on the nephron',
      svg: svg(760, 330, `
        ${box(10, 20, 170, 70, A, T(22, 46, 'Proximal tubule', 'class="dv-b"') + T(22, 70, '~65% of Na⁺'))}
        ${box(200, 20, 170, 70, A, T(212, 46, 'Thick asc. limb', 'class="dv-b"') + T(212, 70, '~25% · NKCC2'))}
        ${box(390, 20, 170, 70, A, T(402, 46, 'DCT', 'class="dv-b"') + T(402, 70, '~5% · NCC'))}
        ${box(580, 20, 170, 70, A, T(592, 46, 'Collecting duct', 'class="dv-b"') + T(592, 70, '~2–3% · ENaC/MR/V2'))}
        ${ar(180, 55, 198, 55)}${ar(370, 55, 388, 55)}${ar(560, 55, 578, 55)}
        ${drug(16, 120, 'Acetazolamide')}${T(16, 140, 'carbonic anhydrase', 'class="dv-s"')}${drug(16, 168, 'SGLT2 inhibitors')}${drug(16, 204, 'Mannitol')}${T(16, 224, 'osmotic (PT + loop)', 'class="dv-s"')}
        ${drug(206, 120, 'Furosemide')}${drug(206, 148, 'Bumetanide')}${drug(206, 176, 'Torsemide')}${drug(206, 204, 'Ethacrynic acid')}${T(206, 224, 'non-sulfa loop', 'class="dv-s"')}
        ${drug(396, 120, 'Hydrochlorothiazide')}${drug(396, 148, 'Chlorthalidone')}${drug(396, 176, 'Indapamide')}${drug(396, 204, 'Metolazone')}
        ${drug(586, 120, 'Amiloride · triamterene')}${T(586, 140, 'ENaC blockers', 'class="dv-s"')}${drug(586, 168, 'Spironolactone · eplerenone')}${drug(586, 194, 'Finerenone')}${T(586, 214, 'MR antagonists', 'class="dv-s"')}${drug(586, 242, 'Tolvaptan · conivaptan')}${T(586, 262, 'V2 antagonists (aquaresis)', 'class="dv-s"')}
        ${T(16, 290, 'Upstream agents (loops, thiazides) deliver Na⁺ to the collecting duct → K⁺ and H⁺ wasting; collecting-duct agents spare K⁺.', 'class="dv-s"')}
        ${T(16, 310, 'Loops ↑ urine Ca²⁺ (use in hypercalcemia) · thiazides ↓ urine Ca²⁺ (use in calcium stones).', 'class="dv-s"')}`)
    }],
    'Anticoagulants': [{
      title: 'Coagulation cascade drug targets',
      svg: svg(760, 360, `
        ${box(30, 40, 150, 46, P, T(48, 68, 'Tissue factor + VIIa'))}
        ${box(30, 120, 150, 46, P, T(62, 148, 'IXa + VIIIa'))}
        ${box(260, 80, 150, 50, A, T(300, 110, 'Factor Xa', 'class="dv-b"'))}
        ${box(470, 80, 150, 50, A, T(500, 110, 'Thrombin (IIa)', 'class="dv-b"'))}
        ${box(470, 200, 150, 46, P, T(482, 228, 'Fibrinogen → fibrin'))}
${ar(180, 63, 258, 99)}${ar(180, 143, 258, 113)}${ar(410, 105, 468, 105)}${ar(545, 130, 545, 198)}
        ${drug(250, 170, 'Apixaban · rivaroxaban · edoxaban')}${drug(250, 196, 'Fondaparinux (via AT) · LMWH')}
        ${drug(470, 50, 'Dabigatran · argatroban · bivalirudin')}
        ${drug(30, 230, 'UFH + antithrombin → IIa and Xa')}
        ${drug(30, 280, 'Warfarin: blocks VKOR → ↓II, VII, IX, X, protein C/S')}
        ${drug(430, 290, 'Alteplase/tenecteplase: plasminogen → plasmin')}
        ${T(30, 330, 'Reversal: protamine (heparin) · vitamin K + 4F-PCC (warfarin) · idarucizumab (dabigatran) · andexanet (Xa inhibitors)', 'class="dv-s"')}`)
    }],
    'Antiplatelets': [{
      title: 'Platelet activation and where antiplatelet drugs act',
      svg: svg(760, 330, `
        <ellipse cx="380" cy="150" rx="170" ry="95" fill="${A}"/>
        ${T(330, 150, 'Platelet', 'class="dv-b"')}
        ${T(250, 92, 'COX-1 → TXA₂')}${drug(40, 80, 'Aspirin (irreversible COX-1)')}
        ${T(250, 210, 'P2Y12 (ADP receptor)')}${drug(40, 272, 'Clopidogrel · prasugrel (irreversible)')}${drug(330, 272, 'Ticagrelor · cangrelor (reversible)')}
        ${T(440, 100, 'GPIIb/IIIa')}${T(440, 118, '(binds fibrinogen)')}${drug(560, 80, 'Abciximab · eptifibatide')}${drug(560, 106, 'tirofiban (IV)')}
        ${T(440, 200, 'PDE-3 (cAMP)')}${drug(560, 210, 'Cilostazol (PAD)')}
        ${T(40, 318, 'Arterial (platelet-rich) clots → antiplatelets · Venous (fibrin/RBC) clots → anticoagulants', 'class="dv-s"')}`)
    }],
    'RAAS and antihypertensives': [{
      title: 'RAAS cascade and the drugs that block it',
      svg: svg(760, 330, `
        ${box(20, 40, 160, 44, P, T(36, 67, 'Angiotensinogen (liver)'))}
        ${box(240, 40, 130, 44, P, T(262, 67, 'Angiotensin I'))}
        ${box(430, 40, 140, 44, A, T(447, 67, 'Angiotensin II', 'class="dv-b"'))}
        ${box(430, 150, 140, 44, P, T(443, 177, 'AT1 receptor'))}
        ${box(620, 150, 120, 44, P, T(632, 177, 'Aldosterone'))}
        ${box(620, 250, 120, 44, P, T(628, 270, 'MR (collecting'))}${T(628, 286, ' duct)')}
        ${ar(180, 62, 238, 62)}${ar(370, 62, 428, 62)}${ar(500, 84, 500, 148)}${ar(570, 172, 618, 172)}${ar(680, 194, 680, 248)}
        ${T(190, 30, 'Renin (JG cells)')}${T(380, 30, 'ACE (lung)')}
        ${drug(200, 118, 'ACE inhibitors (lisinopril…)')}${T(200, 140, '↑bradykinin: cough, angioedema', 'class="dv-s"')}
        ${drug(240, 178, 'ARBs (losartan…) block AT1')}
        ${drug(30, 225, 'Sacubitril (neprilysin) + valsartan = ARNI')}
        ${drug(470, 320, 'Spironolactone · eplerenone · finerenone')}
        ${T(30, 260, 'Effects of Ang II: efferent constriction,', 'class="dv-s"')}${T(30, 276, 'aldosterone, ADH, thirst, remodeling', 'class="dv-s"')}
        ${T(30, 305, 'Never ACEi + ARB · all teratogenic · watch K⁺ and creatinine', 'class="dv-s"')}`)
    }, {
      title: 'Antihypertensive classes at a glance',
      svg: svg(760, 230, `
        ${box(10, 20, 175, 190, O, T(22, 45, 'First-line (A–C–D)', 'class="dv-b"') + T(22, 72, 'ACEi / ARB') + T(22, 96, 'DHP CCB (amlodipine)') + T(22, 120, 'Thiazide (chlorthalidone)') + T(22, 160, 'Pregnancy: labetalol,', 'class="dv-s"') + T(22, 178, 'nifedipine, methyldopa,', 'class="dv-s"') + T(22, 196, 'hydralazine', 'class="dv-s"'))}
        ${box(200, 20, 175, 190, P, T(212, 45, 'Heart-rate slowing', 'class="dv-b"') + T(212, 72, 'Diltiazem, verapamil') + T(212, 96, 'β-blockers') + T(212, 135, 'Avoid in AV block,', 'class="dv-s"') + T(212, 153, 'HFrEF (non-DHP)', 'class="dv-s"'))}
        ${box(390, 20, 175, 190, P, T(402, 45, 'Add-on / special', 'class="dv-b"') + T(402, 72, 'Spironolactone') + T(402, 96, 'Hydralazine') + T(402, 120, 'Clonidine (rebound)') + T(402, 144, 'α1 blockers (BPH)'))}
        ${box(580, 20, 170, 190, B, T(592, 45, 'Emergency (IV)', 'class="dv-b"') + T(592, 72, 'Nicardipine') + T(592, 96, 'Labetalol, esmolol') + T(592, 120, 'Nitroprusside') + T(592, 144, 'Nitroglycerin') + T(592, 180, '↓MAP ≤25% in 1st hr', 'class="dv-s"'))}`)
    }],
    'Antiarrhythmics': [{
      title: 'Action potential phases and antiarrhythmic classes',
      svg: svg(760, 370, `
        <path d="M60 260 L120 260 L128 70 L160 90 L300 100 Q 360 110 400 260 L560 260" fill="none" stroke="var(--acc)" stroke-width="4"/>
        ${T(80, 290, 'Phase 0', 'class="dv-b"')}${T(80, 308, 'Na⁺ in')}${drug(30, 40, 'Class I: Na⁺ blockers (↑QRS)')}
        ${T(220, 85, 'Phase 2 (Ca²⁺ in)')}
        ${T(440, 205, 'Phase 3', 'class="dv-b"')}${T(440, 223, 'K⁺ out')}${drug(420, 140, 'Class III: K⁺ blockers (↑QT)')}
        ${T(470, 290, 'Phase 4')}
        ${box(590, 30, 160, 290, P, T(600, 55, 'Drugs by class', 'class="dv-b"') + T(600, 82, 'IA quinidine,') + T(600, 100, 'procainamide') + T(600, 126, 'IB lidocaine,') + T(600, 144, 'mexiletine') + T(600, 170, 'IC flecainide,') + T(600, 188, 'propafenone') + T(600, 214, 'II β-blockers') + T(600, 240, 'III amiodarone,') + T(600, 258, 'sotalol, dofetilide') + T(600, 284, 'IV verapamil,') + T(600, 302, 'diltiazem'))}
        ${drug(30, 352, 'Nodal: II (β) & IV (CCB) slow AV node · adenosine = transient AV block · Mg²⁺ for torsades')}`)
    }],
    'Immunosuppressants': [{
      title: 'Three-signal T-cell activation and immunosuppressant targets',
      svg: svg(760, 330, `
        <rect x="20" y="60" width="180" height="200" rx="90" fill="${P}"/>${T(70, 165, 'APC', 'class="dv-b"')}
        <rect x="330" y="40" width="240" height="250" rx="110" fill="${A}"/>${T(420, 165, 'T cell', 'class="dv-b"')}
        <path d="M200 110 L330 110 M200 210 L330 210" stroke="currentColor" stroke-width="3"/>
        ${T(215, 100, 'Signal 1: MHC–TCR')}${T(215, 200, 'Signal 2: CD80/86–CD28')}
        ${drug(205, 135, 'Tacrolimus/cyclosporine → calcineurin')}
        ${drug(205, 240, 'Belatacept (CTLA-4–Ig)')}
        ${T(345, 70, 'NFAT → IL-2')}${T(470, 230, 'IL-2R (CD25)')}${T(470, 250, '→ mTOR')}
        ${drug(585, 200, 'Basiliximab (anti-CD25)')}${drug(585, 230, 'Sirolimus/everolimus')}
        ${drug(585, 110, 'MMF (IMPDH)')}${drug(585, 136, 'Azathioprine (purine)')}${T(585, 85, 'Proliferation:', 'class="dv-s"')}
        ${drug(20, 300, 'Depleting: rATG (T cells) · rituximab (B cells, CD20) · steroids (broad, NF-κB)')}`)
    }],
    'Airway': [{
      title: 'Airway smooth muscle and inflammation: drug targets',
      svg: svg(760, 340, `
        ${box(20, 30, 330, 150, A, T(35, 55, 'Bronchial smooth muscle', 'class="dv-b"') + T(35, 85, 'β2 receptor (Gs, ↑cAMP) → relax') + T(35, 110, 'M3 receptor (ACh) → contract') + T(35, 135, 'CysLT1 (leukotrienes) → contract') + T(35, 160, 'PDE-4 breaks down cAMP'))}
        ${drug(370, 60, 'SABA albuterol · LABA salmeterol, formoterol')}${drug(370, 88, 'SAMA ipratropium · LAMA tiotropium')}${drug(370, 116, 'Montelukast, zafirlukast · zileuton (5-LO)')}${drug(370, 144, 'Roflumilast (PDE-4) · theophylline')}
        ${box(20, 200, 330, 120, P, T(35, 225, 'Type 2 inflammation cascade', 'class="dv-b"') + T(35, 252, 'TSLP → Th2/ILC2') + T(35, 274, 'IL-4/IL-13 · IL-5 → eosinophils') + T(35, 296, 'IgE → mast cells'))}
        ${drug(370, 230, 'Tezepelumab (anti-TSLP)')}${drug(370, 256, 'Dupilumab (IL-4Rα)')}${drug(370, 282, 'Mepolizumab/reslizumab (IL-5) · benralizumab (IL-5Rα)')}${drug(370, 308, 'Omalizumab (anti-IgE) · ICS (NF-κB)')}`)
    }],
    'Pulmonary hypertension': [{
      title: 'The three PAH pathways',
      svg: svg(760, 260, `
        ${box(20, 30, 230, 200, B, T(35, 58, 'Endothelin pathway', 'class="dv-b"') + T(35, 85, '↑ET-1 → constriction,') + T(35, 103, 'proliferation'))}
        ${drug(35, 150, 'Bosentan · ambrisentan')}${drug(35, 176, 'macitentan (ERAs)')}${T(35, 210, 'Teratogenic · LFTs (bosentan)', 'class="dv-s"')}
        ${box(265, 30, 230, 200, O, T(280, 58, 'NO → cGMP pathway', 'class="dv-b"') + T(280, 85, '↓NO in PAH'))}
        ${drug(280, 140, 'Sildenafil · tadalafil (PDE5)')}${drug(280, 166, 'Riociguat (sGC stimulator)')}${T(280, 210, 'Never with nitrates', 'class="dv-s"')}
        ${box(510, 30, 230, 200, A, T(525, 58, 'Prostacyclin pathway', 'class="dv-b"') + T(525, 85, '↓PGI₂ in PAH'))}
        ${drug(525, 130, 'Epoprostenol (IV)')}${drug(525, 156, 'Treprostinil · iloprost')}${drug(525, 182, 'Selexipag (oral IP agonist)')}`)
    }],
    'Lipid-lowering': [{
      title: 'Lipid drugs: where they act',
      svg: svg(760, 290, `
        ${box(20, 30, 340, 230, A, T(35, 58, 'Liver', 'class="dv-b"'))}
        ${drug(35, 95, 'Statins → HMG-CoA reductase')}${drug(35, 121, 'Bempedoic acid → ATP-citrate lyase')}${drug(35, 147, 'PCSK9i → ↑LDL receptors')}${drug(35, 173, 'Lomitapide → MTP (↓VLDL)')}${drug(35, 199, 'Niacin → ↓VLDL synthesis')}${drug(35, 225, 'Fibrates → PPAR-α (↓TG)')}
        ${box(400, 30, 340, 140, P, T(415, 58, 'Gut', 'class="dv-b"'))}
        ${drug(415, 95, 'Ezetimibe → NPC1L1')}${drug(415, 121, 'Bile acid sequestrants (↑TG!)')}
        ${box(400, 190, 340, 70, O, T(415, 218, 'Plasma TG', 'class="dv-b"') + T(415, 242, 'Icosapent ethyl (↓CV events)'))}`)
    }],
    'CKD-MBD and stones': [{
      title: 'CKD–mineral bone disorder and its treatments',
      svg: svg(760, 290, `
        ${box(20, 30, 200, 60, B, T(35, 66, '↑Phosphate (↓GFR)', 'class="dv-b"'))}
        ${box(280, 30, 200, 60, P, T(295, 55, '↑FGF23 → ↓calcitriol'))}${T(295, 75, '→ ↓Ca²⁺')}
        ${box(540, 30, 200, 60, B, T(555, 66, '↑PTH (secondary HPT)', 'class="dv-b"'))}
${ar(220, 60, 278, 60)}${ar(480, 60, 538, 60)}
        ${drug(20, 130, 'Binders: Ca acetate · sevelamer')}${drug(20, 156, 'lanthanum · ferric citrate')}${drug(20, 182, 'Tenapanor (NHE3)')}
        ${drug(280, 130, 'Calcitriol / analogs')}${T(280, 160, 'Over-suppress → adynamic bone', 'class="dv-s"')}
        ${drug(540, 130, 'Cinacalcet (calcimimetic)')}${T(540, 160, 'Refractory → parathyroidectomy', 'class="dv-s"')}
        ${box(20, 210, 720, 60, A, T(35, 235, 'Stones: Ca stones → fluids, low Na⁺, thiazide, normal Ca diet · Uric acid → K citrate + allopurinol/febuxostat', 'class="dv-s"') + T(35, 257, 'Struvite (Proteus) → remove stone (PCNL) · Cystine → fluids + alkalinize', 'class="dv-s"'))}`)
    }],
    'Antianginals and vasodilators': [{
      title: 'Rebalancing myocardial O₂ supply and demand',
      svg: svg(760, 250, `
        ${box(20, 30, 340, 200, B, T(35, 58, 'Demand ↓', 'class="dv-b"') + T(35, 88, 'Heart rate, contractility: β-blockers,') + T(35, 108, 'non-DHP CCBs') + T(35, 138, 'Preload: nitrates (venodilation)') + T(35, 168, 'Afterload: DHP CCBs') + T(35, 198, 'Wall tension: ranolazine (late Na⁺)'))}
        ${box(400, 30, 340, 200, O, T(415, 58, 'Supply ↑', 'class="dv-b"') + T(415, 88, 'Longer diastole: slow the HR') + T(415, 118, 'Coronary vasodilation/spasm:') + T(415, 138, 'nitrates, CCBs (Prinzmetal)') + T(415, 178, 'Mortality benefit comes from', 'class="dv-s"') + T(415, 196, 'aspirin + statin, not antianginals', 'class="dv-s"'))}`)
    }],
    'Inotropes and vasopressors': [{
      title: 'Shock profiles and the matching drug',
      svg: svg(760, 230, `
        ${box(20, 20, 230, 190, O, T(35, 46, 'Distributive (septic)', 'class="dv-b"') + T(35, 72, '↓SVR, warm') + T(35, 104, '1. Norepinephrine') + T(35, 126, '2. + Vasopressin') + T(35, 148, '3. Epinephrine') + T(35, 176, 'Refractory: hydrocortisone', 'class="dv-s"'))}
        ${box(265, 20, 230, 190, B, T(280, 46, 'Cardiogenic', 'class="dv-b"') + T(280, 72, '↓CO, ↑PCWP, cold-wet') + T(280, 104, 'Dobutamine (β1)') + T(280, 126, 'Milrinone (PDE-3)') + T(280, 148, '± norepinephrine'))}
        ${box(510, 20, 230, 190, P, T(525, 46, 'Anaphylactic', 'class="dv-b"') + T(525, 72, '↓SVR, urticaria') + T(525, 104, 'Epinephrine IM') + T(525, 148, 'Hypovolemic: fluids/blood', 'class="dv-s"') + T(525, 170, 'Obstructive: relieve it', 'class="dv-s"'))}`)
    }],
    'Urology': [{
      title: 'BPH, prostate cancer and bladder cancer drugs',
      svg: svg(760, 230, `
        ${box(20, 20, 230, 190, A, T(35, 46, 'BPH', 'class="dv-b"') + T(35, 76, 'Tamsulosin (α1A): fast,') + T(35, 94, 'dynamic tone') + T(35, 124, 'Finasteride/dutasteride:') + T(35, 142, 'slow, shrink gland,') + T(35, 160, 'halve PSA'))}
        ${box(265, 20, 230, 190, P, T(280, 46, 'Metastatic prostate cancer', 'class="dv-b"') + T(280, 76, 'Androgen deprivation:') + T(280, 94, 'leuprolide (GnRH agonist)') + T(280, 124, 'Continuous GnRH agonism') + T(280, 142, '→ ↓LH → ↓testosterone') + T(280, 172, 'Initial flare; hot flashes,', 'class="dv-s"') + T(280, 190, 'bone loss', 'class="dv-s"'))}
        ${box(510, 20, 230, 190, O, T(525, 46, 'Bladder cancer (NMIBC)', 'class="dv-b"') + T(525, 76, 'TURBT then intravesical') + T(525, 94, 'BCG (CIS, high grade)') + T(525, 124, 'or mitomycin C') + T(525, 160, 'MIBC: chemo + cystectomy', 'class="dv-s"'))}`)
    }],
    'Cystic fibrosis': [{
      title: 'CF airway clearance order and CFTR modulators',
      svg: svg(760, 200, `
        ${['Bronchodilator', 'Hypertonic saline', 'Dornase alfa', 'Airway clearance', 'Inhaled tobramycin'].map((s, i) => box(20 + i * 148, 30, 136, 60, i % 2 ? A : P, T(30 + i * 148, 66, s))).join('')}
        ${T(20, 125, 'CFTR modulators: correctors (elexacaftor, tezacaftor) fix F508del folding;', 'class="dv-s"')}${T(20, 143, 'the potentiator (ivacaftor) opens the channel (gating mutations, e.g., G551D).', 'class="dv-s"')}
        ${T(20, 170, 'Never enhance ENaC (worsens airway dehydration) · first Pseudomonas → inhaled tobramycin eradication', 'class="dv-s"')}`)
    }]
  };
})();
