import { ClueDef, MissionState, QuestEntry, SavedProgress } from './types';

export const CLUES_CATALOG: Record<string, ClueDef> = {
  clue_awakening_signs: {
    id: 'clue_awakening_signs',
    title: 'Marcas de Botas nas Pedras',
    region: 'Câmara do Despertar',
    source: 'Inscrição na Pedra',
    text: 'Pegadas antigas seguem para leste rumo às escavações cristalinas. Alguém manteve lanternas acesas recentemente.',
  },
  clue_ruins_sealed_gate: {
    id: 'clue_ruins_sealed_gate',
    title: 'O Portão Antigo das Ruínas',
    region: 'Ruínas do Cartógrafo',
    source: 'Portão Antigo',
    text: 'O portão que leva à Ponte do Abismo está trancado por correntes rúnicas. O Mecanismo Antigo ao lado aguarda uma Runa das Raízes vinda das profundezas ao sul.',
  },
  clue_eren_creatures: {
    id: 'clue_eren_creatures',
    title: 'Relato de Eren sobre a Floresta',
    region: 'Ruínas do Cartógrafo',
    source: 'Eren, o Cartógrafo',
    text: 'As criaturas da Passagem dos Cristais desapareceram depois que uma névoa violeta tomou a Floresta Corrompida abaixo das escavações.',
  },
  clue_forest_cocoon_1: {
    id: 'clue_forest_cocoon_1',
    title: 'Casulo Vazio na Mata',
    region: 'Floresta Corrompida',
    source: 'Vestígio na Floresta',
    text: 'Fios de cristal roxo envolveram um pequeno inseto luminoso. Os rastros descem ainda mais fundo rumo à Gruta das Raízes Sombrias.',
  },
  clue_forest_cocoon_2: {
    id: 'clue_forest_cocoon_2',
    title: 'Diário Rasgado das Raízes',
    region: 'Floresta Corrompida',
    source: 'Anotação de Campo',
    text: '“O poço central não leva apenas às raízes... atrás da barreira violeta há um atalho que volta às ruínas superiores.”',
  },
  clue_root_cocoon_3: {
    id: 'clue_root_cocoon_3',
    title: 'Fonte da Drenagem',
    region: 'Gruta das Raízes Sombrias',
    source: 'Ninho Cristalino',
    text: 'As raízes canalizam a luz das criaturas aprisionadas para um Núcleo Corrompido no fundo da gruta.',
  },
  clue_forest_purified: {
    id: 'clue_forest_purified',
    title: 'Despertar das Raízes',
    region: 'Gruta das Raízes Sombrias',
    source: 'Runa das Raízes Antigas',
    text: 'Com o Núcleo purificado, a névoa da Floresta Corrompida se dissipou e as criaturas voltaram a voar. A Runa das Raízes pode ativar o Mecanismo Antigo nas Ruínas.',
  },
  clue_cathedral_entrance: {
    id: 'clue_cathedral_entrance',
    title: 'Limiar da Catedral das Memórias',
    region: 'Ponte Suspensa do Abismo',
    source: 'Observação da Travessia',
    text: 'Além dos abismos e das ilhas suspensas ergue-se a entrada da Catedral das Memórias, vigiada pelo antigo comandante.',
  },
  clue_cathedral_throne_seal: {
    id: 'clue_cathedral_throne_seal',
    title: 'O Enigma do Portão Antigo',
    region: 'Átrio da Catedral das Memórias',
    source: 'Pedestal do Portão Antigo',
    text: 'Para abrir o Portão Antigo do Salão do Trono, o pedestal exige o Selo do Sentinela Corrompido unido a pelo menos 2 Memórias Antigas de Nymora.',
  },
  clue_secret_passages: {
    id: 'clue_secret_passages',
    title: 'Fissuras nas Rochas',
    region: 'Passagem dos Cristais',
    source: 'Eco Subterrâneo',
    text: 'Algumas paredes cristalinas rachadas cedem sob golpes de espada, e barreiras abissais só se atravessam com o Passo do Eco.',
  },
  clue_royal_tower: {
    id: 'clue_royal_tower',
    title: 'Inscrição do Pináculo Real',
    region: 'Torre do Último Rei',
    source: 'Escadaria Real',
    text: 'Acima da Catedral ergue-se a Torre onde o Último Rei selou os ventos ascensionais e o atalho direto de volta ao Trono.',
  },
  clue_kael_forges: {
    id: 'clue_kael_forges',
    title: 'Pedido do Ferreiro Kael',
    region: 'Minas do Silêncio',
    source: 'Kael, Ferreiro das Profundezas',
    text: 'As máquinas escavadoras das Forjas Esquecidas perderam o controle ao despertar a Chama Reveladora nas galerias mais fundas.',
  },
  clue_vespera_bells: {
    id: 'clue_vespera_bells',
    title: 'Sinos da Cidade Afundada',
    region: 'Cidade Afundada',
    source: 'Vespera, Guardiã dos Sinos',
    text: 'No Santuário Submerso sob os aquedutos, o Carcereiro afogou o último sino de bronze que mantinha o Abismo adormecido.',
  },
  clue_three_sisters: {
    id: 'clue_three_sisters',
    title: 'Cântico das Três Irmãs das Profundezas',
    region: 'Cidade Afundada',
    source: 'Santuário das Três Marés',
    text: 'Além dos Aquedutos Submersos a leste repousam Nerissa, Meliora e Thalassa. Vencer sua sinfonia em quatro atos desperta a Bênção das Três Marés.',
  },
  clue_forgotten_leviathan: {
    id: 'clue_forgotten_leviathan',
    title: 'Ecos da Fossa do Leviatã',
    region: 'Cidade Afundada',
    source: 'Ponte Submersa',
    text: 'Nas águas mais fundas abaixo do Santuário Submerso, o Leviatã Esquecido patrulha as ruínas entre correntes abissais.',
  },
  clue_p1_tower_eren: {
    id: 'clue_p1_tower_eren',
    title: 'Inscrição Final de Eren na Cidadela',
    region: 'Torre do Cartógrafo',
    source: 'Monólito de Eren',
    text: '“Se esta luz roxa alcançou o topo da torre, então você derrotou o Colosso Esquecido. As câmaras superiores e subterrâneas de Nymora ainda guardam segredos profundos para explorar. — Eren”',
  },
};

