chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'TRIGGER_FILL') {
    fillForms();
  }
});

function getVisibleFields() {
  const fields = [];
  const inputs = document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]), textarea');
  
  inputs.forEach((input, index) => {
    // Generate a unique ID if it doesn't have one to identify it later
    const fieldId = input.id || input.name || `field_${index}`;
    if (!input.dataset.lmfillId) {
      input.dataset.lmfillId = fieldId;
    }
    
    // Find closest label
    let labelText = '';
    const label = document.querySelector(`label[for="${input.id}"]`);
    if (label) {
      labelText = label.innerText;
    } else {
      // Look for parent label
      const parentLabel = input.closest('label');
      if (parentLabel) {
        labelText = parentLabel.innerText;
      }
    }

    fields.push({
      id: input.dataset.lmfillId,
      type: input.type,
      name: input.name,
      placeholder: input.placeholder,
      label: labelText.trim()
    });
  });
  return fields;
}

function fillForms() {
  const fields = getVisibleFields();
  if (fields.length === 0) {
    alert("LMFill: No form fields found.");
    return;
  }

  // Add a simple loading indicator
  const loading = document.createElement('div');
  loading.innerText = 'LMFill: Thinking...';
  loading.style.position = 'fixed';
  loading.style.top = '10px';
  loading.style.right = '10px';
  loading.style.padding = '10px';
  loading.style.background = '#007bff';
  loading.style.color = 'white';
  loading.style.zIndex = '999999';
  loading.style.borderRadius = '5px';
  document.body.appendChild(loading);

  chrome.runtime.sendMessage({ action: 'FILL_FORM', fields: fields }, (response) => {
    loading.remove();
    if (chrome.runtime.lastError) {
      console.error("LMFill Runtime Error:", chrome.runtime.lastError.message);
      const errorDiv = document.createElement('div');
      errorDiv.id = 'lmfill-status';
      errorDiv.innerText = 'FILL_ERROR: ' + chrome.runtime.lastError.message;
      document.body.appendChild(errorDiv);
      alert("LMFill Error: " + chrome.runtime.lastError.message);
      return;
    }
    
    if (response && response.success) {
      const data = response.data;
      for (const [key, value] of Object.entries(data)) {
        // We look for elements by our data attribute or fallback to exact matching if the mock isn't exact
        const element = document.querySelector(`[data-lmfill-id="${key}"]`);
        if (element) {
          element.value = value;
          // Trigger change events so JS frameworks pick up the change
          element.dispatchEvent(new Event('input', { bubbles: true }));
          element.dispatchEvent(new Event('change', { bubbles: true }));
        } else {
           // Fallback: Mock might just return generic keys like "firstName" instead of the actual ID because it's a mock
           // In this fallback, we try to match by name
           const fallbackElement = document.querySelector(`[name="${key}"]`);
           if (fallbackElement) {
             fallbackElement.value = value;
             fallbackElement.dispatchEvent(new Event('input', { bubbles: true }));
             fallbackElement.dispatchEvent(new Event('change', { bubbles: true }));
           }
        }
      }
      const completeDiv = document.createElement('div');
      completeDiv.id = 'lmfill-status';
      completeDiv.innerText = 'FILL_COMPLETE';
      document.body.appendChild(completeDiv);
    } else {
      console.error("LMFill Error:", response?.error);
      const errorDiv = document.createElement('div');
      errorDiv.id = 'lmfill-status';
      errorDiv.innerText = 'FILL_ERROR: ' + response?.error;
      document.body.appendChild(errorDiv);
    }
  });
}
// For E2E testing with agent-browser
window.addEventListener('LMFill_Test_Trigger', () => {
  console.log("Test trigger received in content script.");
  fillForms();
});
