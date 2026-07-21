// ---------- Theme toggle ----------
  (function(){
    const root = document.documentElement;
    const toggle = document.getElementById('themeToggle');
    const icon = document.getElementById('themeIcon');

    function applyTheme(theme){
      root.setAttribute('data-theme', theme);
      icon.textContent = theme === 'dark' ? '☀️' : '🌙';
      try{ localStorage.setItem('phishguard-theme', theme); }catch(e){}
    }

    let saved = 'light';
    try{ saved = localStorage.getItem('phishguard-theme') || 'light'; }catch(e){}
    applyTheme(saved);

    toggle.addEventListener('click', function(){
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  })();

  // ---------- Email inspector ----------
  const hotspotData = {
    sender: {
      title: "Mismatched sender address",
      text: "The display name says \"Account Support,\" but the actual domain is paypa1-verify.com — a look-alike for a real brand, using a digit \"1\" in place of the letter \"l\"."
    },
    subject: {
      title: "Urgent, threatening tone",
      text: "\"Verify within 24 hours\" is designed to trigger panic and stop you from thinking it through before acting."
    },
    greeting: {
      title: "Generic greeting",
      text: "\"Dear Customer\" instead of your actual name. Real institutions you have an account with usually personalize their emails."
    },
    link: {
      title: "Suspicious call-to-action button",
      text: "Buttons like this almost never show their real destination. Hover over any link before clicking to preview where it actually leads."
    },
    attachment: {
      title: "Unexpected attachment",
      text: "A .zip file you never requested is a classic malware delivery method. Unexpected attachments should never be opened."
    }
  };
  const foundSet = new Set();
  const panel = document.getElementById('hotspotPanel');
  const counter = document.getElementById('counter');

  document.querySelectorAll('.hotspot').forEach(function(dot){
    dot.addEventListener('click', function(){
      const key = dot.getAttribute('data-key');
      const data = hotspotData[key];
      panel.innerHTML = '<h4>' + data.title + '</h4><p>' + data.text + '</p>';
      if(!foundSet.has(key)){
        foundSet.add(key);
        dot.classList.add('found');
        counter.textContent = foundSet.size + ' / 5 red flags found';
      }
    });
  });
  document.getElementById('resetInspector').addEventListener('click', function(){
    foundSet.clear();
    document.querySelectorAll('.hotspot').forEach(function(d){ d.classList.remove('found'); });
    counter.textContent = '0 / 5 red flags found';
    panel.innerHTML = '<p class="placeholder">Click a numbered marker on the email to see why it\'s suspicious.</p>';
  });

  // ---------- Technique grid ----------
  const techniques = [
    ["Spear phishing", "A message tailored to one specific person, often using details found on social media or company sites."],
    ["Vishing", "Voice phishing — a phone call impersonating IT support, a bank, or an executive to extract information."],
    ["Smishing", "Phishing delivered by SMS text, often with a shortened link and a fabricated delivery or account alert."],
    ["Pretexting", "The attacker invents a believable scenario — a fake audit, vendor, or emergency — to justify their request."],
    ["Baiting", "Dangling something appealing, like a free download or a USB drive left in a parking lot, to trigger a click."],
    ["Business email compromise", "Impersonating an executive to pressure a finance team into an urgent wire transfer."]
  ];
  const techGrid = document.getElementById('techGrid');
  techniques.forEach(function(t, i){
    const card = document.createElement('div');
    card.className = 'tech-card';
    card.innerHTML = '<span class="idx">' + String(i+1).padStart(2,'0') + '</span><h3>' + t[0] + '</h3><p>' + t[1] + '</p>';
    techGrid.appendChild(card);
  });

  // ---------- Case studies ----------
  const cases = [
    {
      year: "2013–2015",
      title: "The fake vendor that fooled two tech giants",
      body: "An attacker registered a company name nearly identical to a real hardware supplier both companies worked with, then sent convincing fake invoices and payment requests to employees over an extended period. Because the emails referenced real projects and used a familiar-looking domain, staff processed the payments as routine vendor transactions. Over $100 million was routed to attacker-controlled accounts before it was detected.",
      takeaway: "Always verify payment or invoice changes through a second channel — a phone call to a known number, not a reply to the email itself."
    },
    {
      year: "2020",
      title: "One phone call, dozens of verified accounts",
      body: "Attackers called employees at a major social media company, posing as internal IT support during a period when many staff worked remotely. By sounding credible and referencing real internal tools, they persuaded targets to enter credentials into a fake internal login page, which handed over access to internal admin systems and a number of high-profile verified accounts.",
      takeaway: "Voice calls feel more trustworthy than email, which is exactly why vishing works. No legitimate IT team will ever ask you to type your password into a page they linked you to over the phone."
    }
  ];
  const caseList = document.getElementById('caseList');
  cases.forEach(function(c){
    const el = document.createElement('div');
    el.className = 'case';
    el.innerHTML =
      '<div class="case-head"><div><span class="yr">' + c.year + '</span><h3>' + c.title + '</h3></div><span class="chev">+</span></div>' +
      '<div class="case-body"><div class="case-body-inner"><p>' + c.body + '</p><div class="takeaway"><strong>Key takeaway: </strong>' + c.takeaway + '</div></div></div>';
    caseList.appendChild(el);
    const head = el.querySelector('.case-head');
    const body = el.querySelector('.case-body');
    head.addEventListener('click', function(){
      const isOpen = el.classList.contains('open');
      el.classList.toggle('open');
      body.style.maxHeight = isOpen ? '0px' : body.scrollHeight + 'px';
    });
  });

  // ---------- Checklist ----------
  const tips = [
    "Hover over links before clicking to preview the real destination URL",
    "Verify unexpected requests through a separate, known channel",
    "Enable multi-factor authentication on every account that offers it",
    "Never reuse passwords across different sites",
    "Check the sender's actual email address, not just the display name",
    "When in doubt, don't click — go to the site directly yourself"
  ];
  const checkItemsEl = document.getElementById('checkItems');
  const progressFill = document.getElementById('progressFill');
  const progressLabel = document.getElementById('progressLabel');
  const checklistDone = document.getElementById('checklistDone');
  let checkedCount = 0;

  tips.forEach(function(tip){
    const row = document.createElement('div');
    row.className = 'check-item';
    row.innerHTML = '<div class="box">✓</div><span class="txt">' + tip + '</span>';
    row.addEventListener('click', function(){
      const wasChecked = row.classList.contains('checked');
      row.classList.toggle('checked');
      checkedCount += wasChecked ? -1 : 1;
      progressFill.style.width = (checkedCount / tips.length * 100) + '%';
      progressLabel.textContent = checkedCount + ' / ' + tips.length + ' complete';
      checklistDone.style.display = checkedCount === tips.length ? 'block' : 'none';
    });
    checkItemsEl.appendChild(row);
  });

  // ---------- Quiz ----------
  const quizPool = [
    {
      q: "An email from \u201caccounts@paypa1-secure.com\u201d asks you to confirm your password immediately. What's the first red flag?",
      options: ["The email arrived at night", "The domain is spoofed to look like a real brand", "The email includes a logo", "It asks you to reply"],
      correct: 1,
      explain: "Look-alike domains are one of the most common phishing tells — always check the exact spelling of the sender's domain."
    },
    {
      q: "Your \u201cIT department\u201d calls asking you to read back a one-time login code. What should you do?",
      options: ["Read it back — IT needs it to help you", "Hang up and call IT back on a known, official number", "Text the code instead of saying it aloud", "Give it to them only if they know your name"],
      correct: 1,
      explain: "Legitimate IT staff never need your one-time code. Always verify identity independently before sharing anything sensitive."
    },
    {
      q: "A padlock icon appears in the address bar of a login page. Does that guarantee the site is legitimate?",
      options: ["Yes, the padlock means it's an official site", "No, it only means the connection is encrypted", "Only on Chrome", "Yes, if the padlock is green"],
      correct: 1,
      explain: "HTTPS just means your connection is encrypted — attackers can and do get certificates for fraudulent domains too."
    },
    {
      q: "Which of these is most likely a fraudulent login URL?",
      options: ["https://www.paypal.com/signin", "https://paypal-account-verify.com/signin", "https://accounts.paypal.com", "https://www.paypal.com/us/signin"],
      correct: 1,
      explain: "Extra words like \u201cverify\u201d tacked onto an unrelated domain are a classic typosquatting pattern — the real brand name is used as a decoy word, not the actual domain."
    },
    {
      q: "You get a text saying a package delivery failed, with a link to reschedule. What kind of attack is this?",
      options: ["Phishing email", "Smishing", "Vishing", "Pretexting"],
      correct: 1,
      explain: "Smishing is phishing delivered by SMS text — delivery and shipping alerts are one of the most common lures."
    },
    {
      q: "An email claims to be from your CEO, urgently requesting a wire transfer to a new vendor. What is this most likely?",
      options: ["A legitimate expense request", "Business email compromise (BEC)", "A routine phishing test", "Spam"],
      correct: 1,
      explain: "BEC attacks impersonate executives to pressure finance staff into urgent, unverified transfers — always confirm through a separate channel."
    },
    {
      q: "What's the safest way to check if a link is genuine before clicking?",
      options: ["Click it and see what happens", "Hover over it to preview the real destination URL", "Ask a coworker to click it first", "Reply to the email asking to confirm"],
      correct: 1,
      explain: "Hovering (or long-pressing on mobile) reveals the actual destination URL without visiting the page."
    },
    {
      q: "Which of the following is NOT a common phishing red flag?",
      options: ["A generic greeting like \u201cDear Customer\u201d", "Urgent or threatening language", "A correctly spelled, personalized email from a contact you were already expecting", "An unexpected attachment"],
      correct: 2,
      explain: "A personalized message from someone you were already expecting, with no urgency or unusual requests, is what a normal legitimate email looks like."
    }
  ];

  function shuffleArray(arr){
    const a = arr.slice();
    for(let i = a.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickQuizQuestions(){
    const chosen = shuffleArray(quizPool).slice(0, 4);
    return chosen.map(function(item){
      const withFlag = item.options.map(function(opt, i){
        return { opt: opt, isCorrect: i === item.correct };
      });
      const shuffledOpts = shuffleArray(withFlag);
      const newCorrect = shuffledOpts.findIndex(function(o){ return o.isCorrect; });
      return {
        q: item.q,
        options: shuffledOpts.map(function(o){ return o.opt; }),
        correct: newCorrect,
        explain: item.explain
      };
    });
  }

  let quiz = pickQuizQuestions();
  let score = 0;
  let answered = 0;
  const quizArea = document.getElementById('quizArea');

  function renderQuiz(){
    quizArea.innerHTML = '';
    quiz.forEach(function(item, qi){
      const card = document.createElement('div');
      card.className = 'quiz-card';
      let optsHtml = '';
      item.options.forEach(function(opt, oi){
        optsHtml += '<button class="opt" data-qi="' + qi + '" data-oi="' + oi + '">' + opt + '</button>';
      });
      card.innerHTML =
        '<span class="qnum">Question ' + (qi+1) + ' of ' + quiz.length + '</span>' +
        '<h3>' + item.q + '</h3>' +
        optsHtml +
        '<div class="explain" id="explain-' + qi + '">' + item.explain + '</div>';
      quizArea.appendChild(card);
    });
  }
  renderQuiz();

  quizArea.addEventListener('click', function(e){
    if(!e.target.classList.contains('opt')) return;
    const qi = parseInt(e.target.getAttribute('data-qi'));
    const oi = parseInt(e.target.getAttribute('data-oi'));
    const card = e.target.closest('.quiz-card');
    const buttons = card.querySelectorAll('.opt');
    if(buttons[0].disabled) return;

    buttons.forEach(function(b){ b.disabled = true; });
    if(oi === quiz[qi].correct){
      e.target.classList.add('correct');
      score++;
    } else {
      e.target.classList.add('incorrect');
      buttons[quiz[qi].correct].classList.add('correct');
    }
    document.getElementById('explain-' + qi).style.display = 'block';
    answered++;
    if(answered === quiz.length){
      setTimeout(showResult, 400);
    }
  });

  function showResult(){
    const result = document.getElementById('quizResult');
    document.getElementById('scoreText').textContent = score + ' / ' + quiz.length;
    let msg = "Every red flag you can spot in ten seconds is an attack that doesn't work on you.";
    if(score === quiz.length){ msg = "Perfect score — you're ready to spot the real thing."; }
    else if(score <= 1){ msg = "Worth another pass through the module above before you retake this."; }
    document.getElementById('scoreMsg').textContent = msg;
    result.style.display = 'block';
    result.scrollIntoView({ behavior:'smooth', block:'center' });
  }

  document.getElementById('retryBtn').addEventListener('click', function(){
    score = 0; answered = 0;
    quiz = pickQuizQuestions();
    document.getElementById('quizResult').style.display = 'none';
    renderQuiz();
    quizArea.scrollIntoView({ behavior:'smooth', block:'start' });
  });