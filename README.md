# Bixiguinha e Intestinildo

App educativo para crianças em acompanhamento de fisioterapia pélvica pediátrica
(uroterapia comportamental). Este repositório contém o primeiro minijogo do
"Mapa da Rotina": **Escuta o Sinal**.

## Stack e por quê

**Expo + React Native + TypeScript.** Um único código para Android e iOS, com
ciclo de prototipagem rápido (`expo start`, preview instantâneo via Expo Go ou
navegador) e boa qualidade de animação usando a API `Animated` nativa do
React Native — suficiente para o medidor, estrelas e transições deste jogo sem
precisar de dependências nativas adicionais (Reanimated, Skia etc.).
Personagens e o medidor são desenhados em SVG (`react-native-svg`), o que
mantém tudo leve, escalável e fácil de recolorir/ajustar.

Navegação entre telas usa `@react-navigation/native-stack`, já pensando na
futura tela-mundo "Mapa da Rotina" com vários minijogos.

## Como rodar

```bash
npm install
npm run web       # abre no navegador (mais rápido para testar)
# ou
npm start         # abre o Expo Dev Tools; escaneie o QR code com o app Expo Go
npm run android
npm run ios        # requer macOS
```

## Estrutura

```
App.tsx                          # NavigationContainer + RootNavigator
src/
  theme/colors.ts                # paleta de cores compartilhada
  navigation/RootNavigator.tsx   # rotas: MapaDaRotina -> EscutaOSinal
  screens/MapaDaRotinaScreen.tsx # placeholder da tela-mundo (1 nó de jogo)
  games/escuta-o-sinal/          # módulo do minijogo, isolado e reutilizável
    EscutaOSinalGame.tsx         # tela principal (único ponto de entrada)
    useEscutaOSinalGame.ts       # hook com toda a máquina de estados do jogo
    constants.ts                 # zonas do medidor, duração, mensagens, textos
    types.ts / utils.ts
    characters/                  # Bixiguinha e Intestinildo em SVG
    components/                  # Gauge, botões, estrelas, selo, telas de
                                  # introdução/feedback/resultado
```

O jogo é um módulo autocontido: `<EscutaOSinalGame onExit={...} />` não exige
nada do app ao redor além de um callback opcional para "voltar ao mapa". Isso
permite plugá-lo diretamente como um nó do futuro "Mapa da Rotina" sem
alterar nada internamente. Todo o estado (rodada atual, estrelas, histórico)
vive em memória via hook — não há persistência nem sincronização com a
terapeuta neste protótipo, como combinado.

## Mecânica implementada

- Sessão com 6 a 8 rodadas (sorteado a cada sessão), alternando aleatoriamente
  entre Bixiguinha e Intestinildo (sem repetir o mesmo 3x seguidas).
- Medidor vertical com 3 zonas fixas: cinza (calma, ainda não), verde (hora
  certa) e amarelo (não demora mais que isso). Ele enche ao longo de 10 a 15s
  e **nunca estoura** — para no topo da zona amarela e aguarda o toque.
- Toque no personagem certo dá 3 estrelas na zona verde, e 1-2 estrelas nas
  zonas cinza/amarela (mais próximo do verde = mais estrelas), sempre com
  mensagem carinhosa e sem qualquer estado de erro/fracasso.
- Toque no personagem errado apenas balança suavemente o personagem ativo
  como dica — não interrompe a rodada nem penaliza.
- Tela final com total de estrelas, selo/badge desbloqueado (título sempre
  positivo) e resumo visual das rodadas, seguido de "Jogar de novo".

Nenhuma tela ou estado do jogo mostra, sugere ou simula "acidente" — essa
regra foi verificada em todos os fluxos (zona cinza, zona amarela, tela
final).

## Testado

Fluxo completo (introdução → sessão de 6-8 rodadas → tela de resultados),
incluindo acerto na zona verde, toque muito cedo (zona cinza) e sessão até o
fim, verificado via `expo start --web` + Playwright headless, sem erros de
console. `npx tsc --noEmit` passa limpo.

## Próximos passos sugeridos (fora do escopo deste protótipo)

- Narração em áudio dos textos (stretch goal citado no briefing).
- Persistência de progresso e sincronização com a terapeuta.
- Construção da tela-mundo "Mapa da Rotina" com múltiplos minijogos.
