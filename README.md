# Visual Studio Code Language: Timestamped Markdown Logs

This is a custom language extension for Visual Studio Code with the following features:

## Insert Timestamp command
`CTRL+K T` inserts the current time as `YYYY-MM-DD HH:MM:SS - `

## Custom tab size and wrapping (hanging) indent
Tabs are defined as the number of spaces required to bring the text in line with a timestamp entry (22 spaces as of `v0.2.1`). Word-wrapped lines have a hanging indent of one tab.

## Smart Tab command
`TAB` has different behaviors for different contexts:
- If the cursor is at position zero or multiple lines are selected, `TAB` inserts a timestamp-length number of spaces.
- If the cursor is not at position zero, or multiple lines are selected and `TAB` has been pressed once, `TAB` inserts 4 spaces.

## Syntax Highlighting
- Markdown syntax highlighting is preserved.