export function evaluateQuests(p: SavedProgress): QuestEntry[] {
  const discovered = p.discoveredRooms ?? [];
  const traces = p.inspectedTraces ?? [];
  const lore = p.collectedLore ?? [];
  const clues = p.discoveredClues ?? [];
  const abilities = p.abilities ?? [];

  const visitedForest = discovered.includes('room_7') || discovered.includes('room_8');
  const visitedBridge = discovered.includes('room_3');
  const visitedCathedral = discovered.includes('room_5');
  const visitedThrone = discovered.includes('room_6');
  const foundSecret =
    discovered.includes('room_4') ||
    (p.brokenWalls?.length ?? 0) > 0 ||
    abilities.includes('passo_eco');

  // Fase 1 — O Cartógrafo Perdido (10 Missões)
  const p1M1Done = discovered.includes('p1_ruins');
  const p1M2Done = Boolean(p.talkedToTriss) && discovered.includes('p1_village');
  const p1M3Done = Boolean(p.talkedToKuro) && discovered.includes('p1_ancient_pass');
  const p1M4Done = Boolean(p.defeatedCrystalWatcher) && discovered.includes('p1_under_roots');
  const p1M5Done = discovered.includes('p1_library');
  const p1M6Done = discovered.includes('p1_memory_sanctuary');
  const p1M7Done = Boolean(p.defeatedMemoryHerald) && discovered.includes('p1_memory_lake');
  const p1M8Done = discovered.includes('p1_guardian_chamber');
  const p1M9Done = Boolean(p.defeatedRunicSentinel) && discovered.includes('p1_cartographer_tower');
  const p1M10Done = Boolean(p.defeatedPhase1RootGuardian) && clues.includes('clue_p1_tower_eren');

  const qMain1Done = discovered.includes('room_1') && p.talkedToEren;
  const qMain2Done = Boolean(p.ruinsGateOpen);
  const qMain3Done = Boolean(p.defeatedBoss) && visitedCathedral;
  const qMain4Done = Boolean(p.cathedralGateOpen) && Boolean(p.defeatedAbyssKing);

  const qSideCreaturesDone = Boolean(p.forestPurified && p.erenCreatureRewardClaimed);
  const qSideMemoriesDone = lore.length >= 4;
  const qSideSecretsDone = discovered.includes('room_4') && abilities.includes('passo_eco');

  const qTowerDone = abilities.includes('salto_ascensional') && Boolean(p.defeatedTowerSentinel);
  const qMinesDone = abilities.includes('lanterna_abismo') && Boolean(p.defeatedExcavatorColossus);
  const qSunkenDone = Boolean(p.defeatedSunkenWarden) && Boolean(p.vesperaQuestDone);
  const qSistersDone = Boolean(p.defeatedThreeSisters) && abilities.includes('bencao_tres_mares');
  const qLeviathanDone = Boolean(p.defeatedForgottenLeviathan);
  const qAbyssFinalDone = Boolean(p.defeatedAbyssVessel);

  const quests: QuestEntry[] = [
    {
      id: 'p1_m1_awakening',
      title: '1. O Despertar — Vale dos Esquecidos',
      kind: 'main',
      region: 'Vale dos Esquecidos',
      summary:
        'Nox desperta entre arcos góticos em ruínas portando apenas a lanterna violeta. Explore o vale e avance rumo às Ruínas Silenciosas.',
      hint: p1M1Done
        ? 'Você alcançou as Ruínas Silenciosas.'
        : 'Explore o Vale dos Esquecidos e siga para leste até as Ruínas Silenciosas.',
      completed: p1M1Done,
      unlocked: true,
      steps: [
        {
          id: 'p1_s1_clue',
          label: 'Investigar a Inscrição na Pedra e a galeria alta do vale',
          done: clues.includes('clue_awakening_signs') || lore.includes('lore_awakening') || p1M1Done,
          revealed: true,
        },
        {
          id: 'p1_s1_exit',
          label: 'Avançar para leste e adentrar as Ruínas Silenciosas',
          done: p1M1Done,
          revealed: true,
        },
      ],
    },
    {
      id: 'p1_m2_ruins',
      title: '2. Ecos das Ruínas — Ruínas Silenciosas',
      kind: 'main',
      region: 'Ruínas Silenciosas',
      summary:
        'Entre colunas submersas de luz e musgo brilhante, a bruxa Triss observa quem carrega a lanterna de Nymora enquanto Besouros do Breu e Corvos das Cinzas patrulham as pontes.',
      hint: p1M2Done
        ? 'Triss guiou Nox em direção ao Vilarejo Abandonado.'
        : p.talkedToTriss
        ? 'Explore as passagens inferiores ou siga a leste das Ruínas Silenciosas até o Vilarejo Abandonado.'
        : 'Encontre e converse com a bruxa Triss entre as pontes das Ruínas Silenciosas.',
      completed: p1M2Done,
      unlocked: discovered.includes('p1_ruins') || p1M2Done,
      steps: [
        {
          id: 'p1_s2_triss',
          label: 'Conversar com a bruxa Triss nas Ruínas Silenciosas',
          done: Boolean(p.talkedToTriss),
          revealed: true,
        },
        {
          id: 'p1_s2_village',
          label: 'Avançar a leste rumo ao Vilarejo Abandonado',
          done: discovered.includes('p1_village'),
          revealed: true,
        },
      ],
    },
    {
      id: 'p1_m3_village',
      title: '3. O Vilarejo Esquecido — Vilarejo Abandonado',
      kind: 'main',
      region: 'Vilarejo Abandonado',
      summary:
        'Na névoa esverdeada do vilarejo abandonado, Kuro oferece relíquias, melhorias de espada e segredos de viagem em troca de fragmentos.',
      hint: p1M3Done
        ? 'Você negociou com Kuro e seguiu para o Caminho Antigo.'
        : p.talkedToKuro
        ? 'Siga para leste do Vilarejo Abandonado rumo ao Caminho Antigo.'
        : 'Converse com o mercador Kuro na praça do Vilarejo Abandonado.',
      completed: p1M3Done,
      unlocked: discovered.includes('p1_village') || p1M3Done,
      steps: [
        {
          id: 'p1_s3_kuro',
          label: 'Conhecer o mercador Kuro no Vilarejo Abandonado',
          done: Boolean(p.talkedToKuro),
          revealed: true,
        },
        {
          id: 'p1_s3_pass',
          label: 'Seguir para leste rumo ao Caminho Antigo',
          done: discovered.includes('p1_ancient_pass'),
          revealed: true,
        },
      ],
    },
    {
      id: 'p1_m4_ancient_pass',
      title: '4. A Passagem Antiga — Caminho Antigo',
      kind: 'main',
      region: 'Caminho Antigo',
      summary:
        'Andaimes de mineração e cristais violeta guardam o Altar do Salto Espectral e o temível Aracnídeo de Cristal, guardião da descida às cavernas.',
      hint: p1M4Done
        ? 'O Aracnídeo de Cristal tombou e o poço para as Cavernas Subterrâneas foi atravessado.'
        : p.defeatedCrystalWatcher
        ? 'Desça pelo poço central do Caminho Antigo rumo às Cavernas Subterrâneas ou abra atalhos com suas habilidades.'
        : 'Desperte o Salto Espectral no altar elevado e derrote o mini-chefe Aracnídeo de Cristal.',
      completed: p1M4Done,
      unlocked: discovered.includes('p1_ancient_pass') || p1M4Done,
      steps: [
        {
          id: 'p1_s4_jump',
          label: 'Despertar o Salto Espectral (pulo duplo) nos andaimes do Caminho Antigo',
          done: abilities.includes('salto_espectral'),
          revealed: true,
        },
        {
          id: 'p1_s4_miniboss',
          label: 'Derrotar o mini-chefe Aracnídeo de Cristal no Caminho Antigo',
          done: Boolean(p.defeatedCrystalWatcher),
          revealed: true,
        },
        {
          id: 'p1_s4_descend',
          label: 'Descer até as Cavernas Subterrâneas (Sob as Raízes)',
          done: discovered.includes('p1_under_roots'),
          revealed: Boolean(p.defeatedCrystalWatcher) || discovered.includes('p1_under_roots'),
        },
      ],
    },
    {
      id: 'p1_m5_under_roots',
      title: '5. Sob as Raízes — Cavernas Subterrâneas',
      kind: 'main',
      region: 'Cavernas Subterrâneas',
      summary:
        'Raízes roxas monumentais, elevadores antigos e fungos elásticos conectam o subsolo à esquecida Biblioteca de Nymora.',
      hint: p1M5Done
        ? 'Você atravessou as Cavernas Subterrâneas e chegou à Biblioteca Esquecida.'
        : 'Use elevadores, cogumelos e o Salto Espectral para alcançar a Biblioteca Esquecida a leste.',
      completed: p1M5Done,
      unlocked: discovered.includes('p1_under_roots') || p1M5Done,
      steps: [
        {
          id: 'p1_s5_explore',
          label: 'Explorar os poços verticais e despertar a Lança Etérea',
          done: abilities.includes('lanca_abissal') || lore.includes('lore_p1_under_roots') || p1M5Done,
          revealed: true,
        },
        {
          id: 'p1_s5_library',
          label: 'Alcançar a Biblioteca Esquecida pelo túnel leste',
          done: p1M5Done,
          revealed: true,
        },
      ],
    },
    {
      id: 'p1_m6_library',
      title: '6. As Páginas Perdidas — Biblioteca Esquecida',
      kind: 'main',
      region: 'Biblioteca Esquecida',
      summary:
        'Sob a grande escadaria iluminada pela claraboia, Triss investiga os registros desaparecidos de Eren, o Cartógrafo.',
      hint: p1M6Done
        ? 'Você atravessou a Biblioteca Esquecida rumo ao Santuário das Memórias.'
        : 'Recupere as páginas perdidas na galeria superior e siga para leste até o Santuário das Memórias.',
      completed: p1M6Done,
      unlocked: discovered.includes('p1_library') || p1M6Done,
      steps: [
        {
          id: 'p1_s6_pages',
          label: 'Encontrar as páginas perdidas de Eren na Biblioteca Esquecida',
          done: lore.includes('lore_p1_library'),
          revealed: true,
        },
        {
          id: 'p1_s6_sanctuary',
          label: 'Avançar para leste até o Santuário das Memórias',
          done: p1M6Done,
          revealed: true,
        },
      ],
    },
    {
      id: 'p1_m7_sanctuary',
      title: '7. Fragmentos da Memória — Santuário das Memórias',
      kind: 'main',
      region: 'Santuário das Memórias',
      summary:
        'Sob o pavilhão de cristais ametista e luas gêmeas, o Espectro do Sino ecoa seu dobre sombrio para testar a luz da lanterna de Nox.',
      hint: p1M7Done
        ? 'O Espectro do Sino foi silenciado e o Lago das Memórias aguarda adiante.'
        : p.defeatedMemoryHerald
        ? 'Siga para leste do santuário rumo ao Lago das Memórias.'
        : 'Derrote o mini-chefe Espectro do Sino no Santuário das Memórias.',
      completed: p1M7Done,
      unlocked: discovered.includes('p1_memory_sanctuary') || p1M7Done,
      steps: [
        {
          id: 'p1_s7_miniboss',
          label: 'Derrotar o mini-chefe Espectro do Sino',
          done: Boolean(p.defeatedMemoryHerald),
          revealed: true,
        },
        {
          id: 'p1_s7_lake',
          label: 'Seguir para leste até o Lago das Memórias',
          done: discovered.includes('p1_memory_lake'),
          revealed: Boolean(p.defeatedMemoryHerald) || discovered.includes('p1_memory_lake'),
        },
      ],
    },
    {
      id: 'p1_m8_lake',
      title: '8. O Lago Silencioso — Lago das Memórias',
      kind: 'main',
      region: 'Lago das Memórias',
      summary:
        'Cachoeiras turquesa e pétalas lilases emolduram a ponte sobre o lago espelhado. Kuro aguarda na margem antes da câmara rúnica.',
      hint: p1M8Done
        ? 'Você cruzou o Lago das Memórias até a Câmara do Guardião.'
        : 'Atravesse as pontes do lago, prepare-se com Kuro e avance a leste até a Câmara do Guardião.',
      completed: p1M8Done,
      unlocked: discovered.includes('p1_memory_lake') || p1M8Done,
      steps: [
        {
          id: 'p1_s8_lore',
          label: 'Explorar o anel central do Lago das Memórias',
          done: lore.includes('lore_p1_lake') || p1M8Done,
          revealed: true,
        },
        {
          id: 'p1_s8_guardian',
          label: 'Entrar na Câmara do Guardião a leste',
          done: p1M8Done,
          revealed: true,
        },
      ],
    },
    {
      id: 'p1_m9_guardian_chamber',
      title: '9. O Guardião das Raízes — Câmara do Guardião',
      kind: 'main',
      region: 'Câmara do Guardião',
      summary:
        'Estátuas antigas e raízes inscritas com runas protegem o último selo antes da Torre do Cartógrafo.',
      hint: p1M9Done
        ? 'O Sentinela Rúnico foi derrotado e o caminho para a Torre do Cartógrafo está aberto.'
        : p.defeatedRunicSentinel
        ? 'Ative o interruptor rúnico a leste e entre na Torre do Cartógrafo.'
        : 'Derrote o mini-chefe Sentinela Rúnico das Raízes na Câmara do Guardião.',
      completed: p1M9Done,
      unlocked: discovered.includes('p1_guardian_chamber') || p1M9Done,
      steps: [
        {
          id: 'p1_s9_miniboss',
          label: 'Derrotar o mini-chefe Sentinela Rúnico das Raízes',
          done: Boolean(p.defeatedRunicSentinel),
          revealed: true,
        },
        {
          id: 'p1_s9_tower',
          label: 'Abrir o portal rúnico e subir à Torre do Cartógrafo',
          done: discovered.includes('p1_cartographer_tower'),
          revealed: Boolean(p.defeatedRunicSentinel) || discovered.includes('p1_cartographer_tower'),
        },
      ],
    },
    {
      id: 'p1_m10_tower',
      title: '10. Além da Torre — Torre do Cartógrafo',
      kind: 'main',
      region: 'Torre do Cartógrafo',
      summary:
        'Sob céus tempestuosos de magenta e violeta, o Colosso Esquecido protege o cume da Torre do Cartógrafo e a entrada para a Fase 2.',
      hint: p1M10Done
        ? 'O Colosso Esquecido tombou! A inscrição final de Eren revelou o caminho para a Fase 2 nos Jardins dos Esporos.'
        : 'Escale a Torre do Cartógrafo e derrote o chefe final Colosso Esquecido para libertar o caminho da Fase 2.',
      completed: p1M10Done,
      unlocked: discovered.includes('p1_cartographer_tower') || p1M10Done,
      steps: [
        {
          id: 'p1_s10_boss',
          label: 'Derrotar o chefe principal: Colosso Esquecido no topo da torre',
          done: Boolean(p.defeatedPhase1RootGuardian),
          revealed: true,
        },
        {
          id: 'p1_s10_phase2',
          label: 'Ler a inscrição final de Eren e atravessar para a Fase 2',
          done: Boolean(p.phase2Unlocked) && discovered.includes('room_18'),
          revealed: Boolean(p.defeatedPhase1RootGuardian),
        },
      ],
    },
    {
      id: 'main_awakening',
      title: 'I. O Despertar e o Cartógrafo',
      kind: 'main',
      region: 'Vale dos Esquecidos',
      summary:
        'Nox desperta sem lembranças nas cavernas inferiores. Encontre vestígios de sobreviventes e descubra quem ainda conhece os caminhos de Nymora.',
      hint: p.talkedToEren
        ? 'Eren marcou as câmaras principais no seu mapa e revelou segredos do Vale.'
        : 'Explore a Passagem dos Cristais a leste até encontrar as Ruínas do Cartógrafo.',
      completed: qMain1Done,
      unlocked: true,
      steps: [
        {
          id: 's_wake',
          label: 'Explorar a Câmara do Despertar e alcançar a Passagem dos Cristais',
          done: discovered.includes('room_1'),
          revealed: true,
        },
        {
          id: 's_eren',
          label: 'Encontrar Eren nas Ruínas do Cartógrafo e obter o Mapa do Vale',
          done: p.talkedToEren,
          revealed: discovered.includes('room_1') || p.talkedToEren,
        },
      ],
    },
    {
      id: 'main_mechanism',
      title: 'II. O Mecanismo Antigo das Ruínas',
      kind: 'main',
      region: 'Vale dos Esquecidos · Floresta Corrompida',
      summary:
        'O Portão Antigo das Ruínas bloqueia o avanço para o leste. Descubra como reativar o Mecanismo Antigo explorando os caminhos abaixo das escavações.',
      hint: p.ruinsGateOpen
        ? 'O Mecanismo Antigo foi reativado e o Portão das Ruínas está aberto.'
        : p.hasRootRune
        ? 'Você possui a Runa das Raízes Antigas! Retorne ao Mecanismo Antigo nas Ruínas do Cartógrafo.'
        : 'Investigue o poço central da Passagem dos Cristais para alcançar a Floresta Corrompida.',
      completed: qMain2Done,
      unlocked: p.talkedToEren || clues.includes('clue_ruins_sealed_gate') || visitedForest,
      steps: [
        {
          id: 's_inspect_gate',
          label: 'Investigar o Portão Antigo e o Mecanismo nas Ruínas do Cartógrafo',
          done: clues.includes('clue_ruins_sealed_gate') || Boolean(p.ruinsGateOpen),
          revealed: true,
        },
        {
          id: 's_double_jump',
          label: 'Despertar o Salto Espectral nos níveis altos da Passagem dos Cristais',
          done: abilities.includes('salto_espectral'),
          revealed: discovered.includes('room_1'),
        },
        {
          id: 's_root_rune',
          label: 'Explorar a Floresta Corrompida ao sul e recuperar a Runa das Raízes Antigas',
          done: Boolean(p.hasRootRune || p.ruinsGateOpen),
          revealed:
            p.talkedToEren || clues.includes('clue_ruins_sealed_gate') || visitedForest,
        },
        {
          id: 's_open_ruins',
          label: 'Ativar o Mecanismo Antigo nas Ruínas do Cartógrafo',
          done: Boolean(p.ruinsGateOpen),
          revealed: Boolean(p.hasRootRune || p.ruinsGateOpen),
        },
      ],
    },
    {
      id: 'main_cathedral',
      title: 'III. A Entrada da Catedral das Memórias',
      kind: 'main',
      region: 'Ponte do Abismo · Limiar da Catedral',
      summary:
        'Com o caminho aberto para o leste, atravesse a Ponte Suspensa do Abismo, descubra a entrada da Catedral e enfrente seu guardião corrompido.',
      hint: p.defeatedBoss
        ? 'O Sentinela Corrompido tombou e entregou o Selo do Sentinela.'
        : visitedBridge
        ? 'A Catedral das Memórias aguarda além do abismo a leste. Busque também o Passo do Eco nas ilhas elevadas.'
        : 'Atravesse o Portão das Ruínas recém-aberto para alcançar a Ponte Suspensa do Abismo.',
      completed: qMain3Done,
      unlocked: Boolean(p.ruinsGateOpen || visitedBridge || visitedCathedral),
      steps: [
        {
          id: 's_bridge',
          label: 'Descobrir a entrada da Catedral além da Ponte Suspensa do Abismo',
          done: visitedCathedral,
          revealed: true,
        },
        {
          id: 's_sentinel',
          label: 'Enfrentar e derrotar o Sentinela Corrompido no Átrio da Catedral',
          done: Boolean(p.defeatedBoss),
          revealed: visitedCathedral || Boolean(p.defeatedBoss),
        },
      ],
    },
    {
      id: 'main_ancient_gate',
      title: 'IV. O Portão Antigo e o Rei do Abismo',
      kind: 'main',
      region: 'Catedral das Memórias',
      summary:
        'Mesmo sem seu guardião, o monumental Portão Antigo do Salão do Trono permanece selado por runas antigas. Decifre o pedestal e enfrente a origem da corrupção.',
      hint: p.defeatedAbyssKing
        ? 'O Rei do Abismo tombou e o destino dos cristais de Nymora foi selado no Trono.'
        : p.cathedralGateOpen
        ? 'O Portão Antigo está aberto. Entre no Salão do Trono quando estiver pronto.'
        : 'Inspecione o Pedestal do Portão Antigo no Átrio da Catedral para descobrir o que falta para abri-lo.',
      completed: qMain4Done,
      unlocked: visitedCathedral || Boolean(p.defeatedBoss) || visitedThrone,
      steps: [
        {
          id: 's_gate_clue',
          label: 'Descobrir como abrir o Portão Antigo do Salão do Trono',
          done: clues.includes('clue_cathedral_throne_seal') || Boolean(p.cathedralGateOpen),
          revealed: true,
        },
        {
          id: 's_unseal_throne',
          label: 'Unir o Selo do Sentinela e 2 Memórias Antigas no Pedestal do Portão',
          done: Boolean(p.cathedralGateOpen),
          revealed: clues.includes('clue_cathedral_throne_seal') || Boolean(p.cathedralGateOpen),
        },
        {
          id: 's_king',
          label: 'Confrontar o Rei do Abismo no Salão do Trono',
          done: Boolean(p.defeatedAbyssKing),
          revealed: Boolean(p.cathedralGateOpen) || visitedThrone,
        },
      ],
    },
    {
      id: 'side_creatures',
      title: 'O Desaparecimento das Criaturas',
      kind: 'side',
      region: 'Floresta Corrompida · Gruta das Raízes',
      summary:
        'As criaturas luminosas desapareceram das cavernas superiores. Eren suspeita que algo na Floresta Corrompida esteja drenando sua essência.',
      hint: qSideCreaturesDone
        ? 'Você libertou as criaturas da Gruta das Raízes e avisou Eren.'
        : p.forestPurified
        ? 'A floresta foi purificada! Volte às Ruínas do Cartógrafo para avisar Eren e receber sua recompensa.'
        : 'Investigue casulos e rastros estranhos pela Floresta Corrompida e desça até a Gruta das Raízes Sombrias.',
      completed: qSideCreaturesDone,
      unlocked: p.talkedToEren || visitedForest || traces.length > 0,
      steps: [
        {
          id: 'sc_explore',
          label: 'Explorar a Floresta Corrompida ao sul da Passagem dos Cristais',
          done: discovered.includes('room_7'),
          revealed: true,
        },
        {
          id: 'sc_traces',
          label: `Investigar vestígios das criaturas desaparecidas (${Math.min(3, traces.length)}/3)`,
          done: traces.length >= 2,
          revealed: discovered.includes('room_7') || traces.length > 0,
        },
        {
          id: 'sc_purify',
          label: 'Purificar o Núcleo Corrompido na Gruta das Raízes Sombrias',
          done: Boolean(p.forestPurified),
          revealed: discovered.includes('room_8') || traces.length > 0 || Boolean(p.forestPurified),
        },
        {
          id: 'sc_report',
          label: 'Retornar a Eren nas Ruínas do Cartógrafo para relatar a descoberta',
          done: Boolean(p.erenCreatureRewardClaimed),
          revealed: Boolean(p.forestPurified),
        },
      ],
    },
    {
      id: 'side_secrets',
      title: 'Caminhos Secretos de Nymora',
      kind: 'side',
      region: 'Múltiplas Regiões',
      summary:
        'Paredes rachadas, barreiras de energia violeta e passagens ocultas escondem atalhos antigos e relíquias que só habilidades especiais conseguem alcançar.',
      hint: qSideSecretsDone
        ? 'Você dominou o Passo do Eco e revelou a Câmara Secreta das Memórias.'
        : 'Observe rachaduras em paredes de cristal (golpeie com a espada) e barreiras abissais (atravesse após obter o Passo do Eco).',
      completed: qSideSecretsDone,
      unlocked: foundSecret || discovered.includes('room_1'),
      steps: [
        {
          id: 'ss_wall',
          label: 'Encontrar uma passagem secreta quebrando rochas cristalinas rachadas',
          done: (p.brokenWalls?.length ?? 0) > 0 || discovered.includes('room_4'),
          revealed: true,
        },
        {
          id: 'ss_dash',
          label: 'Desbloquear o Passo do Eco para atravessar barreiras violetas do Abismo',
          done: abilities.includes('passo_eco'),
          revealed: discovered.includes('room_3') || abilities.includes('passo_eco'),
        },
      ],
    },
    {
      id: 'side_memories',
      title: 'Fragmentos de Memória',
      kind: 'side',
      region: 'Reino de Nymora',
      summary:
        'As lembranças do reino foram espalhadas por altares, baús trancados e lugares altos antes inacessíveis. Retornar a áreas antigas revela memórias perdidas.',
      hint: qSideMemoriesDone
        ? 'Várias crônicas antigas de Nymora foram recuperadas.'
        : `Memórias antigas coletadas: ${lore.length}/4. Algumas exigem Salto Espectral ou retorno a câmaras anteriores.`,
      completed: qSideMemoriesDone,
      unlocked: lore.length > 0 || discovered.includes('room_1'),
      steps: [
        {
          id: 'sm_lore',
          label: `Recuperar crônicas de memória em diferentes regiões (${lore.length}/4 mín.)`,
          done: lore.length >= 4,
          revealed: true,
        },
      ],
    },
    {
      id: 'main_royal_tower',
      title: 'V. A Torre do Último Rei',
      kind: 'side',
      region: 'Torre do Último Rei',
      summary:
        'Acima do Átrio da Catedral ergue-se uma torre esquecida com elevadores antigos, autômatos reais e o segredo do Salto Ascensional.',
      hint: qTowerDone
        ? 'O Sentinela da Torre foi derrotado e o Salto Ascensional pertence a Nox.'
        : 'Suba pelo poço no teto do Átrio da Catedral para alcançar a Escadaria Real e o Pináculo.',
      completed: qTowerDone,
      unlocked: visitedCathedral || discovered.includes('room_15') || discovered.includes('room_16'),
      steps: [
        {
          id: 'rt_climb',
          label: 'Escalar a Escadaria Real da Torre até o Pináculo do Rei Esquecido',
          done: discovered.includes('room_16'),
          revealed: true,
        },
        {
          id: 'rt_sentinel',
          label: 'Derrotar o Sentinela do Pináculo e despertar o Salto Ascensional',
          done: qTowerDone,
          revealed: discovered.includes('room_15') || discovered.includes('room_16'),
        },
      ],
    },
    {
      id: 'main_silence_mines',
      title: 'VIII. As Minas do Silêncio e Kael',
      kind: 'main',
      region: 'Minas do Silêncio',
      summary:
        'Sob a Gruta das Raízes Sombrias estendem-se galerias de mineração abandonadas onde Kael aguarda quem possa deter o Colosso Escavador e despertar a Chama Reveladora.',
      hint: qMinesDone
        ? 'A Chama Reveladora brilha na lanterna de Nox, pronta para revelar caminhos ocultos pelo mundo.'
        : 'Atravesse o túnel leste da Gruta das Raízes Sombrias até o Poço das Minas e desça às Forjas Esquecidas.',
      completed: qMinesDone,
      unlocked: discovered.includes('room_8') || discovered.includes('room_17') || discovered.includes('room_20'),
      steps: [
        {
          id: 'sm_shaft',
          label: 'Alcançar o Poço das Minas do Silêncio e descer às Forjas Esquecidas',
          done: discovered.includes('room_20'),
          revealed: true,
        },
        {
          id: 'sm_kael',
          label: 'Conversar com Kael, Ferreiro das Profundezas',
          done: Boolean(p.talkedToKael),
          revealed: discovered.includes('room_20') || Boolean(p.talkedToKael),
        },
        {
          id: 'sm_lantern',
          label: 'Derrotar o Colosso Escavador e conquistar a Chama Reveladora',
          done: qMinesDone,
          revealed: discovered.includes('room_20'),
        },
      ],
    },
    {
      id: 'main_sunken_city',
      title: 'IX. A Cidade Afundada e Vespera',
      kind: 'main',
      region: 'Cidade Afundada',
      summary:
        'Nas galerias alagadas ligadas ao Abismo jazem aquedutos inundados onde Vespera guarda a memória do Sino Submerso.',
      hint: qSunkenDone
        ? 'O Sino Submerso voltou a soar e Vespera abriu caminho rumo ao Abismo.'
        : 'Converse com Vespera nos Aquedutos Submersos e enfrente o Carcereiro no Santuário Submerso.',
      completed: qSunkenDone,
      unlocked:
        discovered.includes('room_19') ||
        discovered.includes('room_21') ||
        discovered.includes('room_22'),
      steps: [
        {
          id: 'sc_aqueduct',
          label: 'Chegar aos Aquedutos Submersos e conversar com Vespera',
          done: discovered.includes('room_19') && Boolean(p.talkedToVespera),
          revealed: true,
        },
        {
          id: 'sc_warden',
          label: 'Derrotar o Carcereiro Submerso e tocar o Sino do Santuário',
          done: Boolean(p.defeatedSunkenWarden) && Boolean(p.vesperaQuestDone),
          revealed: discovered.includes('room_19') || discovered.includes('room_22'),
        },
      ],
    },
    {
      id: 'side_three_sisters',
      title: 'As Três Irmãs das Profundezas',
      kind: 'side',
      region: 'Cidade Afundada · Santuário das Marés',
      summary:
        'A leste dos Aquedutos Submersos, três guardiãs marinhas — Nerissa, Meliora e Thalassa — protegem o antigo poder da Bênção das Três Marés em combate subaquático.',
      hint: qSistersDone
        ? 'As Três Irmãs reconheceram Nox e concederam a Bênção das Três Marés (+30% Dano e +1 Vida).'
        : 'Nade rumo ao leste dos Aquedutos Submersos e sobreviva aos quatro atos contra Nerissa, Meliora e Thalassa.',
      completed: qSistersDone,
      unlocked: discovered.includes('room_19') || discovered.includes('room_23') || Boolean(p.defeatedThreeSisters),
      steps: [
        {
          id: 'ss_find_sanctuary',
          label: 'Alcançar o Santuário das Três Irmãs a leste dos Aquedutos Submersos',
          done: discovered.includes('room_23') || Boolean(p.defeatedThreeSisters),
          revealed: true,
        },
        {
          id: 'ss_defeat_sisters',
          label: 'Vencer Nerissa, Meliora e Thalassa e conquistar a Bênção das Três Marés',
          done: qSistersDone,
          revealed: discovered.includes('room_23') || Boolean(p.defeatedThreeSisters),
        },
      ],
    },
    {
      id: 'side_forgotten_leviathan',
      title: 'O Leviatã Esquecido',
      kind: 'side',
      region: 'Cidade Afundada · Fossa Abissal',
      summary:
        'Nas águas escuras além do Santuário Submerso, uma criatura ancestral desliza entre ossadas gigantes e correntes marinhas.',
      hint: qLeviathanDone
        ? 'O Leviatã Esquecido foi subjugado nas profundezas da Cidade Afundada.'
        : 'Mergulhe na Fossa do Leviatã a leste do Santuário Submerso (ou abaixo do Santuário das Três Irmãs).',
      completed: qLeviathanDone,
      unlocked:
        discovered.includes('room_22') ||
        discovered.includes('room_23') ||
        discovered.includes('room_24') ||
        Boolean(p.defeatedForgottenLeviathan),
      steps: [
        {
          id: 'sl_find_trench',
          label: 'Encontrar a Fossa do Leviatã nas galerias profundas submersas',
          done: discovered.includes('room_24') || qLeviathanDone,
          revealed: true,
        },
        {
          id: 'sl_defeat_leviathan',
          label: 'Derrotar O Leviatã Esquecido em combate subaquático',
          done: qLeviathanDone,
          revealed: discovered.includes('room_24') || qLeviathanDone,
        },
      ],
    },
    {
      id: 'main_deep_abyss',
      title: 'X. O Coração do Abismo',
      kind: 'main',
      region: 'Abismo',
      summary:
        'No estrato mais profundo abaixo das Minas e da Cidade Afundada repousa a Fenda do Abismo. Apenas a Chama Reveladora torna visíveis as pontes até o Receptáculo do Vazio.',
      hint: qAbyssFinalDone
        ? 'O Receptáculo do Vazio foi silenciado e toda a memória profunda de Nymora foi revelada.'
        : abilities.includes('lanterna_abismo')
        ? 'Com a Chama Reveladora ativa ([T]), atravesse as pontes espectrais da Fenda do Abismo.'
        : 'Conquiste primeiro a Chama Reveladora nas Forjas Esquecidas antes de cruzar a Fenda do Abismo.',
      completed: qAbyssFinalDone,
      unlocked:
        discovered.includes('room_20') ||
        discovered.includes('room_22') ||
        discovered.includes('room_21') ||
        abilities.includes('lanterna_abismo'),
      steps: [
        {
          id: 'ab_lantern',
          label: 'Obter a Chama Reveladora para iluminar pontes invisíveis',
          done: abilities.includes('lanterna_abismo'),
          revealed: true,
        },
        {
          id: 'ab_rift',
          label: 'Descer até a Fenda do Abismo abaixo das Minas ou da Cidade Afundada',
          done: discovered.includes('room_21'),
          revealed: discovered.includes('room_20') || discovered.includes('room_22') || discovered.includes('room_21'),
        },
        {
          id: 'ab_vessel',
          label: 'Derrotar O Receptáculo do Vazio na Fenda do Abismo',
          done: qAbyssFinalDone,
          revealed: discovered.includes('room_21') || qAbyssFinalDone,
        },
      ],
    },
  ];

  return quests;
}

export function deriveActiveMission(p: SavedProgress): MissionState {
  const quests = evaluateQuests(p);
  const pinned = p.activeQuestId
    ? quests.find((q) => q.id === p.activeQuestId && q.unlocked && !q.completed)
    : undefined;
  const target =
    pinned ??
    quests.find((q) => q.kind === 'main' && q.unlocked && !q.completed) ??
    quests.find((q) => q.unlocked && !q.completed) ??
    quests[quests.length - 1];

  const nextStep = target.steps.find((s) => s.revealed && !s.done);
  return {
    title: target.title,
    objective: nextStep ? nextStep.label : target.hint,
    completed: target.completed,
  };
}
