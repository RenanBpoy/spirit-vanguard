# Spirit Vanguard

Cópia da versão b10c0d2 publicada no Sites. Interface em português do Brasil. Jogo em tela vertical com controle por toque.

- Edite dist/index.html diretamente. Ele contém o código-fonte do jogo e a interface. O Three.js, os recursos visuais, as fontes e as licenças ficam em dist/.
- Execute na raiz com python -m http.server 8080 --bind 127.0.0.1 --directory dist e abra http://127.0.0.1:8080/ no navegador.
- Teste em formato de celular com WebGL e verifique o console.
- Com Node.js, valide a campanha com node tools/campaign.cjs e os modos com node tools/lanes.cjs. Para simular 120 partidas, use node tools/balance.cjs 1 370.
- O mapa tem 24 mundos, 120 fases e 11 modos. scripts87 associa as fases aos modos e eventos. objectiveTick e machineShot tratam das mecânicas. fieldFloor e mechanismHUD desenham o tabuleiro e a interface.
- O progresso do jogador fica em localStorage por origem. O navegador local não compartilha o progresso da página pública.
- Este pacote contém o código editável e as ferramentas, sem histórico Git, credenciais nem vínculo de implantação. Alterações locais não atualizam o site público.
