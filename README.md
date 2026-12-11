# Echoes of the Abyss — Crônicas de Nymora

Um **Metroidvania 2D de fantasia sombria** construído com React, TypeScript, HTML5 Canvas e áudio procedural via Web Audio API. Assuma o papel de **Nox**, um viajante silencioso guiado por uma lanterna antiga, e explore as profundezas interconectadas do reino subterrâneo de Nymora.

---

## Principais Recursos

### Mundo Interconectado e Não Linear
- **23 câmaras interconectadas** em exploração horizontal e vertical (subidas por torres, descidas em poços e atalhos entre regiões).
- **8 regiões distintas** com identidade visual e ambiental própria:
  - **Vale dos Esquecidos** & **Limiar / Catedral das Memórias**
  - **Floresta Corrompida** & **Floresta dos Ecos**
  - **Torre do Último Rei**
  - **Minas do Silêncio**
  - **Jardins dos Esporos**
  - **Cidade Afundada**
  - **Abismo Primordial**
- **Atalhos desbloqueáveis, salas secretas e backtracking**: paredes frágeis, alavancas persistentes e pontes espectrais que permitem revisitar áreas antigas com novas habilidades.

### Progressão por Habilidades (9 Poderes)
- **Salto Espectral**: segundo pulo em pleno ar.
- **Passo do Eco**: esquiva etérea que atravessa barreiras violetas do Abismo.
- **Salto Ascensional** (`W / ↑ + Espaço`): super salto vertical para escalar torres e copas gigantes.
- **Vínculo das Raízes**: ativa selos orgânicos e amplia impulsos em cogumelos.
- **Chama Reveladora** (`T`): revela plataformas espectrais e passagens ocultas.
- **Lâmina da Memória**, **Última Lembrança** (`H / Q`), **Lança Etérea** (`F / C`) e **Pulso do Abismo** (`R / V`), além de melhorias permanentes de vida máxima escondidas pelo mundo.

### Combate, Inimigos e Chefes
- Inimigos terrestres, aéreos, camuflados e guardiões de tesouros com IA própria, ataque direcional para baixo (pogo no ar em inimigos, cogumelos e cristais) e onda carregada.
- **9 encontros contra mini-chefes e chefes principais** com barras dedicadas, múltiplas fases e recompensas persistentes.

### Cenário Vivo, Cartografia e Sistema de Descanso
- Plataformas móveis, elevadores verticais, cogumelos trampolim, plantas reativas, jaulas e urnas destrutíveis, zonas de reflexo e poços ácidos/submersos.
- **Minimapa ao vivo no HUD** e **Pergaminho Cartográfico interativo** (`M`) com névoa de descoberta, marcador em tempo real de Nox, lanternas de descanso, portões selados e chefes ativos.
- **Lanternas de Descanso**: restauram vida e energia, gravam o progresso em múltiplos perfis locais (`localStorage`) e reaparecem inimigos comuns mantendo chefes derrotados, itens coletados, atalhos e habilidades desbloqueadas.

---

## Controles

| Ação | Teclas |
| :--- | :--- |
| Mover | `A` / `D` ou `Setas` |
| Pular / Salto Duplo | `Espaço` / `W` / `↑` |
| Salto Ascensional | Segurar `W / ↑` + `Espaço` |
| Atacar com Espada | `J` / `Z` / Clique |
| Ataque para Baixo (Pogo) | `S` + `J` no ar |
| Onda Carregada | Segurar `J` |
| Esquiva / Passo do Eco | `Shift` / `K` |
| Lança Etérea | `F` / `C` |
| Pulso do Abismo | `R` / `V` |
| Chama Reveladora | `T` |
| Curar (Última Lembrança) | `H` / `Q` |
| Interagir / Descansar | `E` / `Enter` |
| Inventário / Diário / Mapa | `Tab` / `L` / `M` |
| Pausa / Configurações | `Esc` |

---

## Como Executar Localmente

**Pré-requisitos:** Node.js 18+

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar o servidor de desenvolvimento
npm run dev

# 3. Verificar tipagem / lint e gerar build de produção
npm run lint
npm run build
```
