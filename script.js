const select = document.getElementById('clientSelect');
  select.addEventListener('change', () => {
    document.getElementById('activeClient').textContent = select.value;
    document.querySelectorAll('.client').forEach(el => el.classList.toggle('selected', el.textContent === select.value));
  });
  document.getElementById('fileInput').addEventListener('change', e => {
    const files = [...e.target.files];
    document.getElementById('uploadMessage').textContent = files.length
      ? `${files.length} file(s) selected: ${files.map(f => f.name).join(', ')}. Upload processing is not connected in this demo.`
      : '';
  });
  document.getElementById('askBtn').addEventListener('click', () => {
    const input = document.getElementById('question');
    const output = document.getElementById('chatOutput');
    if (!input.value.trim()) return;
    const q = document.createElement('div');
    q.className = 'bubble';
    q.style.background = '#f2f3ff';
    q.textContent = 'You: ' + input.value;
    const a = document.createElement('div');
    a.className = 'bubble';
    a.textContent = 'I could not verify this from the demo workspace. Please review the source document manually.';
    output.append(q, a);
    input.value = '';
  });
  document.getElementById('addClient').addEventListener('click', () => {
    alert('Client creation is not connected in this demo.');
  });
