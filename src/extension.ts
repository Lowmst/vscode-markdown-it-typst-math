// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import render from './render';
import MarkdownIt, { Token } from 'markdown-it';


// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	return {
		extendMarkdownIt(md: MarkdownIt) {
			return md.use(() => {
				md.renderer.rules.math_inline = (tokens, idx) => {
        			const token = tokens[idx];
        			return render(token.content, false);
    			};
    			md.renderer.rules.math_inline_block = (tokens, idx) => {
        			const token = tokens[idx];
        			return render(token.content, true);
    			};
    			md.renderer.rules.math_block = (tokens, idx) => {
        			const token = tokens[idx];
        			return render(token.content, true);
    			};

				const mathLanguageId = 'math';

        		const originalFenceRenderer = md.renderer.rules.fence;
        		md.renderer.rules.fence = function (tokens: Token[], idx: number, options, env, self) {
            		const token = tokens[idx];
            		if (token.info.trim().toLowerCase() === mathLanguageId) {
                		return render(token.content, true) + '\n';
            		} else {
                		return originalFenceRenderer?.call(this, tokens, idx, options, env, self) || '';
            		}
        		};
			});
		}
	};
}

// This method is called when your extension is deactivated
export function deactivate() {}
