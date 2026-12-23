const vscode = require('vscode');
const { hostOf, authFor } = require('./jiraClient');
const { configuredToken, configuredEmail, userToken, removeUserToken } = require('./config');

const SECRET = 'jiraToMd.token';

let secrets = null;
let moving = null;

function initCredentials(context) {
  secrets = context.secrets;
  return moveTokenFromSettings();
}

async function moveToken() {
  const token = userToken();
  if (!token) return;
  try {
    await secrets.store(SECRET, token);
    await removeUserToken();
  } catch (e) {
    vscode.window.showWarningMessage('Could not move the Jira token from the settings to secure storage: ' +
      ((e && e.message) || String(e)) + '. The token is still in your user settings.');
    return;
  }
  vscode.window.showInformationMessage(
    'The Jira token was moved from the settings to secure storage. To change it, run "Jira: Set Token".');
}

// Activation and the command that caused it may both ask for the move; it runs once.
function moveTokenFromSettings() {
  if (!moving) moving = moveToken().finally(() => { moving = null; });
  return moving;
}

// Returns the token typed in, '' when the stored one was removed, null when cancelled.
async function askForToken() {
  const typed = await vscode.window.showInputBox({
    title: 'Jira token',
    prompt: 'API token (Cloud) or Personal Access Token (Server/DC). Leave empty to remove the stored token.',
    password: true,
    ignoreFocusOut: true
  });
  if (typed === undefined) return null;
  const token = typed.trim();
  if (token) await secrets.store(SECRET, token);
  else await secrets.delete(SECRET);
  return token;
}

async function setTokenCommand() {
  await moveTokenFromSettings();
  const token = await askForToken();
  if (token === null) return;
  vscode.window.showInformationMessage(token ? 'Jira token saved in secure storage.' : 'Stored Jira token removed.');
}

async function askForMissingToken(host) {
  const set = 'Set Token';
  const picked = await vscode.window.showErrorMessage('No Jira token for ' + host + '.', set);
  return picked === set ? askForToken() : null;
}

async function credentialsFor(site) {
  await moveTokenFromSettings();
  // What is left in the settings is a workspace's own token, which wins over the stored one.
  const token = configuredToken() || await secrets.get(SECRET) || await askForMissingToken(hostOf(site.origin));
  return token ? authFor(site, token, configuredEmail()) : null;
}

module.exports = { initCredentials, setTokenCommand, credentialsFor };
