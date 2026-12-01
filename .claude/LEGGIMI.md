# everything-claude-code per il sito ValDungeon

Copia selezionata di https://github.com/worldflowai/everything-claude-code (fork di affaan-m/everything-claude-code, licenza MIT), da mettere nella radice del repository del sito.

Incluso: 9 agenti, 14 comandi, 9 skill, 6 regole.

Escluso di proposito:
- tutti gli hook (bloccavano `npm run dev` fuori da tmux e la creazione di file .md/.txt, e lanciavano `npx prettier`/`tsc` a ogni modifica);
- regola testing.md (TDD obbligatorio con 80% di copertura) e hooks.md;
- comando /setup-pm (richiede gli script Node degli hook);
- skill clickhouse-io e project-guidelines-example (non pertinenti);
- configurazioni MCP e file specifici di WorldFlowAI.

# modern-web-guidance

Skill ufficiale del team Google Chrome (https://github.com/GoogleChrome/modern-web-guidance, v1.0.3, licenza Apache-2.0), copiata in `.claude/skills/modern-web-guidance/` con tutte le guide locali.

Nota: quando la usa, Claude lancia `npx -y modern-web-guidance@latest search/retrieve`, che scarica ogni volta l'ultima versione del pacchetto npm ufficiale. Serve Node.js 22 o superiore.

Escluso: la skill `chrome-extensions` (riguarda le estensioni di Chrome, non i siti).

# scroll-craft

Skill di Nate Herk (https://github.com/nateherkai/scroll-craft, v0.3.1, licenza MIT) per siti con animazioni guidate dallo scroll, copiata intera in `.claude/skills/scroll-craft/` (guide, motore JS/CSS, script di verifica).

Da sapere:
- Gli script Node (server locale, screenshot con Chrome headless, controlli) lavorano solo in locale. Per gli screenshot serve `npm i playwright-core` nel progetto e Chrome installato; per i video ffmpeg.
- `scripts/kie.mjs` genera immagini e video tramite il servizio a pagamento kie.ai: parte solo se c'è una chiave `KIE_AI_API_KEY` (in `.env`, escluso da git) e carica sui loro server le immagini di riferimento che gli passi. Senza chiave la skill funziona con foto e video vostri.
- `serve.mjs --lan` rende la cartella del sito visibile a tutta la rete di casa finché il server è acceso.
