# Jira Ticket Copier

A Chrome extension that adds a floating "Copy Ticket" button to Jira issue pages. With a single click, it copies the ticket ID and title to your clipboard in the format `TICKET-ID - Title`.

## Features
- Floating, visually appealing "Copy Ticket" button on Jira issue pages
- Copies ticket ID and title to clipboard with one click
- Only appears for tickets matching your configured project key patterns (e.g., `BHMBC-123`)
- Customizable project key patterns and display settings via the options page

## Installation

1. **Clone or Download the Repository**
   - Download this repository as a ZIP and extract it, or clone it:
     ```sh
     git clone https://github.com/marcosvfranco/jira-ticket-copier.git
     ```

2. **Open Chrome Extensions Page**
   - Go to `chrome://extensions/` in your Chrome browser.
   - Enable **Developer mode** (toggle in the top right).

3. **Load the Unpacked Extension**
   - Click **Load unpacked**.
   - Select the folder where you extracted or cloned this repository (the folder containing `manifest.json`).

4. **(Optional) Pin the Extension**
   - Click the puzzle piece icon in Chrome's toolbar and pin "Jira Ticket Copier" for easy access to the options page.

## Usage

1. **Visit a Jira Issue Page**
   - Navigate to a Jira issue (e.g., `https://yourcompany.atlassian.net/browse/BHMBC-123`).
   - If the project key matches your configured patterns, a green "Copy Ticket" button will appear at the bottom center.

2. **Copy Ticket Info**
   - Click the button. The ticket ID and title will be copied to your clipboard in the format: `BHMBC-123 - Ticket title`.
   - The button will briefly show "Copied!" as feedback.

3. **Configure Patterns and Settings**
   - Right-click the extension icon and choose **Options**, or click the extension in the Chrome toolbar and select **Options**.
   - You can:
     - Toggle whether the button is shown
     - Add or remove project key patterns (e.g., `BHMBC`, `AEEQT`)
     - Save your settings (reload the extension for changes to take effect)

## Options Page
- **Show copy button on Jira pages**: Enable or disable the floating button.
- **Ticket ID Patterns**: Add project key prefixes (letters only, e.g., `BHMBC`). The button will only appear for tickets whose IDs start with one of these patterns.
- **Save Settings**: Click to save your changes. You may need to reload the extension for changes to take effect.

## Notes
- The extension only works on Jira issue pages with IDs matching your configured patterns.
- If you add or remove patterns, click **Save Settings** and reload the extension.
- No data is sent anywhere; all settings are stored locally in Chrome's sync storage.

## Uninstalling
- Go to `chrome://extensions/`, find "Jira Ticket Copier", and click **Remove**.

## License
MIT
