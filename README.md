# Jira Ticket Copier Chrome Extension# Jira Ticket Copier Chrome Extension



A flexible Chrome extension that adds a floating button to any page containing a ticket ID in its URL. When clicked, it copies the ticket ID and title to your clipboard.A simple Chrome extension that adds a floating button to Jira pages, allowing you to quickly copy the ticket ID and title with a single click.



## Features## Features



- Works on any webpage with URLs containing `/browse/PROJECT-NUMBER`- Adds a green floating button in the bottom right corner of Jira pages

- Configurable project patterns (e.g., BHMBC-1234, AEEQT-5678)- Copies ticket ID (BHMBC-XXX or AEEQT-XXX format) and title with one click

- Modern green floating button at the bottom center of the page- Visual feedback when copying is successful

- Single-click copying with visual feedback

- Customizable through an easy-to-use options page## Installation



## Installation1. Download or clone this repository

2. Open `manifest.json` and modify the URL pattern in the "matches" array to match your Jira instance:

1. Download or clone this repository   ```json

2. Open Chrome and go to `chrome://extensions/`   "matches": [

3. Enable "Developer mode" (toggle in top right)     "*://*.atlassian.net/*",

4. Click "Load unpacked" and select the extension directory     "*://jira.company.io/*"    // Replace this with your Jira URL pattern

5. The extension is now ready to use   ]

   ```

## Configuration   For example, if your Jira is hosted at `jira.mycompany.io`, change it to: `"*://jira.mycompany.io/*"`



### Pattern Setup (Important!)3. Open Chrome and navigate to `chrome://extensions/`

4. Enable "Developer mode" in the top right corner

1. Click the extension icon in Chrome5. Click "Load unpacked" and select the directory containing these files

2. Select "Options" to open the configuration page6. The extension should now be installed and active

3. In "Ticket ID Patterns":

   - Default patterns (BHMBC, AEEQT) are included## Usage

   - Add new patterns like "TEAM" or "PROJ" (letters only)

   - Remove patterns by clicking the "✕" button1. Navigate to any Jira ticket page

   - Click "Save Settings" to apply changes2. Click the green "Copy Ticket" button in the bottom right corner

3. The ticket ID and title will be copied to your clipboard in the format: "TICKET-ID TICKET-TITLE"

### Display Options

## Permissions

- Toggle "Show copy button" to control button visibility

- Changes take effect immediately after savingThis extension requires the following permissions:

- Button automatically appears/disappears based on URL patterns- `clipboardWrite`: To copy text to clipboard

- `activeTab`: To access the current tab's content
## How It Works

1. The extension automatically detects URLs that match the pattern:
   ```
   https://any-domain.com/browse/PROJECT-123
   ```

2. If the PROJECT part matches any of your configured patterns:
   - A green "Copy Ticket" button appears at the bottom center
   - Clicking copies "PROJECT-123 - Page Title" to clipboard
   - Button shows "Copied!" confirmation
   - After 2 seconds, button returns to "Copy Ticket"

### Valid URL Examples
✅ Works with:
- https://jira.company.com/browse/TEAM-123
- https://any-site.com/browse/PROJ-456
- https://your-domain.org/path/browse/ABC-789

❌ Won't work with:
- URLs without /browse/
- Project codes not in your patterns list
- Invalid ticket number formats

## Troubleshooting

### Button Not Appearing?

1. Check the URL format:
   - Must contain `/browse/`
   - Must have a valid PROJECT-NUMBER format
   - PROJECT must match one of your patterns
   - NUMBER must be digits only

2. Verify Your Settings:
   - Open extension options
   - Confirm "Show copy button" is enabled
   - Check that your pattern is in the list
   - Make sure patterns are UPPERCASE

3. Try These Steps:
   - Reload the page
   - Reload the extension
   - Check console for errors (F12)

### Copying Not Working?

1. Page Issues:
   - Wait for page to fully load
   - Check if title is visible on page
   - Reload if page seems stuck

2. Permission Issues:
   - Check clipboard permission is granted
   - Try copying from a different page
   - Reload Chrome if needed

## Technical Details

### Requirements
- Chrome browser
- Manifest v3 compatible
- Internet connection

### Permissions Used
- `clipboardWrite`: For copying text
- `storage`: For saving patterns
- `activeTab`: For page access

### Pattern Rules
- UPPERCASE letters only
- No numbers or special characters
- Case-sensitive matching
- Examples: TEAM, PROJ, ABC

### URL Pattern
The extension looks for URLs matching:
```
*://*/*/browse/PROJECT-NUMBER
```
Where:
- PROJECT must match one of your patterns
- NUMBER must be one or more digits