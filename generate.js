<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>VitaSync — Personalised Supplement Optimisation</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --navy:#0B1F3A;--navy-mid:#1A3456;--navy-light:#2A4A72;
  --teal:#0D9B8A;--teal-mid:#0B8070;--teal-light:#E6F7F5;--teal-pale:#F0FAF8;
  --slate:#F1F5F9;--border:#E2E8F0;--border-strong:#CBD5E1;
  --white:#FFFFFF;--text:#0F172A;--text-muted:#64748B;--text-light:#94A3B8;
  --red:#DC2626;--red-light:#FEF2F2;--red-border:#FECACA;
  --amber:#D97706;--amber-light:#FFFBEB;--amber-border:#FDE68A;
  --green:#059669;--green-light:#ECFDF5;--green-border:#A7F3D0;
  --purple:#7C3AED;--purple-light:#F5F3FF;--purple-border:#DDD6FE;
}
html{scroll-behavior:smooth}
body{font-family:'DM Sans',sans-serif;background:#F8FAFC;color:var(--text);min-height:100vh}

/* ── NAV ── */
nav{background:var(--navy);padding:0 2rem;height:56px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:100}
.nav-logo{font-family:'DM Serif Display',serif;font-size:20px;color:var(--white);letter-spacing:-0.3px}
.nav-logo span{color:var(--teal)}
.nav-badge{font-size:11px;padding:2px 8px;background:rgba(13,155,138,0.2);color:#5DCAA5;border-radius:4px;border:1px solid rgba(13,155,138,0.3)}

/* ── HERO ── */
.hero{background:var(--navy);padding:3rem 2rem 2.5rem;text-align:center;border-bottom:1px solid var(--navy-mid)}
.hero h1{font-family:'DM Serif Display',serif;font-size:clamp(28px,5vw,42px);color:var(--white);line-height:1.2;margin-bottom:0.75rem}
.hero h1 em{color:var(--teal);font-style:normal}
.hero p{font-size:15px;color:#94A3B8;max-width:520px;margin:0 auto 1.5rem;line-height:1.65}
.hero-chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.hero-chip{font-size:11px;padding:4px 10px;border-radius:20px;border:1px solid rgba(255,255,255,0.12);color:#CBD5E1}

/* ── MAIN LAYOUT ── */
.main{max-width:720px;margin:0 auto;padding:2rem 1rem 4rem}

/* ── PROGRESS ── */
.progress-wrap{margin-bottom:2rem}
.progress-steps{display:flex;gap:6px;margin-bottom:0.5rem}
.progress-step{flex:1;height:3px;border-radius:2px;background:var(--border);transition:background 0.3s}
.progress-step.done{background:var(--teal)}
.progress-step.active{background:var(--teal-mid)}
.progress-label{font-size:12px;color:var(--text-muted);display:flex;justify-content:space-between}

/* ── CARDS ── */
.card{background:var(--white);border:1px solid var(--border);border-radius:14px;padding:1.5rem;margin-bottom:1rem}
.card-title{font-family:'DM Serif Display',serif;font-size:18px;color:var(--navy);margin-bottom:4px}
.card-sub{font-size:13px;color:var(--text-muted);margin-bottom:1.25rem;line-height:1.5}

/* ── BANNERS ── */
.banner{border-radius:8px;padding:10px 13px;font-size:12px;margin-bottom:1rem;line-height:1.6;display:flex;gap:8px;align-items:flex-start}
.banner-icon{flex-shrink:0;font-size:14px;margin-top:1px}
.banner-teal{background:var(--teal-light);border:1px solid #9FE1CB;color:#0F6E56}
.banner-amber{background:var(--amber-light);border:1px solid var(--amber-border);color:#92400E}
.banner-red{background:var(--red-light);border:1px solid var(--red-border);color:#991B1B}
.banner-purple{background:var(--purple-light);border:1px solid var(--purple-border);color:#5B21B6}
.banner strong{font-weight:500}

/* ── FORM ELEMENTS ── */
.field{margin-bottom:1rem}
.field label{display:block;font-size:11px;font-weight:500;color:var(--navy);margin-bottom:5px;letter-spacing:0.05em;text-transform:uppercase}
.field input,.field select,.field textarea{width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:8px;font-size:14px;font-family:'DM Sans',sans-serif;color:var(--text);background:var(--white);transition:border-color 0.2s,box-shadow 0.2s;-webkit-appearance:none}
.field input:focus,.field select:focus,.field textarea:focus{outline:none;border-color:var(--teal);box-shadow:0 0 0 3px rgba(13,155,138,0.1)}
.field textarea{resize:vertical;min-height:72px;line-height:1.5}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}

/* ── CHIPS ── */
.chip-grid{display:flex;flex-wrap:wrap;gap:7px;margin-top:5px}
.chip{font-size:12px;padding:6px 13px;border:1px solid var(--border);border-radius:20px;cursor:pointer;color:var(--text-muted);transition:all 0.15s;user-select:none;background:var(--white)}
.chip:hover:not(.selected){border-color:var(--navy-light);color:var(--navy);background:var(--slate)}
.chip.selected{background:var(--navy);border-color:var(--navy);color:var(--white);font-weight:500}

/* ── SUPPLEMENT CARDS ── */
.supp-card{border:1px solid var(--border);border-radius:10px;padding:12px;margin-bottom:8px;background:var(--white);transition:border-color 0.2s}
.supp-card:hover{border-color:var(--border-strong)}
.supp-card.confirmed{border-color:#A7F3D0}
.supp-grid{display:grid;grid-template-columns:1fr 85px 62px 105px 30px;gap:8px;align-items:center}
.supp-grid input,.supp-grid select{padding:8px 10px;font-size:13px;border:1px solid var(--border);border-radius:7px;font-family:'DM Sans',sans-serif;color:var(--text);background:var(--white);width:100%;-webkit-appearance:none}
.supp-grid input:focus,.supp-grid select:focus{outline:none;border-color:var(--teal)}
.supp-labels{display:grid;grid-template-columns:1fr 85px 62px 105px 30px;gap:8px;margin-bottom:6px}
.supp-labels span{font-size:10px;color:var(--text-light);text-transform:uppercase;letter-spacing:0.05em;font-weight:500}
.supp-remove{width:30px;height:30px;border:1px solid var(--border);border-radius:6px;background:none;cursor:pointer;color:var(--text-muted);font-size:16px;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.15s}
.supp-remove:hover{background:var(--red-light);border-color:var(--red);color:var(--red)}
.comp-toggle{font-size:11px;color:var(--teal);cursor:pointer;border:none;background:none;font-family:'DM Sans',sans-serif;padding:0;margin-top:6px;display:inline-flex;align-items:center;gap:4px;text-decoration:underline;text-underline-offset:2px}
.comp-area{display:none;margin-top:8px;padding-top:8px;border-top:1px solid var(--border)}
.comp-area.open{display:block}
.comp-hint{font-size:11px;color:var(--text-muted);margin-bottom:8px;line-height:1.5}
.comp-row{display:grid;grid-template-columns:1fr 75px 60px 24px;gap:6px;align-items:center;margin-bottom:6px}
.comp-row input,.comp-row select{padding:7px 9px;font-size:12px;border:1px solid var(--border);border-radius:6px;font-family:'DM Sans',sans-serif;color:var(--text);background:var(--white);width:100%;-webkit-appearance:none}
.comp-row input:focus,.comp-row select:focus{outline:none;border-color:var(--teal)}
.comp-rm{width:24px;height:24px;border:1px solid var(--border);border-radius:4px;background:none;cursor:pointer;color:var(--text-muted);font-size:12px;display:flex;align-items:center;justify-content:center;transition:all 0.15s}
.comp-rm:hover{background:var(--red-light);color:var(--red)}
.comp-add{font-size:11px;padding:5px 10px;border:1px dashed var(--border);border-radius:6px;background:none;cursor:pointer;color:var(--text-muted);font-family:'DM Sans',sans-serif;transition:all 0.15s}
.comp-add:hover{border-color:var(--teal);color:var(--teal);background:var(--teal-pale)}

/* ── MARKERS ── */
.marker-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}
.marker-card{background:var(--slate);border-radius:8px;padding:10px 12px;border:1px solid transparent;transition:border-color 0.2s}
.marker-card:focus-within{border-color:var(--teal)}
.marker-card label{font-size:10px;font-weight:500;color:var(--navy);text-transform:uppercase;letter-spacing:0.05em;display:block;margin-bottom:5px}
.marker-inner{display:flex;gap:6px;align-items:center}
.marker-card input{flex:1;padding:7px 10px;font-size:13px;border:1px solid var(--border);border-radius:6px;background:var(--white);font-family:'DM Sans',sans-serif;color:var(--text);min-width:0;-webkit-appearance:none}
.marker-card input:focus{outline:none;border-color:var(--teal)}
.marker-unit{font-size:11px;color:var(--text-muted);white-space:nowrap}
.marker-ref{font-size:10px;color:var(--text-light);margin-top:4px}
.custom-marker{display:grid;grid-template-columns:1fr 78px 68px 24px;gap:8px;align-items:center;margin-bottom:8px}
.custom-marker input,.custom-marker select{padding:9px 11px;font-size:13px;border:1px solid var(--border);border-radius:7px;font-family:'DM Sans',sans-serif;color:var(--text);background:var(--white);width:100%;-webkit-appearance:none}
.custom-allergy{display:flex;gap:8px;align-items:center;margin-bottom:8px}
.custom-allergy input{flex:1;padding:9px 11px;font-size:13px;border:1px solid var(--border);border-radius:7px;font-family:'DM Sans',sans-serif;color:var(--text);background:var(--white)}
.section-div{font-size:10px;font-weight:500;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.05em;margin:1.25rem 0 0.75rem;padding-bottom:6px;border-bottom:1px solid var(--border)}

/* ── TOGGLE ── */
.toggle-row{display:flex;align-items:center;justify-content:space-between;padding:11px 13px;background:var(--slate);border-radius:8px;margin-bottom:8px}
.toggle-label{font-size:13px;color:var(--text)}
.toggle-sub{font-size:11px;color:var(--text-muted);margin-top:1px}
.toggle{position:relative;width:40px;height:22px;cursor:pointer;flex-shrink:0}
.toggle input{opacity:0;width:0;height:0;position:absolute}
.toggle-track{position:absolute;inset:0;background:var(--border-strong);border-radius:11px;transition:background 0.2s}
.toggle input:checked+.toggle-track{background:var(--teal)}
.toggle-thumb{position:absolute;top:3px;left:3px;width:16px;height:16px;background:white;border-radius:50%;transition:transform 0.2s;box-shadow:0 1px 3px rgba(0,0,0,0.15)}
.toggle input:checked~.toggle-thumb{transform:translateX(18px)}

/* ── BUTTONS ── */
.add-btn{font-size:12px;padding:8px 14px;border:1px dashed var(--border);border-radius:8px;background:none;cursor:pointer;color:var(--text-muted);font-family:'DM Sans',sans-serif;width:100%;text-align:left;margin-top:4px;transition:all 0.15s}
.add-btn:hover{border-color:var(--teal);color:var(--teal);background:var(--teal-pale)}
.btn-primary{font-size:14px;padding:12px 28px;border:none;border-radius:10px;background:var(--teal);color:var(--white);cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:500;transition:all 0.2s;display:inline-flex;align-items:center;gap:8px}
.btn-primary:hover{background:var(--teal-mid);transform:translateY(-1px)}
.btn-primary:active{transform:translateY(0)}
.btn-primary:disabled{opacity:0.6;cursor:not-allowed;transform:none}
.btn-secondary{font-size:13px;padding:10px 20px;border:1px solid var(--border-strong);border-radius:9px;background:var(--white);color:var(--text);cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:500;transition:all 0.2s}
.btn-secondary:hover{background:var(--slate);border-color:var(--navy)}
.btn-nav{font-size:13px;padding:10px 20px;border:1px solid var(--border);border-radius:9px;background:none;cursor:pointer;color:var(--text-muted);font-family:'DM Sans',sans-serif;transition:all 0.2s}
.btn-nav:hover{background:var(--slate)}
.nav-row{display:flex;align-items:center;justify-content:space-between;margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)}

/* ── STEP INDICATOR ── */
.step-pills{display:flex;gap:5px;margin-bottom:1.5rem;flex-wrap:wrap}
.step-pill{font-size:11px;padding:4px 11px;border-radius:20px;border:1px solid var(--border);color:var(--text-muted);cursor:pointer;transition:all 0.2s;white-space:nowrap;font-family:'DM Sans',sans-serif}
.step-pill.done{background:var(--teal-light);border-color:rgba(13,155,138,0.3);color:var(--teal);font-weight:500}
.step-pill.active{background:var(--navy);border-color:var(--navy);color:var(--white);font-weight:500}

/* ── PANELS ── */
.panel{display:none}
.panel.active{display:block;animation:fadeUp 0.2s ease}
@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}

/* ── REVIEW SUMMARY ── */
.review-grid{display:grid;gap:8px}
.review-item{background:var(--slate);border-radius:8px;padding:10px 13px;font-size:13px;line-height:1.7}
.review-item strong{font-weight:500;color:var(--navy)}
.review-flag{background:var(--red-light);border:1px solid var(--red-border);border-radius:8px;padding:10px 13px;font-size:12px;color:#991B1B;line-height:1.6}

/* ── GENERATE BUTTON ── */
.generate-wrap{text-align:center;padding:1rem 0}
.generate-wrap p{font-size:12px;color:var(--text-muted);margin-top:8px}

/* ── OUTPUT ── */
#outputPanel{display:none}
.output-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:1.25rem;flex-wrap:gap}
.output-title{font-family:'DM Serif Display',serif;font-size:22px;color:var(--navy)}
.output-meta{font-size:12px;color:var(--text-muted);margin-top:2px}
.output-actions{display:flex;gap:8px;flex-shrink:0}
.output-sections{display:flex;flex-direction:column;gap:8px}
.output-section{border:1px solid var(--border);border-radius:12px;overflow:hidden}
.output-section.gp{border-color:var(--red-border)}
.output-section.safety{border-color:var(--amber-border)}
.output-section.plan{border-color:rgba(13,155,138,0.3)}
.sec-head{padding:12px 16px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;user-select:none;transition:background 0.15s}
.sec-head:hover{background:var(--slate)}
.output-section.gp .sec-head{background:#FEF2F2}
.output-section.safety .sec-head{background:var(--amber-light)}
.output-section.plan .sec-head{background:var(--teal-pale)}
.sec-head-left{display:flex;align-items:center;gap:10px}
.sec-icon{font-size:16px;width:28px;height:28px;border-radius:6px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.sec-icon-gp{background:var(--red-light);color:var(--red)}
.sec-icon-safety{background:var(--amber-light);color:var(--amber)}
.sec-icon-plan{background:var(--teal-light);color:var(--teal)}
.sec-icon-default{background:var(--slate);color:var(--text-muted)}
.sec-title{font-size:13px;font-weight:500;color:var(--navy)}
.sec-arrow{font-size:10px;color:var(--text-light);transition:transform 0.2s}
.output-section.collapsed .sec-arrow{transform:rotate(-90deg)}
.sec-body{padding:16px;font-size:13px;line-height:1.8;color:var(--text);white-space:pre-wrap;font-family:'DM Sans',sans-serif;border-top:1px solid var(--border)}
.output-section.collapsed .sec-body{display:none}
.output-footer{margin-top:1rem;padding:12px 14px;background:var(--slate);border-radius:8px;font-size:11px;color:var(--text-muted);line-height:1.6;border:1px solid var(--border)}

/* ── LOADING ── */
.loading{text-align:center;padding:3rem 1rem}
.spinner{width:40px;height:40px;border:2px solid var(--border);border-top-color:var(--teal);border-radius:50%;animation:spin 0.8s linear infinite;margin:0 auto 1rem}
@keyframes spin{to{transform:rotate(360deg)}}
.loading-text{font-size:15px;color:var(--text-muted);font-family:'DM Serif Display',serif}
.loading-sub{font-size:12px;color:var(--text-light);margin-top:6px}

/* ── MISC ── */
.divider{height:1px;background:var(--border);margin:1.25rem 0}
.tag{font-size:10px;font-weight:500;padding:2px 7px;border-radius:3px}
.tag-confirmed{background:var(--green-light);color:var(--green);border:1px solid var(--green-border)}

@media(max-width:580px){
  .supp-grid,.supp-labels{grid-template-columns:1fr 72px 55px 88px 30px}
  .row2,.marker-grid,.row3{grid-template-columns:1fr}
  .hero{padding:2rem 1rem 2rem}
  .main{padding:1.5rem 0.75rem 3rem}
  .card{padding:1.25rem}
}
</style>
</head>
<body>

<nav>
  <div class="nav-logo">Vita<span>Sync</span></div>
  <span class="nav-badge">Beta</span>
</nav>

<div class="hero">
  <h1>Your <em>personalised</em><br>supplement plan</h1>
  <p>Clinical-grade optimisation built around your blood markers, stack, goals, and lifestyle. Not generic advice.</p>
  <div class="hero-chips">
    <span class="hero-chip">Bariatric-aware</span>
    <span class="hero-chip">Blood marker driven</span>
    <span class="hero-chip">Timing optimised</span>
    <span class="hero-chip">Allergy safe</span>
  </div>
</div>

<div class="main">

  <!-- Progress -->
  <div class="progress-wrap">
    <div class="progress-steps" id="progressSteps"></div>
    <div class="progress-label">
      <span id="progressLabel">Step 1 of 7</span>
      <span id="progressName">Profile</span>
    </div>
  </div>

  <!-- Step pills -->
  <div class="step-pills" id="stepPills"></div>

  <!-- STEP 1: Profile -->
  <div class="panel active" id="step1">
    <div class="card">
      <div class="card-title">About you</div>
      <div class="card-sub">Your basic profile calibrates dosing, timing, and clinical thresholds.</div>
      <div class="row2">
        <div class="field"><label>Age</label><input type="number" id="age" value="39" min="18" max="100" placeholder="e.g. 34"></div>
        <div class="field"><label>Biological sex</label>
          <select id="sex"><option value="female" selected>Female</option><option value="male">Male</option><option value="other">Other</option></select>
        </div>
      </div>
      <div class="row2">
        <div class="field"><label>Weight (kg)</label><input type="number" id="weight" value="74" placeholder="e.g. 68"></div>
        <div class="field"><label>Height (cm)</label><input type="number" id="height" value="170" placeholder="e.g. 165"></div>
      </div>
      <div class="field"><label>Pregnancy / nursing</label>
        <select id="pregnancy">
          <option value="not_applicable">Not applicable</option>
          <option value="not_pregnant" selected>Not pregnant</option>
          <option value="pregnant">Pregnant</option>
          <option value="breastfeeding">Breastfeeding</option>
        </select>
      </div>
      <div class="field"><label>Medical conditions</label>
        <div class="chip-grid" id="conditionChips">
          <div class="chip selected" data-val="bariatric_surgery">Bariatric surgery</div>
          <div class="chip" data-val="hypothyroidism">Hypothyroidism</div>
          <div class="chip" data-val="diabetes_t2">Type 2 diabetes</div>
          <div class="chip" data-val="ibs">IBS / IBD</div>
          <div class="chip" data-val="osteoporosis">Osteoporosis</div>
          <div class="chip" data-val="cardiovascular">Heart condition</div>
          <div class="chip selected" data-val="pcos">PCOS</div>
          <div class="chip" data-val="none">None</div>
        </div>
      </div>
    </div>
    <div class="nav-row">
      <span></span>
      <button class="btn-primary" onclick="nextStep()">Continue →</button>
    </div>
  </div>

  <!-- STEP 2: Goals -->
  <div class="panel" id="step2">
    <div class="card">
      <div class="card-title">Your health goals</div>
      <div class="card-sub">Select all that apply. Your plan prioritises accordingly.</div>
      <div class="chip-grid" id="goalChips">
        <div class="chip selected" data-val="energy">Energy & fatigue</div>
        <div class="chip selected" data-val="sleep">Sleep quality</div>
        <div class="chip selected" data-val="immunity">Immunity</div>
        <div class="chip selected" data-val="hair_skin_nails">Hair, skin & nails</div>
        <div class="chip selected" data-val="gut_health">Gut health</div>
        <div class="chip selected" data-val="hormonal_balance">Hormonal balance</div>
        <div class="chip" data-val="athletic_performance">Athletic performance</div>
        <div class="chip selected" data-val="bone_health">Bone & joint health</div>
        <div class="chip selected" data-val="mental_clarity">Mental clarity</div>
        <div class="chip selected" data-val="weight_management">Weight management</div>
        <div class="chip selected" data-val="stress_anxiety">Stress & anxiety</div>
        <div class="chip selected" data-val="cardiovascular_health">Heart health</div>
        <div class="chip selected" data-val="longevity">Longevity & ageing</div>
      </div>
    </div>
    <div class="nav-row">
      <button class="btn-nav" onclick="prevStep()">← Back</button>
      <button class="btn-primary" onclick="nextStep()">Continue →</button>
    </div>
  </div>

  <!-- STEP 3: Supplements -->
  <div class="panel" id="step3">
    <div class="card">
      <div class="card-title">Current supplements</div>
      <div class="card-sub">Enter everything you take. Use "declare contents" for multivitamins to enable overlap detection.</div>
      <div class="supp-labels">
        <span>Supplement name</span><span>Dose</span><span>Unit</span><span>Frequency</span><span></span>
      </div>
      <div id="suppList"></div>
      <button class="add-btn" onclick="addSupp()">+ Add supplement</button>
    </div>
    <div class="nav-row">
      <button class="btn-nav" onclick="prevStep()">← Back</button>
      <button class="btn-primary" onclick="nextStep()">Continue →</button>
    </div>
  </div>

  <!-- STEP 4: Blood Markers -->
  <div class="panel" id="step4">
    <div class="card">
      <div class="card-title">Blood markers</div>
      <div class="card-sub">Enter any results you have. Blank fields are flagged for testing.</div>
      <div class="banner banner-teal"><span class="banner-icon">💡</span><span>Even partial results significantly improve your recommendations. Check your most recent blood test report.</span></div>
      <div class="marker-grid">
        <div class="marker-card"><label>Ferritin</label><div class="marker-inner"><input type="number" id="m_ferritin" value="15" step="0.1" placeholder="—"><span class="marker-unit">µg/L</span></div><div class="marker-ref">Optimal: 30–150</div></div>
        <div class="marker-card"><label>Vitamin D</label><div class="marker-inner"><input type="number" id="m_vitd" value="30" step="0.1" placeholder="—"><span class="marker-unit">nmol/L</span></div><div class="marker-ref">Optimal: 75–200</div></div>
        <div class="marker-card"><label>B12</label><div class="marker-inner"><input type="number" id="m_b12" value="95" step="0.1" placeholder="—"><span class="marker-unit">pmol/L</span></div><div class="marker-ref">Optimal: 145–569</div></div>
        <div class="marker-card"><label>Calcium</label><div class="marker-inner"><input type="number" id="m_calcium" value="1.0" step="0.01" placeholder="—"><span class="marker-unit">mmol/L</span></div><div class="marker-ref">Optimal: 2.2–2.6</div></div>
        <div class="marker-card"><label>Triglycerides</label><div class="marker-inner"><input type="number" id="m_trig" value="4.0" step="0.1" placeholder="—"><span class="marker-unit">mmol/L</span></div><div class="marker-ref">Optimal: &lt;1.7</div></div>
        <div class="marker-card"><label>HDL</label><div class="marker-inner"><input type="number" id="m_hdl" value="0.5" step="0.1" placeholder="—"><span class="marker-unit">mmol/L</span></div><div class="marker-ref">Optimal: &gt;1.2</div></div>
        <div class="marker-card"><label>LDL</label><div class="marker-inner"><input type="number" id="m_ldl" value="0.5" step="0.1" placeholder="—"><span class="marker-unit">mmol/L</span></div><div class="marker-ref">Optimal: &lt;3.0</div></div>
        <div class="marker-card"><label>Glucose</label><div class="marker-inner"><input type="number" id="m_glucose" value="4.0" step="0.1" placeholder="—"><span class="marker-unit">mmol/L</span></div><div class="marker-ref">Fasting: 3.9–5.6</div></div>
      </div>
      <div class="section-div">Custom markers</div>
      <div id="customMarkerList"></div>
      <button class="add-btn" onclick="addCustomMarker()">+ Add a marker not listed above</button>
    </div>
    <div class="nav-row">
      <button class="btn-nav" onclick="prevStep()">← Back</button>
      <button class="btn-primary" onclick="nextStep()">Continue →</button>
    </div>
  </div>

  <!-- STEP 5: Allergies -->
  <div class="panel" id="step5">
    <div class="card">
      <div class="card-title">Allergies & medications</div>
      <div class="card-sub">Critical for safe recommendations. Any conflict removes the supplement entirely.</div>
      <div class="field"><label>Known allergies & intolerances</label>
        <div class="chip-grid" id="allergyChips">
          <div class="chip selected" data-val="gluten">Gluten</div>
          <div class="chip" data-val="dairy">Dairy</div>
          <div class="chip" data-val="soy">Soy</div>
          <div class="chip" data-val="nuts">Nuts</div>
          <div class="chip" data-val="shellfish">Shellfish</div>
          <div class="chip selected" data-val="pollen">Pollen</div>
          <div class="chip" data-val="latex">Latex</div>
          <div class="chip" data-val="gelatin">Gelatin capsules</div>
          <div class="chip" data-val="none">None</div>
        </div>
      </div>
      <div class="section-div">Custom allergies</div>
      <div id="customAllergyList"></div>
      <button class="add-btn" onclick="addCustomAllergy()">+ Add allergy not listed</button>
      <div class="field" style="margin-top:1.25rem"><label>Current medications</label>
        <textarea id="medications" placeholder="e.g. Levothyroxine 50mcg, Metformin 500mg&#10;Leave blank if none."></textarea>
      </div>
    </div>
    <div class="nav-row">
      <button class="btn-nav" onclick="prevStep()">← Back</button>
      <button class="btn-primary" onclick="nextStep()">Continue →</button>
    </div>
  </div>

  <!-- STEP 6: Lifestyle -->
  <div class="panel" id="step6">
    <div class="card">
      <div class="card-title">Lifestyle</div>
      <div class="card-sub">Times your supplements correctly around your daily routine.</div>
      <div class="banner banner-red"><span class="banner-icon">⚠</span><span><strong>Coffee timing alert:</strong> With morning coffee, iron must be taken minimum 2 hours after your last coffee. Coffee tannins reduce iron absorption by up to 80%.</span></div>
      <div class="field"><label>Eating pattern</label>
        <select id="fasting">
          <option value="none" selected>No formal fasting — breakfast skipped by choice</option>
          <option value="16:8">16:8 intermittent fasting</option>
          <option value="18:6">18:6 intermittent fasting</option>
          <option value="5:2">5:2 fasting</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div class="field" id="ewField" style="display:none"><label>Eating window starts at</label><input type="time" id="eatingWindow" value="13:00"></div>
      <div class="field"><label>Coffee & tea</label>
        <select id="coffeeTea">
          <option value="none">No coffee or tea</option>
          <option value="morning_coffee" selected>Coffee in the morning</option>
          <option value="morning_tea">Tea in the morning</option>
          <option value="afternoon_tea">Tea in the afternoon only</option>
          <option value="throughout">Throughout the day</option>
        </select>
      </div>
      <div class="field"><label>Activity level</label>
        <select id="activity">
          <option value="sedentary" selected>Sedentary — mostly sitting</option>
          <option value="lightly_active">Lightly active — 1–3x/week</option>
          <option value="moderately_active">Moderately active — 3–5x/week</option>
          <option value="very_active">Very active — 6–7x/week</option>
          <option value="athlete">Athlete — twice daily</option>
        </select>
      </div>
      <div class="row2">
        <div class="field"><label>Sleep (hours/night)</label><input type="number" id="sleep" value="7" min="3" max="12" step="0.5"></div>
        <div class="field"><label>Stress level</label>
          <select id="stress"><option value="low">Low</option><option value="moderate">Moderate</option><option value="high" selected>High</option></select>
        </div>
      </div>
    </div>
    <div class="nav-row">
      <button class="btn-nav" onclick="prevStep()">← Back</button>
      <button class="btn-primary" onclick="nextStep()">Continue →</button>
    </div>
  </div>

  <!-- STEP 7: Review & Generate -->
  <div class="panel" id="step7">
    <div class="card">
      <div class="card-title">Review & generate</div>
      <div class="card-sub">Check your profile below, then generate your personalised VitaSync plan.</div>
      <div class="review-grid" id="reviewGrid"></div>
    </div>

    <div class="card" style="margin-top:1rem">
      <div class="toggle-row">
        <div><div class="toggle-label">Suggest home testing kits</div><div class="toggle-sub">For markers not tested or outdated</div></div>
        <label class="toggle"><input type="checkbox" id="toggleKits" checked><div class="toggle-track"></div><div class="toggle-thumb"></div></label>
      </div>
      <div class="toggle-row">
        <div><div class="toggle-label">Include product recommendations</div><div class="toggle-sub">Amazon & iHerb affiliate links</div></div>
        <label class="toggle"><input type="checkbox" id="toggleAffiliate" checked><div class="toggle-track"></div><div class="toggle-thumb"></div></label>
      </div>
    </div>

    <div class="generate-wrap">
      <button class="btn-primary" id="generateBtn" onclick="generatePlan()" style="font-size:15px;padding:14px 36px">
        Generate my VitaSync plan ✦
      </button>
      <p>Analysis takes 15–30 seconds</p>
    </div>

    <div class="nav-row">
      <button class="btn-nav" onclick="prevStep()">← Back</button>
      <span></span>
    </div>
  </div>

  <!-- OUTPUT PANEL -->
  <div id="outputPanel">
    <div class="output-header">
      <div>
        <div class="output-title">Your VitaSync plan</div>
        <div class="output-meta" id="outputMeta">Generated just now</div>
      </div>
      <div class="output-actions">
        <button class="btn-secondary" onclick="showForm()">← Edit profile</button>
      </div>
    </div>
    <div class="output-sections" id="outputSections"></div>
    <div class="output-footer">VitaSync provides personalised supplement guidance based on the information you've shared. This is not medical advice. Always consult a qualified healthcare professional before starting a new supplement, particularly if you take medications or have an existing health condition.</div>
    <div style="margin-top:1rem;text-align:center">
      <button class="btn-primary" onclick="generatePlan()" style="font-size:13px;padding:10px 22px">Regenerate ↻</button>
    </div>
  </div>

</div>

<script>
const STEPS=['Profile','Goals','Supplements','Blood markers','Allergies & meds','Lifestyle','Review'];
let currentStep=1;
const FREQ=[
  {val:'daily',label:'Daily'},{val:'twice_daily',label:'Twice daily'},
  {val:'three_x_daily',label:'3x daily'},{val:'every_other_day',label:'Every other day'},
  {val:'weekly',label:'Weekly'},{val:'monthly',label:'Monthly'},
  {val:'every_3_months',label:'Every 3 months'},{val:'as_needed',label:'As needed'}
];

// Section definitions for output rendering
const SECTIONS=[
  {key:'GP ESCALATION',label:'GP Escalation',icon:'🏥',cls:'gp'},
  {key:'SAFETY FLAGS',label:'Safety flags',icon:'⚠',cls:'safety'},
  {key:'TOP PRIORITIES',label:'Top priorities',icon:'★',cls:''},
  {key:"TODAY'S PLAN",label:"Today's plan",icon:'◷',cls:'plan'},
  {key:'DOSAGE CHECK',label:'Dosage check',icon:'⊖',cls:''},
  {key:'BLOOD MARKER INSIGHTS',label:'Blood marker insights',icon:'◈',cls:''},
  {key:'YOUR STACK OPTIMISED',label:'Your stack optimised',icon:'✦',cls:''},
  {key:'SUPPORTING YOUR GOALS',label:'Supporting your goals',icon:'◎',cls:''},
  {key:'SUGGESTED ADDITIONS',label:'Suggested additions',icon:'+',cls:''},
  {key:'ALLERGY CONSIDERATIONS',label:'Allergy considerations',icon:'✿',cls:''}
];

function initUI(){
  // Progress steps
  const ps=document.getElementById('progressSteps');
  ps.innerHTML=STEPS.map((_,i)=>`<div class="progress-step" id="ps${i+1}"></div>`).join('');
  // Step pills
  document.getElementById('stepPills').innerHTML=STEPS.map((s,i)=>`<div class="step-pill" id="pill${i+1}" onclick="jumpStep(${i+1})">${s}</div>`).join('');
  updateUI();
}

function updateUI(){
  document.getElementById('progressLabel').textContent=`Step ${currentStep} of ${STEPS.length}`;
  document.getElementById('progressName').textContent=STEPS[currentStep-1];
  STEPS.forEach((_,i)=>{
    const ps=document.getElementById(`ps${i+1}`);
    const pill=document.getElementById(`pill${i+1}`);
    if(i+1<currentStep){ps.className='progress-step done';pill.className='step-pill done';}
    else if(i+1===currentStep){ps.className='progress-step active';pill.className='step-pill active';}
    else{ps.className='progress-step';pill.className='step-pill';}
  });
  document.querySelectorAll('.panel').forEach((p,i)=>p.classList.toggle('active',i+1===currentStep));
  if(currentStep===7)buildReview();
}

function nextStep(){if(currentStep<STEPS.length){currentStep++;updateUI();window.scrollTo(0,0);}}
function prevStep(){if(currentStep>1){currentStep--;updateUI();window.scrollTo(0,0);}}
function jumpStep(n){if(n<=currentStep){currentStep=n;updateUI();window.scrollTo(0,0);}}
function showForm(){
  document.getElementById('outputPanel').style.display='none';
  document.querySelector('.progress-wrap').style.display='block';
  document.getElementById('stepPills').style.display='flex';
  currentStep=7;updateUI();window.scrollTo(0,0);
}

function setupChips(id){document.getElementById(id).querySelectorAll('.chip').forEach(c=>c.onclick=()=>c.classList.toggle('selected'));}
function getChipVals(id){return[...document.getElementById(id).querySelectorAll('.chip.selected')].map(c=>c.dataset.val);}
function freqSelect(sel){return`<select class="sfreq">${FREQ.map(o=>`<option value="${o.val}"${o.val===sel?' selected':''}>${o.label}</option>`).join('')}</select>`;}

function addSupp(name='',dose='',unit='mg',freq='daily',contents=[],confirmed=false){
  const id='s'+Date.now()+Math.random().toString(36).slice(2,5);
  const card=document.createElement('div');
  card.className='supp-card'+(confirmed?' confirmed':'');
  card.id=id;
  const uOpts=['mg','mcg','IU','g','CFU','ml'].map(u=>`<option value="${u}"${u===unit?' selected':''}>${u}</option>`).join('');
  const hasC=contents.length>0;
  card.innerHTML=`
    <div class="supp-grid">
      <input type="text" class="sname" value="${name}" placeholder="e.g. Iron Bisglycinate">
      <input type="number" class="sdose" value="${dose}" step="0.01" placeholder="dose">
      <select class="sunit">${uOpts}</select>
      ${freqSelect(freq)}
      <button class="supp-remove" onclick="document.getElementById('${id}').remove()">×</button>
    </div>
    ${confirmed?'<span class="tag tag-confirmed" style="margin-top:4px;display:inline-block">Label confirmed</span>':''}
    <button class="comp-toggle" onclick="toggleComp('comp_${id}',this)">${hasC?'− Hide contents ('+contents.length+' nutrients)':'+ Declare contents (multivitamin / complex)'}</button>
    <div class="comp-area${hasC?' open':''}" id="comp_${id}">
      <div class="comp-hint">List individual nutrients from the label for overlap detection and combined daily totals.</div>
      <div class="comp-items" id="ci_${id}"></div>
      <button class="comp-add" onclick="addCompItem('${id}')">+ Add nutrient</button>
    </div>`;
  document.getElementById('suppList').appendChild(card);
  contents.forEach((c,i)=>setTimeout(()=>addCompItemPre(id,c.nutrient,c.amount,c.unit),i*5));
}

function toggleComp(id,btn){
  const el=document.getElementById(id);el.classList.toggle('open');
  const count=el.querySelectorAll('.comp-row').length;
  btn.textContent=el.classList.contains('open')?`− Hide contents (${count} nutrients)`:'+ Declare contents (multivitamin / complex)';
}
function addCompItem(suppId){
  const cid='c'+Date.now()+Math.random().toString(36).slice(2,6);
  const div=document.createElement('div');div.className='comp-row';div.id=cid;
  div.innerHTML=`<input type="text" placeholder="e.g. Zinc, Vitamin D3" class="cname"><input type="number" placeholder="amount" class="camount" step="0.01"><select class="cunit"><option>mg</option><option>mcg</option><option>IU</option><option>g</option></select><button class="comp-rm" onclick="document.getElementById('${cid}').remove()">×</button>`;
  document.getElementById(`ci_${suppId}`).appendChild(div);
}
function addCompItemPre(suppId,name,amount,unit){
  const cid='c'+Date.now()+Math.random().toString(36).slice(2,6);
  const div=document.createElement('div');div.className='comp-row';div.id=cid;
  const uOpts=['mg','mcg','IU','g'].map(u=>`<option value="${u}"${u===unit?' selected':''}>${u}</option>`).join('');
  div.innerHTML=`<input type="text" class="cname" value="${name}"><input type="number" class="camount" value="${amount||''}" step="0.01" placeholder="amount"><select class="cunit">${uOpts}</select><button class="comp-rm" onclick="document.getElementById('${cid}').remove()">×</button>`;
  const container=document.getElementById(`ci_${suppId}`);
  if(container)container.appendChild(div);
}
function addCustomMarker(name='',val='',unit='mIU/L'){
  const id='cm'+Date.now();const div=document.createElement('div');div.className='custom-marker';div.id=id;
  const uOpts=['mIU/L','nmol/L','pmol/L','mmol/L','µg/L','mg/L','IU/L','g/L','%','other'].map(u=>`<option value="${u}"${u===unit?' selected':''}>${u}</option>`).join('');
  div.innerHTML=`<input type="text" placeholder="Marker name e.g. TSH" class="cmname" value="${name}"><input type="number" placeholder="Value" class="cmval" step="0.001" value="${val}"><select class="cmunit">${uOpts}</select><button class="comp-rm" onclick="document.getElementById('${id}').remove()">×</button>`;
  document.getElementById('customMarkerList').appendChild(div);
}
function addCustomAllergy(val=''){
  const id='ca'+Date.now()+Math.random().toString(36).slice(2,5);
  const div=document.createElement('div');div.className='custom-allergy';div.id=id;
  div.innerHTML=`<input type="text" placeholder="e.g. Avocado, Chamomile" class="caname" value="${val}"><button class="comp-rm" onclick="document.getElementById('${id}').remove()">×</button>`;
  document.getElementById('customAllergyList').appendChild(div);
}

function getSupplements(){
  return[...document.getElementById('suppList').querySelectorAll('.supp-card')].map(card=>{
    const name=card.querySelector('.sname').value.trim();if(!name)return null;
    const dr=card.querySelector('.sdose').value;
    const dose=dr!==''?parseFloat(dr):null;
    const unit=card.querySelector('.sunit').value;
    const freq=card.querySelector('.sfreq').value;
    const contents=[...card.querySelectorAll('.comp-row')].map(row=>{
      const n=row.querySelector('.cname').value.trim();
      const ar=row.querySelector('.camount').value;
      const a=ar!==''?parseFloat(ar):null;
      const u=row.querySelector('.cunit').value;
      return(n&&a!==null&&!isNaN(a))?{nutrient:n,amount:a,unit:u}:null;
    }).filter(Boolean);
    const obj={name,dose_mg:dose,dose_unit:unit,frequency:freq,form:null,source:'label_confirmed',brand:null};
    if(contents.length)obj.declared_contents=contents;
    return obj;
  }).filter(Boolean);
}
function getMarkers(){
  const preset=[
    {id:'m_ferritin',marker:'ferritin',unit:'µg/L'},{id:'m_vitd',marker:'vitamin_d_25oh',unit:'nmol/L'},
    {id:'m_b12',marker:'b12',unit:'pmol/L'},{id:'m_calcium',marker:'calcium',unit:'mmol/L'},
    {id:'m_trig',marker:'triglycerides',unit:'mmol/L'},{id:'m_hdl',marker:'HDL',unit:'mmol/L'},
    {id:'m_ldl',marker:'LDL',unit:'mmol/L'},{id:'m_glucose',marker:'glucose',unit:'mmol/L'}
  ];
  const results=preset.map(f=>{const v=parseFloat(document.getElementById(f.id).value);return isNaN(v)?null:{marker:f.marker,value:v,unit:f.unit,tested_date:null,source:'manual'};}).filter(Boolean);
  const custom=[...document.getElementById('customMarkerList').querySelectorAll('.custom-marker')].map(row=>{
    const n=row.querySelector('.cmname').value.trim();
    const vr=row.querySelector('.cmval').value;
    const v=vr!==''?parseFloat(vr):null;
    const u=row.querySelector('.cmunit').value;
    return(n&&v!==null&&!isNaN(v))?{marker:n,value:v,unit:u,tested_date:null,source:'manual',custom:true}:null;
  }).filter(Boolean);
  return[...results,...custom];
}
function getAllergies(){
  const chips=getChipVals('allergyChips');
  const custom=[...document.getElementById('customAllergyList').querySelectorAll('.custom-allergy')].map(r=>r.querySelector('.caname').value.trim()||null).filter(Boolean);
  return{confirmed:chips,intolerances:[],supplement_intolerances:[],custom,free_text:'Bariatric patient — significantly reduced absorption. Pollen allergy with confirmed cross-reactivity to turmeric, fisetin, and chanca piedra.'};
}
function buildProfile(){
  const fasting=document.getElementById('fasting').value;
  const ew=document.getElementById('eatingWindow').value||'13:00';
  const coffee=document.getElementById('coffeeTea').value;
  let coffeeObj={consumes:false,cups_per_day:0,timing:null};
  if(coffee!=='none'){coffeeObj={consumes:true,cups_per_day:1,timing:coffee.includes('afternoon')?'afternoon_only':coffee.includes('morning')?'morning':'throughout_day'};}
  const medsRaw=document.getElementById('medications').value.trim();
  const medsParsed=medsRaw?medsRaw.split(/[,\n]/).map(m=>m.trim()).filter(Boolean).map(m=>({name:m,category:'other'})):[];
  return{
    profile:{
      age:parseInt(document.getElementById('age').value)||null,
      sex:document.getElementById('sex').value,
      weight_kg:parseFloat(document.getElementById('weight').value)||null,
      height_cm:parseFloat(document.getElementById('height').value)||null,
      country:'UK',
      pregnancy_status:document.getElementById('pregnancy').value,
      is_minor:false,
      medical_conditions:getChipVals('conditionChips')
    },
    goals:getChipVals('goalChips'),
    current_supplements:getSupplements(),
    blood_markers:getMarkers(),
    allergies:getAllergies(),
    medications:medsParsed,
    lifestyle:{
      meal_timing:{breakfast:'skipped_by_choice',lunch:'13:00',dinner:'19:00'},
      fasting:{type:fasting,eating_window_start:fasting!=='none'?ew:null},
      coffee_tea:coffeeObj,
      activity_level:document.getElementById('activity').value,
      sleep_hours:parseFloat(document.getElementById('sleep').value)||null,
      stress_level:document.getElementById('stress').value
    },
    output_preferences:{
      region:'UK',
      affiliate_links:{amazon:document.getElementById('toggleAffiliate').checked,iherb:document.getElementById('toggleAffiliate').checked},
      suggest_testing_kits:document.getElementById('toggleKits').checked,
      output_format:'full'
    }
  };
}

function buildReview(){
  const profile=buildProfile();
  const supps=profile.current_supplements;
  const markers=profile.blood_markers;
  const goals=profile.goals;
  const html=`
    <div class="review-item"><strong>Profile:</strong> ${profile.profile.age}yrs, ${profile.profile.sex}, ${profile.profile.height_cm}cm, ${profile.profile.weight_kg}kg · ${profile.profile.medical_conditions.join(', ')}</div>
    <div class="review-item"><strong>Goals (${goals.length}):</strong> ${goals.join(', ')}</div>
    <div class="review-item"><strong>Supplements (${supps.length}):</strong> ${supps.map(s=>`${s.name}${s.dose_mg!=null?' '+s.dose_mg+s.dose_unit:''} (${s.frequency})${s.declared_contents?' ['+s.declared_contents.length+' nutrients]':''}`).join(', ')}</div>
    <div class="review-item"><strong>Blood markers (${markers.length}):</strong> ${markers.map(m=>`${m.marker} ${m.value}`).join(', ')}</div>
    <div class="review-item"><strong>Allergies:</strong> ${[...profile.allergies.confirmed,...profile.allergies.custom].join(', ')}</div>
    <div class="review-item"><strong>Lifestyle:</strong> ${profile.lifestyle.activity_level} · ${profile.lifestyle.coffee_tea.timing||'no coffee'} · ${profile.lifestyle.sleep_hours}hrs sleep · ${profile.lifestyle.stress_level} stress</div>
    <div class="review-flag">⚠ Morning coffee detected — iron must be taken minimum 2 hours after finishing coffee. Plan will schedule iron at ~12:00–12:30.</div>
  `;
  document.getElementById('reviewGrid').innerHTML=html;
}

async function generatePlan(){
  const btn=document.getElementById('generateBtn');
  const profile=buildProfile();

  // Hide form, show loading
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  document.querySelector('.progress-wrap').style.display='none';
  document.getElementById('stepPills').style.display='none';
  document.getElementById('outputPanel').style.display='none';

  const loadingDiv=document.createElement('div');
  loadingDiv.id='loadingDiv';
  loadingDiv.className='loading';
  loadingDiv.innerHTML=`
    <div class="spinner"></div>
    <div class="loading-text">Analysing your profile...</div>
    <div class="loading-sub">Running safety checks, deficiency triage, and timing optimisation</div>
  `;
  document.querySelector('.main').appendChild(loadingDiv);

  try{
    const res=await fetch('/api/generate',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({profile})
    });
    const data=await res.json();
    if(!res.ok||data.error)throw new Error(data.error||'Generation failed');
    renderOutput(data.result);
  }catch(err){
    loadingDiv.innerHTML=`
      <div style="background:var(--red-light);border:1px solid var(--red-border);border-radius:12px;padding:1.5rem;text-align:left">
        <div style="font-weight:500;color:var(--red);margin-bottom:6px">Generation failed</div>
        <div style="font-size:13px;color:#991B1B">${err.message}</div>
        <button class="btn-secondary" style="margin-top:1rem" onclick="showForm()">← Back to profile</button>
      </div>`;
  }
}

function renderOutput(text){
  document.getElementById('loadingDiv')?.remove();

  // Parse sections
  const sectionMarkers=SECTIONS.map(s=>{
    // Match various header formats the AI might use
    return{...s,patterns:[s.key,s.label.toUpperCase()]};
  });

  const parsed=[];
  let remaining=text;

  SECTIONS.forEach((sec,i)=>{
    const nextSecs=SECTIONS.slice(i+1);
    // Try to find this section
    let startIdx=-1;
    let matchLen=0;
    const searchTerms=[
      sec.key,
      `⚕ ${sec.key}`,`⚠ ${sec.key}`,`★ ${sec.key}`,`◷ ${sec.key}`,
      `⊖ ${sec.key}`,`◈ ${sec.key}`,`✦ ${sec.key}`,`◎ ${sec.key}`,
      `+ ${sec.key}`,`✿ ${sec.key}`,
      sec.label.toUpperCase(),
      `SECTION ${i+1}`
    ];
    for(const term of searchTerms){
      const idx=remaining.indexOf(term);
      if(idx!==-1&&(startIdx===-1||idx<startIdx)){startIdx=idx;matchLen=term.length;}
    }
    if(startIdx===-1)return;

    // Find where this section ends
    let endIdx=remaining.length;
    for(const nextSec of nextSecs){
      const nextTerms=[nextSec.key,`⚕ ${nextSec.key}`,`⚠ ${nextSec.key}`,`★ ${nextSec.key}`,`◷ ${nextSec.key}`,`⊖ ${nextSec.key}`,`◈ ${nextSec.key}`,`✦ ${nextSec.key}`,`◎ ${nextSec.key}`,`+ ${nextSec.key}`,`✿ ${nextSec.key}`,nextSec.label.toUpperCase()];
      for(const t of nextTerms){
        const ni=remaining.indexOf(t,startIdx+matchLen);
        if(ni!==-1&&ni<endIdx)endIdx=ni;
      }
    }
    const content=remaining.slice(startIdx+matchLen,endIdx).trim();
    parsed.push({...sec,content});
  });

  // If no sections parsed, render as single block
  if(parsed.length===0){
    parsed.push({label:'Your plan',icon:'✦',cls:'',content:text});
  }

  // Render
  const container=document.getElementById('outputSections');
  container.innerHTML='';
  parsed.forEach((sec,i)=>{
    const div=document.createElement('div');
    div.className=`output-section ${sec.cls||''}${i>0?' collapsed':''}`;
    div.id=`osec${i}`;
    div.innerHTML=`
      <div class="sec-head" onclick="toggleSec(${i})">
        <div class="sec-head-left">
          <div class="sec-icon sec-icon-${sec.cls||'default'}">${sec.icon}</div>
          <span class="sec-title">${sec.label}</span>
        </div>
        <span class="sec-arrow">${i===0?'▼':'▶'}</span>
      </div>
      <div class="sec-body">${sec.content}</div>`;
    container.appendChild(div);
  });

  document.getElementById('outputMeta').textContent=`Generated ${new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}`;
  document.getElementById('outputPanel').style.display='block';
  window.scrollTo(0,0);
}

function toggleSec(i){
  const el=document.getElementById(`osec${i}`);
  el.classList.toggle('collapsed');
  const arr=el.querySelector('.sec-arrow');
  arr.textContent=el.classList.contains('collapsed')?'▶':'▼';
}

document.getElementById('fasting').addEventListener('change',function(){
  document.getElementById('ewField').style.display=this.value!=='none'?'block':'none';
});

// Prefill supplements
function prefill(){
  const naturelo=[
    {nutrient:'Iron (Ferrous Fumarate)',amount:36,unit:'mg'},
    {nutrient:'Vitamin B12 (Methylcobalamin)',amount:480,unit:'mcg'},
    {nutrient:'Vitamin D3',amount:2400,unit:'IU'},
    {nutrient:'Zinc (Amino Acid Chelate)',amount:11,unit:'mg'},
    {nutrient:'Folate (Methylfolate)',amount:800,unit:'mcg'},
    {nutrient:'Vitamin K2 (MK-7)',amount:45,unit:'mcg'},
    {nutrient:'Vitamin C (L-Ascorbate)',amount:108,unit:'mg'},
    {nutrient:'Vitamin A (Beta Carotene)',amount:2700,unit:'mcg'},
    {nutrient:'Vitamin E',amount:15,unit:'mg'},
    {nutrient:'Vitamin B1',amount:10,unit:'mg'},
    {nutrient:'Vitamin B2',amount:6,unit:'mg'},
    {nutrient:'Vitamin B3',amount:30,unit:'mg'},
    {nutrient:'Vitamin B6',amount:12,unit:'mg'},
    {nutrient:'Biotin',amount:600,unit:'mcg'},
    {nutrient:'Vitamin B5',amount:15,unit:'mg'},
    {nutrient:'Iodine',amount:150,unit:'mcg'},
    {nutrient:'Magnesium (Aquamin)',amount:24,unit:'mg'},
    {nutrient:'Selenium',amount:100,unit:'mcg'},
    {nutrient:'Copper (Copper Citrate)',amount:1.6,unit:'mg'},
    {nutrient:'Manganese',amount:2.4,unit:'mg'},
    {nutrient:'Chromium',amount:63,unit:'mcg'},
    {nutrient:'Molybdenum',amount:75,unit:'mcg'},
    {nutrient:'Silicon',amount:3.5,unit:'mg'}
  ];
  const mag=[
    {nutrient:'Magnesium Bisglycinate',amount:175,unit:'mg'},
    {nutrient:'Magnesium Citrate',amount:175,unit:'mg'},
    {nutrient:'Magnesium Taurate',amount:175,unit:'mg'},
    {nutrient:'Magnesium L-Threonate',amount:175,unit:'mg'},
    {nutrient:'Magnesium Malate',amount:175,unit:'mg'},
    {nutrient:'Magnesium Orotate',amount:175,unit:'mg'}
  ];
  const stack=[
    {name:'Naturelo Bariatric Multivitamin with Iron',dose:'',unit:'mg',freq:'daily',confirmed:true,contents:naturelo},
    {name:'Iron Bisglycinate',dose:'319',unit:'mg',freq:'daily',confirmed:true,contents:[]},
    {name:'Zinc plus Vitamin C',dose:'15',unit:'mg',freq:'daily',confirmed:false,contents:[]},
    {name:'Berberine',dose:'365',unit:'mg',freq:'daily',confirmed:false,contents:[]},
    {name:'Astaxanthin',dose:'18',unit:'mg',freq:'daily',confirmed:false,contents:[]},
    {name:'Spermidine',dose:'10',unit:'mg',freq:'daily',confirmed:false,contents:[]},
    {name:'Fisetin',dose:'',unit:'mg',freq:'daily',confirmed:false,contents:[]},
    {name:'Turmeric',dose:'',unit:'mg',freq:'daily',confirmed:false,contents:[]},
    {name:'Chanca Piedra',dose:'',unit:'mg',freq:'daily',confirmed:false,contents:[]},
    {name:'Vitamin C Liposomal',dose:'1000',unit:'mg',freq:'daily',confirmed:false,contents:[]},
    {name:'Magnesium Complex (1 capsule)',dose:'1050',unit:'mg',freq:'daily',confirmed:true,contents:mag},
    {name:'Vitamin B12 Injection',dose:'',unit:'mcg',freq:'every_3_months',confirmed:false,contents:[]},
    {name:'Vitamin D High Dose',dose:'20000',unit:'IU',freq:'weekly',confirmed:true,contents:[]}
  ];
  stack.forEach((s,i)=>setTimeout(()=>addSupp(s.name,s.dose,s.unit,s.freq,s.contents,s.confirmed),i*80));
  const d=stack.length*80+200;
  setTimeout(()=>addCustomAllergy('Avocado'),d);
  setTimeout(()=>addCustomAllergy('Cross-reactive herbals — turmeric, fisetin, chanca piedra'),d+20);
  setTimeout(()=>addCustomMarker('TSH','1.26','mIU/L'),d+40);
}

initUI();
setupChips('conditionChips');
setupChips('goalChips');
setupChips('allergyChips');
prefill();
</script>
</body>
</html>
