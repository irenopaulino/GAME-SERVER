# GAME-SERVER

Hospedagem de builds Web, um endereço fixo por jogo. O código de cada jogo permanece no respectivo repositório privado; os builds são públicos. O histórico de fonte continua no GitHub.

## Configuração inicial
1. Settings → Pages → Build and deployment → Source: GitHub Actions.
2. Crie um token fine-grained com acesso somente ao repositório privado Samurai-beat-em-up, permissão Contents: Read-only e validade limitada. Salve como Actions secret RONIN_SOURCE_READ neste repositório (não envie por chat ou commit).
3. Actions → Publish playable game → Run workflow → main → ronin-fury.

## Atualização
Altere apenas publish/ronin-fury.txt para um SHA de 40 caracteres aprovado na branch qa/m1-controls. Não dispare a partir de código não revisado. O workflow exporta apenas o jogo selecionado, preserva os demais arquivos da publicação anterior via gh-pages e atualiza o endereço fixo. Uma falha de build não substitui o site anterior. Se a publicação funcionar mas salvar o snapshot falhar, não publique outro jogo antes de recuperar o snapshot.

URL prevista: https://irenopaulino.github.io/GAME-SERVER/ronin-fury/

Adicionar novos jogos: cadastrar slug, repositório, secret de leitura restrito, preset de exportação, arquivo publish/<slug>.txt e link no índice; manter a atualização serializada. Apenas builds e índice em gh-pages. Não coloque tokens ou código privado no repositório público. O pack Web pode ser inspecionado por terceiros.

GitHub Pages e Actions têm limites de uso; os runners padrão públicos são gratuitos, mas armazenamento, tráfego e políticas de uso continuam aplicáveis.

## Armazenamento e acesso
Compilação e publicação usam um único runner público. Não existe ZIP intermediário nem artefato de build extra; o único artefato é o exigido pelo Pages, com retenção de um dia. O site contém apenas a versão vigente de cada jogo. O snapshot gh-pages preserva os outros jogos; seu histórico Git pode crescer com atualizações. Robots/noindex reduzem descoberta, mas NÃO são controle de acesso: a versão Web e os assets do pack são públicos e inspecionáveis. Não publicar código bruto, credenciais ou dados privados.
