// Create the floating button
function createFloatingButton() {
  console.log('Creating floating button...');
  
  // Remove any existing button first
  const existingButton = document.getElementById('jira-copy-button');
  if (existingButton) {
    console.log('Removing existing button');
    existingButton.remove();
  }

  // Create new button
  const button = document.createElement('button');
  button.id = 'jira-copy-button';
  button.innerHTML = 'Copy Ticket';
  
  // Make sure we have a body to append to
  const tryAppendButton = () => {
    if (document.body) {
      document.body.appendChild(button);
      console.log('Button created and added to page');
      
      // Force a style refresh
      button.style.display = 'none';
      setTimeout(() => {
        button.style.display = 'block';
      }, 100);
    } else {
      console.log('Body not ready, retrying...');
      setTimeout(tryAppendButton, 100);
    }
  };

  tryAppendButton();
  button.addEventListener('click', copyTicketInfo);
}

// Function to copy ticket information
async function copyTicketInfo() {
  const ticketIdElement = document.querySelector('#key-val');
  const titleElement = document.querySelector('#summary-val > h2');

  if (ticketIdElement && titleElement) {
    const ticketId = ticketIdElement.textContent.trim();
    const title = titleElement.textContent.trim();

    // Get the configured patterns and check if the ticket ID matches any of them
    chrome.storage.sync.get({ ticketPatterns: ['BHMBC', 'AEEQT'] }, async (items) => {
      const patterns = items.ticketPatterns;
      console.log('Current patterns:', patterns);
      console.log('Current ticket ID:', ticketId);
      
      // Check if the ticket ID matches any of the patterns
      const matchFound = patterns.some(pattern => {
        const regex = new RegExp(`^${pattern}-\\d+$`);
        const matches = regex.test(ticketId);
        console.log(`Testing pattern ${pattern}:`, matches);
        return matches;
      });
      
      if (matchFound) {
        const textToCopy = `${ticketId} - ${title}`;
        
        try {
          await navigator.clipboard.writeText(textToCopy);
          // Visual feedback
          const button = document.getElementById('jira-copy-button');
          button.innerHTML = 'Copied!';
          setTimeout(() => {
            button.innerHTML = 'Copy Ticket';
          }, 2000);
        } catch (err) {
          console.error('Failed to copy text: ', err);
        }
      }
    });
  }
}

// Check settings and initialize button if enabled
function initializeWithSettings() {
  console.log('Initializing with settings...');
  chrome.storage.sync.get({ showButton: true }, (items) => {
    console.log('Settings retrieved:', items);
    if (items.showButton) {
      // Wait for the DOM to be ready
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', createFloatingButton);
      } else {
        createFloatingButton();
      }
    } else {
      console.log('Button display is disabled in settings');
      const existingButton = document.getElementById('jira-copy-button');
      if (existingButton) {
        existingButton.remove();
      }
    }
  });
}

// Function to extract ticket ID from URL
function getTicketIdFromUrl() {
  const match = window.location.pathname.match(/\/browse\/([A-Z]+-\d+)/);
  return match ? match[1] : null;
}

// Function to check if we're on a ticket page and if the ID matches our patterns
async function isValidTicketPage() {
  const ticketId = getTicketIdFromUrl();
  if (!ticketId) return false;

  // Get patterns from storage
  return new Promise((resolve) => {
    chrome.storage.sync.get({ ticketPatterns: ['BHMBC', 'AEEQT'] }, (items) => {
      const patterns = items.ticketPatterns;
      const projectKey = ticketId.split('-')[0];
      console.log('URL Ticket ID:', ticketId);
      console.log('Project Key:', projectKey);
      console.log('Available patterns:', patterns);
      resolve(patterns.includes(projectKey));
    });
  });
}

// Function to initialize or reinitialize the button
async function initOrReinitButton() {
  console.log('Checking if button should be displayed...');
  console.log('Current URL:', window.location.href);
  
  const isValid = await isValidTicketPage();
  console.log('Is valid ticket page:', isValid);
  
  if (isValid) {
    initializeWithSettings();
  } else {
    console.log('Not a valid ticket page, skipping button creation');
    const existingButton = document.getElementById('jira-copy-button');
    if (existingButton) {
      existingButton.remove();
    }
  }
}

// Initialize when the content script runs
initOrReinitButton();

// Watch for URL changes in single-page application
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    console.log('URL changed to:', url);
    initOrReinitButton();
  }
}).observe(document, { subtree: true, childList: true });

// Also check when the page loads
window.addEventListener('load', initOrReinitButton);

// And when the DOM content is loaded
document.addEventListener('DOMContentLoaded', initOrReinitButton);