import { Plugin } from 'obsidian';

export default class SmartOutline extends Plugin {
    async onload() {
        console.log('Loading Smart Outline plugin');

        this.addCommand({
            id: 'toggle-smart-outline',
            name: 'Toggle Outline & Reading Mode',
            callback: () => {
                const workspace = this.app.workspace;
                
                // 1. Force reveal outline
                const outlineLeaves = workspace.getLeavesOfType("outline");
                if (outlineLeaves.length > 0) {
                    workspace.revealLeaf(outlineLeaves[0]);
                } else {
                    (this.app as any).commands?.executeCommandById("outline:open");
                }

                // 2. Toggle reading mode if there's an active markdown view
                const view = workspace.getActiveViewOfType(require('obsidian').MarkdownView);
                if (view) {
                    const state = view.getState();
                    state.mode = state.mode === 'source' ? 'preview' : 'source';
                    view.setState(state, { history: false });
                }

                // 3. Smart Zen / ProZen Toggle based on path
                const activeFile = workspace.getActiveFile();
                let useProZen = false;
                
                if (activeFile) {
                    const path = activeFile.path;
                    // If path contains OneNote/Original Game or 新问题.md, use ProZen
                    if (path.includes("OneNote/Original Game") || path.includes("新问题.md")) {
                        useProZen = true;
                    }
                    // For TodoData/Now.md or settings tabs, useProZen remains false (Zen Mode)
                }

                if (useProZen) {
                    (this.app as any).commands?.executeCommandById("obsidian-prozen:zenmode");
                } else {
                    (this.app as any).commands?.executeCommandById("zen:toggle");
                }
            }
        });
    }

    async onunload() {
        console.log('Unloading Smart Outline plugin');
    }
}
