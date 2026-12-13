# Charlie Had School — publicação Web

Origem privada: irenopaulino/CHARLIE-HAD-SCHOOL, branch test. Godot 4.5 stable, preset Web sem threads. O arquivo commit.txt fixa o SHA de origem (40 caracteres, ancestral de test). Atualizá-lo em main do GAME-SERVER dispara a publicação; alternativamente execute Publish Charlie Had School manualmente em main. Não publique automaticamente commits de desenvolvimento não selecionados.

Secret exclusivo: CHARLIE_SOURCE_READ, fine-grained PAT limitado a CHARLIE-HAD-SCHOOL, Contents Read-only (Metadata Read obrigatório). Configure diretamente nas configurações Actions de GAME-SERVER. Não envie o valor por chat. Pages deve continuar com Source: GitHub Actions.

URL permanente: https://irenopaulino.github.io/GAME-SERVER/charlie-had-school/
Hash: build-commit.txt. O conteúdo Web é público, inclusive recursos exportados. O workflow preserva os outros diretórios do snapshot gh-pages, executa regressões e validação em Chromium desktop/mobile emulado antes de substituir o jogo. Não equivale a playtest físico. A validação é repetida após deploy. Se o build falhar, nenhum deploy ocorre. O histórico Git do snapshot pode crescer, mas não há diretórios de builds antigos ou artefatos adicionais. A retenção do pacote Pages é de um dia. Não alterar o pipeline de Ronin.
