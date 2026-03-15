// ─── Navigation ──────────────────────────────────────────────────────────────
function showSection(id, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('sec-' + id).classList.add('active');
  btn.classList.add('active');
}

// ─── Positions ───────────────────────────────────────────────────────────────
const POSITIONS = {
  cradle: {
    name: 'Cradle Hold',
    desc: 'The most commonly used position, ideal once breastfeeding is established. Your baby lies across your front, tummy-to-tummy with you.',
    steps: [
      'Sit upright with good back support. Use pillows under your arm to bring baby to breast height.',
      'Lay your baby across your lap, their head resting in the crook of your elbow on the same side as the breast you\'re using.',
      'Your forearm supports their back and your hand supports their bottom.',
      'Baby\'s entire body faces yours — ear, shoulder, and hip should be in a straight line.',
      'Guide your baby onto the breast with a wide-open mouth for a deep latch.'
    ]
  },
  football: {
    name: 'Football Hold',
    desc: 'Baby is tucked under your arm like a football. Ideal after a C-section (no pressure on the incision), for twins, large breasts, or flat nipples.',
    steps: [
      'Hold your baby at your side, their body tucked under your arm and legs pointing behind you.',
      'Support their head in your palm, their body along your forearm.',
      'Baby\'s face should be level with your breast, their feet pointing upward or resting against the back of the chair.',
      'Use your other hand to support your breast and guide the latch.',
      'This hold gives you good visibility and control over the latch.'
    ]
  },
  sidelying: {
    name: 'Side-Lying Hold',
    desc: 'Lie down to feed — wonderful for night feeds, recovery after birth, or when you need rest. Always return baby to their own safe sleep space after feeding.',
    steps: [
      'Lie on your side with your baby facing you, tummy-to-tummy.',
      'Your baby\'s head should be level with your breast.',
      'Use your lower arm to support your own head, or rest it above your baby.',
      'Use your upper hand to guide your baby onto the breast.',
      'After feeding, always place your baby back in their own safe sleep space on their back.'
    ]
  },
  biological: {
    name: 'Biological Nurturing (Laid-Back)',
    desc: 'A relaxed, reclined position that uses gravity and your baby\'s natural instincts. Particularly helpful in the early days or when struggling with latch.',
    steps: [
      'Recline comfortably at a 35–45 degree angle with good head and neck support.',
      'Place your baby tummy-down on your chest — they can be in any direction.',
      'Allow gravity to keep your baby in position; no need to hold them firmly.',
      'Let your baby find the breast naturally — they have strong feeding instincts.',
      'Guide gently if needed, but allow your baby to lead the latch.'
    ]
  },
  crosscradle: {
    name: 'Cross-Cradle Hold',
    desc: 'Similar to the cradle hold but your opposite hand supports your baby\'s head, giving you more control. Especially useful for newborns learning to latch.',
    steps: [
      'Support your baby\'s head with the hand opposite to the breast you\'re using — if feeding on the right breast, hold baby\'s head with your left hand.',
      'Your thumb is behind one ear, your fingers behind the other. Do not push on the back of the head.',
      'Your forearm supports their body, their bottom in the crook of your elbow.',
      'Use your free hand to support your breast in a U or C shape.',
      'Guide your baby\'s wide-open mouth onto the breast, bringing them chin first.'
    ]
  }
};

function showPosition(key) {
  const pos = POSITIONS[key];
  document.querySelectorAll('.position-card').forEach(c => c.classList.remove('active'));
  event.currentTarget.classList.add('active');
  const detail = document.getElementById('pos-detail');
  detail.className = 'position-detail show';
  detail.innerHTML = `
    <h3>${pos.name}</h3>
    <p>${pos.desc}</p>
    <ul class="steps-list">
      ${pos.steps.map(s => `<li>${s}</li>`).join('')}
    </ul>
  `;
}

