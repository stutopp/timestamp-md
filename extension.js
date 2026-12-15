const vscode = require('vscode');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    const insertTimestamp = vscode.commands.registerCommand('timestamp-md.insertSnippet', () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }

        const snippet = new vscode.SnippetString(
            '$CURRENT_YEAR-$CURRENT_MONTH-$CURRENT_DATE $CURRENT_HOUR:$CURRENT_MINUTE:$CURRENT_SECOND - '
        );

        editor.insertSnippet(snippet);
    });

    const smartTab = vscode.commands.registerCommand('timestamp-md.smartTab', () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }

        editor.edit((editBuilder) => {
            const indentedLines = new Set();

            for (const selection of editor.selections) {
                if (!selection.isEmpty) {
                    //if text is selected, insert a tab or four spaces in front of each line of selected text

                    // if selection ends at column 0 of next line, don't indent trailing line
                    let endLine = selection.end.line;
                    if (selection.end.character === 0 && endLine > selection.start.line) {
                        endLine -= 1;
                    }

                    // count the number of lines
                    for (let lineNum = selection.start.line; lineNum <= endLine; lineNum++) {
                        if (indentedLines.has(lineNum)) {
                            continue;
                        }
                        indentedLines.add(lineNum);

                        const lineText = editor.document.lineAt(lineNum).text;
                        const lineStart = new vscode.Position(lineNum, 0);

                        // if the line doesn't start with a tab, indent 1 tab
                        // otherwise, insert four spaces
                        if (lineText.length === 0 || !lineText.startsWith('\t')) {
                            editBuilder.insert(lineStart, '\t');
                        } else {
                            editBuilder.insert(new vscode.Position(lineNum, 1), '    ');
                        }
                    }
                    // // replace selected text with 4 spaces
                    // editBuilder.replace(selection, '    ');    
                } else if (selection.active.character === 0) {
                    // cursor is at position 0, insert tab
                    editBuilder.insert(selection.active, '\t');
                } else {
                    // second+ indent, insert 4 spaces
                    editBuilder.insert(selection.active, '    ');
                }
            }
        });
    });

    context.subscriptions.push(insertTimestamp, smartTab);
}

function deactivate() { }

module.exports = {
    activate,
    deactivate
};