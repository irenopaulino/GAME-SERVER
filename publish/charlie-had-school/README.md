# Charlie Had School — publicação Web

Origem pública: irenopaulino/CHARLIE-HAD-SCHOOL, branch test. Godot 4.5 stable, preset Web sem threads. O arquivo commit.txt fixa o SHA de origem (40 caracteres, ancestral de test). Atualizá-lo em main do GAME-SERVER dispara a publicação; alternativamente execute Publish Charlie Had School manualmente em main. Não publique automaticamente commits de desenvolvimento não selecionados.

A origem agora é pública: o checkout HTTPS não precisa de PAT ou secret. Se voltar a ser privada, será necessário reconfigurar a autenticação exclusiva de leitura. Pages deve continuar com Source: GitHub Actions.

URL permanente: https://irenopaulino.github.io/GAME-SERVER/charlie-had-school/
Hash: build-commit.txt. O código de origem e o conteúdo Web são públicos, inclusive recursos exportados. O workflow preserva os outros diretórios do snapshot gh-pages, executa regressões e validação em Chromium desktop/mobile emulado antes de substituir o jogo. Não equivale a playtest físico. A validação é repetida após deploy. Se o build falhar, nenhum deploy ocorre. O histórico Git do snapshot pode crescer, mas não há diretórios de builds antigos ou artefatos adicionais. A retenção do pacote Pages é de um dia. Não alterar o pipeline de Ronin.


## Production branch
`branch.txt` selects `game-development` (current product) or `test` (legacy test builds); the pinned `commit.txt` must belong to the selected branch. Production builds also run opening_integration and product_integration. Update branch and commit atomically.
