// Handle messages from options page
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "updateManifestMatch") {
    // Get the current manifest
    const manifest = chrome.runtime.getManifest();
    
    // Update the match pattern for the content script
    manifest.content_scripts[0].matches = [
      "*://*.atlassian.net/*",
      `*://${request.jiraUrl}/*`
    ];
    
    // Note: Changes to the manifest require an extension reload to take effect
  }
});