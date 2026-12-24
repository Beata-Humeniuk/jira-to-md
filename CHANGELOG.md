# Changelog

This file lists user-visible changes to Jira to Markdown. The project follows
[Semantic Versioning](https://semver.org/).

## [1.7.1] - 2026-12-24

### Changed

- Updated the documentation.

## [1.7.0] - 2026-12-23

### Added

- **Jira: Set Token**: a simpler way to set the token. The field hides what
  you type, and VS Code keeps the token in its secure storage.

### Changed

- A token already in the user settings (`jiraToMd.token`) is moved to
  secure storage automatically. Set it once on each computer, as Settings Sync
  does not copy it. If you synced or shared your settings with a token in
  them, it is good practice to replace that token with a new one.
- `jiraToMd.token` is deprecated in favour of the command. A token in
  workspace settings still works.

## [1.6.3] - 2026-11-14

### Fixed

- Publish no longer piles up copies of a changed file in Jira: the new version
  is uploaded and the older attachments of the same name are deleted, so the
  issue keeps one copy of each file. If Jira does not let you delete
  attachments, the old ones stay.
- Publish also attaches files that linked Markdown files link to: when the
  issue file links `db.md` and `db.md` links `V02__create.sql`, both are
  attached.

## [1.6.2] - 2026-11-10

### Fixed

- A dash between words in the issue summary no longer shows up in the file
  name as `_-_`: `PBAN-1110 Konfiguracja promocji - aktualizacja` is saved as
  `PBAN-1110_Konfiguracja_promocji_aktualizacja.md`. Files already downloaded
  keep their names; Pull still finds them by issue key.

## [1.6.1] - 2026-11-04

### Fixed

- A status, issue type or epic containing a colon (for example
  `Implementacja: Poprawa błędu`) is written in quotes, so the Markdown preview
  no longer shows "Failed to parse frontmatter". Pull fixes files saved before.

## [1.6.0] - 2026-11-03

### Added

- ` ```mermaid ` diagrams are shown in Jira: Publish draws each one as a PNG
  image inside VS Code, attaches it to the issue and shows it where the block
  was. An unchanged diagram is not drawn or uploaded again. A diagram Mermaid
  cannot draw goes as code, and the message says why. Pull turns the images
  back into the ` ```mermaid ` blocks.
- Comments: Pull and Download list the issue's comments at the end of the file,
  with their authors and dates. Publish adds the comments you write there and
  updates the ones you change.
- Files: Pull and Download save the issue's attachments next to the file, in
  `attachments/<KEY>/`, and links to them lead there. Publish uploads files the
  file links to, also from the Attachments section at its end.
- `jiraToMd.sync` has a checkbox for each part: summary, description, comments
  and files. Publish sends the checked parts, and Pull and Download bring them
  back. All are checked by default.

### Changed

- Publishing a file to an existing issue no longer asks whether to keep the
  issue's summary; `jiraToMd.sync` decides. Files bound with that choice in
  1.5.0 keep it.

### Fixed

- Publishing only the description no longer drops the file's `#` heading: it
  is the first line of the description. Pull does not add the heading a second
  time.

## [1.5.0] - 2026-10-30

### Added

- Publishing a file that is not bound to an issue accepts a link to an existing
  issue: the file replaces its description, e.g. of an issue created with an
  empty one, and is bound to it. The issue's summary can stay as it is. A link
  to an epic asks whether to create an issue in it or replace its description.
- A file published from outside the download folder, e.g. one downloaded from
  Confluence, is also saved in the download folder, in the issue's package,
  like a download. A file of the issue already there is refreshed.
- A file without a binding shows **↑ Publish to Jira** in its Markdown preview.

### Changed

- Push is now called Publish: **Jira: Publish Issue** and **↑ Publish to Jira**.
  The preview buttons say where they go: **↻ Pull from Jira**.

### Fixed

- A file bound to both a Confluence page and a Jira issue keeps both bindings.
  Before, the Jira binding could take the Confluence page's address.

## [1.4.1] - 2026-10-27

### Fixed

- Cells merged sideways: a cell holding only `<<` merges into the cell on its
  left and `>>` into the cell on its right, pushed as one cell spanning both
  columns instead of the text `<<`. Downloaded cells spanning columns become
  `<<` instead of turning the whole table into HTML.

## [1.4.0] - 2026-10-27

### Added

- Files the description links to, e.g.
  `[Configuration](./config/conditions.ts)`, are pushed as attachments of the
  issue and the link points to the attachment, so it no longer leads to a
  "cannot open the issue" page in Jira. A file whose name and content match an
  existing attachment is not uploaded again. Only files inside the workspace
  folder are sent, never hidden ones such as `.env`.
- Pull and repeated downloads point such links back to the local files.
## [1.3.1] - 2026-10-27

### Fixed

- Merged table cells: a cell holding only `^^` (MultiMarkdown tables, as in
  Markdown preview extensions) is pushed as a cell spanning rows instead of the
  text `^^`. Downloaded cells spanning rows become `^^`, so the following cells
  no longer shift left, and a table with cells spanning columns stays HTML.
  Wiki markup cannot merge cells, so there the `^^` cell is left empty.

## [1.3.0] - 2026-10-27

### Changed

- GitHub-style alerts (`> [!WARNING] UWAGA`) are pushed as panels: a coloured
  quote with a bold title in HTML, `{warning:title=UWAGA}` in wiki markup.
  Before, Jira showed `[!WARNING]` as text, run together with the next line.
  Downloaded panels become alerts again.
- Raw HTML in the Markdown (e.g. a list inside a table cell) is pushed as HTML
  instead of escaped text, so Jira no longer shows the tags.
- A downloaded table cell holding a list or several paragraphs stays HTML
  instead of being flattened into one run of text.

## [1.2.1] - 2026-10-26

### Fixed

- `jiraToMd.downloadFolder` and `jiraToMd.askSubfolder` set in a folder's
  settings (`.vscode/settings.json`) are honoured. Before, they were ignored and
  issues were saved next to the file open in the editor.

## [1.2.0] - 2026-10-26

### Changed

- Each download is saved as a package: a folder named like the issue, e.g.
  `PROJ-1_Login_rework/`, holding the issue's file or, for an epic, the epic's
  file and all its stories and tasks. Files already downloaded stay where they
  are and are refreshed in place; new issues of an epic join the folder the
  epic is already saved in.

## [1.1.1] - 2026-10-21

### Fixed

- Tables pushed as HTML have borders, padding and left-aligned cells, so they
  are readable in Jira's rich-text editor.

## [1.1.0] - 2026-10-21

### Changed

- Downloaded issues are named `<KEY>_<Summary_with_underscores>.md`, for
  example `PROJ-2_Add_two-factor_login.md`: the key in upper case, then the
  summary as written, with spaces as underscores. Files saved under the old
  names are still found and refreshed by their issue key.

## [1.0.0] - 2026-10-21

First release under the name Jira to Markdown (`jira-to-md`). It continues
Jira to OpenSpec 0.3.0 without the OpenSpec-specific parts.

### Added

- **Jira: Download Issue or Epic** saves issues as `<KEY>-<summary>.md` files.
  An epic offers all its stories and tasks.
- **Jira: Pull Issue** and **Jira: Push Issue**, also as ↻ Pull and ↑ Push
  buttons in the Markdown preview of a bound file.
- Settings `jiraToMd.downloadFolder` (empty = the active file's folder) and
  `jiraToMd.askSubfolder`, as in Confluence to Markdown.
- `jiraToMd.descriptionFormat`: Push writes HTML by default; `wiki` and `auto`
  are available.
- Jira Cloud and Server/Data Center, HTML and wiki-markup descriptions.

### Changes for Jira to OpenSpec users

- Settings moved from `jiraToOpenspec.*` to `jiraToMd.*`; set the token and
  e-mail again.
- Change names, the `openspecFolder`, `changeField` and `changeLabelPrefix`
  settings, and the `OpenSpec change:` line are gone. Push sends only the
  summary and the description.
