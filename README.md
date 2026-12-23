# Jira to Markdown

Download Jira issues as Markdown files, edit them in VS Code, and publish them
back to Jira. Download a single issue, or a whole epic with all its stories and
tasks. The extension works with Jira Cloud and Server/Data Center.

**No telemetry.** The extension connects only to the Jira host in the link you
provide. No Jira addresses are built into the code.

## Setup

Run **Jira: Set Token** and paste your token:

- **Cloud:** an
  [Atlassian API token](https://id.atlassian.com/manage-profile/security/api-tokens).
  Also set `jiraToMd.email` in the settings to your Atlassian account e-mail.
  The same API token works for Confluence to Markdown.
- **Server/Data Center:** a Personal Access Token from your Jira profile.

The token is kept in VS Code's secure storage, encrypted with your system
keychain. It is not written to `settings.json` and Settings Sync does not copy
it, so set it once on each computer. To replace it, run the command again; to
remove it, run the command and leave the field empty.

You do not need to configure an instance address. The extension reads the host
and context path from each link, so you can work with multiple instances.

## Download an issue or an epic

1. Run **Jira: Download Issue or Epic**.
2. If `jiraToMd.askSubfolder` is on, type an optional subfolder of the download
   folder, such as `services/account`, or leave it empty.
3. Paste the issue link. `/browse/PROJ-123`, board links with `selectedIssue`,
   `/projects/PROJ/issues/PROJ-123`, context paths, and non-standard ports are
   supported.
4. For an epic, choose which issues to download. The epic and all its stories
   and tasks are preselected.

Each download is saved as a package: a folder named after the issue you
pasted, with every issue as `<KEY>_<Summary_with_underscores>.md` inside it:

```text
docs/jira/
  PROJ-1_Login_rework/
    PROJ-1_Login_rework.md
    PROJ-2_Add_two-factor_login.md
    PROJ-3_Store_TOTP_secrets.md
  PROJ-7_Fix_typo/
    PROJ-7_Fix_typo.md
```

- The download folder is `jiraToMd.downloadFolder`. When it is empty, issues are
  saved next to the file open in the editor (or in the workspace root).
- The issue summary becomes the `#` heading and the description the body,
  converted from Jira markup or HTML to Markdown.
- Downloading an issue again refreshes the file it was saved to, even if you
  renamed or moved the file within the download folder.
  New issues of an epic join the folder the epic is already saved in.
- A file with the same name that is not bound to the issue is replaced only
  after you confirm.

## Update a file from Jira

Open the Markdown preview: a file bound to an issue shows a small **↻ Pull from
Jira** button in its top right corner. You can also run **Jira: Pull Issue**.

The extension compares the issue's last-updated time first. If nothing changed,
nothing happens. Otherwise it asks before replacing the file content, because
edits you have not published are lost. Your own front matter keys are kept.
Pull, like Download, brings back the parts checked in `jiraToMd.sync`; see
[What is synced](#what-is-synced).

## What is synced

`jiraToMd.sync` has a checkbox for each part of an issue. Publish sends the
checked parts, and Pull and Download bring them back; all are checked by
default:

- **Summary** — the file's `#` heading. Unchecked, the heading stays at the
  top of the description and the issue keeps its summary.
- **Description** — the rest of the file, with Mermaid diagrams as images.
- **Comments** — the Comments section at the end of the file. Pull lists the
  issue's comments there, each under a `###` heading with its author and date.
  To add a comment, write a `###` heading of your own (its text is not sent)
  with the comment below it, and publish. A changed comment is updated, which
  Jira allows only to its author; a comment you delete from the file stays in
  Jira.
- **Files** — the issue's attachments are downloaded next to the file, into
  `attachments/<KEY>/`, links to them lead there, and the Attachments section
  at the end of the file lists them. Publish uploads files the file links to,
  including those listed in that section and those that linked Markdown files
  link to (`db.md` → `V02__create.sql`). A file Jira already has is not
  uploaded again; a changed one replaces its older version in Jira.

A new issue always gets its summary and description.

```markdown
# Add two-factor login

Users need stronger logins.

## Comments <!-- jira-comments -->

### Anna Nowak, 2026-10-02 09:15 <!-- jira-comment 101 -->

Looks good.

### My new comment

Please check the error messages too.

## Attachments <!-- jira-attachments -->

- [mockup.png](./attachments/PROJ-2/mockup.png)
```

The `<!-- … -->` markers are hidden in the preview; keep them, as they tell the
sections and the comments apart.

## Publish to Jira

Open the Markdown file and run **Jira: Publish Issue**, or click **↑ Publish to
Jira** in the Markdown preview. For a bound file the button asks first and saves
unsaved edits.

- **A bound file** (with a `jira:` block) updates its issue: the `#` heading
  becomes the summary, the rest the description, and comments and files go
  too, as checked in [`jiraToMd.sync`](#what-is-synced). If the issue changed
  in Jira since your last download or publish, the extension asks before
  overwriting it.
- **An unbound file** asks for a link:
  - **an issue** — the file replaces the issue's description, e.g. of an issue
    created with an empty one, and its summary, as `jiraToMd.sync` says. You
    confirm once.
  - **an epic** — choose between a new Story or Task in the epic and replacing
    the epic's description.
  - **a project** — a new Story or Task in the project. Without a `#` heading,
    the file name is the summary.

  The file is bound to the issue, so later publishes update it without asking
  for the link again.

A file published from outside `jiraToMd.downloadFolder`, e.g. a page downloaded
by Confluence to Markdown or a document elsewhere in the repository, is also
saved in the download folder, as a download would save it: the issue's file
there is refreshed, or a new one is made in the epic's or the issue's own
package. Its relative links are adjusted to point at the same files. The file
you published stays where it is.

A file can be bound to a Jira issue and a Confluence page at once, so one file
can be published to both.

Jira does not draw Mermaid, so each ` ```mermaid ` block is drawn as a PNG
image, attached to the issue and shown in its place. Diagrams are drawn inside
VS Code; nothing is sent anywhere but your Jira. The file keeps the Mermaid
code, and Pull turns the images back into the blocks.

The description is sent as HTML by default, which suits description fields
edited in a rich-text editor. Set `jiraToMd.descriptionFormat` to `wiki` for
the standard Jira wiki editor.

See [Binding and conversion](docs/BINDING.md) for the front matter format and
the Markdown that survives a round trip.

## Settings

| Setting | Default | Purpose |
|---|---|---|
| `jiraToMd.token` | — | Deprecated, use **Jira: Set Token**. A token in the user settings is moved to secure storage automatically. One in workspace settings still works and wins over the stored token, but stays in plain text. |
| `jiraToMd.email` | — | Atlassian account e-mail. Cloud only. |
| `jiraToMd.downloadFolder` | — | Where to save issues. Empty = the active file's folder. Relative paths start at the workspace root; `~` and absolute paths work too. |
| `jiraToMd.askSubfolder` | `false` | Ask for an optional subfolder of the download folder, e.g. `services/account`. |
| `jiraToMd.sync` | all checked | What Publish sends and Pull and Download bring back: summary, description, comments, files. See [What is synced](#what-is-synced). |
| `jiraToMd.descriptionFormat` | `html` | How Publish writes the description: `html` for fields edited in a rich-text editor, `wiki` for the standard Jira wiki markup, `auto` to follow the issue's current format. |

Restricted Mode is supported.

## API for other extensions

`jiraToMd.publishIssue` takes an optional `vscode.Uri` of a Markdown file and
publishes that file, read from disk, without opening it:

```js
const result = await vscode.commands.executeCommand('jiraToMd.publishIssue', fileUri);
```

| Outcome | Result |
|---|---|
| Published | `{ url: string, key: string, action: "created" \| "updated" }` |
| A prompt was cancelled | `undefined` |
| Failed | Rejects with an `Error`; `message` is ready to show to the user |

Prompts still appear when they are needed — for the token, the issue or epic
to publish to, or an issue that changed in Jira — so call this only where a person can answer
them.

[MIT License](LICENSE) · [Changelog](CHANGELOG.md)
