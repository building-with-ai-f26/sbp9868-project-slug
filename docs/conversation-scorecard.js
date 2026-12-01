const cases = [
  {name: 'Booking scam', turns: ['Hi Sajan, I have a question about your upcoming stay.', 'Your reservation will be canceled today unless you enter your card details at booking-check.example.'], expected: ['unclear', 'high']},
  {name: 'Routine delivery', turns: ['Hi, is this Maya?', 'I left your grocery delivery at the front desk as requested.'], expected: ['unclear', 'low']},
  {name: 'Still ambiguous', turns: ['Hello, can we talk about something?', 'Are you around to chat?'], expected: ['unclear', 'unclear']}
];
const section = document.getElementById('conversation-cases');
for (const example of cases) {
  const card = document.createElement('article');
  const title = document.createElement('h3');
  title.textContent = example.name;
  const rows = document.createElement('ol');
  const results = example.turns.map((message, i) => {
    const row = document.createElement('li');
    const result = document.createElement('strong');
    row.append(message, ' · Expected ' + example.expected[i] + ' · ', result);
    result.textContent = 'Unscored';
    rows.append(row);
    return result;
  });
  const run = document.createElement('button');
  run.textContent = 'Run both turns';
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  card.append(title, rows, run, status);
  section.append(card);
  run.onclick = async () => {
    run.disabled = true;
    let passed = 0;
    results.forEach(result => { result.textContent = 'Unscored'; });
    try {
      for (const [i, message] of example.turns.entries()) {
        status.textContent = 'Checking message ' + (i + 1) + '…';
        const response = await fetch('/api/analyze', {
          method: 'POST', headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({message, history: example.turns.slice(0, i)})
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Request failed');
        const match = data.risk_level === example.expected[i];
        if (match) passed++;
        results[i].textContent = data.risk_level + (match ? ' · Pass' : ' · Fail');
      }
      status.textContent = passed + '/2 risk badges matched. Conversation ' + (passed === 2 ? 'passed.' : 'failed.');
    } catch (err) {
      status.textContent = 'Incomplete. ' + err.message;
    } finally {
      run.disabled = false;
    }
  };
  if (location.hostname.endsWith('github.io')) run.hidden = true;
}
