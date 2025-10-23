// Get elements
const entryText = document.getElementById('entryText');
const saveBtn = document.getElementById('saveEntry');
const entriesContainer = document.getElementById('entriesContainer');
const searchInput = document.getElementById('searchInput');

// Load saved entries
let entries = JSON.parse(localStorage.getItem('journalEntries')) || [];
displayEntries(entries);

// Save new entry
saveBtn.addEventListener('click', () => {
  const text = entryText.value.trim();
  if (!text) return alert("Please write something!");

  const newEntry = {
    text,
    date: new Date().toLocaleString()
  };

  entries.unshift(newEntry);
  localStorage.setItem('journalEntries', JSON.stringify(entries));
  entryText.value = "";
  displayEntries(entries);
});

// Display entries
function displayEntries(entriesToShow) {
  entriesContainer.innerHTML = "";
  entriesToShow.forEach((entry) => {
    const div = document.createElement('div');
    div.classList.add('entry');
    div.innerHTML = `
      <small>${entry.date}</small>
      <p>${entry.text}</p>
    `;
    entriesContainer.appendChild(div);
  });
}

// Search function
searchInput.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = entries.filter(entry =>
    entry.text.toLowerCase().includes(query) ||
    entry.date.toLowerCase().includes(query)
  );
  displayEntries(filtered);
});