// ─── Troubleshooter ──────────────────────────────────────────────────────────
const ISSUES = {
  pain: {
    name: 'Nipple Pain & Soreness',
    tag: 'Common · Usually Latch-Related',
    blocks: [
      { title: 'Most Likely Cause', body: '<p>Nipple pain is most commonly caused by a shallow latch. Your baby may be taking only the nipple rather than a good mouthful of breast tissue.</p>' },
      { title: 'What to Try', body: '<ul><li>Break the latch and re-latch with baby\'s mouth open wide before attaching</li><li>Try the cross-cradle hold for more latch control</li><li>Ensure baby is tummy-to-tummy with you, not turned away</li><li>After feeds, let nipples air-dry or apply a few drops of expressed breastmilk</li><li>Lanolin nipple cream can help with cracking and dryness</li></ul>' },
      { title: 'Ruling Out Other Causes', body: '<p>If pain persists despite a good latch, consider thrush (a white coating on baby\'s tongue or white patches in their mouth), or tongue tie (restricted tongue movement). Both are treatable.</p>' },
    ],
    seekHelp: 'Seek help from a lactation consultant or midwife if pain is severe, you have cracked or bleeding nipples, or you notice signs of infection (redness, heat, discharge).'
  },
  supply: {
    name: 'Low Milk Supply',
    tag: 'Common Concern · Often Perceived Not Actual',
    blocks: [
      { title: 'Is Supply Really Low?', body: '<p>True low supply is less common than many mothers believe. Signs that supply is actually adequate: baby has 6+ wet nappies per day (after day 4), is gaining weight well, and seems satisfied after most feeds.</p>' },
      { title: 'Ways to Boost Supply', body: '<ul><li>Feed more frequently — supply is driven by demand</li><li>Ensure feeds are effective — a good latch means more milk is removed</li><li>Offer both breasts at each feed</li><li>Avoid long gaps between feeds, especially at night</li><li>Try breast compression during feeds to increase milk transfer</li><li>Rest when you can — fatigue can impact supply</li></ul>' },
      { title: 'What Not to Do', body: '<p>Avoid supplementing with formula without guidance, as this can reduce breast stimulation and lower supply further. Speak to a professional first.</p>' },
    ],
    seekHelp: 'See a lactation consultant or health visitor if your baby is not regaining birth weight by 2 weeks, has fewer than 6 wet nappies per day after day 4, or seems consistently unsatisfied after feeds.'
  },
  engorgement: {
    name: 'Engorgement',
    tag: 'Days 3–5 · Usually Temporary',
    blocks: [
      { title: 'What\'s Happening', body: '<p>Engorgement typically peaks when your milk comes in around days 3–5. Breasts may feel hard, warm, and very full. It usually resolves within 24–48 hours as supply regulates.</p>' },
      { title: 'Relief Strategies', body: '<ul><li>Feed frequently — at least every 2–3 hours</li><li>Before feeding, apply a warm flannel to soften the breast and encourage let-down</li><li>Hand express a little milk before latching to soften the areola</li><li>After feeding, apply a cool pack or chilled cabbage leaf (inside bra) for 20 minutes</li><li>Wear a well-fitting, supportive (not underwired) bra</li></ul>' },
      { title: 'What to Avoid', body: '<p>Avoid pumping excessively between feeds, as this signals your body to produce more milk. Gentle relief is the goal, not emptying.</p>' },
    ],
    seekHelp: 'Seek help if engorgement is severe and persistent beyond a week, you have a fever, or a hard, red, painful area develops (may indicate mastitis).'
  },
  mastitis: {
    name: 'Mastitis',
    tag: 'Medical Attention May Be Needed',
    blocks: [
      { title: 'What It Is', body: '<p>Mastitis is inflammation of breast tissue, often with infection. Symptoms include a hard, red, painful area in the breast, flu-like symptoms (fever, aches, fatigue), and feeling generally unwell.</p>' },
      { title: 'Immediate Steps', body: '<ul><li>Continue breastfeeding or pumping — stopping can make it worse</li><li>Rest as much as possible</li><li>Apply warm compresses before feeds and cold packs after</li><li>Gently massage the affected area toward the nipple during feeds</li><li>Stay well hydrated and take paracetamol or ibuprofen for pain and fever</li></ul>' },
      { title: 'Medical Treatment', body: '<p>Mastitis caused by bacterial infection usually requires antibiotics, which are safe during breastfeeding. Most cases resolve quickly with appropriate treatment.</p>' },
    ],
    seekHelp: '⚠️ See your GP or midwife promptly if you have a fever above 38.5°C, a red or hot area on your breast, flu-like symptoms, or symptoms that worsen or don\'t improve within 24 hours of self-care.'
  },
  latch: {
    name: 'Latch Difficulties',
    tag: 'Common · Requires Patience',
    blocks: [
      { title: 'Common Reasons Baby Won\'t Latch', body: '<ul><li>Baby is too hungry or upset — try to feed before they become frantic</li><li>Flat or inverted nipples — a lactation consultant can help</li><li>Tongue tie — restricts baby\'s tongue movement</li><li>Engorgement making the areola hard to latch onto</li><li>Positioning issues — baby and breast not aligned</li></ul>' },
      { title: 'Strategies to Try', body: '<ul><li>Try skin-to-skin — it activates baby\'s natural feeding instincts</li><li>Try the laid-back (biological nurturing) position</li><li>Express a little milk onto your nipple to attract your baby</li><li>If breasts are engorged, soften the areola by hand expressing first</li><li>Stay calm — babies pick up on tension</li></ul>' },
      { title: 'If Baby Still Won\'t Latch', body: '<p>Hand express or pump to maintain supply while working on the latch. Cup feeding or a syringe can supplement temporarily. A nipple shield may help in some situations — seek guidance before using one.</p>' },
    ],
    seekHelp: 'A lactation consultant can identify tongue tie, check positioning, and provide hands-on support. Seek help early rather than struggling alone — latch issues are very treatable.'
  },
  cluster: {
    name: 'Cluster Feeding',
    tag: 'Normal · Growth Spurts',
    blocks: [
      { title: 'What\'s Happening', body: '<p>Cluster feeding — when your baby wants to feed very frequently for several hours — is completely normal and usually signals a growth spurt. It typically occurs in the evenings and peaks around weeks 3, 6, and 12.</p>' },
      { title: 'Why It Happens', body: '<p>Your baby is boosting your milk supply to meet their growing needs. The increased stimulation signals your body to produce more milk — it usually lasts 2–3 days and then settles.</p>' },
      { title: 'Getting Through It', body: '<ul><li>Accept that this is temporary and normal — not a sign of low supply</li><li>Set yourself up somewhere comfortable with snacks, water, and entertainment</li><li>Accept help with everything else — cooking, housework, older children</li><li>Trust the process — your supply will adjust</li></ul>' },
    ],
    seekHelp: 'Cluster feeding is normal. Seek help if it continues beyond 3–4 days without settling, your baby seems in pain or very distressed, or you are struggling to cope.'
  },
  oversupply: {
    name: 'Oversupply',
    tag: 'Less Common · Manageable',
    blocks: [
      { title: 'Signs of Oversupply', body: '<p>Strong, forceful let-down, baby coughing or pulling off the breast, baby seeming gassy or unsettled after feeds, frequent soaking of breast pads, milk spraying during let-down.</p>' },
      { title: 'Management Strategies', body: '<ul><li>Try laid-back feeding positions to use gravity against a forceful let-down</li><li>Feed from one breast only per feed (block feeding) — only switch if the first breast feels fully drained</li><li>If let-down is very forceful, you can unlatch briefly, let the initial spray settle, then re-latch</li><li>Avoid pumping unless necessary, as this stimulates further production</li></ul>' },
      { title: 'Foremilk/Hindmilk Balance', body: '<p>Oversupply can cause a foremilk/hindmilk imbalance, leading to a gassy, unsettled baby with frothy green stools. Block feeding helps ensure baby gets the full, fat-rich hindmilk.</p>' },
    ],
    seekHelp: 'Seek support from a lactation consultant for persistent oversupply, particularly if block feeding hasn\'t helped within a week or your baby remains very unsettled.'
  },
  plugged: {
    name: 'Plugged (Blocked) Duct',
    tag: 'Common · Treat Promptly',
    blocks: [
      { title: 'What It Feels Like', body: '<p>A blocked duct presents as a tender, hard lump in the breast — often with a small white bleb (milk blister) on the nipple. The area may be red and slightly warm but you usually won\'t feel unwell.</p>' },
      { title: 'Clearing the Blockage', body: '<ul><li>Continue feeding frequently, starting with the affected breast</li><li>Apply a warm compress for 5 minutes before feeding</li><li>During feeding, gently massage from behind the lump toward the nipple</li><li>Position baby so their chin points toward the blocked area</li><li>Sunflower lecithin supplements may help prevent recurrence</li></ul>' },
      { title: 'Preventing Recurrence', body: '<p>Plugged ducts can be caused by tight clothing, skipped feeds, or carrying a heavy bag across the chest. Ensure bras are well-fitting and avoid underwired styles in early months.</p>' },
    ],
    seekHelp: 'If the lump doesn\'t resolve within a few days, you develop flu-like symptoms, or the area becomes hot and very red, see your GP — a plugged duct can develop into mastitis.'
  }
};

