# Pictô

Jogo de adivinhação em português brasileiro para 2 a 6 pessoas. Cada rodada tem uma palavra e até cinco símbolos. O projeto usa HTML, CSS e JavaScript, sem etapa de compilação.

## Publicar no GitHub Pages

1. Extraia o ZIP. Envie os arquivos extraídos para a raiz do seu repositório. Confira se o arquivo `index.html` aparece diretamente na raiz, ao lado de `palavras.json`.
2. Em **Settings → Pages → Build and deployment**, escolha **Deploy from a branch**, a branch que recebeu os arquivos (geralmente **main**) e a pasta **/(root)**. Clique em **Save**.
3. Acesse o [Pictô no GitHub Pages](https://opaulofelipe.github.io/imaginando/).
4. Escolha **No mesmo aparelho** para jogar imediatamente. Para jogar com aparelhos diferentes, faça a configuração abaixo.

O site lê o JSON por HTTP. Para testar a pasta antes da publicação, abra um terminal nela, execute `python3 -m http.server 8000 --bind 127.0.0.1` e acesse [localhost](http://127.0.0.1:8000/). Para jogar sem servidor, use o HTML avulso que acompanha a entrega. Ele já inclui uma cópia do banco.

## Ativar as salas online uma vez

O arquivo `firebase-config.js` contém a configuração Web do projeto **cinemabattle-6ecc7**, a mesma usada pelo Giro. O Pictô grava as salas em `picto/CODIGO`, no Realtime Database. O modo local funciona sem baixar o SDK do Firebase.

1. Confira se **Anônimo** está ativo nos [métodos de login do Firebase](https://console.firebase.google.com/project/cinemabattle-6ecc7/authentication/providers).
2. Abra [Realtime Database → Regras](https://console.firebase.google.com/project/cinemabattle-6ecc7/database/cinemabattle-6ecc7-default-rtdb/rules). Confirme a instância **cinemabattle-6ecc7-default-rtdb**. Copie o conteúdo completo e guarde uma cópia de segurança.
3. Abra **Ativar-Picto.html** no navegador, diretamente da pasta extraída ou no endereço do jogo seguido de `/Ativar-Picto.html`. Cole as regras atuais e clique em **Adicionar regras do Pictô**. A ferramenta faz a combinação no navegador e confere se o restante das regras foi preservado.
4. Confira o resultado, clique em **Copiar resultado completo** e cole no editor do Realtime Database. Se as regras tiverem sido alteradas nesse intervalo, combine de novo com a versão mais recente. Clique em **Publicar**.
5. Crie a sala em um aparelho e toque em **Convidar**. Abra o link em outro aparelho ou em uma janela anônima para testar. Duas abas comuns do mesmo navegador podem usar a mesma identidade.

**Importante** — O arquivo `picto.rules.json` contém somente o bloco deste jogo. Colá-lo sozinho sobre as regras atuais removeria os blocos dos outros jogos. Se a ferramenta apontar uma permissão genérica na raiz, revise essa permissão antes de publicar. Regras de acesso concedidas na raiz também valem para os caminhos abaixo dela.

O ZIP pode ser enviado por inteiro após a extração. Os arquivos de instruções e de configuração de regras são opcionais para executar o site. A ferramenta de configuração não precisa de credenciais e não altera o Firebase sozinha.

## Jogar

**3 minutos para escolher as dicas e 1 minuto por palpite.** O primeiro relógio (3 minutos) começa ao abrir a rodada, para quem dá as dicas escolher os símbolos. Depois de enviar as dicas, o relógio fica pausado em 01:00 até quem vai responder tocar em **Começar** — aí os símbolos aparecem e cada jogador tem 1 minuto na sua vez para chutar ou passar. Se o minuto acabar sem resposta, a vez passa para o próximo jogador com um novo minuto completo. Trocar de palavra, abrir o placar, sair da aba ou recarregar a partida não reinicia a contagem em andamento.

Nos últimos 30 segundos da escolha (e nos últimos 15 segundos de cada palpite), o relógio muda de cor. Se o tempo de escolher as dicas ou o tempo do último palpite chegar a zero, o jogo encerra a rodada sem pontos e mostra a resposta se o aparelho que sorteou a palavra estiver disponível.

- Escolha o número de voltas (1 a 4) e de palpites por pessoa em cada rodada (1 a 3). O padrão é duas voltas e três palpites. Cada participante dá dicas uma vez por volta.
- Escolha as categorias do sorteio. Desative **Mostrar categoria da palavra** para aumentar a dificuldade.
- Quem dá as dicas toca em **Ver minha palavra**. Pode trocar a palavra uma vez antes de enviar os símbolos. A troca limpa as dicas selecionadas.
- Use as 8 abas de categorias (**Seres, temas e atividades**, **Qualidades e conceitos**, **Corpo e sentidos**, **Clima, elementos e materiais**, **Relações e números**, **Linhas e formas**, **Tamanho, posição e ação** e **Cores**). A grade rola verticalmente e se adapta à largura da tela. Combine até cinco símbolos, inclusive da mesma aba. Para retirar uma dica, toque nela novamente.
- Os palpites começam pela pessoa seguinte a quem deu as dicas. Cada participante pode chutar ou passar. Se todos errarem e ainda houver tentativas, a ordem recomeça. A rodada também termina no primeiro acerto ou quando se esgotam os palpites.
- Quem acerta ganha 2 pontos e quem deu as dicas ganha 1. Se ninguém acertar, ninguém pontua. No fim, vence a maior pontuação. Em caso de empate, os líderes dividem a vitória.

## Retomar e encerrar

O navegador guarda o progresso local. Após uma atualização da página, use **Retomar partida local** ou **Voltar à sala**. Em salas online, mantenha o mesmo aparelho, navegador e perfil. A palavra fica no aparelho de quem dá as dicas até a revelação. Esse aparelho verifica os palpites automaticamente e precisa permanecer conectado, com a página aberta. Se ele perder os dados locais, o anfitrião pode **Pular rodada**. O anfitrião deve permanecer conectado para confirmar o fim da rodada. Para usar os 247 símbolos online, atualize o bloco de regras do Pictô com Ativar-Picto.html (limite de ID 246). Todos devem recarregar o site para usar a mesma versão. Rodadas online abertas pela versão antiga recebem o cronômetro a partir da rodada seguinte, quando o anfitrião já estiver usando a versão atualizada.

O anfitrião inicia a partida, avança as rodadas e oferece a revanche. Use **Sair** e confirme o encerramento para apagar a sala. Fechar a aba mantém a sala disponível para retorno. O jogo foi pensado para grupos de confiança. Usuários autenticados com o código conseguem ler a sala, e a arbitragem ocorre nos navegadores. Use apelidos e compartilhe o código apenas com os convidados.

## Editar o banco

O arquivo `palavras.json` tem oito categorias de 80 entradas. Edite os itens dentro das categorias existentes. Cada item usa o campo obrigatório `palavra` e uma lista opcional `aceita`. Exemplo de item válido em JSON

```json
{"palavra": "Cachorro", "aceita": ["Cão", "Cadela"]}
```

A verificação ignora acentos, maiúsculas, pontuação, espaços e artigos definidos iniciais em português e inglês. Outras formas devem ser incluídas em `aceita`. Mantenha ao menos duas palavras por categoria para permitir a troca. Na configuração atual, 80 entradas por categoria bastam para todas as rodadas, mesmo usando apenas uma categoria. O jogo evita repetir respostas reveladas durante a mesma partida.

Os 247 símbolos ficam em `jogo.js`. Os desenhos do logotipo e das cartas estão em `marca.svg` e `cartas.svg`. A fonte DM Sans acompanha o projeto com a licença em `OFL.txt`.

## Referências técnicas

- [Publicação por branch no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Autenticação anônima](https://firebase.google.com/docs/auth/web/anonymous-auth)
- [Regras do Realtime Database](https://firebase.google.com/docs/database/security/core-syntax)
- [Leitura, escrita e transações](https://firebase.google.com/docs/database/web/read-and-write)
