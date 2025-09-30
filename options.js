let patterns = [];

// Function to create a pattern element
function createPatternElement(pattern) {
  const div = document.createElement('div');
  div.className = 'pattern-item';
  
  const span = document.createElement('span');
  span.textContent = pattern;
  span.style.flex = '1';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '✕';
  deleteBtn.style.padding = '4px 8px';
  deleteBtn.style.background = '#e74c3c';
  deleteBtn.style.marginLeft = '8px';
  deleteBtn.style.fontSize = '0.9rem';
  
  deleteBtn.onmouseover = () => {
    deleteBtn.style.background = '#c0392b';
  };
  
  deleteBtn.onmouseout = () => {
    deleteBtn.style.background = '#e74c3c';
  };
  
  deleteBtn.onclick = () => {
    patterns = patterns.filter(p => p !== pattern);
    div.style.opacity = '0';
    div.style.transform = 'translateX(10px)';
    div.style.transition = 'all 0.3s ease';
    
    setTimeout(() => {
      div.remove();
      // Auto-save when removing a pattern
      saveOptions();
    }, 300);
  };

  div.appendChild(span);
  div.appendChild(deleteBtn);
  return div;
}

// Function to add a new pattern
function addPattern() {
  const input = document.getElementById('newPattern');
  const pattern = input.value.trim().toUpperCase();
  
  if (pattern && /^[A-Z]+$/.test(pattern) && !patterns.includes(pattern)) {
    patterns.push(pattern);
    const patternsContainer = document.getElementById('patterns-container');
    patternsContainer.appendChild(createPatternElement(pattern));
    input.value = '';
  } else {
    const status = document.getElementById('status');
    status.style.color = 'red';
    status.textContent = 'Please enter a valid pattern (letters only) that hasn\'t been added yet';
    setTimeout(() => {
      status.textContent = '';
    }, 3000);
  }
}

// Saves options to chrome.storage
function saveOptions() {
  const showButton = document.getElementById('showButton').checked;
  
  chrome.storage.sync.set(
    { 
      showButton: showButton,
      ticketPatterns: patterns
    },
    () => {
      // Update status to let user know options were saved.
      const status = document.getElementById('status');
      status.style.color = 'green';
      status.textContent = 'Options saved. Please reload the extension for changes to take effect.';
      setTimeout(() => {
        status.textContent = '';
      }, 3000);
    }
  );
}



// Restores saved options
function restoreOptions() {
  chrome.storage.sync.get(
    { 
      showButton: true,
      ticketPatterns: ['BHMBC', 'AEEQT'] // default patterns
    },
    (items) => {
      document.getElementById('showButton').checked = items.showButton;
      
      // Restore patterns
      patterns = items.ticketPatterns;
      const patternsContainer = document.getElementById('patterns-container');
      patterns.forEach(pattern => {
        patternsContainer.appendChild(createPatternElement(pattern));
      });
    }
  );
}

document.addEventListener('DOMContentLoaded', restoreOptions);
document.getElementById('saveButton').addEventListener('click', saveOptions);
document.getElementById('addPattern').addEventListener('click', addPattern);
document.getElementById('newPattern').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addPattern();
  }
});