function showIssue(key) {
  const issue = ISSUES[key];
  document.querySelectorAll('.issue-btn').forEach(b => b.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  const detail = document.getElementById('issue-detail');
  detail.className = 'issue-solution show';
  detail.innerHTML = `
    <h3>${issue.name}</h3>
    <div class="sol-tag">${issue.tag}</div>
    ${issue.blocks.map(b => `
      <div class="sol-block">
        <h4>${b.title}</h4>
        ${b.body}
      </div>
    `).join('')}
    <div class="seek-help">
      <strong>When to seek professional help:</strong> ${issue.seekHelp}
    </div>
  `;
  detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ─── Feed Tracker ─────────────────────────────────────────────────────────────
let feeds = JSON.parse(localStorage.getItem('nurture-feeds') || '[]');
let activeSlot = null;

const TIME_SLOTS = [
  '12am','1am','2am','3am','4am','5am','6am','7am',
  '8am','9am','10am','11am','12pm','1pm','2pm','3pm',
  '4pm','5pm','6pm','7pm','8pm','9pm','10pm','11pm'
];

function initTracker() {
  const today = new Date();
  document.getElementById('today-date').textContent = today.toLocaleDateString('en-GB', { weekday:'long', day:'numeric', month:'long' });

  const log = document.getElementById('feedLog');
  log.innerHTML = '';

  TIME_SLOTS.forEach((slot, i) => {
    const feed = feeds.find(f => f.slot === i);
    const div = document.createElement('div');
    div.className = 'feed-slot' + (feed ? ' logged' : '');
    div.onclick = () => openModal(i);
    div.innerHTML = `
      <div class="slot-time">${slot}</div>
      <div class="slot-icon">${feed ? '🤱' : '+'}</div>
      ${feed ? `<div class="slot-duration">${feed.duration}min · ${feed.side}</div>` : ''}
    `;
    log.appendChild(div);
  });

  updateStats();
}

function openModal(slotIdx) {
  activeSlot = slotIdx;
  const existing = feeds.find(f => f.slot === slotIdx);
  document.getElementById('feedTime').value = existing?.time || '';
  document.getElementById('feedDuration').value = existing?.duration || '';
  document.getElementById('feedSide').value = existing?.side || 'left';
  document.getElementById('feedModal').classList.add('open');
}

function closeModal() {
  document.getElementById('feedModal').classList.remove('open');
  activeSlot = null;
}

function logFeed() {
  const time = document.getElementById('feedTime').value;
  const duration = parseInt(document.getElementById('feedDuration').value) || 0;
  const side = document.getElementById('feedSide').value;

  feeds = feeds.filter(f => f.slot !== activeSlot);
  if (duration > 0) {
    feeds.push({ slot: activeSlot, time, duration, side });
  }

  localStorage.setItem('nurture-feeds', JSON.stringify(feeds));
  closeModal();
  initTracker();
}

function updateStats() {
  const todayFeeds = feeds;
  document.getElementById('stat-feeds').textContent = todayFeeds.length;
  document.getElementById('stat-mins').textContent = todayFeeds.reduce((s, f) => s + f.duration, 0);
  document.getElementById('stat-left').textContent = todayFeeds.filter(f => f.side === 'left' || f.side === 'both').length;
  document.getElementById('stat-right').textContent = todayFeeds.filter(f => f.side === 'right' || f.side === 'both').length;
}

// Close modal on backdrop click
document.getElementById('feedModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// Init tracker on load
initTracker();