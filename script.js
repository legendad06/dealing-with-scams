/* 1. Red-flag SMS game */
const flags = document.querySelectorAll('.flag');
const whyBox = document.getElementById('why');
const scoreBox = document.getElementById('score');

flags.forEach(flag => {
  flag.addEventListener('click', () => {
    flag.classList.add('found');
    whyBox.textContent = flag.dataset.why;
    const found = document.querySelectorAll('.flag.found').length;
    scoreBox.textContent = found + ' of ' + flags.length + ' red flags found';
    if (found === flags.length) {
      whyBox.textContent = 'You found them all. Pressure, threats, and strange links are signs of a scam. Delete the message and do not reply.';
    }
  });
});

/* 2. Filter scam cards */
const tabs = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('#cards .card');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.setAttribute('aria-pressed', 'false'));
    tab.setAttribute('aria-pressed', 'true');
    const filter = tab.dataset.filter;
    cards.forEach(card => {
      card.classList.toggle('hide', filter !== 'all' && card.dataset.cat !== filter);
    });
  });
});

/* 3. Quiz */
const questions = [
  {
    q: 'A caller says they are from your bank and asks for the OTP sent to your phone. What should you do?',
    options: ['Give it so they can fix the problem', 'Hang up and call your bank on its official number', 'Ask them to send an SMS first'],
    answer: 1,
    why: 'Banks never ask for OTPs or PINs. Hang up and call the official number.'
  },
  {
    q: 'You get a text saying you won Ksh 200,000, but you must send Ksh 500 to claim it. This is:',
    options: ['A real prize', 'A scam', 'A bank promotion'],
    answer: 1,
    why: 'Real prizes never require you to pay first, and you cannot win a contest you did not enter.'
  },
  {
    q: 'Someone says they sent you money by mistake and asks you to send it back. First, you should:',
    options: ['Send it back quickly to be kind', 'Check your own M-Pesa statement and balance', 'Share your PIN so they can reverse it'],
    answer: 1,
    why: 'Fake confirmation SMS are common. Always confirm in your own account first.'
  },
  {
    q: 'Which is the strongest sign of a scam?',
    options: ['A polite message', 'Pressure to act immediately', 'A message with your name'],
    answer: 1,
    why: 'Pressure and urgency are used to stop you from thinking. Scammers can easily get your name.'
  }
];

const box = document.getElementById('quizBox');
let current = 0, points = 0;

function showQuestion() {
  const item = questions[current];
  box.innerHTML = '';

  const title = document.createElement('h3');
  title.textContent = (current + 1) + '. ' + item.q;
  box.appendChild(title);

  const explain = document.createElement('p');
  explain.className = 'explain';

  item.options.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.className = 'opt';
    btn.textContent = text;
    btn.addEventListener('click', () => {
      const all = box.querySelectorAll('.opt');
      all.forEach(b => b.disabled = true);
      all[item.answer].classList.add('right');
      if (i === item.answer) {
        points++;
        explain.textContent = 'Correct. ' + item.why;
      } else {
        btn.classList.add('wrong');
        explain.textContent = 'Not quite. ' + item.why;
      }
      next.hidden = false;
    });
    box.appendChild(btn);
  });

  box.appendChild(explain);

  const meta = document.createElement('div');
  meta.className = 'meta';
  const prog = document.createElement('span');
  prog.className = 'progress';
  prog.textContent = 'Question ' + (current + 1) + ' of ' + questions.length;
  const next = document.createElement('button');
  next.className = 'btn';
  next.hidden = true;
  next.textContent = current === questions.length - 1 ? 'See my score' : 'Next question';
  next.addEventListener('click', () => {
    current++;
    current < questions.length ? showQuestion() : showResult();
  });
  meta.append(prog, next);
  box.appendChild(meta);
}

function showResult() {
  let message = 'Good start. Read the rules again and try once more.';
  if (points === questions.length) message = 'Perfect. You can spot a scam, so now teach someone else.';
  else if (points >= 3) message = 'Strong result. You are well protected.';
  box.innerHTML = '<h3>You scored ' + points + ' out of ' + questions.length + '</h3><p class="explain">' + message + '</p>';
  const again = document.createElement('button');
  again.className = 'btn';
  again.textContent = 'Try again';
  again.addEventListener('click', () => { current = 0; points = 0; showQuestion(); });
  box.appendChild(again);
}

showQuestion();