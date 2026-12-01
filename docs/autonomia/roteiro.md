# AutonomIA: roteiro de produção da edição

Como uma edição é feita, passo a passo, a partir da produção do nº 1 (01/12/2026). A versão
operacional, com os caminhos da máquina da editora, é o comando local `/autonomia`
(`~/.claude/skills/autonomia/`, fora deste repositório porque o repositório é público). As
regras de texto e de conferência estão em [`estilo.md`](estilo.md); o desenho da seção, em
`docs/superpowers/specs/2026-11-23-autonomia-design.md`.

A editora decide em três paradas. Quem redige não confere.

| Passo | O que acontece | Quem decide |
|---|---|---|
| 0. Preparar | Atualizar o repositório e conferir se ficou trabalho em outra branch; número e janela (quarta a terça) | editora confirma |
| 1. Memória | Ler [`memoria.md`](memoria.md) e listar o que vence | |
| 2. Coleta | Seis frentes em paralelo pelo [mapa de fontes](fontes.md), mais as sugestões da semana (pasta da editora, grupo IDEIA, grupo de WhatsApp da editora) e as assinaturas da editora pelo navegador dela | |
| 3. Triagem | Candidatos por rubrica, com recomendação e avisos | **Parada 1**: editora escolhe notas e Contraponto |
| 4. Leitura | Cada fonte escolhida é lida inteira, com números e páginas anotados | |
| 5. Redação | Rascunho com `rascunho: true`, fato separado da leitura; verificador de estrutura | |
| 6. Leitura da editora | Prévia local estável (site gerado numa pasta temporária) | **Parada 2**: o texto da editora prevalece |
| 7. Conferência | Conferentes separados, afirmação por afirmação; correções aplicadas; acréscimos voltam à conferência | editora decide só divergências |
| 8. Fechamento | Fatos que dependem do relógio (pregão, votação, decreto) | |
| 9. Publicação | Sai o `rascunho`, commit e push | **Parada 3**: aval explícito |
| 10. Divulgação | Cartão e textos para WhatsApp, LinkedIn e e-mail | editora envia |
| 11. Encerrar | Atualizar Memória, mapa de fontes e estilo; limpar temporários | |

Os cadernos de coleta, leitura e conferência ficam fora do repositório, na máquina da editora,
porque guardam resumo de matéria de assinante e links vindos de grupos.
