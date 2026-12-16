---
name: gsc-page2
description: Rotina de 28 dias do Search Console. Acha queries nas posições 10 a 30 que as páginas atuais não cobrem, edita as páginas e pede reindexação. Use quando o Tiago pedir "rodar o GSC", "page 2", "quick wins de SEO" ou a cada 28 dias.
---

# GSC page 2

Rodar a cada 28 dias. Nada de página nova nem backlink: o Google já diz para que a página dele quer ranquear.

1. Abra o Search Console de `sc-domain:tiagodanin.com` (aba do browser do Orca, `orca tab list`). Performance, 28 dias, tipo Web.
2. Leia as abas Queries e Pages (`orca exec --page <id> --command "read"`) ou exporte o CSV. Filtre posição 10 a 30.
3. Para cada query, ache a página alvo (aba Pages com filtro pela query) e leia o conteúdo real em `contents/`. Só aja se o tema estiver ausente ou raso.
4. Agrupe queries da mesma página e evite canibalização (duas páginas para a mesma query: escolha uma).
5. Edite a página: resposta direta no primeiro parágrafo, seção (H2, FAQ ou parágrafo) para o que faltava. EN e PT juntos. Prioridade: impressões altas, posição perto de 10.
6. Query em formato de pergunta (`^(how|what|why|which|best)\s`) com volume e sem página: entra em `contents/faq` ou vira post. Uma página por pergunta.
7. Depois do deploy (commit e push só quando o Tiago pedir), peça reindexação de cada URL editada em URL inspection.

Regras do projeto: sem pSEO nem texto genérico, sem dado inventado, texto técnico neutro (princípios do Humanizer), conteúdo só em `contents/`.

Entregável do passo 3 a 5, em tabela no chat: Query | Posição | Impressões | Cliques | URL alvo | Recomendação | Prioridade.
