(() => {
  const board = document.querySelector('#coverage-board');
  if (!board) return;
  const devices = ['Front desk', 'Accounts', 'Owner Mac', 'File server'];
  const tools = ['Remote access', 'DNS filter', 'Endpoint security', 'Backup'];
  const gaps = new Map([
    [5, 'Accounts is missing from the DNS filter console. Check its agent before handoff.'],
    [10, 'The Owner Mac shows up under another client in endpoint security. Check the assignment.'],
    [15, 'The file server is in inventory, but has no backup job. Confirm its backup plan.']
  ]);
  const cells = [];
  const checked = new Set();
  const body = board.querySelector('tbody');
  const findings = document.querySelector('#rook-findings');
  const summary = document.querySelector('#rook-summary');
  let position = 0;
  for (const [r, device] of devices.entries()) {
    const row = body.insertRow();
    const heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = device;
    row.append(heading);
    tools.forEach((tool, c) => {
      const i = r * tools.length + c;
      const button = document.createElement('button');
      button.type = 'button';
      button.addEventListener('click', () => move(i));
      button.addEventListener('keydown', event => {
        const next = {ArrowUp: i - 4, ArrowDown: i + 4, ArrowLeft: c > 0 ? i - 1 : i, ArrowRight: c < 3 ? i + 1 : i}[event.key];
        if (next === undefined) return;
        event.preventDefault();
        if (cells[next]) { cells[next].focus(); move(next); }
      });
      row.insertCell().append(button);
      cells.push(button);
    });
  }
  function move(target) {
    position = target;
    cells.forEach((_, i) => {
      if ((i >> 2) === (target >> 2) || i % 4 === target % 4) checked.add(i);
    });
    cells.forEach((button, i) => {
      const state = !checked.has(i) ? 'unchecked' : gaps.has(i) ? 'gap' : 'clear';
      button.dataset.state = state;
      button.classList.toggle('has-rook', i === position);
      button.textContent = i === position ? '♜' : {unchecked: '', clear: '✓', gap: '!'}[state];
      button.tabIndex = i === position ? 0 : -1;
      button.setAttribute('aria-label', [devices[i >> 2], tools[i % 4], state, i === position ? 'rook here' : ''].filter(Boolean).join(', '));
    });
    const found = [...gaps].filter(([i]) => checked.has(i));
    summary.textContent = checked.size + '/16 checked · ' + found.length + '/3 gaps found';
    findings.replaceChildren();
    for (const message of found.length ? found.map(([,message]) => message) : ['First pass looks clear. Try checking the file server next.']) {
      const item = document.createElement('li');
      item.textContent = message;
      findings.append(item);
    }
  }
  document.querySelector('#rook-reset').addEventListener('click', () => { checked.clear(); move(0); });
  move(0);
})();
