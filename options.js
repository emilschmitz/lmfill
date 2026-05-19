document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.local.get(['systemPrompt'], (result) => {
    if (result.systemPrompt) {
      document.getElementById('systemPrompt').value = result.systemPrompt;
    }
  });
});

document.getElementById('saveBtn').addEventListener('click', () => {
  const promptText = document.getElementById('systemPrompt').value;
  chrome.storage.local.set({ systemPrompt: promptText }, () => {
    const status = document.getElementById('status');
    status.style.display = 'block';
    setTimeout(() => {
      status.style.display = 'none';
    }, 2000);
  });
});