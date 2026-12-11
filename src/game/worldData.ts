import {
  AbilityInfo,
  AchievementDef,
  BladeColorId,
  EcoArcanoDef,
  EcoArcanoId,
  EcoSynergyDef,
  GameOptions,
  LoreMemory,
  RoomData,
  SavedProgress,
  SwordColorDef,
} from './types';
import { CREATE_DEFAULT_OPTIONS } from './controls';
import backdropAbyssThrone from '../assets/images/backdrop_abyss_throne_1796832940703.jpg';

export const DEFAULT_OPTIONS: GameOptions = CREATE_DEFAULT_OPTIONS();

export const ACHIEVEMENTS_CATALOG: AchievementDef[] = [
  {
    id: 'ach_awakening',
    title: 'Luz nas Profundezas',
    description: 'Desperte na Câmara do Despertar e empunhe sua lanterna no Vale dos Esquecidos.',
    hint: 'Inicie a jornada em Nymora.',
  },
  {
    id: 'ach_cartographer',
    title: 'O Cartógrafo Perdido',
    description: 'Encontre Eren nas ruínas e receba o mapa do Vale dos Esquecidos.',
    hint: 'Converse com Eren nas Ruínas do Cartógrafo.',
  },
  {
    id: 'ach_spectral_leap',
    title: 'Asas de Lilás',
    description: 'Absorva o Altar do Salto Espectral e alcance as alturas das cavernas.',
    hint: 'Explore os níveis superiores da Passagem dos Cristais.',
  },
  {
    id: 'ach_secret_vault',
    title: 'Segredo do Guardião',
    description: 'Quebre a parede cristalina oculta e descubra o fragmento do Antigo Guardião.',
    hint: 'Investigue sob o terraço direito da Passagem dos Cristais.',
  },
  {
    id: 'ach_forest_purified',
    title: 'Raízes Libertas',
    description: 'Purifique o Núcleo da Corrupção e liberte as criaturas da Floresta Corrompida.',
    hint: 'Desça além da Passagem dos Cristais e investigue o sumiço das criaturas.',
  },
  {
    id: 'ach_echo_dash',
    title: 'Travessia Etérea',
    description: 'Desbloqueie o Passo do Eco para atravessar barreiras do Abismo.',
    hint: 'Alcance a ilha flutuante elevada na Ponte Suspensa ou negocie com Eren.',
  },
  {
    id: 'ach_cathedral_seal',
    title: 'Selo da Catedral',
    description: 'Derrote o Sentinela Corrompido no Átrio da Catedral das Memórias.',
    hint: 'Enfrente o mini-chefe guardião da Catedral além da Ponte Suspensa.',
  },
  {
    id: 'ach_abyss_king',
    title: 'Soberano das Sombras',
    description: 'Derrote o Rei do Abismo no Salão do Trono e decida o destino de Nymora.',
    hint: 'Desvende o Portão Antigo da Catedral após derrotar o Sentinela Corrompido.',
  },
  {
    id: 'ach_tower_ascend',
    title: 'Coroa das Alturas',
    description: 'Escale a Torre do Último Rei e desperte o Salto Ascensional.',
    hint: 'Suba pelo campanário acima do Átrio da Catedral.',
  },
  {
    id: 'ach_silence_mines',
    title: 'Chama nas Trevas',
    description: 'Conquiste a Chama Reveladora nas Minas do Silêncio e encontre Kael.',
    hint: 'Quebre o piso fissurado na Passagem dos Cristais para descer às minas.',
  },
  {
    id: 'ach_sunken_city',
    title: 'Sinos Submersos',
    description: 'Derrote o Carcereiro Submerso na Cidade Afundada e ajude Vespera.',
    hint: 'Desça pelos aquedutos ligados ao Abismo na Cidade Afundada.',
  },
  {
    id: 'ach_abyss_vessel',
    title: 'Coração do Abismo',
    description: 'Desvende as pontes espectrais do Abismo e derrote o Vazio Primordial.',
    hint: 'Desça às profundezas máximas abaixo das Minas e da Cidade Afundada.',
  },
  {
    id: 'ach_three_sisters',
    title: 'Sinfonia das Três Marés',
    description: 'Derrote Nerissa, Meliora e Thalassa em combate subaquático e conquiste a Bênção das Três Marés.',
    hint: 'Explore a passagem leste dos Aquedutos Submersos na Cidade Afundada.',
  },
  {
    id: 'ach_forgotten_leviathan',
    title: 'Domador do Leviatã',
    description: 'Enfrente e derrote O Leviatã Esquecido na Fossa Abissal.',
    hint: 'Aventure-se pela Fossa do Leviatã além do Santuário Submerso.',
  },
  {
    id: 'ach_abyssal_depths',
    title: 'Mestre das Águas Profundas',
    description: 'Explore todas as câmaras submersas da Cidade Afundada e suas correntes ocultas.',
    hint: 'Visite os Aquedutos, o Santuário Submerso, o Santuário das Três Irmãs e a Fossa do Leviatã.',
  },
  {
    id: 'ach_p1_crystal_watcher',
    title: 'Teia de Cristais',
    description: 'Derrote o Aracnídeo de Cristal no Caminho Antigo e rompa o primeiro selo da Fase 1.',
    hint: 'Enfrente o mini-chefe na Missão 4 (A Passagem Antiga).',
  },
  {
    id: 'ach_p1_memory_herald',
    title: 'Silenciar o Sino',
    description: 'Vença o Espectro do Sino no Santuário das Memórias.',
    hint: 'Enfrente o mini-chefe na Missão 7 (Fragmentos da Memória).',
  },
  {
    id: 'ach_p1_runic_sentinel',
    title: 'Sentinela das Runas',
    description: 'Derrote a Sentinela Rúnica na Câmara do Guardião.',
    hint: 'Enfrente o mini-chefe na Missão 9 (O Guardião das Raízes).',
  },
  {
    id: 'ach_p1_root_guardian',
    title: 'Queda do Colosso Esquecido',
    description: 'Vença o Colosso Esquecido no alto da Torre do Cartógrafo e conclua a primeira era de Nymora.',
    hint: 'Conclua a Missão 10 na Torre do Cartógrafo.',
  },
];

export const PROLOGUE_LINES: string[] = [
  'Existiu um reino que tinha medo de ser esquecido.',
  'Seus habitantes guardavam cada lembrança como se fosse um tesouro.',
  'Mas até as lembranças mais preciosas podem se transformar em prisões.',
  'E quando todos esqueceram o próprio passado...',
  'Algo nasceu nas profundezas.',
];

export const ABILITIES_CATALOG: Record<string, AbilityInfo> = {
  salto_espectral: {
    id: 'salto_espectral',
    name: 'Salto Espectral',
    subtitle: 'Segundo pulo no ar',
    description:
      'Condensa ecos luminosos sob os pés de Nox, permitindo um segundo salto em pleno ar para alcançar ruínas elevadas.',
    cost: 0,
    icon: 'feather',
  },
  passo_eco: {
    id: 'passo_eco',
    name: 'Passo do Eco',
    subtitle: 'Atravessa barreiras abissais',
    description:
      'Transforma a esquiva de Nox em um lampejo etéreo capaz de atravessar barreiras violetas do Abismo e evitar golpes.',
    cost: 25,
    icon: 'wind',
  },
  lamina_memoria: {
    id: 'lamina_memoria',
    name: 'Lâmina da Memória',
    subtitle: 'Ataques fortalecidos',
    description:
      'Impregna a espada com luz cristalina de Nymora, aumentando o dano base e o alcance da onda carregada.',
    cost: 20,
    icon: 'sword',
  },
  ultima_lembranca: {
    id: 'ultima_lembranca',
    name: 'Última Lembrança',
    subtitle: 'Canaliza energia para curar (H / Q)',
    description:
      'Converte energia espiritual ou Fragmentos acumulados para reacender uma máscara de vida de Nox.',
    cost: 15,
    icon: 'heart',
  },
  lanca_abissal: {
    id: 'lanca_abissal',
    name: 'Lança Etérea',
    subtitle: 'Disparo perfurante à distância (F / C)',
    description:
      'Conjura uma lança de cristal lilás que atravessa múltiplos inimigos à distância e estilhaça barreiras frágeis (custa 22 de energia).',
    cost: 28,
    icon: 'lance',
  },
  explosao_abismo: {
    id: 'explosao_abismo',
    name: 'Pulso do Abismo',
    subtitle: 'Onda de choque ao redor de Nox (R / V)',
    description:
      'Liberta uma explosão circular de sombras luminosas que repele e fere todos os inimigos próximos (custa 32 de energia).',
    cost: 35,
    icon: 'pulse',
  },
  salto_ascensional: {
    id: 'salto_ascensional',
    name: 'Salto Ascensional',
    subtitle: 'Super salto vertical (Segurar W/↑ + Espaço)',
    description:
      'Libera um turbilhão vertical de vento real que impulsiona Nox até torres elevadas, copas gigantes e atalhos superiores.',
    cost: 0,
    icon: 'ascend',
  },
  pulso_raizes: {
    id: 'pulso_raizes',
    name: 'Vínculo das Raízes',
    subtitle: 'Desperta raízes antigas e mecanismos vivos',
    description:
      'Permite comandar botões de raiz selados, abrir barreiras orgânicas dos Jardins dos Esporos e amplificar impulsos nos cogumelos.',
    cost: 0,
    icon: 'roots',
  },
  lanterna_abismo: {
    id: 'lanterna_abismo',
    name: 'Chama Reveladora',
    subtitle: 'Revela plataformas e passagens ocultas [T]',
    description:
      'Expande a luz da lanterna de Nox (use [T] ou mantenha ativa), revelando pontes espectrais invisíveis e segredos no Abismo e em regiões antigas.',
    cost: 0,
    icon: 'lantern',
  },
  bencao_tres_mares: {
    id: 'bencao_tres_mares',
    name: 'Bênção das Três Marés',
    subtitle: '+30% Dano · +1 Vida · Roubo de Vida Aquático',
    description:
      'Relíquia eterna concedida por Nerissa, Meliora e Thalassa. Eleva o dano de todos os ataques em 30%, adiciona +1 máscara de vida, recupera vida ao derrotar inimigos aquáticos e envolve Nox em uma aura azul-violeta.',
    cost: 0,
    icon: 'tides',
  },
};

export const ECOS_CATALOG: Record<EcoArcanoId, EcoArcanoDef> = {
  eco_chama_viva: {
    id: 'eco_chama_viva',
    name: 'Eco da Chama Viva',
    slots: 1,
    cost: 0,
    summary: 'Amplia o alcance da lanterna violeta e atrai Fragmentos próximos.',
    effectText: '+28% raio da lanterna violeta e atração magnética de cristais.',
    unlockHint: 'Despertado no início da jornada com a lanterna de Nox.',
    accent: '#C4B5FD',
  },
  eco_lamina_fendida: {
    id: 'eco_lamina_fendida',
    name: 'Eco da Lâmina Fendida',
    slots: 2,
    cost: 35,
    summary: 'Fortalece golpes de espada e amplia o corte aéreo.',
    effectText: '+1 de dano na espada e arco expandido no 3º golpe e pogo.',
    unlockHint: 'À venda na tenda do Mercador (Vilarejo Abandonado / Lago).',
    accent: '#E879F9',
  },
  eco_passos_sombrios: {
    id: 'eco_passos_sombrios',
    name: 'Eco dos Passos Sombrios',
    slots: 1,
    cost: 28,
    summary: 'Acelera a recarga da esquiva e deixa um rastro cortante.',
    effectText: '-35% recarga da esquiva e rastro violeta que fere inimigos.',
    unlockHint: 'À venda com o Mercador ou encontrado nas Ruínas Silenciosas.',
    accent: '#A78BFA',
  },
  eco_seiva_eterna: {
    id: 'eco_seiva_eterna',
    name: 'Eco da Seiva Eterna',
    slots: 2,
    cost: 38,
    summary: 'Reduz o custo energético da cura e revitaliza após aparar.',
    effectText: 'Cura consome 25% menos energia e concede +10 de energia ao rebater.',
    unlockHint: 'Obtido nas Cavernas Subterrâneas ou com o Mercador.',
    accent: '#6EE7B7',
  },
  eco_cristal_ressonante: {
    id: 'eco_cristal_ressonante',
    name: 'Eco do Cristal Ressonante',
    slots: 1,
    cost: 24,
    summary: 'Extrai mais energia espiritual a cada golpe ou cristal quebrado.',
    effectText: '+60% de energia obtida ao atingir inimigos e veios.',
    unlockHint: 'Encontrado no Caminho Antigo ou na tenda do Mercador.',
    accent: '#DDD6FE',
  },
  eco_olho_cartografo: {
    id: 'eco_olho_cartografo',
    name: 'Olho do Cartógrafo',
    slots: 1,
    cost: 32,
    summary: 'Revela fissuras sutis e acelera ondas carregadas da espada.',
    effectText: 'Brilho indicador em paredes quebráveis e +35% velocidade da onda.',
    unlockHint: 'Relíquia deixada por Eren na Biblioteca Esquecida.',
    accent: '#FDE68A',
  },
  eco_esporo_espinho: {
    id: 'eco_esporo_espinho',
    name: 'Eco dos Espinhos Antigos',
    slots: 2,
    cost: 36,
    summary: 'Reage ao impacto liberando espinhos de energia ao redor de Nox.',
    effectText: 'Ao sofrer dano, libera onda violeta de retaliação em área.',
    unlockHint: 'Descoberto na Câmara do Guardião ou com o Mercador.',
    accent: '#FB7185',
  },
  eco_coroa_abismo: {
    id: 'eco_coroa_abismo',
    name: 'Eco da Coroa Silenciosa',
    slots: 2,
    cost: 48,
    summary: 'Amplifica magias da lanterna e aumenta o alcance das lâminas.',
    effectText: '+40% dano na Lança Etérea e Pulso do Abismo.',
    unlockHint: 'Recompensa do Santuário das Memórias ou tenda do Mercador.',
    accent: '#C084FC',
  },
};

export const ECO_SYNERGIES: EcoSynergyDef[] = [
  {
    id: 'syn_furia_prismatica',
    pair: ['eco_lamina_fendida', 'eco_coroa_abismo'],
    name: 'Sinergia: Fúria Prismática',
    description: 'O 3º golpe do combo dispara uma pequena onda cortante de energia violeta.',
    accent: '#E879F9',
  },
  {
    id: 'syn_passo_luminoso',
    pair: ['eco_chama_viva', 'eco_passos_sombrios'],
    name: 'Sinergia: Passo Luminoso',
    description: 'Esquivar dobra o raio magnético de Fragmentos e amplia o brilho da lanterna.',
    accent: '#C4B5FD',
  },
  {
    id: 'syn_coracao_inabalavel',
    pair: ['eco_seiva_eterna', 'eco_cristal_ressonante'],
    name: 'Sinergia: Coração Inabalável',
    description: 'Curar cria um pulso protetor que afasta inimigos e recupera energia extra.',
    accent: '#6EE7B7',
  },
  {
    id: 'syn_visao_ruinas',
    pair: ['eco_olho_cartografo', 'eco_esporo_espinho'],
    name: 'Sinergia: Visão das Ruínas',
    description: 'Acertar golpes para baixo no ar (pogo) libera um anel ressonante de dano.',
    accent: '#FDE68A',
  },
];

export const SWORD_COLORS: Record<BladeColorId, SwordColorDef> = {
  violet: {
    id: 'violet',
    name: 'Chama Violeta',
    primary: '#E9DFFF',
    glow: '#8B5CF6',
    cost: 0,
    unlockHint: 'Cor original da lâmina de Nox.',
  },
  amethyst: {
    id: 'amethyst',
    name: 'Ametista Estelar',
    primary: '#F5D0FE',
    glow: '#D946EF',
    cost: 30,
    unlockHint: 'Desbloqueável com o Mercador ou vencendo o Vigia Cristalino.',
  },
  crimson: {
    id: 'crimson',
    name: 'Rubi das Cinzas',
    primary: '#FECDD3',
    glow: '#F43F5E',
    cost: 42,
    unlockHint: 'Desbloqueável com o Mercador ou no Santuário das Memórias.',
  },
  emerald: {
    id: 'emerald',
    name: 'Esmeralda Viva',
    primary: '#D1FAE5',
    glow: '#10B981',
    cost: 45,
    unlockHint: 'Desbloqueável na Câmara do Guardião ou com o Mercador.',
  },
  gold: {
    id: 'gold',
    name: 'Ouro do Cartógrafo',
    primary: '#FEF3C7',
    glow: '#F59E0B',
    cost: 60,
    unlockHint: 'Recompensa por vencer o Guardião das Raízes na Torre do Cartógrafo.',
  },
};

export function getActiveSynergies(equipped: EcoArcanoId[] = []): EcoSynergyDef[] {
  return ECO_SYNERGIES.filter(
    (s) => equipped.includes(s.pair[0]) && equipped.includes(s.pair[1])
  );
}

export function getDiscoveryLevel(p: SavedProgress): number {
  const rooms = p.discoveredRooms?.length ?? 1;
  const lore = p.collectedLore?.length ?? 0;
  const clues = p.discoveredClues?.length ?? 0;
  const abilities = p.abilities?.length ?? 0;
  const shortcuts = p.unlockedShortcuts?.length ?? 0;
  return rooms + lore * 1.5 + clues + abilities * 2 + shortcuts * 1.5;
}

export const LORE_MEMORIES: Record<string, LoreMemory> = {
  lore_awakening: {
    id: 'lore_awakening',
    title: 'Eco do Despertar',
    region: 'Vale dos Esquecidos',
    text: '“Não tema a escuridão da câmara, pequeno vigia. Sua lanterna foi forjada antes mesmo da primeira queda de Nymora.”',
  },
  lore_crystals: {
    id: 'lore_crystals',
    title: 'Registro dos Mineradores',
    region: 'Passagem dos Cristais',
    text: '“Os cristais começaram a cantar sozinhos. Dentro deles, ouvíamos vozes que jurávamos já ter enterrado na Catedral.”',
  },
  lore_secret_guardian: {
    id: 'lore_secret_guardian',
    title: 'Fragmento do Antigo Guardião',
    region: 'Câmara Secreta das Memórias',
    text: '“Quando o Guardião selou a própria mente para conter a dor do reino, seu manto vazio vagou sem nome... Esperando o dia em que voltaria a lembrar.”',
  },
  lore_cathedral: {
    id: 'lore_cathedral',
    title: 'Juramento da Catedral',
    region: 'Átrio da Catedral',
    text: '“Ninguém atravessará estes portões enquanto o Comandante vigiar as lembranças proibidas do último rei.”',
  },
  lore_whispering_woods: {
    id: 'lore_whispering_woods',
    title: 'Troncos Que Escutam',
    region: 'Bosque das Vozes',
    text: '“As árvores antigas de Nymora não apenas presenciaram nossas despedidas — a seiva cristalina gravou cada suspiro para sempre.”',
  },
  lore_root_trail: {
    id: 'lore_root_trail',
    title: 'Pacto do Guardião Verde',
    region: 'Trilha das Raízes',
    text: '“As raízes se movem ao chamado de quem respeita a floresta, fechando passagens contra invasores e abrindo atalhos para quem ouve seus ecos.”',
  },
  lore_moth_sanctuary: {
    id: 'lore_moth_sanctuary',
    title: 'Cântico das Quatro Mariposas',
    region: 'Santuário das Mariposas',
    text: '“Quando o reino caiu em silêncio, as mariposas luminosas guardaram quatro notas puras. Apenas quem lê os reflexos do lago lembra da ordem exata.”',
  },
  lore_silenced_village: {
    id: 'lore_silenced_village',
    title: 'Cartas da Vila Silenciada',
    region: 'Vila Silenciada',
    text: '“Arrumamos as lanternas na soleira antes que a névoa subisse. Se alguém voltar com uma luz igual à dele, diga que esperamos sob a Árvore Ancestral.”',
  },
  lore_first_root: {
    id: 'lore_first_root',
    title: 'Fragmento da Primeira Raiz',
    region: 'Árvore Ancestral',
    text: '“Em um relance vivo na madeira sagrada, Nox enxerga uma figura encapuzada erguendo uma lanterna idêntica à sua diante das primeiras raízes de Nymora.”',
  },
  lore_royal_tower: {
    id: 'lore_royal_tower',
    title: 'Crônica do Pináculo',
    region: 'Torre do Último Rei',
    text: '“Da torre mais alta, o Último Rei observou Nymora afundar em névoa. Preferiu partir a própria coroa a deixar que o reino esquecesse seus mortos.”',
  },
  lore_spore_gardens: {
    id: 'lore_spore_gardens',
    title: 'Tratado dos Esporos Vivos',
    region: 'Jardins dos Esporos',
    text: '“Os cogumelos bioluminescentes crescem onde memórias felizes tocaram a terra úmida. Suas raízes ligam até a Gruta Sombria ao Lago dos Reflexos.”',
  },
  lore_silence_mines: {
    id: 'lore_silence_mines',
    title: 'Diário das Forjas Profundas',
    region: 'Minas do Silêncio',
    text: '“Cavamos fundo demais em busca de cristal puro. Quando a última picareta rompeu a rocha negra, a própria sombra respondeu com voz humana.”',
  },
  lore_sunken_city: {
    id: 'lore_sunken_city',
    title: 'Lamento dos Aquedutos',
    region: 'Cidade Afundada',
    text: '“Quando o Lago dos Reflexos transbordou nas galerias inferiores, os sinos de bronze continuaram tocando sob a água verde-esmeralda.”',
  },
  lore_deep_abyss: {
    id: 'lore_deep_abyss',
    title: 'Testamento do Vazio',
    region: 'Abismo',
    text: '“No fundo de toda lembrança esquecida resta um núcleo silencioso. Somente quem carrega a Chama Reveladora enxerga as pontes sobre o nada.”',
  },
  lore_three_sisters: {
    id: 'lore_three_sisters',
    title: 'O Cântico das Três Marés',
    region: 'Cidade Afundada',
    text: '“Nerissa cortava a maré com sua cauda prateada, Meliora tecia coros que acalmavam os perdidos e Thalassa dobrava as correntes abissais — juntas, juraram proteger a última bênção das águas.”',
  },
  lore_forgotten_leviathan: {
    id: 'lore_forgotten_leviathan',
    title: 'Fósseis do Leviatã Esquecido',
    region: 'Cidade Afundada',
    text: '“Antes mesmo das pontes da Cidade Afundada, o Leviatã deslizava sob Nymora. Nem a queda do reino foi capaz de silenciar seu rugido submerso.”',
  },
  lore_p1_ruins: {
    id: 'lore_p1_ruins',
    title: 'Nota do Cartógrafo I · Ruínas Silenciosas',
    region: 'Ruínas Silenciosas',
    text: '“Eren esteve aqui antes das velas se apagarem: ‘A névoa não apaga a pedra, apenas o que tememos lembrar. A bruxa Triss vigia a ponte quebrada para quem ainda ousa atravessar.’”',
  },
  lore_p1_village: {
    id: 'lore_p1_village',
    title: 'Nota do Cartógrafo II · Vilarejo Abandonado',
    region: 'Vilarejo Abandonado',
    text: '“Os sinos do vilarejo calaram quando os Corvos das Cinzas desceram dos telhados. Apenas o Mercador permanece entre as varandas fechadas, trocando relíquias antigas por fragmentos de luz.”',
  },
  lore_p1_under_roots: {
    id: 'lore_p1_under_roots',
    title: 'Registro das Raízes Profundas',
    region: 'Cavernas Subterrâneas',
    text: '“Sob o Caminho Antigo, onde o Aracnídeo de Cristal tece suas emboscadas, as raízes púrpuras crescem como escadas vivas. Cada esporo alaranjado parece reagir à lanterna violeta.”',
  },
  lore_p1_library: {
    id: 'lore_p1_library',
    title: 'Páginas Perdidas de Eren',
    region: 'Biblioteca Esquecida',
    text: '“Tracei com fios rubros a rota exata até a Torre do Cartógrafo. Mas o selo final exige silenciar o Espectro do Sino e enfrentar o Colosso Esquecido no alto da cidadela.”',
  },
  lore_p1_sanctuary: {
    id: 'lore_p1_sanctuary',
    title: 'Sino do Santuário das Memórias',
    region: 'Santuário das Memórias',
    text: '“O pavilhão de ametista guarda o reflexo das eras antigas. O Espectro do Sino ecoa seu dobre amaldiçoado para impedir que qualquer viajante reúna as memórias perdidas.”',
  },
  lore_p1_lake: {
    id: 'lore_p1_lake',
    title: 'Crônica do Lago Silencioso',
    region: 'Lago das Memórias',
    text: '“Sob as cachoeiras do Lago Silencioso, o monumento rúnico reflete aquilo que Nymora já foi. Até as carpas douradas nadam em torno das runas submersas.”',
  },
  lore_p1_tower_eren: {
    id: 'lore_p1_tower_eren',
    title: 'Inscrição Final de Eren · Além da Torre',
    region: 'Torre do Cartógrafo',
    text: '“Se você derrotou o Colosso Esquecido e acalmou as nuvens da Torre, os caminhos do Abismo e as memórias profundas de Nymora agora se revelam para você.”',
  },
};

export const INITIAL_PROGRESS: SavedProgress = {
  roomId: 'room_0',
  spawnX: 220,
  spawnY: 600,
  fragments: 0,
  maxHpBonus: 0,
  abilities: [],
  discoveredRooms: ['room_0'],
  hasMap: false,
  talkedToEren: false,
  openedChests: [],
  brokenWalls: [],
  brokenProps: [],
  unlockedShortcuts: [],
  collectedLore: [],
  discoveredClues: [],
  inspectedTraces: [],
  hasRootRune: false,
  forestPurified: false,
  ruinsGateOpen: false,
  cathedralGateOpen: false,
  towerShortcutOpen: false,
  minesLiftOpen: false,
  sunkenGateOpen: false,
  erenCreatureRewardClaimed: false,
  rootSwitchesOpen: [],
  mothPuzzleSolved: false,
  talkedToMiral: false,
  miralQuestDone: false,
  talkedToVespera: false,
  vesperaQuestDone: false,
  talkedToKael: false,
  kaelQuestDone: false,
  defeatedRootGuardian: false,
  defeatedMotherOfEchoes: false,
  defeatedSunkenWarden: false,
  defeatedSporeMatriarch: false,
  defeatedExcavatorColossus: false,
  defeatedTowerSentinel: false,
  defeatedAbyssVessel: false,
  defeatedThreeSisters: false,
  defeatedForgottenLeviathan: false,
  hasFirstRootFragment: false,
  echoesHeard: [],
  lanternRevealing: true,
  activeQuestId: 'p1_m1_awakening',
  defeatedBoss: false,
  defeatedAbyssKing: false,
  defeatedCrystalWatcher: false,
  defeatedMemoryHerald: false,
  defeatedRunicSentinel: false,
  defeatedPhase1RootGuardian: false,
  phase2Unlocked: false,
  talkedToTriss: false,
  talkedToKuro: false,
  unlockedEcos: ['eco_chama_viva'],
  equippedEcos: [],
  maxEcoSlots: 3,
  swordLevel: 1,
  swordColor: 'violet',
  unlockedSwordColors: ['violet'],
  playTimeSeconds: 0,
  mission: {
    title: '1. O Despertar — Vale dos Esquecidos',
    objective: 'Explorar o Vale dos Esquecidos e avançar a leste rumo às Ruínas Silenciosas.',
    completed: false,
  },
  savedAt: '',
};

export function calculateCompletionPct(p: SavedProgress): number {
  const totalRooms = Math.max(1, Object.keys(WORLD_ROOMS).length);
  const roomsScore = Math.min(26, Math.round((p.discoveredRooms.length / totalRooms) * 26));
  const abilitiesScore = Math.min(25, Math.round(p.abilities.length * 2.5));
  const loreScore = Math.min(14, p.collectedLore.length);
  const chestsScore = Math.min(10, p.openedChests.length);
  const milestoneScore =
    (p.forestPurified ? 2 : 0) +
    (p.ruinsGateOpen ? 2 : 0) +
    (p.defeatedBoss ? 2 : 0) +
    (p.defeatedAbyssKing ? 2 : 0) +
    (p.mothPuzzleSolved ? 2 : 0) +
    (p.defeatedRootGuardian ? 2 : 0) +
    (p.defeatedMotherOfEchoes ? 2 : 0) +
    (p.defeatedSunkenWarden ? 2 : 0) +
    (p.defeatedSporeMatriarch ? 2 : 0) +
    (p.defeatedExcavatorColossus ? 2 : 0) +
    (p.defeatedTowerSentinel ? 2 : 0) +
    (p.defeatedThreeSisters ? 2 : 0) +
    (p.defeatedForgottenLeviathan ? 2 : 0) +
    (p.defeatedAbyssVessel ? 2 : 0);
  return Math.min(100, roomsScore + abilitiesScore + loreScore + chestsScore + milestoneScore);
}

export function formatPlayTime(totalSeconds = 0): string {
  const mins = Math.floor(totalSeconds / 60);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}H ${m.toString().padStart(2, '0')}M`;
}

export const WORLD_ROOMS: Record<string, RoomData> = {
  room_0: {
    id: 'room_0',
    name: 'Vale dos Esquecidos',
    region: 'Vale dos Esquecidos',
    width: 2400,
    height: 980,
    theme: 'awakening_valley',
    mapGrid: { gx: 0, gy: 2, gw: 2, gh: 1 },
    ambientDarkness: 0.34,
    platforms: [
      // Expanded mossy gothic courtyard flagstones & subterranean cellar path
      { x: 0, y: 740, w: 1220, h: 240, kind: 'stone', ornate: true },
      { x: 1220, y: 700, w: 720, h: 280, kind: 'stone', ornate: true },
      { x: 1940, y: 740, w: 460, h: 240, kind: 'stone', ornate: true },
      // Ruined gothic perimeter walls (open twilight sky across central valley)
      { x: 0, y: 0, w: 70, h: 200, kind: 'stone', ornate: true },
      { x: 0, y: 380, w: 70, h: 600, kind: 'stone', ornate: true },
      { x: 0, y: 0, w: 280, h: 56, kind: 'stone', ornate: true },
      { x: 2180, y: 0, w: 220, h: 56, kind: 'stone', ornate: true },
      { x: 2340, y: 0, w: 60, h: 520, kind: 'stone', ornate: true },
      // Broken courtyard stone steps & ruined archways
      { x: 470, y: 640, w: 180, h: 28, kind: 'floating', ornate: true },
      { x: 740, y: 550, w: 200, h: 28, kind: 'stone', ornate: true },
      { x: 1020, y: 585, w: 130, h: 20, kind: 'oneway' },
      { x: 1480, y: 605, w: 210, h: 28, kind: 'floating', ornate: true },
      { x: 1750, y: 520, w: 190, h: 26, kind: 'stone', ornate: true },
      { x: 2010, y: 625, w: 135, h: 20, kind: 'oneway' },
      // High gothic abbey gallery on upper-left (Salto Espectral or loop from Floresta)
      { x: 60, y: 380, w: 300, h: 32, kind: 'stone', ornate: true },
      { x: 430, y: 455, w: 140, h: 24, kind: 'floating', ornate: true },
      { x: 640, y: 395, w: 165, h: 22, kind: 'oneway' },
      // Spectral archway ledge revealed by Chama Reveladora (backtracking secret)
      { x: 1210, y: 340, w: 240, h: 24, kind: 'floating', ornate: true, requiresLantern: true },
      { x: 1010, y: 445, w: 140, h: 20, kind: 'floating', requiresLantern: true },
    ],
    swayPlants: [
      { x: 185, y: 740, h: 54, kind: 'fern' },
      { x: 410, y: 740, h: 66, kind: 'vine' },
      { x: 695, y: 740, h: 48, kind: 'fern' },
      { x: 1280, y: 700, h: 58, kind: 'fern' },
      { x: 1680, y: 700, h: 62, kind: 'spore_reed' },
      { x: 2140, y: 740, h: 56, kind: 'fern' },
    ],
    destructibles: [
      { id: 'prop_0_urn1', x: 645, y: 696, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 3 },
      { id: 'prop_0_urn2', x: 1390, y: 656, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 4 },
      { id: 'prop_0_urn3', x: 2060, y: 696, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 4 },
    ],
    breakableWalls: [
      { id: 'wall_0_cellar', x: 1892, y: 545, w: 46, h: 155, hp: 3, maxHp: 3 },
    ],
    barriers: [],
    crystals: [
      { id: 'c0_1', x: 560, y: 615, size: 'md', value: 4, hp: 2 },
      { id: 'c0_2', x: 830, y: 525, size: 'md', value: 5, hp: 2 },
      { id: 'c0_3', x: 1580, y: 580, size: 'lg', value: 7, hp: 3 },
      { id: 'c0_4', x: 1845, y: 495, size: 'md', value: 6, hp: 2 },
    ],
    chests: [
      { id: 'chest_0_lantern', x: 1320, y: 340, rewardFragments: 30, hpBonus: 1 },
      { id: 'chest_0_east_alcove', x: 1810, y: 520, rewardFragments: 16 },
    ],
    shrines: [],
    lorePickups: [
      { id: 'lp_0', x: 250, y: 345, loreId: 'lore_awakening' },
    ],
    clues: [
      {
        id: 'clue_0_stone',
        x: 785,
        y: 740,
        clueId: 'clue_awakening_signs',
        label: 'Inscrição na Pedra',
        kind: 'inscription',
      },
    ],
    saveLanterns: [
      { id: 'save_0', x: 290, y: 740, label: 'Lanterna do Despertar' },
      { id: 'save_0_east', x: 2120, y: 740, label: 'Poste da Saída do Vale' },
    ],
    npcs: [],
    exits: [
      {
        id: 'exit_0_to_p1_ruins',
        rect: { x: 2345, y: 520, w: 55, h: 220 },
        targetRoomId: 'p1_ruins',
        spawnX: 115,
        spawnY: 645,
        direction: 'right',
        hint: 'Ruínas Silenciosas',
      },
      {
        id: 'exit_0_to_7',
        rect: { x: 0, y: 200, w: 55, h: 180 },
        targetRoomId: 'room_7',
        spawnX: 165,
        spawnY: 220,
        direction: 'left',
        hint: 'Atalho: Floresta Corrompida',
      },
    ],
    enemies: [
      {
        id: 'e0_mite_1',
        type: 'pitch_mite',
        x: 1100,
        y: 710,
        patrolMinX: 840,
        patrolMaxX: 1200,
        behavior: 'patrol',
        detectRange: 250,
      },
      {
        id: 'e0_moth_1',
        type: 'ash_moth',
        x: 1580,
        y: 460,
        patrolMinX: 1380,
        patrolMaxX: 1860,
        behavior: 'patrol',
        detectRange: 260,
      },
      {
        id: 'e0_slug_1',
        type: 'moss_slug',
        x: 2020,
        y: 702,
        patrolMinX: 1960,
        patrolMaxX: 2240,
        behavior: 'ambush',
        detectRange: 230,
      },
    ],
    decorations: [
      { kind: 'gothic_ruin_wall', x: 340, y: 250, w: 340, h: 490 },
      { kind: 'gothic_ruin_wall', x: 930, y: 270, w: 390, h: 430 },
      { kind: 'gothic_ruin_wall', x: 1580, y: 270, w: 360, h: 430 },
      { kind: 'broken_pillar', x: 180, y: 460, w: 66, h: 280 },
      { kind: 'broken_pillar', x: 1410, y: 455, w: 62, h: 245 },
      { kind: 'broken_pillar', x: 2040, y: 485, w: 64, h: 255 },
      { kind: 'lamp', x: 350, y: 550 },
      { kind: 'lamp', x: 2100, y: 550 },
      { kind: 'arch', x: 2120, y: 510, w: 220, h: 230 },
      { kind: 'gnarled_roots', x: 70, y: 430, w: 230, h: 310, scale: 1 },
      { kind: 'gnarled_roots', x: 1940, y: 440, w: 230, h: 300, scale: -1 },
    ],
  },

  room_1: {
    id: 'room_1',
    name: 'Passagem dos Cristais',
    region: 'Vale dos Esquecidos',
    width: 1850,
    height: 950,
    theme: 'crystal_passage',
    backdropImage: '/assets/aistudio/image_472fa8b2.png',
    mapGrid: { gx: 2, gy: 1, gw: 2, gh: 1 },
    ambientDarkness: 0.34,
    platforms: [
      // Split bottom cavern floor opening a vertical descent shaft into Floresta Corrompida (x: 660..880)
      { x: 0, y: 740, w: 660, h: 210, kind: 'stone', ornate: true },
      { x: 880, y: 740, w: 970, h: 210, kind: 'stone', ornate: true },
      { x: 775, y: 830, w: 105, h: 18, kind: 'oneway' },
      { x: 0, y: 0, w: 1850, h: 85, kind: 'stone' },
      { x: 0, y: 0, w: 60, h: 520, kind: 'stone' },
      { x: 1790, y: 0, w: 60, h: 280, kind: 'stone' },
      { x: 1790, y: 546, w: 60, h: 194, kind: 'stone' },
      // Upper left carved ledge (reachable with Salto Espectral)
      { x: 60, y: 420, w: 460, h: 42, kind: 'stone', ornate: true },
      // Center floating stone platform
      { x: 640, y: 590, w: 175, h: 32, kind: 'floating', ornate: true },
      // Mid-right elevated crystal terrace leading to Ruinas do Cartografo
      { x: 920, y: 500, w: 930, h: 46, kind: 'stone', ornate: true },
      // High shrine platform
      { x: 1360, y: 345, w: 330, h: 36, kind: 'stone', ornate: true },
      // Wooden scaffolding walkways
      { x: 260, y: 635, w: 240, h: 18, kind: 'oneway' },
      { x: 1140, y: 400, w: 160, h: 18, kind: 'oneway' },
      // Spectral high secret ledge revealed by Chama Reveladora
      { x: 590, y: 240, w: 220, h: 24, kind: 'floating', ornate: true, requiresLantern: true },
      { x: 890, y: 305, w: 140, h: 20, kind: 'floating', requiresLantern: true },
    ],
    bouncyMushrooms: [
      { id: 'bm_1_1', x: 485, y: 740, w: 66, boost: -860 },
    ],
    swayPlants: [
      { x: 140, y: 740, h: 58, kind: 'fern' },
      { x: 960, y: 740, h: 66, kind: 'vine' },
      { x: 1320, y: 500, h: 52, kind: 'spore_reed' },
    ],
    destructibles: [
      { id: 'prop_1_cage1', x: 710, y: 175, w: 46, h: 54, kind: 'cage', hp: 2, rewardFragments: 6 },
      { id: 'prop_1_urn1', x: 1095, y: 696, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 4 },
    ],
    breakableWalls: [
      // Secret cracked crystal wall underneath the right terrace leading to Secret Vault
      { id: 'wall_secret_1', x: 1520, y: 546, w: 46, h: 194, hp: 3, maxHp: 3 },
    ],
    barriers: [],
    crystals: [
      { id: 'c1_1', x: 350, y: 715, size: 'md', value: 5, hp: 2 },
      { id: 'c1_2', x: 725, y: 565, size: 'sm', value: 4, hp: 2 },
      { id: 'c1_3', x: 1050, y: 475, size: 'lg', value: 8, hp: 3 },
      { id: 'c1_4', x: 220, y: 395, size: 'lg', value: 8, hp: 3 },
      { id: 'c1_5', x: 1260, y: 715, size: 'md', value: 6, hp: 2 },
    ],
    chests: [
      { id: 'chest_1', x: 165, y: 420, rewardFragments: 18, loreId: 'lore_crystals' },
      { id: 'chest_1_lantern', x: 695, y: 240, rewardFragments: 28, hpBonus: 1 },
    ],
    shrines: [
      {
        id: 'shrine_double_jump',
        x: 1525,
        y: 345,
        abilityId: 'salto_espectral',
        title: 'Altar do Salto Espectral',
        loreWhisper: 'Um sopro de lilás desperta em seus passos. Agora você pode saltar novamente no ar.',
      },
    ],
    lorePickups: [],
    clues: [
      {
        id: 'clue_1_fissure',
        x: 1410,
        y: 740,
        clueId: 'clue_secret_passages',
        label: 'Fissuras Cristalinas',
        kind: 'inscription',
      },
    ],
    saveLanterns: [
      { id: 'save_1', x: 540, y: 740, label: 'Lanterna das Escavações' },
    ],
    npcs: [],
    exits: [
      {
        id: 'exit_1_to_0',
        rect: { x: 0, y: 520, w: 50, h: 220 },
        targetRoomId: 'p1_ancient_pass',
        spawnX: 2220,
        spawnY: 820,
        direction: 'left',
        hint: 'Caminho Antigo',
      },
      {
        id: 'exit_1_to_2',
        rect: { x: 1800, y: 280, w: 50, h: 220 },
        targetRoomId: 'room_2',
        spawnX: 110,
        spawnY: 635,
        direction: 'right',
        hint: 'Ruínas do Cartógrafo',
      },
      {
        id: 'exit_1_to_4',
        rect: { x: 1710, y: 560, w: 75, h: 180 },
        targetRoomId: 'room_4',
        spawnX: 140,
        spawnY: 565,
        direction: 'down',
        hint: 'Passagem Secreta',
      },
      {
        id: 'exit_1_to_7',
        rect: { x: 665, y: 895, w: 210, h: 55 },
        targetRoomId: 'room_7',
        spawnX: 1090,
        spawnY: 90,
        direction: 'down',
        hint: 'Floresta Corrompida',
      },
    ],
    enemies: [
      {
        id: 'e1_1',
        type: 'ruin_sentinel',
        x: 340,
        y: 668,
        patrolMinX: 180,
        patrolMaxX: 590,
      },
      {
        id: 'e1_2',
        type: 'crystal_golem',
        x: 1180,
        y: 412,
        patrolMinX: 950,
        patrolMaxX: 1440,
      },
      {
        id: 'e1_3',
        type: 'abyss_wisp',
        x: 740,
        y: 330,
        patrolMinX: 550,
        patrolMaxX: 980,
      },
      {
        id: 'e1_4',
        type: 'abyss_stalker',
        x: 1120,
        y: 686,
        patrolMinX: 910,
        patrolMaxX: 1440,
      },
    ],
    decorations: [
      { kind: 'scaffold', x: 160, y: 85, w: 340, h: 655 },
      { kind: 'scaffold', x: 1080, y: 85, w: 460, h: 655 },
      { kind: 'orb', x: 280, y: 520 },
      { kind: 'chain', x: 1480, y: 85, h: 190 },
    ],
  },

  room_2: {
    id: 'room_2',
    name: 'Ruínas do Cartógrafo',
    region: 'Vale dos Esquecidos',
    width: 1700,
    height: 900,
    theme: 'cartographer_ruins',
    backdropImage: backdropAbyssThrone,
    mapGrid: { gx: 4, gy: 1, gw: 2, gh: 1 },
    ambientDarkness: 0.24,
    platforms: [
      { x: 0, y: 720, w: 1700, h: 180, kind: 'stone', ornate: true },
      { x: 0, y: 0, w: 1700, h: 70, kind: 'stone' },
      { x: 0, y: 0, w: 50, h: 500, kind: 'stone' },
      { x: 1650, y: 0, w: 50, h: 500, kind: 'stone' },
      // Elevated ruined terrace on the right (generous headroom underneath for exit_2_to_3)
      { x: 1165, y: 635, w: 120, h: 20, kind: 'oneway' },
      { x: 1280, y: 585, w: 370, h: 34, kind: 'stone', ornate: true },
      { x: 1360, y: 490, w: 280, h: 30, kind: 'stone', ornate: true },
      // Left crumbling ledge
      { x: 120, y: 620, w: 230, h: 28, kind: 'floating', ornate: true },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'c2_1', x: 220, y: 595, size: 'md', value: 5, hp: 2 },
      { id: 'c2_2', x: 1470, y: 465, size: 'lg', value: 8, hp: 3 },
    ],
    chests: [],
    shrines: [],
    lorePickups: [],
    mechanisms: [
      {
        id: 'mech_ancient_gear',
        x: 1365,
        y: 720,
        kind: 'ancient_gear',
        label: 'Mecanismo Antigo das Ruínas',
      },
    ],
    lockedGates: [
      {
        id: 'gate_ruins_east',
        x: 1590,
        y: 500,
        w: 44,
        h: 220,
        exitId: 'exit_2_to_3',
        flag: 'ruinsGateOpen',
        label: 'Portão Antigo das Ruínas',
      },
    ],
    saveLanterns: [
      { id: 'save_2', x: 640, y: 720, label: 'Poste do Cartógrafo' },
    ],
    npcs: [
      {
        id: 'eren',
        name: 'Eren',
        title: 'O Cartógrafo Perdido',
        x: 960,
        y: 720,
      },
    ],
    exits: [
      {
        id: 'exit_2_to_1',
        rect: { x: 0, y: 500, w: 50, h: 220 },
        targetRoomId: 'room_1',
        spawnX: 1680,
        spawnY: 418,
        direction: 'left',
        hint: 'Passagem dos Cristais',
      },
      {
        id: 'exit_2_to_3',
        rect: { x: 1650, y: 500, w: 50, h: 220 },
        targetRoomId: 'room_3',
        spawnX: 110,
        spawnY: 595,
        direction: 'right',
        hint: 'Ponte do Abismo',
      },
    ],
    enemies: [],
    decorations: [
      { kind: 'rose_window', x: 860, y: 330, scale: 1.1 },
      { kind: 'arch', x: 460, y: 440, w: 280, h: 280 },
      { kind: 'lamp', x: 640, y: 530 },
      { kind: 'pillar', x: 1180, y: 320, w: 60, h: 400 },
    ],
  },

  room_3: {
    id: 'room_3',
    name: 'Ponte Suspensa do Abismo',
    region: 'Vale dos Esquecidos',
    width: 2100,
    height: 950,
    theme: 'abyss_bridge',
    backdropImage: '/assets/aistudio/image_1e6a754c.png',
    mapGrid: { gx: 6, gy: 1, gw: 2, gh: 1 },
    ambientDarkness: 0.2,
    platforms: [
      // Left cliffside with gothic gate
      { x: 0, y: 680, w: 520, h: 270, kind: 'stone', ornate: true },
      // Stone suspension bridge across abyssal chasm
      { x: 520, y: 690, w: 460, h: 32, kind: 'bridge', ornate: true },
      // Central floating island ruins (needs jump across small gap)
      { x: 1050, y: 640, w: 410, h: 120, kind: 'floating', ornate: true },
      // Second bridge segment
      { x: 1460, y: 675, w: 220, h: 30, kind: 'bridge', ornate: true },
      // Right cliffside leading to Cathedral
      { x: 1680, y: 660, w: 420, h: 290, kind: 'stone', ornate: true },
      // High floating island with Passo do Eco shrine! (requires Salto Espectral)
      { x: 700, y: 495, w: 230, h: 32, kind: 'floating', ornate: true },
      { x: 1120, y: 385, w: 290, h: 36, kind: 'floating', ornate: true },
      // Sealed side vault behind Abyssal Barrier (Passo do Eco enters and exits safely without blocking right cliff exit)
      { x: 1680, y: 345, w: 265, h: 28, kind: 'stone', ornate: true },
      { x: 1920, y: 373, w: 25, h: 147, kind: 'stone' },
      { x: 1680, y: 520, w: 265, h: 28, kind: 'stone', ornate: true },
      { x: 1580, y: 585, w: 90, h: 20, kind: 'oneway' },
      // Boundaries
      { x: 0, y: 0, w: 2100, h: 65, kind: 'stone' },
      { x: 0, y: 0, w: 45, h: 470, kind: 'stone' },
      { x: 2055, y: 0, w: 45, h: 450, kind: 'stone' },
    ],
    hazards: [
      // Chasm abyss floor triggers respawn on last safe ground with 1 damage
      { x: 520, y: 925, w: 1160, h: 40 },
    ],
    breakableWalls: [],
    barriers: [
      { id: 'barrier_3_1', x: 1730, y: 373, w: 26, h: 147, label: 'Barreira do Abismo (Passo do Eco)' },
    ],
    crystals: [
      { id: 'c3_1', x: 760, y: 665, size: 'md', value: 6, hp: 2 },
      { id: 'c3_2', x: 1250, y: 615, size: 'lg', value: 8, hp: 3 },
      { id: 'c3_3', x: 800, y: 470, size: 'md', value: 6, hp: 2 },
    ],
    chests: [
      { id: 'chest_3_secret', x: 1850, y: 520, rewardFragments: 30 },
    ],
    shrines: [
      {
        id: 'shrine_echo_dash',
        x: 1265,
        y: 385,
        abilityId: 'passo_eco',
        title: 'Altar do Passo do Eco',
        loreWhisper: 'Sua sombra aprende a deslizar entre dimensões. Barreiras do Abismo já não o detêm.',
      },
    ],
    lorePickups: [],
    clues: [
      {
        id: 'clue_3_cathedral',
        x: 1740,
        y: 660,
        clueId: 'clue_cathedral_entrance',
        label: 'Marco da Catedral',
        kind: 'inscription',
      },
    ],
    saveLanterns: [],
    npcs: [],
    exits: [
      {
        id: 'exit_3_to_2',
        rect: { x: 0, y: 470, w: 45, h: 210 },
        targetRoomId: 'room_2',
        spawnX: 1550,
        spawnY: 635,
        direction: 'left',
        hint: 'Ruínas do Cartógrafo',
      },
      {
        id: 'exit_3_to_5',
        rect: { x: 2055, y: 450, w: 45, h: 210 },
        targetRoomId: 'room_5',
        spawnX: 120,
        spawnY: 645,
        direction: 'right',
        hint: 'Átrio da Catedral',
      },
    ],
    enemies: [
      {
        id: 'e3_1',
        type: 'abyss_wisp',
        x: 680,
        y: 540,
        patrolMinX: 520,
        patrolMaxX: 980,
      },
      {
        id: 'e3_2',
        type: 'crystal_golem',
        x: 1240,
        y: 552,
        patrolMinX: 1080,
        patrolMaxX: 1410,
      },
      {
        id: 'e3_3',
        type: 'abyss_wisp',
        x: 1580,
        y: 490,
        patrolMinX: 1410,
        patrolMaxX: 1840,
      },
      {
        id: 'e3_4',
        type: 'abyss_stalker',
        x: 720,
        y: 636,
        patrolMinX: 540,
        patrolMaxX: 940,
      },
      {
        id: 'e3_5',
        type: 'ruin_sentinel',
        x: 1790,
        y: 588,
        patrolMinX: 1695,
        patrolMaxX: 1980,
      },
    ],
    decorations: [
      { kind: 'tree', x: 160, y: 420 },
      { kind: 'arch', x: 260, y: 430, w: 220, h: 250 },
      { kind: 'tombstone', x: 430, y: 635 },
      { kind: 'tombstone', x: 1120, y: 595 },
      { kind: 'tree', x: 1870, y: 410 },
    ],
  },

  room_4: {
    id: 'room_4',
    name: 'Câmara Secreta das Memórias',
    region: 'Vale dos Esquecidos',
    width: 1200,
    height: 760,
    theme: 'secret_vault',
    backdropImage: '/assets/aistudio/image_472fa8b2.png',
    mapGrid: { gx: 3, gy: 2, gw: 1, gh: 1 },
    isSecretRoom: true,
    ambientDarkness: 0.45,
    platforms: [
      { x: 0, y: 650, w: 1200, h: 110, kind: 'stone', ornate: true },
      { x: 0, y: 0, w: 1200, h: 80, kind: 'stone' },
      { x: 0, y: 0, w: 60, h: 450, kind: 'stone' },
      { x: 1140, y: 0, w: 60, h: 760, kind: 'stone' },
      { x: 460, y: 530, w: 280, h: 30, kind: 'floating', ornate: true },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'c4_1', x: 340, y: 625, size: 'lg', value: 10, hp: 3 },
      { id: 'c4_2', x: 860, y: 625, size: 'lg', value: 10, hp: 3 },
    ],
    chests: [
      { id: 'chest_secret_vault', x: 960, y: 650, rewardFragments: 35 },
    ],
    shrines: [],
    lorePickups: [
      { id: 'lp_guardian', x: 600, y: 495, loreId: 'lore_secret_guardian' },
    ],
    saveLanterns: [],
    npcs: [],
    exits: [
      {
        id: 'exit_4_to_1',
        rect: { x: 0, y: 450, w: 55, h: 200 },
        targetRoomId: 'room_1',
        spawnX: 1610,
        spawnY: 660,
        direction: 'left',
        hint: 'Voltar à Passagem',
      },
    ],
    enemies: [
      {
        id: 'e4_1',
        type: 'abyss_stalker',
        x: 720,
        y: 596,
        patrolMinX: 280,
        patrolMaxX: 1040,
      },
    ],
    decorations: [
      { kind: 'orb', x: 600, y: 340 },
      { kind: 'pillar', x: 220, y: 80, w: 60, h: 570 },
      { kind: 'pillar', x: 920, y: 80, w: 60, h: 570 },
    ],
  },

  room_5: {
    id: 'room_5',
    name: 'Átrio da Catedral das Memórias',
    region: 'Limiar da Catedral',
    width: 1700,
    height: 900,
    theme: 'cathedral_atrium',
    backdropImage: backdropAbyssThrone,
    mapGrid: { gx: 8, gy: 1, gw: 2, gh: 1 },
    ambientDarkness: 0.3,
    platforms: [
      { x: 0, y: 730, w: 1700, h: 170, kind: 'stone', ornate: true },
      // Split ceiling opening vertical ascent shaft to Torre do Último Rei (x: 760..940)
      { x: 0, y: 0, w: 760, h: 80, kind: 'stone' },
      { x: 940, y: 0, w: 760, h: 80, kind: 'stone' },
      { x: 0, y: 0, w: 50, h: 520, kind: 'stone' },
      { x: 1640, y: 0, w: 60, h: 520, kind: 'stone' },
      // Boss arena side perches + tower ascent rungs
      { x: 280, y: 630, w: 190, h: 26, kind: 'floating', ornate: true },
      { x: 1200, y: 630, w: 190, h: 26, kind: 'floating', ornate: true },
      { x: 745, y: 495, w: 210, h: 22, kind: 'oneway' },
      { x: 770, y: 335, w: 160, h: 22, kind: 'oneway' },
      { x: 760, y: 175, w: 180, h: 22, kind: 'oneway' },
    ],
    bouncyMushrooms: [
      { id: 'bm_5_tower', x: 850, y: 730, w: 68, boost: -880 },
    ],
    swayPlants: [
      { x: 110, y: 730, h: 52, kind: 'vine' },
      { x: 1510, y: 730, h: 55, kind: 'vine' },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [],
    chests: [],
    shrines: [],
    lorePickups: [
      { id: 'lp_cathedral', x: 365, y: 595, loreId: 'lore_cathedral' },
    ],
    mechanisms: [
      {
        id: 'mech_cathedral_altar',
        x: 1410,
        y: 730,
        kind: 'cathedral_altar',
        label: 'Pedestal do Portão Antigo',
      },
    ],
    lockedGates: [
      {
        id: 'gate_cathedral_throne',
        x: 1585,
        y: 520,
        w: 48,
        h: 210,
        exitId: 'exit_5_to_6',
        flag: 'cathedralGateOpen',
        label: 'Portão Antigo da Catedral',
      },
    ],
    saveLanterns: [
      { id: 'save_5', x: 190, y: 730, label: 'Lanterna do Átrio' },
    ],
    npcs: [],
    exits: [
      {
        id: 'exit_5_to_3',
        rect: { x: 0, y: 520, w: 50, h: 210 },
        targetRoomId: 'room_3',
        spawnX: 1960,
        spawnY: 575,
        direction: 'left',
        hint: 'Ponte do Abismo',
      },
      {
        id: 'exit_5_to_6',
        rect: { x: 1640, y: 520, w: 60, h: 210 },
        targetRoomId: 'room_6',
        spawnX: 130,
        spawnY: 655,
        direction: 'right',
        hint: 'Salão do Trono do Abismo',
      },
      {
        id: 'exit_5_to_15',
        rect: { x: 760, y: 0, w: 180, h: 65 },
        targetRoomId: 'room_15',
        spawnX: 520,
        spawnY: 1245,
        direction: 'up',
        hint: 'Torre do Último Rei',
      },
    ],
    enemies: [
      {
        id: 'boss_corrupted_commander',
        type: 'corrupted_commander',
        x: 1120,
        y: 604,
        patrolMinX: 340,
        patrolMaxX: 1460,
      },
    ],
    decorations: [
      { kind: 'rose_window', x: 850, y: 310, scale: 1.4 },
      { kind: 'cathedral_gate', x: 1440, y: 360, w: 200, h: 370 },
      { kind: 'arch', x: 460, y: 450, w: 240, h: 280 },
      { kind: 'arch', x: 1000, y: 450, w: 240, h: 280 },
      { kind: 'lamp', x: 190, y: 540 },
    ],
  },

  room_6: {
    id: 'room_6',
    name: 'Salão do Trono do Abismo',
    region: 'Catedral das Memórias',
    width: 1850,
    height: 920,
    theme: 'abyss_throne',
    backdropImage: backdropAbyssThrone,
    mapGrid: { gx: 10, gy: 1, gw: 2, gh: 1 },
    ambientDarkness: 0.28,
    platforms: [
      { x: 0, y: 740, w: 1850, h: 180, kind: 'stone', ornate: true },
      // Ceiling split on right-side shortcut drop from Torre do Último Rei - Pináculo
      { x: 0, y: 0, w: 1360, h: 85, kind: 'stone' },
      { x: 1540, y: 0, w: 310, h: 85, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 530, kind: 'stone' },
      { x: 1790, y: 0, w: 60, h: 520, kind: 'stone' },
      // Elevated obsidian perches for aerial dodging in Phase 1 & Phase 2
      { x: 340, y: 640, w: 210, h: 26, kind: 'floating', ornate: true },
      { x: 1290, y: 640, w: 210, h: 26, kind: 'floating', ornate: true },
      { x: 810, y: 545, w: 230, h: 26, kind: 'floating', ornate: true },
      { x: 1375, y: 360, w: 155, h: 20, kind: 'oneway' },
      { x: 1385, y: 200, w: 145, h: 20, kind: 'oneway' },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [],
    chests: [],
    shrines: [],
    lorePickups: [],
    lockedGates: [
      {
        id: 'gate_throne_tower_shortcut',
        x: 1360,
        y: 85,
        w: 180,
        h: 34,
        exitId: 'exit_6_to_16',
        flag: 'towerShortcutOpen',
        label: 'Atalho Selado do Pináculo',
      },
    ],
    saveLanterns: [
      { id: 'save_6', x: 165, y: 740, label: 'Lanterna do Trono' },
    ],
    npcs: [],
    exits: [
      {
        id: 'exit_6_to_5',
        rect: { x: 0, y: 530, w: 55, h: 210 },
        targetRoomId: 'room_5',
        spawnX: 1510,
        spawnY: 645,
        direction: 'left',
        hint: 'Átrio da Catedral',
      },
      {
        id: 'exit_6_to_16',
        rect: { x: 1365, y: 0, w: 170, h: 65 },
        targetRoomId: 'room_16',
        spawnX: 1450,
        spawnY: 790,
        direction: 'up',
        hint: 'Atalho: Pináculo do Rei',
      },
    ],
    enemies: [
      {
        id: 'boss_abyss_king',
        type: 'abyss_king',
        x: 1320,
        y: 536,
        patrolMinX: 220,
        patrolMaxX: 1560,
      },
    ],
    decorations: [
      { kind: 'rose_window', x: 925, y: 290, scale: 1.55 },
      { kind: 'throne', x: 1500, y: 510, w: 150, h: 230 },
      { kind: 'arch', x: 320, y: 440, w: 260, h: 300 },
      { kind: 'arch', x: 1260, y: 440, w: 260, h: 300 },
      { kind: 'lamp', x: 165, y: 550 },
    ],
  },

  room_7: {
    id: 'room_7',
    name: 'Floresta Corrompida',
    region: 'Floresta Corrompida',
    width: 2200,
    height: 1000,
    theme: 'corrupted_forest',
    backdropImage: '/assets/aistudio/image_6eee07ba.png',
    mapGrid: { gx: 0, gy: 2, gw: 3, gh: 1 },
    ambientDarkness: 0.36,
    platforms: [
      // Forest floor split for deep descent shaft into Gruta das Raizes (x: 1320..1530)
      { x: 0, y: 780, w: 1320, h: 220, kind: 'stone', ornate: true },
      { x: 1530, y: 780, w: 670, h: 220, kind: 'stone', ornate: true },
      // Ceiling with vertical shafts at left (to room_0) and center-right (to room_1)
      { x: 0, y: 0, w: 90, h: 120, kind: 'stone' },
      { x: 260, y: 0, w: 770, h: 85, kind: 'stone' },
      { x: 1210, y: 0, w: 990, h: 85, kind: 'stone' },
      { x: 0, y: 120, w: 55, h: 880, kind: 'stone' },
      { x: 2145, y: 0, w: 55, h: 385, kind: 'stone' },
      { x: 2145, y: 585, w: 55, h: 415, kind: 'stone' },
      // Canopy & climb platforms from center entry shaft (x: 1030..1210)
      { x: 990, y: 165, w: 210, h: 22, kind: 'oneway' },
      { x: 965, y: 275, w: 225, h: 22, kind: 'oneway' },
      { x: 980, y: 380, w: 220, h: 22, kind: 'oneway' },
      { x: 955, y: 485, w: 220, h: 22, kind: 'oneway' },
      { x: 980, y: 585, w: 220, h: 22, kind: 'oneway' },
      { x: 960, y: 685, w: 220, h: 22, kind: 'oneway' },
      // West upper loop climb back to Camara do Despertar (room_0)
      { x: 110, y: 155, w: 160, h: 20, kind: 'oneway' },
      { x: 95, y: 265, w: 175, h: 20, kind: 'oneway' },
      { x: 100, y: 375, w: 210, h: 26, kind: 'floating', ornate: true },
      { x: 350, y: 480, w: 230, h: 26, kind: 'floating', ornate: true },
      { x: 150, y: 580, w: 220, h: 26, kind: 'floating', ornate: true },
      { x: 420, y: 680, w: 220, h: 22, kind: 'oneway' },
      // East secret cavern upper ceiling separating secret room + comfortable climb ledges
      { x: 1500, y: 680, w: 135, h: 20, kind: 'oneway' },
      { x: 1650, y: 585, w: 500, h: 36, kind: 'stone', ornate: true },
      { x: 1450, y: 485, w: 230, h: 26, kind: 'floating', ornate: true },
      // Stepping ledge beside bottom root shaft
      { x: 1435, y: 865, w: 95, h: 18, kind: 'oneway' },
    ],
    bouncyMushrooms: [
      { id: 'bm_7_1', x: 760, y: 780, w: 64, boost: -840 },
    ],
    swayPlants: [
      { x: 195, y: 780, h: 68, kind: 'fern' },
      { x: 560, y: 780, h: 72, kind: 'vine' },
      { x: 1120, y: 780, h: 66, kind: 'spore_reed' },
      { x: 1840, y: 585, h: 60, kind: 'vine' },
    ],
    destructibles: [
      { id: 'prop_7_cage1', x: 640, y: 120, w: 48, h: 56, kind: 'cage', hp: 2, rewardFragments: 5 },
      { id: 'prop_7_pod1', x: 1245, y: 734, w: 40, h: 46, kind: 'spore_pod', hp: 1, rewardFragments: 4 },
    ],
    breakableWalls: [
      { id: 'wall_secret_2', x: 1660, y: 621, w: 42, h: 159, hp: 3, maxHp: 3 },
    ],
    barriers: [
      { id: 'barrier_7_1', x: 1910, y: 621, w: 26, h: 159, label: 'Barreira da Mata (Passo do Eco)' },
    ],
    crystals: [
      { id: 'c7_1', x: 520, y: 755, size: 'md', value: 6, hp: 2 },
      { id: 'c7_2', x: 455, y: 455, size: 'lg', value: 8, hp: 3 },
      { id: 'c7_3', x: 1790, y: 755, size: 'lg', value: 10, hp: 3 },
    ],
    chests: [
      { id: 'chest_7_secret', x: 1825, y: 780, rewardFragments: 24 },
      { id: 'chest_7_abyss', x: 2045, y: 780, rewardFragments: 35 },
    ],
    shrines: [
      {
        id: 'shrine_abyss_lance',
        x: 1565,
        y: 485,
        abilityId: 'lanca_abissal',
        title: 'Altar da Lança Etérea',
        loreWhisper: 'Ecos antigos condensam-se em sua mão. Pressione [F] para disparar uma Lança Etérea perfurante.',
      },
    ],
    lorePickups: [],
    clues: [
      {
        id: 'clue_forest_1',
        x: 680,
        y: 780,
        clueId: 'clue_forest_cocoon_1',
        traceId: 'trace_forest_1',
        label: 'Casulo Vazio na Mata',
        kind: 'cocoon',
      },
      {
        id: 'clue_forest_2',
        x: 240,
        y: 580,
        clueId: 'clue_forest_cocoon_2',
        traceId: 'trace_forest_2',
        label: 'Diário Rasgado das Raízes',
        kind: 'journal',
      },
    ],
    saveLanterns: [
      { id: 'save_7', x: 890, y: 780, label: 'Lanterna da Clareira' },
    ],
    npcs: [],
    exits: [
      {
        id: 'exit_7_to_1',
        rect: { x: 1030, y: 0, w: 180, h: 65 },
        targetRoomId: 'room_1',
        spawnX: 600,
        spawnY: 655,
        direction: 'up',
        hint: 'Passagem dos Cristais',
      },
      {
        id: 'exit_7_to_0',
        rect: { x: 90, y: 0, w: 170, h: 65 },
        targetRoomId: 'room_0',
        spawnX: 110,
        spawnY: 300,
        direction: 'up',
        hint: 'Atalho: Câmara do Despertar',
      },
      {
        id: 'exit_7_to_8',
        rect: { x: 1325, y: 945, w: 200, h: 55 },
        targetRoomId: 'room_8',
        spawnX: 430,
        spawnY: 125,
        direction: 'down',
        hint: 'Gruta das Raízes Sombrias',
      },
    ],
    enemies: [
      {
        id: 'e7_1',
        type: 'ruin_sentinel',
        x: 420,
        y: 708,
        patrolMinX: 160,
        patrolMaxX: 780,
      },
      {
        id: 'e7_2',
        type: 'abyss_wisp',
        x: 680,
        y: 440,
        patrolMinX: 380,
        patrolMaxX: 980,
      },
      {
        id: 'e7_3',
        type: 'abyss_stalker',
        x: 1160,
        y: 726,
        patrolMinX: 920,
        patrolMaxX: 1300,
      },
      {
        id: 'e7_4',
        type: 'abyss_wisp',
        x: 1560,
        y: 350,
        patrolMinX: 1340,
        patrolMaxX: 1920,
      },
      {
        id: 'e7_5',
        type: 'crystal_golem',
        x: 1760,
        y: 497,
        patrolMinX: 1670,
        patrolMaxX: 1910,
      },
      {
        id: 'e7_6',
        type: 'abyss_stalker',
        x: 240,
        y: 726,
        patrolMinX: 90,
        patrolMaxX: 520,
      },
    ],
    decorations: [
      { kind: 'tree', x: 240, y: 520 },
      { kind: 'tree', x: 740, y: 520 },
      { kind: 'tree', x: 1620, y: 315 },
      { kind: 'orb', x: 1120, y: 420 },
      { kind: 'tombstone', x: 610, y: 735 },
    ],
  },

  room_8: {
    id: 'room_8',
    name: 'Gruta das Raízes Sombrias',
    region: 'Floresta Corrompida',
    width: 1750,
    height: 900,
    theme: 'root_cavern',
    backdropImage: '/assets/aistudio/image_6eee07ba.png',
    mapGrid: { gx: 0, gy: 3, gw: 2, gh: 1 },
    ambientDarkness: 0.4,
    platforms: [
      { x: 0, y: 720, w: 1750, h: 180, kind: 'stone', ornate: true },
      { x: 0, y: 0, w: 350, h: 85, kind: 'stone' },
      { x: 540, y: 0, w: 1210, h: 85, kind: 'stone' },
      { x: 0, y: 0, w: 60, h: 900, kind: 'stone' },
      // East wall split for tunnel into Minas do Silêncio (y: 520..720)
      { x: 1690, y: 0, w: 60, h: 520, kind: 'stone' },
      // Climb steps back up to Floresta Corrompida
      { x: 345, y: 205, w: 205, h: 22, kind: 'oneway' },
      { x: 330, y: 310, w: 210, h: 22, kind: 'oneway' },
      { x: 350, y: 415, w: 215, h: 22, kind: 'oneway' },
      { x: 325, y: 520, w: 215, h: 22, kind: 'oneway' },
      { x: 350, y: 620, w: 210, h: 22, kind: 'oneway' },
      // Mid cavern combat perches
      { x: 760, y: 620, w: 220, h: 28, kind: 'floating', ornate: true },
      { x: 1120, y: 585, w: 200, h: 28, kind: 'floating', ornate: true },
      { x: 1350, y: 635, w: 120, h: 20, kind: 'oneway' },
      { x: 1490, y: 515, w: 200, h: 28, kind: 'stone', ornate: true },
    ],
    swayPlants: [
      { x: 690, y: 720, h: 64, kind: 'vine' },
      { x: 1050, y: 720, h: 68, kind: 'spore_reed' },
    ],
    breakableWalls: [],
    barriers: [
      { id: 'barrier_8_1', x: 1510, y: 572, w: 26, h: 148, label: 'Barreira das Raízes (Passo do Eco)' },
    ],
    crystals: [
      { id: 'c8_1', x: 860, y: 595, size: 'md', value: 7, hp: 2 },
      { id: 'c8_2', x: 1610, y: 695, size: 'lg', value: 12, hp: 3 },
    ],
    chests: [
      { id: 'chest_8_roots', x: 1625, y: 720, rewardFragments: 32 },
    ],
    shrines: [
      {
        id: 'shrine_abyss_pulse',
        x: 870,
        y: 620,
        abilityId: 'explosao_abismo',
        title: 'Altar do Pulso do Abismo',
        loreWhisper: 'A energia do subsolo desperta em você. Pressione [R] para liberar uma onda de choque ao redor de Nox.',
      },
    ],
    lorePickups: [],
    clues: [
      {
        id: 'clue_root_3',
        x: 640,
        y: 720,
        clueId: 'clue_root_cocoon_3',
        traceId: 'trace_root_1',
        label: 'Ninho de Casulos',
        kind: 'cocoon',
      },
    ],
    mechanisms: [
      {
        id: 'mech_corruption_core',
        x: 1320,
        y: 720,
        kind: 'corruption_core',
        label: 'Núcleo da Corrupção',
      },
    ],
    saveLanterns: [],
    npcs: [],
    exits: [
      {
        id: 'exit_8_to_7',
        rect: { x: 355, y: 0, w: 185, h: 65 },
        targetRoomId: 'room_7',
        spawnX: 1245,
        spawnY: 695,
        direction: 'up',
        hint: 'Floresta Corrompida',
      },
      {
        id: 'exit_8_to_17',
        rect: { x: 1690, y: 540, w: 60, h: 180 },
        targetRoomId: 'room_17',
        spawnX: 135,
        spawnY: 420,
        direction: 'right',
        hint: 'Poço das Minas do Silêncio',
      },
    ],
    enemies: [
      {
        id: 'e8_1',
        type: 'crystal_golem',
        x: 960,
        y: 632,
        patrolMinX: 720,
        patrolMaxX: 1220,
      },
      {
        id: 'e8_2',
        type: 'abyss_wisp',
        x: 1120,
        y: 420,
        patrolMinX: 820,
        patrolMaxX: 1440,
      },
      {
        id: 'e8_3',
        type: 'abyss_wisp',
        x: 1360,
        y: 480,
        patrolMinX: 1020,
        patrolMaxX: 1480,
      },
      {
        id: 'e8_4',
        type: 'abyss_stalker',
        x: 520,
        y: 666,
        patrolMinX: 200,
        patrolMaxX: 740,
      },
    ],
    decorations: [
      { kind: 'pillar', x: 200, y: 85, w: 64, h: 635 },
      { kind: 'pillar', x: 1000, y: 85, w: 64, h: 635 },
      { kind: 'orb', x: 1320, y: 390 },
      { kind: 'tree', x: 750, y: 460 },
    ],
  },


  // ==================== TORRE DO ÚLTIMO REI ====================
  room_15: {
    id: 'room_15',
    name: 'Escadaria Real da Torre',
    region: 'Torre do Último Rei',
    width: 1550,
    height: 1450,
    theme: 'royal_tower',
    backdropImage: backdropAbyssThrone,
    mapGrid: { gx: 8, gy: 0, gw: 2, gh: 1 },
    ambientDarkness: 0.28,
    platforms: [
      // Bottom floor split for climb shaft from Átrio da Catedral (x: 440..620)
      { x: 0, y: 1320, w: 440, h: 130, kind: 'stone', ornate: true },
      { x: 620, y: 1320, w: 930, h: 130, kind: 'stone', ornate: true },
      { x: 440, y: 1385, w: 180, h: 18, kind: 'oneway' },
      // Outer walls & ceiling
      { x: 0, y: 0, w: 1550, h: 80, kind: 'stone' },
      { x: 0, y: 0, w: 60, h: 1450, kind: 'stone' },
      { x: 1490, y: 0, w: 60, h: 220, kind: 'stone' },
      { x: 1490, y: 420, w: 60, h: 1030, kind: 'stone' },
      // Vertical tower balconies & climb tiers
      { x: 180, y: 1195, w: 240, h: 24, kind: 'stone', ornate: true },
      { x: 485, y: 1155, w: 150, h: 20, kind: 'oneway' },
      { x: 680, y: 1100, w: 240, h: 24, kind: 'floating', ornate: true },
      { x: 1080, y: 1020, w: 340, h: 28, kind: 'stone', ornate: true },
      { x: 740, y: 905, w: 230, h: 22, kind: 'oneway' },
      { x: 240, y: 800, w: 360, h: 28, kind: 'stone', ornate: true },
      { x: 110, y: 690, w: 160, h: 20, kind: 'oneway' },
      { x: 350, y: 580, w: 240, h: 24, kind: 'floating', ornate: true },
      { x: 760, y: 490, w: 260, h: 26, kind: 'stone', ornate: true },
      { x: 1120, y: 420, w: 430, h: 32, kind: 'stone', ornate: true },
      // Left secret spectral perch
      { x: 120, y: 370, w: 210, h: 24, kind: 'floating', ornate: true, requiresLantern: true },
    ],
    movingPlatforms: [
      { id: 'mp_15_lift', x: 960, y: 880, w: 120, h: 22, endX: 960, endY: 540, speed: 0.55, kind: 'lift' },
    ],
    bouncyMushrooms: [
      { id: 'bm_15_1', x: 1270, y: 1320, w: 66, boost: -880 },
    ],
    swayPlants: [
      { x: 220, y: 1320, h: 52, kind: 'vine' },
    ],
    destructibles: [
      { id: 'prop_15_urn1', x: 320, y: 756, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 5 },
      { id: 'prop_15_cage1', x: 840, y: 150, w: 48, h: 56, kind: 'cage', hp: 2, rewardFragments: 7 },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'c15_1', x: 1180, y: 995, size: 'md', value: 7, hp: 2 },
      { id: 'c15_2', x: 460, y: 555, size: 'lg', value: 10, hp: 3 },
    ],
    chests: [
      { id: 'chest_15_tower', x: 210, y: 370, rewardFragments: 38, loreId: 'lore_royal_tower' },
    ],
    shrines: [],
    lorePickups: [],
    saveLanterns: [{ id: 'save_15', x: 760, y: 1320, label: 'Lanterna da Escadaria Real' }],
    npcs: [],
    exits: [
      {
        id: 'exit_15_to_5',
        rect: { x: 440, y: 1395, w: 180, h: 55 },
        targetRoomId: 'room_5',
        spawnX: 850,
        spawnY: 115,
        direction: 'down',
        hint: 'Átrio da Catedral',
      },
      {
        id: 'exit_15_to_16',
        rect: { x: 1495, y: 220, w: 55, h: 200 },
        targetRoomId: 'room_16',
        spawnX: 125,
        spawnY: 640,
        direction: 'right',
        hint: 'Pináculo do Rei Esquecido',
      },
    ],
    enemies: [
      { id: 'e15_auto_1', type: 'royal_automaton', x: 1020, y: 1244, patrolMinX: 660, patrolMaxX: 1400 },
      { id: 'e15_auto_2', type: 'royal_automaton', x: 380, y: 724, patrolMinX: 260, patrolMaxX: 560 },
      { id: 'e15_wisp_1', type: 'abyss_wisp', x: 640, y: 620, patrolMinX: 300, patrolMaxX: 1060 },
      { id: 'e15_auto_3', type: 'royal_automaton', x: 1220, y: 344, patrolMinX: 1130, patrolMaxX: 1440 },
    ],
    decorations: [
      { kind: 'royal_banner', x: 320, y: 120, h: 170 },
      { kind: 'royal_banner', x: 1180, y: 120, h: 170 },
      { kind: 'rose_window', x: 775, y: 310, scale: 1.25 },
      { kind: 'pillar', x: 660, y: 80, w: 58, h: 1240 },
    ],
  },

  room_16: {
    id: 'room_16',
    name: 'Pináculo do Rei Esquecido',
    region: 'Torre do Último Rei',
    width: 1750,
    height: 1020,
    theme: 'royal_tower',
    backdropImage: backdropAbyssThrone,
    mapGrid: { gx: 10, gy: 0, gw: 2, gh: 1 },
    ambientDarkness: 0.22,
    platforms: [
      { x: 0, y: 740, w: 1360, h: 280, kind: 'stone', ornate: true },
      // Floor split on right for shortcut shaft down to Salão do Trono (x: 1360..1540)
      { x: 1540, y: 740, w: 210, h: 280, kind: 'stone', ornate: true },
      { x: 1360, y: 840, w: 180, h: 18, kind: 'oneway' },
      { x: 0, y: 0, w: 1750, h: 75, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 520, kind: 'stone' },
      { x: 1695, y: 0, w: 55, h: 1020, kind: 'stone' },
      // Arena & shrine tiers
      { x: 320, y: 615, w: 210, h: 24, kind: 'floating', ornate: true },
      { x: 1090, y: 615, w: 210, h: 24, kind: 'floating', ornate: true },
      { x: 690, y: 495, w: 320, h: 30, kind: 'stone', ornate: true },
      // High spire alcove reachable after getting Salto Ascensional
      { x: 730, y: 265, w: 240, h: 28, kind: 'stone', ornate: true },
    ],
    shortcuts: [
      {
        id: 'shortcut_tower_throne',
        flag: 'towerShortcutOpen',
        x: 1360,
        y: 740,
        w: 180,
        h: 34,
        switchX: 1290,
        switchY: 740,
        label: 'Alavanca do Atalho ao Trono',
      },
    ],
    swayPlants: [
      { x: 185, y: 740, h: 52, kind: 'fern' },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'c16_1', x: 840, y: 240, size: 'lg', value: 14, hp: 3 },
    ],
    chests: [
      { id: 'chest_16_spire', x: 850, y: 265, rewardFragments: 45, hpBonus: 1 },
    ],
    shrines: [
      {
        id: 'shrine_ascensional',
        x: 850,
        y: 495,
        abilityId: 'salto_ascensional',
        title: 'Altar do Salto Ascensional',
        loreWhisper: 'Os ventos da torre obedecem ao seu chamado. Segure [W / ↑] e pressione [Espaço] para um super salto vertical.',
      },
    ],
    lorePickups: [],
    saveLanterns: [{ id: 'save_16', x: 190, y: 740, label: 'Lanterna do Pináculo' }],
    npcs: [],
    exits: [
      {
        id: 'exit_16_to_15',
        rect: { x: 0, y: 520, w: 55, h: 220 },
        targetRoomId: 'room_15',
        spawnX: 1390,
        spawnY: 325,
        direction: 'left',
        hint: 'Escadaria Real da Torre',
      },
      {
        id: 'exit_16_to_6',
        rect: { x: 1365, y: 965, w: 170, h: 55 },
        targetRoomId: 'room_6',
        spawnX: 1450,
        spawnY: 130,
        direction: 'down',
        hint: 'Atalho: Salão do Trono',
      },
    ],
    enemies: [
      {
        id: 'boss_tower_sentinel',
        type: 'tower_sentinel',
        x: 980,
        y: 620,
        patrolMinX: 280,
        patrolMaxX: 1280,
      },
    ],
    decorations: [
      { kind: 'royal_banner', x: 350, y: 100, h: 190 },
      { kind: 'royal_banner', x: 1350, y: 100, h: 190 },
      { kind: 'rose_window', x: 850, y: 200, scale: 1.5 },
    ],
  },

  // ==================== MINAS DO SILÊNCIO ====================
  room_17: {
    id: 'room_17',
    name: 'Poço das Minas do Silêncio',
    region: 'Minas do Silêncio',
    width: 1600,
    height: 1400,
    theme: 'silence_mines',
    backdropImage: '/assets/aistudio/image_472fa8b2.png',
    mapGrid: { gx: 2, gy: 3, gw: 2, gh: 1 },
    ambientDarkness: 0.44,
    platforms: [
      // Bottom floor split for mine shaft down to Forjas Esquecidas (x: 720..900)
      { x: 0, y: 1260, w: 720, h: 140, kind: 'stone', ornate: true },
      { x: 900, y: 1260, w: 700, h: 140, kind: 'stone', ornate: true },
      { x: 720, y: 1340, w: 180, h: 18, kind: 'oneway' },
      // Ceiling & side walls
      { x: 0, y: 0, w: 1600, h: 80, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 320, kind: 'stone' },
      { x: 0, y: 520, w: 55, h: 880, kind: 'stone' },
      { x: 1545, y: 0, w: 55, h: 640, kind: 'stone' },
      { x: 1545, y: 840, w: 55, h: 560, kind: 'stone' },
      // Mine balconies & wooden scaffolding tiers
      { x: 0, y: 520, w: 460, h: 36, kind: 'stone', ornate: true },
      { x: 520, y: 630, w: 220, h: 24, kind: 'wood' },
      { x: 860, y: 740, w: 260, h: 24, kind: 'wood' },
      { x: 1160, y: 840, w: 440, h: 36, kind: 'stone', ornate: true },
      { x: 420, y: 980, w: 260, h: 26, kind: 'stone', ornate: true },
      { x: 960, y: 1090, w: 260, h: 26, kind: 'wood' },
      { x: 640, y: 1170, w: 160, h: 20, kind: 'oneway' },
      // Upper-right hidden crystal ledge
      { x: 1080, y: 360, w: 360, h: 28, kind: 'stone', ornate: true },
      { x: 880, y: 460, w: 160, h: 20, kind: 'oneway' },
    ],
    movingPlatforms: [
      { id: 'mp_17_lift', x: 740, y: 1220, w: 140, h: 22, endX: 740, endY: 540, speed: 0.5, kind: 'lift' },
    ],
    bouncyMushrooms: [
      { id: 'bm_17_1', x: 310, y: 1260, w: 62, boost: -830 },
    ],
    swayPlants: [
      { x: 170, y: 1260, h: 55, kind: 'fern' },
      { x: 1320, y: 1260, h: 58, kind: 'spore_reed' },
    ],
    destructibles: [
      { id: 'prop_17_cage1', x: 560, y: 150, w: 46, h: 54, kind: 'cage', hp: 2, rewardFragments: 6 },
      { id: 'prop_17_urn1', x: 1360, y: 316, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 5 },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'c17_1', x: 1250, y: 335, size: 'lg', value: 11, hp: 3 },
      { id: 'c17_2', x: 540, y: 955, size: 'md', value: 7, hp: 2 },
    ],
    chests: [
      { id: 'chest_17_mine', x: 1340, y: 360, rewardFragments: 32 },
    ],
    shrines: [],
    lorePickups: [],
    saveLanterns: [{ id: 'save_17', x: 1120, y: 1260, label: 'Lanterna do Poço das Minas' }],
    npcs: [],
    exits: [
      {
        id: 'exit_17_to_8',
        rect: { x: 0, y: 320, w: 55, h: 200 },
        targetRoomId: 'room_8',
        spawnX: 1590,
        spawnY: 635,
        direction: 'left',
        hint: 'Gruta das Raízes Sombrias',
      },
      {
        id: 'exit_17_to_20',
        rect: { x: 720, y: 1345, w: 180, h: 55 },
        targetRoomId: 'room_20',
        spawnX: 540,
        spawnY: 130,
        direction: 'down',
        hint: 'Forjas Esquecidas',
      },
    ],
    enemies: [
      { id: 'e17_crawl_1', type: 'mine_crawler', x: 260, y: 472, patrolMinX: 90, patrolMaxX: 430 },
      { id: 'e17_crawl_2', type: 'mine_crawler', x: 1280, y: 792, patrolMinX: 1170, patrolMaxX: 1480 },
      { id: 'e17_golem_1', type: 'crystal_golem', x: 520, y: 1172, patrolMinX: 200, patrolMaxX: 690 },
      { id: 'e17_crawl_3', type: 'mine_crawler', x: 1240, y: 1212, patrolMinX: 960, patrolMaxX: 1490 },
    ],
    decorations: [
      { kind: 'scaffold', x: 480, y: 80, w: 280, h: 1180 },
      { kind: 'mine_track', x: 80, y: 520, w: 360 },
      { kind: 'mine_track', x: 960, y: 1260, w: 540 },
      { kind: 'hanging_cage', x: 1020, y: 80, h: 220 },
    ],
  },


  // ==================== CIDADE AFUNDADA ====================
  room_19: {
    id: 'room_19',
    name: 'Aquedutos Submersos',
    region: 'Cidade Afundada',
    width: 2300,
    height: 1200,
    theme: 'sunken_city',
    backdropImage: '/assets/aistudio/image_0980d87b.png',
    mapGrid: { gx: 8, gy: 3, gw: 3, gh: 1 },
    ambientDarkness: 0.3,
    platforms: [
      // Left entry basin & deeper submerged floor under bridges
      { x: 0, y: 940, w: 580, h: 260, kind: 'stone', ornate: true },
      { x: 580, y: 1130, w: 860, h: 70, kind: 'stone' },
      // East cathedral quay split at x: 1760..1940 for dive shaft to Santuário Submerso
      { x: 1440, y: 940, w: 320, h: 260, kind: 'stone', ornate: true },
      { x: 1940, y: 940, w: 360, h: 260, kind: 'stone', ornate: true },
      { x: 2060, y: 860, w: 240, h: 80, kind: 'stone', ornate: true },
      { x: 1760, y: 1060, w: 180, h: 18, kind: 'oneway' },
      // Ceiling split for well climb back to Vila Silenciada (x: 1760..1940)
      { x: 0, y: 0, w: 1760, h: 80, kind: 'stone' },
      { x: 1940, y: 0, w: 360, h: 80, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 730, kind: 'stone' },
      // Right wall split at y: 660..860 leading to Santuário das Três Irmãs
      { x: 2245, y: 0, w: 55, h: 660, kind: 'stone' },
      { x: 2245, y: 860, w: 55, h: 340, kind: 'stone' },
      // Sunken bridges & climb tiers up to Vila Silenciada
      { x: 640, y: 845, w: 220, h: 26, kind: 'bridge', ornate: true },
      { x: 1020, y: 845, w: 240, h: 26, kind: 'bridge', ornate: true },
      { x: 1320, y: 740, w: 240, h: 24, kind: 'floating', ornate: true },
      { x: 1755, y: 780, w: 190, h: 22, kind: 'oneway' },
      { x: 1745, y: 600, w: 200, h: 22, kind: 'oneway' },
      { x: 1760, y: 420, w: 190, h: 22, kind: 'oneway' },
      { x: 1750, y: 240, w: 190, h: 22, kind: 'oneway' },
      // Secret upper-left aqueduct terrace
      { x: 180, y: 580, w: 340, h: 28, kind: 'stone', ornate: true },
      { x: 460, y: 710, w: 150, h: 20, kind: 'oneway' },
    ],
    waterZones: [
      { id: 'water_19_sunken', x: 580, y: 860, w: 860, h: 270, kind: 'submerged', secretText: 'Águas submersas conectam os aquedutos ao Santuário das Três Irmãs' },
    ],
    currents: [
      { id: 'cur_19_east', x: 650, y: 970, w: 720, h: 120, vx: 55, vy: 0, label: 'Corrente dos Aquedutos' },
    ],
    bouncyMushrooms: [
      { id: 'bm_19_1', x: 1540, y: 940, w: 66, boost: -870 },
    ],
    swayPlants: [
      { x: 220, y: 940, h: 66, kind: 'fern' },
      { x: 1640, y: 940, h: 64, kind: 'vine' },
    ],
    destructibles: [
      { id: 'prop_19_urn1', x: 310, y: 536, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 6 },
      { id: 'prop_19_cage1', x: 890, y: 150, w: 48, h: 56, kind: 'cage', hp: 2, rewardFragments: 8 },
    ],
    breakableWalls: [],
    barriers: [
      { id: 'barrier_19_1', x: 380, y: 420, w: 26, h: 160, label: 'Barreira Submersa (Passo do Eco)' },
    ],
    crystals: [
      { id: 'c19_1', x: 750, y: 820, size: 'md', value: 8, hp: 2 },
      { id: 'c19_2', x: 1140, y: 820, size: 'lg', value: 10, hp: 3 },
    ],
    chests: [
      { id: 'chest_19_aqueduct', x: 235, y: 580, rewardFragments: 40, hpBonus: 1 },
    ],
    shrines: [],
    lorePickups: [],
    saveLanterns: [{ id: 'save_19', x: 280, y: 940, label: 'Lanterna dos Aquedutos' }],
    npcs: [
      {
        id: 'vespera',
        name: 'Vespera',
        title: 'Guardiã dos Sinos Submersos',
        x: 1580,
        y: 940,
      },
    ],
    exits: [
      {
        id: 'exit_19_to_22',
        rect: { x: 1760, y: 1145, w: 180, h: 55 },
        targetRoomId: 'room_22',
        spawnX: 1520,
        spawnY: 130,
        direction: 'down',
        hint: 'Santuário Submerso',
      },
      {
        id: 'exit_19_to_23',
        rect: { x: 2245, y: 660, w: 55, h: 200 },
        targetRoomId: 'room_23',
        spawnX: 115,
        spawnY: 632,
        direction: 'right',
        hint: 'Santuário das Três Irmãs',
      },
    ],
    enemies: [
      { id: 'e19_knight_1', type: 'drowned_knight', x: 780, y: 1062, patrolMinX: 600, patrolMaxX: 1050 },
      { id: 'e19_eel_1', type: 'crystal_eel', x: 910, y: 950, patrolMinX: 640, patrolMaxX: 1350 },
      { id: 'e19_octo_1', type: 'ruins_octopus', x: 1220, y: 1054, patrolMinX: 1040, patrolMaxX: 1390 },
      { id: 'e19_moth_1', type: 'spectral_moth', x: 960, y: 580, patrolMinX: 640, patrolMaxX: 1440 },
    ],
    decorations: [
      { kind: 'arch', x: 200, y: 690, w: 240, h: 250 },
      { kind: 'echo_mirror', x: 1020, y: 845 },
      { kind: 'hanging_cage', x: 740, y: 80, h: 210 },
      { kind: 'pillar', x: 1460, y: 80, w: 62, h: 860 },
    ],
  },

  // ==================== FORJAS ESQUECIDAS (MINAS DO SILÊNCIO) ====================
  room_20: {
    id: 'room_20',
    name: 'Forjas Esquecidas',
    region: 'Minas do Silêncio',
    width: 2200,
    height: 1100,
    theme: 'silence_mines',
    backdropImage: '/assets/aistudio/image_472fa8b2.png',
    mapGrid: { gx: 2, gy: 4, gw: 3, gh: 1 },
    ambientDarkness: 0.48,
    platforms: [
      { x: 0, y: 880, w: 1620, h: 220, kind: 'stone', ornate: true },
      // East chasm shaft down to Fenda do Abismo (x: 1620..1820)
      { x: 1820, y: 880, w: 380, h: 220, kind: 'stone', ornate: true },
      { x: 1620, y: 980, w: 200, h: 18, kind: 'oneway' },
      // Ceiling split for shaft up to Poço das Minas (x: 460..640)
      { x: 0, y: 0, w: 460, h: 80, kind: 'stone' },
      { x: 640, y: 0, w: 1560, h: 80, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 1100, kind: 'stone' },
      { x: 2145, y: 0, w: 55, h: 1100, kind: 'stone' },
      // Climb platforms back to Poço das Minas
      { x: 455, y: 745, w: 180, h: 22, kind: 'oneway' },
      { x: 465, y: 580, w: 180, h: 22, kind: 'oneway' },
      { x: 450, y: 415, w: 185, h: 22, kind: 'oneway' },
      { x: 465, y: 245, w: 180, h: 22, kind: 'oneway' },
      // Lantern shrine upper forge bridge
      { x: 1050, y: 690, w: 260, h: 28, kind: 'stone', ornate: true },
      { x: 1380, y: 580, w: 260, h: 28, kind: 'floating', ornate: true },
      // Spectral secret bridge revealed by Chama Reveladora
      { x: 750, y: 520, w: 240, h: 24, kind: 'floating', ornate: true, requiresLantern: true },
      { x: 470, y: 495, w: 180, h: 22, kind: 'floating', ornate: true, requiresLantern: true },
      { x: 120, y: 470, w: 260, h: 28, kind: 'stone', ornate: true, requiresLantern: true },
    ],
    movingPlatforms: [
      { id: 'mp_20_lift', x: 860, y: 840, w: 140, h: 22, endX: 860, endY: 640, speed: 0.6, kind: 'lift' },
    ],
    bouncyMushrooms: [
      { id: 'bm_20_1', x: 1940, y: 880, w: 66, boost: -840 },
    ],
    swayPlants: [
      { x: 170, y: 880, h: 54, kind: 'fern' },
    ],
    destructibles: [
      { id: 'prop_20_urn1', x: 1190, y: 646, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 6 },
      { id: 'prop_20_cage1', x: 1480, y: 150, w: 48, h: 56, kind: 'cage', hp: 2, rewardFragments: 8 },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'c20_1', x: 240, y: 445, size: 'lg', value: 12, hp: 3 },
      { id: 'c20_2', x: 1980, y: 855, size: 'md', value: 8, hp: 2 },
    ],
    chests: [
      { id: 'chest_20_forge', x: 185, y: 470, rewardFragments: 45, loreId: 'lore_silence_mines' },
    ],
    shrines: [
      {
        id: 'shrine_lantern',
        x: 1510,
        y: 580,
        abilityId: 'lanterna_abismo',
        title: 'Altar da Chama Reveladora',
        loreWhisper: 'A chama de Nox perfura ilusões. Use [T] para alternar a Chama Reveladora e enxergar pontes invisíveis.',
      },
    ],
    lorePickups: [],
    saveLanterns: [{ id: 'save_20', x: 240, y: 880, label: 'Lanterna das Forjas' }],
    npcs: [
      {
        id: 'kael',
        name: 'Kael',
        title: 'Ferreiro das Profundezas',
        x: 380,
        y: 880,
      },
    ],
    exits: [
      {
        id: 'exit_20_to_17',
        rect: { x: 460, y: 0, w: 180, h: 65 },
        targetRoomId: 'room_17',
        spawnX: 810,
        spawnY: 1185,
        direction: 'up',
        hint: 'Poço das Minas do Silêncio',
      },
      {
        id: 'exit_20_to_21',
        rect: { x: 1620, y: 1045, w: 200, h: 55 },
        targetRoomId: 'room_21',
        spawnX: 250,
        spawnY: 140,
        direction: 'down',
        hint: 'Fenda do Abismo',
      },
    ],
    enemies: [
      { id: 'e20_crawl_1', type: 'mine_crawler', x: 740, y: 832, patrolMinX: 600, patrolMaxX: 980 },
      { id: 'boss_excavator', type: 'excavator_colossus', x: 1320, y: 760, patrolMinX: 960, patrolMaxX: 1580 },
    ],
    decorations: [
      { kind: 'mine_track', x: 140, y: 880, w: 560 },
      { kind: 'scaffold', x: 960, y: 80, w: 320, h: 800 },
      { kind: 'hanging_cage', x: 720, y: 80, h: 240 },
    ],
  },

  // ==================== FENDA DO ABISMO (ABISMO) ====================
  room_21: {
    id: 'room_21',
    name: 'Fenda do Abismo',
    region: 'Abismo',
    width: 2450,
    height: 1150,
    theme: 'deep_abyss',
    backdropImage: '/assets/aistudio/image_1e6a754c.png',
    mapGrid: { gx: 4, gy: 5, gw: 5, gh: 1 },
    ambientDarkness: 0.56,
    platforms: [
      // Left entry ledge from Forjas Esquecidas
      { x: 0, y: 880, w: 460, h: 270, kind: 'stone', ornate: true },
      // Central abyssal boss platform
      { x: 760, y: 860, w: 920, h: 290, kind: 'stone', ornate: true },
      // Right climb ledge to Santuário Submerso
      { x: 1960, y: 880, w: 490, h: 270, kind: 'stone', ornate: true },
      // Ceiling with left & right exit shafts
      { x: 0, y: 0, w: 160, h: 80, kind: 'stone' },
      { x: 340, y: 0, w: 1680, h: 80, kind: 'stone' },
      { x: 2200, y: 0, w: 250, h: 80, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 1150, kind: 'stone' },
      { x: 2395, y: 0, w: 55, h: 1150, kind: 'stone' },
      // Climb rungs back up left shaft (x: 160..340) & right shaft (x: 2020..2200)
      { x: 160, y: 755, w: 180, h: 22, kind: 'oneway' },
      { x: 170, y: 620, w: 180, h: 22, kind: 'oneway' },
      { x: 160, y: 485, w: 185, h: 22, kind: 'oneway' },
      { x: 170, y: 350, w: 180, h: 22, kind: 'oneway' },
      { x: 160, y: 215, w: 180, h: 22, kind: 'oneway' },
      { x: 2015, y: 755, w: 185, h: 22, kind: 'oneway' },
      { x: 2025, y: 620, w: 180, h: 22, kind: 'oneway' },
      { x: 2015, y: 485, w: 185, h: 22, kind: 'oneway' },
      { x: 2025, y: 350, w: 180, h: 22, kind: 'oneway' },
      { x: 2015, y: 215, w: 180, h: 22, kind: 'oneway' },
      // Spectral bridges revealed by Chama Reveladora across the void chasms
      { x: 515, y: 865, w: 190, h: 24, kind: 'floating', ornate: true, requiresLantern: true },
      { x: 1730, y: 865, w: 180, h: 24, kind: 'floating', ornate: true, requiresLantern: true },
      // Arena aerial perches
      { x: 890, y: 715, w: 180, h: 24, kind: 'floating', ornate: true },
      { x: 1360, y: 715, w: 180, h: 24, kind: 'floating', ornate: true },
      { x: 1125, y: 605, w: 190, h: 24, kind: 'floating', ornate: true },
    ],
    hazards: [
      { x: 460, y: 1110, w: 300, h: 40 },
      { x: 1680, y: 1110, w: 280, h: 40 },
    ],
    bouncyMushrooms: [
      { id: 'bm_21_1', x: 390, y: 880, w: 66, boost: -850 },
      { id: 'bm_21_2', x: 2020, y: 880, w: 66, boost: -850 },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'c21_1', x: 1210, y: 580, size: 'lg', value: 15, hp: 3 },
    ],
    chests: [
      { id: 'chest_21_abyss', x: 2280, y: 880, rewardFragments: 80, loreId: 'lore_deep_abyss' },
    ],
    shrines: [],
    lorePickups: [],
    saveLanterns: [{ id: 'save_21', x: 130, y: 880, label: 'Lanterna da Fenda' }],
    npcs: [],
    exits: [
      {
        id: 'exit_21_to_20',
        rect: { x: 160, y: 0, w: 180, h: 65 },
        targetRoomId: 'room_20',
        spawnX: 1720,
        spawnY: 910,
        direction: 'up',
        hint: 'Forjas Esquecidas',
      },
      {
        id: 'exit_21_to_22',
        rect: { x: 2020, y: 0, w: 180, h: 65 },
        targetRoomId: 'room_22',
        spawnX: 340,
        spawnY: 810,
        direction: 'up',
        hint: 'Santuário Submerso',
      },
    ],
    enemies: [
      {
        id: 'boss_abyss_vessel',
        type: 'abyss_vessel',
        x: 1380,
        y: 720,
        patrolMinX: 810,
        patrolMaxX: 1610,
      },
    ],
    decorations: [
      { kind: 'abyss_monolith', x: 840, y: 520, h: 340 },
      { kind: 'abyss_monolith', x: 1580, y: 520, h: 340 },
      { kind: 'rose_window', x: 1220, y: 310, scale: 1.5 },
    ],
  },

  // ==================== SANTUÁRIO SUBMERSO (CIDADE AFUNDADA) ====================
  room_22: {
    id: 'room_22',
    name: 'Santuário Submerso',
    region: 'Cidade Afundada',
    width: 1950,
    height: 1100,
    theme: 'sunken_city',
    backdropImage: '/assets/aistudio/image_57aef723.png',
    mapGrid: { gx: 8, gy: 4, gw: 3, gh: 1 },
    ambientDarkness: 0.34,
    platforms: [
      // Left abyss drop-off shaft to Fenda do Abismo (x: 250..430)
      { x: 0, y: 880, w: 250, h: 220, kind: 'stone', ornate: true },
      { x: 430, y: 880, w: 1520, h: 220, kind: 'stone', ornate: true },
      { x: 250, y: 980, w: 180, h: 18, kind: 'oneway' },
      // Ceiling split for shaft up to Aquedutos Submersos (x: 1430..1610)
      { x: 0, y: 0, w: 1430, h: 80, kind: 'stone' },
      { x: 1610, y: 0, w: 340, h: 80, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 1100, kind: 'stone' },
      // Right wall split at y: 620..880 leading east to Fossa do Leviatã
      { x: 1895, y: 0, w: 55, h: 620, kind: 'stone' },
      { x: 1895, y: 880, w: 55, h: 220, kind: 'stone' },
      // Climb rungs back to Aquedutos Submersos
      { x: 1435, y: 740, w: 175, h: 22, kind: 'oneway' },
      { x: 1425, y: 580, w: 180, h: 22, kind: 'oneway' },
      { x: 1435, y: 420, w: 175, h: 22, kind: 'oneway' },
      { x: 1425, y: 260, w: 180, h: 22, kind: 'oneway' },
      // Submerged arena perches
      { x: 560, y: 740, w: 210, h: 26, kind: 'floating', ornate: true },
      { x: 1020, y: 740, w: 210, h: 26, kind: 'floating', ornate: true },
      { x: 790, y: 615, w: 210, h: 26, kind: 'floating', ornate: true },
    ],
    waterZones: [
      { id: 'water_22_sunken', x: 430, y: 420, w: 1240, h: 465, kind: 'submerged', secretText: 'As naves inundadas abrigam criaturas e o caminho até o Leviatã' },
    ],
    mechanisms: [
      {
        id: 'mech_abyss_bell',
        x: 1730,
        y: 880,
        kind: 'sanctuary_bell',
        label: 'Sino Submerso de Vespera',
      },
    ],
    swayPlants: [
      { x: 640, y: 880, h: 64, kind: 'fern' },
      { x: 1210, y: 880, h: 66, kind: 'spore_reed' },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'c22_1', x: 890, y: 590, size: 'lg', value: 12, hp: 3 },
    ],
    chests: [
      { id: 'chest_22_sunken', x: 125, y: 880, rewardFragments: 45, loreId: 'lore_sunken_city' },
    ],
    shrines: [],
    lorePickups: [],
    saveLanterns: [{ id: 'save_22', x: 1790, y: 880, label: 'Lanterna do Santuário Submerso' }],
    npcs: [],
    exits: [
      {
        id: 'exit_22_to_19',
        rect: { x: 1430, y: 0, w: 180, h: 65 },
        targetRoomId: 'room_19',
        spawnX: 1850,
        spawnY: 980,
        direction: 'up',
        hint: 'Aquedutos Submersos',
      },
      {
        id: 'exit_22_to_21',
        rect: { x: 250, y: 1045, w: 180, h: 55 },
        targetRoomId: 'room_21',
        spawnX: 2110,
        spawnY: 140,
        direction: 'down',
        hint: 'Fenda do Abismo',
      },
      {
        id: 'exit_22_to_24',
        rect: { x: 1895, y: 620, w: 55, h: 260 },
        targetRoomId: 'room_24',
        spawnX: 115,
        spawnY: 772,
        direction: 'right',
        hint: 'Fossa do Leviatã',
      },
    ],
    enemies: [
      { id: 'e22_eel_1', type: 'crystal_eel', x: 680, y: 560, patrolMinX: 460, patrolMaxX: 1180 },
      { id: 'e22_octo_1', type: 'ruins_octopus', x: 1160, y: 804, patrolMinX: 980, patrolMaxX: 1380 },
      { id: 'boss_sunken_warden', type: 'sunken_warden', x: 960, y: 740, patrolMinX: 520, patrolMaxX: 1320 },
    ],
    decorations: [
      { kind: 'arch', x: 660, y: 610, w: 260, h: 270 },
      { kind: 'arch', x: 1080, y: 610, w: 260, h: 270 },
      { kind: 'hanging_cage', x: 880, y: 80, h: 220 },
    ],
  },

  // ==================== SANTUÁRIO DAS TRÊS IRMÃS (CIDADE AFUNDADA) ====================
  room_23: {
    id: 'room_23',
    name: 'Santuário das Três Irmãs',
    region: 'Cidade Afundada',
    width: 2100,
    height: 1150,
    theme: 'sunken_city',
    backdropImage: '/assets/aistudio/image_6082558a.png',
    mapGrid: { gx: 11, gy: 3, gw: 2, gh: 1 },
    ambientDarkness: 0.28,
    platforms: [
      // Left entry ledge from Aquedutos Submersos
      { x: 0, y: 700, w: 220, h: 450, kind: 'stone', ornate: true },
      // Floor split at x: 1620..1800 for dive shaft down to Fossa do Leviatã
      { x: 220, y: 1040, w: 1400, h: 110, kind: 'stone', ornate: true },
      { x: 1800, y: 1040, w: 300, h: 110, kind: 'stone', ornate: true },
      { x: 1620, y: 1085, w: 180, h: 18, kind: 'oneway' },
      // Ceiling & walls
      { x: 0, y: 0, w: 2100, h: 80, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 500, kind: 'stone' },
      { x: 0, y: 700, w: 55, h: 450, kind: 'stone' },
      { x: 2045, y: 0, w: 55, h: 1150, kind: 'stone' },
      // Submerged ledges & upper sanctuary air dais
      { x: 430, y: 690, w: 200, h: 24, kind: 'floating', ornate: true },
      { x: 1440, y: 690, w: 200, h: 24, kind: 'floating', ornate: true },
      { x: 920, y: 240, w: 260, h: 26, kind: 'stone', ornate: true },
    ],
    waterZones: [
      { id: 'water_23_sisters', x: 220, y: 260, w: 1825, h: 785, kind: 'submerged', secretText: 'As Três Irmãs das Profundezas aguardam neste santuário submerso' },
    ],
    currents: [
      { id: 'cur_23_left', x: 260, y: 380, w: 220, h: 460, vx: 65, vy: -35, label: 'Corrente das Marés' },
      { id: 'cur_23_right', x: 1470, y: 380, w: 220, h: 460, vx: -65, vy: -35, label: 'Corrente das Marés' },
    ],
    swayPlants: [
      { x: 320, y: 1040, h: 72, kind: 'spore_reed' },
      { x: 740, y: 1040, h: 68, kind: 'vine' },
      { x: 1320, y: 1040, h: 72, kind: 'spore_reed' },
    ],
    clues: [
      {
        id: 'clue_23_sisters',
        x: 165,
        y: 700,
        clueId: 'clue_three_sisters',
        label: 'Inscrição das Três Marés',
        kind: 'inscription',
      },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'c23_1', x: 520, y: 665, size: 'md', value: 10, hp: 2 },
      { id: 'c23_2', x: 1540, y: 665, size: 'md', value: 10, hp: 2 },
    ],
    chests: [
      { id: 'chest_23_sisters', x: 1050, y: 240, rewardFragments: 75, loreId: 'lore_three_sisters' },
    ],
    shrines: [],
    lorePickups: [],
    saveLanterns: [{ id: 'save_23', x: 120, y: 700, label: 'Lanterna das Três Marés' }],
    npcs: [],
    exits: [
      {
        id: 'exit_23_to_19',
        rect: { x: 0, y: 500, w: 55, h: 200 },
        targetRoomId: 'room_19',
        spawnX: 2150,
        spawnY: 792,
        direction: 'left',
        hint: 'Aquedutos Submersos',
      },
      {
        id: 'exit_23_to_24',
        rect: { x: 1620, y: 1095, w: 180, h: 55 },
        targetRoomId: 'room_24',
        spawnX: 1710,
        spawnY: 130,
        direction: 'down',
        hint: 'Fossa do Leviatã',
      },
    ],
    enemies: [
      { id: 'boss_siren_nerissa', type: 'siren_nerissa', x: 1120, y: 560, patrolMinX: 360, patrolMaxX: 1680 },
      { id: 'boss_siren_meliora', type: 'siren_meliora', x: 760, y: 460, patrolMinX: 360, patrolMaxX: 1680 },
      { id: 'boss_siren_thalassa', type: 'siren_thalassa', x: 1380, y: 520, patrolMinX: 360, patrolMaxX: 1680 },
    ],
    decorations: [
      { kind: 'arch', x: 640, y: 680, w: 300, h: 360 },
      { kind: 'arch', x: 1120, y: 680, w: 300, h: 360 },
      { kind: 'pillar', x: 960, y: 80, w: 68, h: 160 },
    ],
  },

  // ==================== FOSSA DO LEVIATÃ (CIDADE AFUNDADA) ====================
  room_24: {
    id: 'room_24',
    name: 'Fossa do Leviatã',
    region: 'Cidade Afundada',
    width: 2400,
    height: 1200,
    theme: 'sunken_city',
    backdropImage: '/assets/aistudio/image_ff5e3d14.png',
    mapGrid: { gx: 11, gy: 4, gw: 2, gh: 1 },
    ambientDarkness: 0.38,
    platforms: [
      // Left entry ledge from Santuário Submerso
      { x: 0, y: 840, w: 220, h: 360, kind: 'stone', ornate: true },
      // Deep abyssal trench floor & eastern relic platform
      { x: 220, y: 1060, w: 2180, h: 140, kind: 'stone', ornate: true },
      { x: 1980, y: 920, w: 420, h: 140, kind: 'stone', ornate: true },
      // Ceiling split for shaft up to Santuário das Três Irmãs (x: 1620..1800)
      { x: 0, y: 0, w: 1620, h: 80, kind: 'stone' },
      { x: 1800, y: 0, w: 600, h: 80, kind: 'stone' },
      // Left exit wall opening (y: 620..840)
      { x: 0, y: 0, w: 55, h: 620, kind: 'stone' },
      { x: 0, y: 840, w: 55, h: 360, kind: 'stone' },
      { x: 2345, y: 0, w: 55, h: 1200, kind: 'stone' },
      // Broken sunken bridge spans & depth perches
      { x: 520, y: 790, w: 360, h: 28, kind: 'bridge', ornate: true },
      { x: 1180, y: 730, w: 380, h: 28, kind: 'bridge', ornate: true },
      { x: 1630, y: 540, w: 160, h: 22, kind: 'oneway' },
      { x: 1625, y: 310, w: 170, h: 22, kind: 'oneway' },
    ],
    waterZones: [
      { id: 'water_24_leviathan', x: 220, y: 180, w: 2125, h: 885, kind: 'submerged', secretText: 'Fossa profunda onde o Leviatã Esquecido dorme' },
    ],
    currents: [
      { id: 'cur_24_trench', x: 740, y: 880, w: 780, h: 150, vx: -85, vy: 0, label: 'Corrente da Fossa' },
    ],
    swayPlants: [
      { x: 380, y: 1060, h: 72, kind: 'vine' },
      { x: 1020, y: 1060, h: 78, kind: 'spore_reed' },
      { x: 1820, y: 1060, h: 70, kind: 'vine' },
    ],
    clues: [
      {
        id: 'clue_24_leviathan',
        x: 165,
        y: 840,
        clueId: 'clue_forgotten_leviathan',
        label: 'Ossada Ancestral',
        kind: 'echo_stone',
      },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'c24_1', x: 700, y: 765, size: 'md', value: 12, hp: 2 },
      { id: 'c24_2', x: 1380, y: 705, size: 'lg', value: 14, hp: 3 },
    ],
    chests: [
      { id: 'chest_24_leviathan', x: 2210, y: 920, rewardFragments: 95, hpBonus: 1, loreId: 'lore_forgotten_leviathan' },
    ],
    shrines: [],
    lorePickups: [],
    saveLanterns: [{ id: 'save_24', x: 120, y: 840, label: 'Lanterna da Fossa Profunda' }],
    npcs: [],
    exits: [
      {
        id: 'exit_24_to_22',
        rect: { x: 0, y: 620, w: 55, h: 220 },
        targetRoomId: 'room_22',
        spawnX: 1800,
        spawnY: 812,
        direction: 'left',
        hint: 'Santuário Submerso',
      },
      {
        id: 'exit_24_to_23',
        rect: { x: 1620, y: 0, w: 180, h: 65 },
        targetRoomId: 'room_23',
        spawnX: 1710,
        spawnY: 960,
        direction: 'up',
        hint: 'Santuário das Três Irmãs',
      },
    ],
    enemies: [
      { id: 'e24_eel_1', type: 'crystal_eel', x: 640, y: 460, patrolMinX: 340, patrolMaxX: 1020 },
      { id: 'e24_octo_1', type: 'ruins_octopus', x: 860, y: 984, patrolMinX: 540, patrolMaxX: 1220 },
      { id: 'boss_forgotten_leviathan', type: 'forgotten_leviathan', x: 1480, y: 560, patrolMinX: 440, patrolMaxX: 2080 },
    ],
    decorations: [
      { kind: 'abyss_monolith', x: 480, y: 720, h: 340 },
      { kind: 'abyss_monolith', x: 1880, y: 720, h: 340 },
      { kind: 'hanging_cage', x: 1040, y: 80, h: 260 },
    ],
  },

  // ==================== FASE 1: MISSÃO 2 — RUÍNAS SILENCIOSAS ====================
  p1_ruins: {
    id: 'p1_ruins',
    name: 'Ruínas Silenciosas',
    region: 'Ruínas Silenciosas',
    width: 2350,
    height: 980,
    theme: 'silent_ruins',
    mapGrid: { gx: 2, gy: 2, gw: 2, gh: 1 },
    ambientDarkness: 0.34,
    platforms: [
      // Left archway terrace -> broken stone bridge over mist -> right moss terrace
      { x: 0, y: 740, w: 1040, h: 240, kind: 'stone', ornate: true },
      { x: 1260, y: 740, w: 460, h: 240, kind: 'stone', ornate: true },
      { x: 1900, y: 740, w: 450, h: 240, kind: 'stone', ornate: true },
      // Broken bridge deck + flush shaft bridge over downward shaft to Cavernas Subterrâneas (x: 1720..1900)
      { x: 1040, y: 740, w: 220, h: 24, kind: 'bridge', ornate: true },
      { x: 1720, y: 740, w: 180, h: 18, kind: 'oneway' },
      { x: 1720, y: 830, w: 180, h: 18, kind: 'oneway' },
      // Perimeter walls (open sky & ceiling arches)
      { x: 0, y: 0, w: 2350, h: 72, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 520, kind: 'stone' },
      { x: 2295, y: 0, w: 55, h: 520, kind: 'stone' },
      // Elevated mossy stone alcoves & hidden candle balcony
      { x: 350, y: 615, w: 220, h: 24, kind: 'floating', ornate: true },
      { x: 650, y: 505, w: 260, h: 28, kind: 'stone', ornate: true },
      { x: 1370, y: 605, w: 220, h: 24, kind: 'floating', ornate: true },
      { x: 1580, y: 475, w: 250, h: 26, kind: 'stone', ornate: true },
      { x: 960, y: 390, w: 200, h: 22, kind: 'floating', ornate: true, requiresLantern: true },
    ],
    swayPlants: [
      { x: 240, y: 740, h: 66, kind: 'vine' },
      { x: 580, y: 740, h: 54, kind: 'fern' },
      { x: 920, y: 740, h: 70, kind: 'spore_reed' },
      { x: 1520, y: 740, h: 62, kind: 'fern' },
      { x: 2090, y: 740, h: 64, kind: 'vine' },
    ],
    destructibles: [
      { id: 'prop_p1_ruins_urn1', x: 760, y: 461, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 6 },
      { id: 'prop_p1_ruins_urn2', x: 1480, y: 696, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 5 },
    ],
    breakableWalls: [
      { id: 'wall_p1_ruins_secret', x: 865, y: 365, w: 42, h: 140, hp: 3, maxHp: 3 },
    ],
    barriers: [],
    crystals: [
      { id: 'cp1_ruins_1', x: 460, y: 590, size: 'md', value: 6, hp: 2 },
      { id: 'cp1_ruins_2', x: 1480, y: 580, size: 'md', value: 7, hp: 2 },
      { id: 'cp1_ruins_3', x: 1680, y: 450, size: 'lg', value: 9, hp: 3 },
    ],
    chests: [
      { id: 'chest_p1_ruins', x: 705, y: 505, rewardFragments: 24, loreId: 'lore_p1_ruins' },
      { id: 'chest_p1_ruins_lantern', x: 1055, y: 390, rewardFragments: 32, hpBonus: 1 },
    ],
    shrines: [],
    lorePickups: [],
    saveLanterns: [
      { id: 'save_p1_ruins', x: 240, y: 740, label: 'Lanterna das Ruínas Silenciosas' },
    ],
    npcs: [
      {
        id: 'triss',
        name: 'Triss',
        title: 'Bruxa das Ruínas',
        x: 1320,
        y: 740,
      },
    ],
    exits: [
      {
        id: 'exit_p1_ruins_to_0',
        rect: { x: 0, y: 520, w: 55, h: 220 },
        targetRoomId: 'room_0',
        spawnX: 2230,
        spawnY: 645,
        direction: 'left',
        hint: 'Vale dos Esquecidos',
      },
      {
        id: 'exit_p1_ruins_to_village',
        rect: { x: 2295, y: 520, w: 55, h: 220 },
        targetRoomId: 'p1_village',
        spawnX: 115,
        spawnY: 660,
        direction: 'right',
        hint: 'Vilarejo Abandonado',
      },
      {
        id: 'exit_p1_ruins_to_roots',
        rect: { x: 1720, y: 920, w: 180, h: 60 },
        targetRoomId: 'p1_under_roots',
        spawnX: 460,
        spawnY: 130,
        direction: 'down',
        hint: 'Cavernas Subterrâneas',
      },
    ],
    enemies: [
      { id: 'ep1_r_mite1', type: 'pitch_mite', x: 560, y: 710, patrolMinX: 380, patrolMaxX: 940, behavior: 'patrol', detectRange: 240 },
      { id: 'ep1_r_moth1', type: 'ash_moth', x: 860, y: 635, patrolMinX: 720, patrolMaxX: 1020, behavior: 'ambush', detectRange: 230 },
      { id: 'ep1_r_specmoth1', type: 'spectral_moth', x: 1120, y: 470, patrolMinX: 900, patrolMaxX: 1420, behavior: 'patrol', detectRange: 290 },
      { id: 'ep1_r_crow1', type: 'ash_crow', x: 1520, y: 662, patrolMinX: 1420, patrolMaxX: 1700, behavior: 'patrol', detectRange: 270 },
      { id: 'ep1_r_slug1', type: 'moss_slug', x: 2080, y: 702, patrolMinX: 1940, patrolMaxX: 2240, behavior: 'ambush', detectRange: 240 },
    ],
    decorations: [
      { kind: 'arch', x: 150, y: 500, w: 220, h: 240 },
      { kind: 'pillar', x: 610, y: 72, w: 58, h: 668 },
      { kind: 'broken_pillar', x: 1450, y: 510, w: 60, h: 230 },
      { kind: 'lamp', x: 760, y: 590 },
      { kind: 'gnarled_roots', x: 1840, y: 480, w: 210, h: 260, scale: -1 },
    ],
  },

  // ==================== FASE 1: MISSÃO 3 — VILAREJO ABANDONADO ====================
  p1_village: {
    id: 'p1_village',
    name: 'Vilarejo Abandonado',
    region: 'Vilarejo Abandonado',
    width: 2450,
    height: 1000,
    theme: 'abandoned_village',
    mapGrid: { gx: 4, gy: 2, gw: 2, gh: 1 },
    ambientDarkness: 0.3,
    platforms: [
      { x: 0, y: 760, w: 2450, h: 240, kind: 'stone', ornate: true },
      // Open misty gothic sky ceiling & boundary walls
      { x: 0, y: 0, w: 940, h: 65, kind: 'stone' },
      { x: 1120, y: 0, w: 1330, h: 65, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 540, kind: 'stone' },
      { x: 2395, y: 0, w: 55, h: 540, kind: 'stone' },
      // Peaked cottage balconies & rooftop bridges
      { x: 380, y: 635, w: 240, h: 24, kind: 'wood' },
      { x: 690, y: 530, w: 280, h: 26, kind: 'stone', ornate: true },
      { x: 1020, y: 425, w: 240, h: 24, kind: 'wood' },
      { x: 960, y: 270, w: 170, h: 20, kind: 'oneway' },
      { x: 1440, y: 580, w: 280, h: 26, kind: 'stone', ornate: true },
      { x: 1810, y: 650, w: 210, h: 22, kind: 'wood' },
    ],
    swayPlants: [
      { x: 250, y: 760, h: 54, kind: 'fern' },
      { x: 1210, y: 760, h: 62, kind: 'vine' },
      { x: 2180, y: 760, h: 58, kind: 'fern' },
    ],
    destructibles: [
      { id: 'prop_p1_vil_urn1', x: 780, y: 486, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 6 },
      { id: 'prop_p1_vil_urn2', x: 1620, y: 716, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 5 },
    ],
    breakableWalls: [
      { id: 'wall_p1_vil_roof', x: 1390, y: 455, w: 42, h: 150, hp: 3, maxHp: 3 },
    ],
    barriers: [],
    crystals: [
      { id: 'cp1_v_1', x: 500, y: 610, size: 'md', value: 6, hp: 2 },
      { id: 'cp1_v_2', x: 1140, y: 400, size: 'lg', value: 9, hp: 3 },
      { id: 'cp1_v_3', x: 1915, y: 625, size: 'md', value: 7, hp: 2 },
    ],
    chests: [
      { id: 'chest_p1_village', x: 1545, y: 580, rewardFragments: 26, loreId: 'lore_p1_village' },
    ],
    shrines: [],
    lorePickups: [],
    saveLanterns: [
      { id: 'save_p1_village', x: 1730, y: 760, label: 'Lanterna do Vilarejo' },
    ],
    npcs: [
      {
        id: 'kuro',
        name: 'Mercador',
        title: 'Mercador das Sombras',
        x: 1240,
        y: 760,
      },
    ],
    exits: [
      {
        id: 'exit_p1_village_to_ruins',
        rect: { x: 0, y: 540, w: 55, h: 220 },
        targetRoomId: 'p1_ruins',
        spawnX: 2170,
        spawnY: 645,
        direction: 'left',
        hint: 'Ruínas Silenciosas',
      },
      {
        id: 'exit_p1_village_to_pass',
        rect: { x: 2395, y: 540, w: 55, h: 220 },
        targetRoomId: 'p1_ancient_pass',
        spawnX: 115,
        spawnY: 645,
        direction: 'right',
        hint: 'Caminho Antigo',
      },
      {
        id: 'exit_p1_village_to_library',
        rect: { x: 940, y: 0, w: 180, h: 65 },
        targetRoomId: 'p1_library',
        spawnX: 430,
        spawnY: 880,
        direction: 'up',
        requiresAbility: 'salto_espectral',
        hint: 'Biblioteca Esquecida (Salto Espectral)',
      },
    ],
    enemies: [
      { id: 'ep1_v_mite1', type: 'pitch_mite', x: 620, y: 730, patrolMinX: 400, patrolMaxX: 960, behavior: 'patrol', detectRange: 250 },
      { id: 'ep1_v_moth1', type: 'ash_moth', x: 920, y: 455, patrolMinX: 740, patrolMaxX: 1140, behavior: 'ambush', detectRange: 240 },
      { id: 'ep1_v_leaper1', type: 'spore_leaper', x: 1540, y: 532, patrolMinX: 1450, patrolMaxX: 1700, behavior: 'patrol', detectRange: 240 },
      { id: 'ep1_v_crow2', type: 'ash_crow', x: 2040, y: 682, patrolMinX: 1860, patrolMaxX: 2300, behavior: 'guard', detectRange: 270 },
    ],
    decorations: [
      { kind: 'ruined_cottage', x: 340, y: 550, w: 260, h: 210 },
      { kind: 'ruined_cottage', x: 1420, y: 540, w: 290, h: 220 },
      { kind: 'ruined_cottage', x: 1940, y: 550, w: 260, h: 210 },
      { kind: 'lamp', x: 1240, y: 590 },
      { kind: 'lamp', x: 1730, y: 590 },
    ],
  },

  // ==================== FASE 1: MISSÃO 4 — CAMINHO ANTIGO (1º MINI-CHEFE) ====================
  p1_ancient_pass: {
    id: 'p1_ancient_pass',
    name: 'Caminho Antigo',
    region: 'Caminho Antigo',
    width: 2400,
    height: 1040,
    theme: 'ancient_passage_p1',
    mapGrid: { gx: 6, gy: 2, gw: 2, gh: 1 },
    ambientDarkness: 0.36,
    platforms: [
      // Split floor for vertical shaft down to Cavernas Subterrâneas (x: 880..1080)
      { x: 0, y: 780, w: 880, h: 260, kind: 'stone', ornate: true },
      { x: 1080, y: 780, w: 1320, h: 260, kind: 'stone', ornate: true },
      { x: 880, y: 890, w: 200, h: 18, kind: 'oneway' },
      // Ceiling & walls (right wall split for high Biblioteca exit & lower Passagem dos Cristais shortcut)
      { x: 0, y: 0, w: 2400, h: 78, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 560, kind: 'stone' },
      { x: 2345, y: 0, w: 55, h: 270, kind: 'stone' },
      { x: 2345, y: 470, w: 55, h: 110, kind: 'stone' },
      // Timber scaffolding & carved stone crystal ledges
      { x: 330, y: 660, w: 210, h: 22, kind: 'wood' },
      { x: 610, y: 555, w: 250, h: 28, kind: 'stone', ornate: true },
      { x: 960, y: 645, w: 180, h: 22, kind: 'floating', ornate: true },
      { x: 1220, y: 530, w: 280, h: 30, kind: 'stone', ornate: true },
      { x: 1580, y: 420, w: 240, h: 26, kind: 'floating', ornate: true },
      { x: 1920, y: 470, w: 480, h: 32, kind: 'stone', ornate: true },
      // Shrine high platform
      { x: 260, y: 430, w: 260, h: 28, kind: 'stone', ornate: true },
    ],
    swayPlants: [
      { x: 210, y: 780, h: 55, kind: 'fern' },
      { x: 1160, y: 780, h: 64, kind: 'spore_reed' },
      { x: 2020, y: 780, h: 60, kind: 'vine' },
    ],
    destructibles: [
      { id: 'prop_p1_pass_cage1', x: 710, y: 150, w: 46, h: 54, kind: 'cage', hp: 2, rewardFragments: 7 },
    ],
    breakableWalls: [],
    barriers: [
      { id: 'barrier_p1_pass_1', x: 1860, y: 270, w: 26, h: 200, label: 'Barreira do Caminho Antigo (Passo do Eco)' },
    ],
    crystals: [
      { id: 'cp1_ap_1', x: 420, y: 635, size: 'md', value: 6, hp: 2 },
      { id: 'cp1_ap_2', x: 1350, y: 505, size: 'lg', value: 9, hp: 3 },
      { id: 'cp1_ap_3', x: 1690, y: 395, size: 'lg', value: 10, hp: 3 },
    ],
    chests: [
      { id: 'chest_p1_pass_shard', x: 375, y: 430, rewardFragments: 32, hpBonus: 1 },
    ],
    shrines: [
      {
        id: 'shrine_p1_double_jump',
        x: 735,
        y: 555,
        abilityId: 'salto_espectral',
        title: 'Altar do Salto Espectral',
        loreWhisper: 'A energia violeta da lanterna condensa-se sob seus passos. Agora Nox alcança lugares elevados com o segundo salto.',
      },
    ],
    lorePickups: [],
    saveLanterns: [
      { id: 'save_p1_ancient_pass', x: 260, y: 780, label: 'Lanterna do Caminho Antigo' },
    ],
    npcs: [],
    exits: [
      {
        id: 'exit_p1_pass_to_village',
        rect: { x: 0, y: 560, w: 55, h: 220 },
        targetRoomId: 'p1_village',
        spawnX: 2270,
        spawnY: 660,
        direction: 'left',
        hint: 'Vilarejo Abandonado',
      },
      {
        id: 'exit_p1_pass_to_roots',
        rect: { x: 880, y: 980, w: 200, h: 60 },
        targetRoomId: 'p1_under_roots',
        spawnX: 1120,
        spawnY: 130,
        direction: 'down',
        hint: 'Cavernas Subterrâneas',
      },
      {
        id: 'exit_p1_pass_to_library',
        rect: { x: 2345, y: 270, w: 55, h: 200 },
        targetRoomId: 'p1_library',
        spawnX: 115,
        spawnY: 790,
        direction: 'right',
        hint: 'Biblioteca Esquecida',
      },
      {
        id: 'exit_p1_pass_to_room1',
        rect: { x: 2345, y: 580, w: 55, h: 200 },
        targetRoomId: 'room_1',
        spawnX: 120,
        spawnY: 640,
        direction: 'right',
        hint: 'Passagem dos Cristais (Atalho)',
      },
    ],
    enemies: [
      { id: 'ep1_ap_slug1', type: 'moss_slug', x: 520, y: 742, patrolMinX: 340, patrolMaxX: 820, behavior: 'patrol', detectRange: 250 },
      { id: 'ep1_ap_moth1', type: 'ash_moth', x: 690, y: 460, patrolMinX: 540, patrolMaxX: 920, behavior: 'ambush', detectRange: 240 },
      { id: 'ep1_ap_drift1', type: 'spore_drifter', x: 1080, y: 410, patrolMinX: 840, patrolMaxX: 1440, behavior: 'patrol', detectRange: 290 },
      {
        id: 'miniboss_crystal_watcher',
        type: 'crystal_watcher_miniboss',
        x: 1680,
        y: 672,
        patrolMinX: 1180,
        patrolMaxX: 2210,
        behavior: 'guard',
        detectRange: 440,
      },
    ],
    decorations: [
      { kind: 'scaffold', x: 280, y: 78, w: 340, h: 702 },
      { kind: 'scaffold', x: 1240, y: 78, w: 420, h: 702 },
      { kind: 'orb', x: 1350, y: 360 },
      { kind: 'chain', x: 1620, y: 78, h: 210 },
    ],
  },

  // ==================== FASE 1: MISSÃO 5 — CAVERNAS SUBTERRÂNEAS ====================
  p1_under_roots: {
    id: 'p1_under_roots',
    name: 'Cavernas Subterrâneas',
    region: 'Cavernas Subterrâneas',
    width: 2350,
    height: 1320,
    theme: 'subterranean_roots',
    mapGrid: { gx: 4, gy: 3, gw: 3, gh: 1 },
    ambientDarkness: 0.42,
    platforms: [
      // Multi-tiered subterranean root bridges & lower floor
      { x: 0, y: 1140, w: 940, h: 180, kind: 'stone', ornate: true },
      { x: 1140, y: 1140, w: 1210, h: 180, kind: 'stone', ornate: true },
      { x: 940, y: 1240, w: 200, h: 18, kind: 'oneway' },
      // Ceiling splits: west climb to Ruínas Silenciosas (x: 380..540), mid climb to Caminho Antigo (x: 1030..1210)
      { x: 0, y: 0, w: 380, h: 75, kind: 'stone' },
      { x: 540, y: 0, w: 490, h: 75, kind: 'stone' },
      { x: 1210, y: 0, w: 1140, h: 75, kind: 'stone' },
      // Walls (west lower secret back to room_0, east climb up to Biblioteca)
      { x: 0, y: 0, w: 55, h: 920, kind: 'stone' },
      { x: 2295, y: 0, w: 55, h: 920, kind: 'stone' },
      // Vertical twisted root ledges & wooden scaffold platforms
      { x: 350, y: 980, w: 220, h: 24, kind: 'wood' },
      { x: 640, y: 860, w: 230, h: 26, kind: 'floating', ornate: true },
      { x: 340, y: 720, w: 220, h: 24, kind: 'stone', ornate: true },
      { x: 620, y: 580, w: 210, h: 24, kind: 'wood' },
      { x: 370, y: 440, w: 220, h: 24, kind: 'oneway' },
      { x: 380, y: 260, w: 200, h: 22, kind: 'oneway' },
      { x: 1020, y: 960, w: 220, h: 24, kind: 'wood' },
      { x: 1320, y: 840, w: 260, h: 28, kind: 'stone', ornate: true },
      { x: 1030, y: 690, w: 210, h: 22, kind: 'oneway' },
      { x: 1020, y: 490, w: 200, h: 22, kind: 'oneway' },
      { x: 1030, y: 290, w: 190, h: 22, kind: 'oneway' },
      { x: 1680, y: 960, w: 250, h: 26, kind: 'floating', ornate: true },
      { x: 1960, y: 830, w: 240, h: 26, kind: 'stone', ornate: true },
    ],
    movingPlatforms: [
      { id: 'mp_p1_roots_lift', x: 1560, y: 1090, w: 130, h: 22, endX: 1560, endY: 660, speed: 0.55, kind: 'lift' },
    ],
    bouncyMushrooms: [
      { id: 'bm_p1_r1', x: 780, y: 1140, w: 66, boost: -860, color: '#C084FC' },
      { id: 'bm_p1_r2', x: 1840, y: 1140, w: 66, boost: -860, color: '#E879F9' },
    ],
    swayPlants: [
      { x: 260, y: 1140, h: 70, kind: 'vine' },
      { x: 1320, y: 1140, h: 74, kind: 'spore_reed' },
      { x: 2080, y: 1140, h: 66, kind: 'fern' },
    ],
    destructibles: [
      { id: 'prop_p1_roots_pod1', x: 510, y: 1094, w: 42, h: 46, kind: 'spore_pod', hp: 1, rewardFragments: 6 },
      { id: 'prop_p1_roots_cage1', x: 1440, y: 786, w: 46, h: 54, kind: 'cage', hp: 2, rewardFragments: 7 },
    ],
    breakableWalls: [
      { id: 'wall_p1_roots_west', x: 85, y: 940, w: 44, h: 200, hp: 3, maxHp: 3 },
    ],
    barriers: [],
    crystals: [
      { id: 'cp1_ur_1', x: 450, y: 695, size: 'md', value: 7, hp: 2 },
      { id: 'cp1_ur_2', x: 1450, y: 815, size: 'lg', value: 10, hp: 3 },
      { id: 'cp1_ur_3', x: 2080, y: 805, size: 'md', value: 8, hp: 2 },
    ],
    chests: [
      { id: 'chest_p1_roots_lore', x: 750, y: 860, rewardFragments: 28, loreId: 'lore_p1_under_roots' },
    ],
    shrines: [
      {
        id: 'shrine_p1_lance',
        x: 2080,
        y: 830,
        abilityId: 'lanca_abissal',
        title: 'Altar da Lança Etérea',
        loreWhisper: 'As raízes cristalinas moldam sua luz violeta em lança perfurante [F / C].',
      },
    ],
    lorePickups: [],
    saveLanterns: [
      { id: 'save_p1_under_roots', x: 240, y: 1140, label: 'Lanterna sob as Raízes' },
    ],
    npcs: [],
    exits: [
      {
        id: 'exit_p1_roots_to_ruins',
        rect: { x: 380, y: 0, w: 160, h: 65 },
        targetRoomId: 'p1_ruins',
        spawnX: 1810,
        spawnY: 740,
        direction: 'up',
        hint: 'Ruínas Silenciosas',
      },
      {
        id: 'exit_p1_roots_to_pass',
        rect: { x: 1030, y: 0, w: 180, h: 65 },
        targetRoomId: 'p1_ancient_pass',
        spawnX: 980,
        spawnY: 790,
        direction: 'up',
        hint: 'Caminho Antigo',
      },
      {
        id: 'exit_p1_roots_to_0',
        rect: { x: 0, y: 920, w: 55, h: 220 },
        targetRoomId: 'room_0',
        spawnX: 1990,
        spawnY: 640,
        direction: 'left',
        hint: 'Atalho: Vale dos Esquecidos',
      },
      {
        id: 'exit_p1_roots_to_library',
        rect: { x: 2295, y: 920, w: 55, h: 220 },
        targetRoomId: 'p1_library',
        spawnX: 115,
        spawnY: 960,
        direction: 'right',
        hint: 'Biblioteca Esquecida',
      },
    ],
    enemies: [
      { id: 'ep1_ur_root1', type: 'wandering_root', x: 640, y: 1084, patrolMinX: 380, patrolMaxX: 900, behavior: 'patrol', detectRange: 240 },
      { id: 'ep1_ur_mite1', type: 'pitch_mite', x: 1410, y: 1110, patrolMinX: 1200, patrolMaxX: 1720, behavior: 'ambush', detectRange: 240 },
      { id: 'ep1_ur_drift1', type: 'spore_drifter', x: 960, y: 580, patrolMinX: 660, patrolMaxX: 1340, behavior: 'patrol', detectRange: 280 },
      { id: 'ep1_ur_fungus1', type: 'ancient_fungus', x: 1990, y: 1056, patrolMinX: 1850, patrolMaxX: 2220, behavior: 'guard', detectRange: 260 },
    ],
    decorations: [
      { kind: 'gnarled_roots', x: 140, y: 800, w: 240, h: 340, scale: 1 },
      { kind: 'gnarled_roots', x: 1240, y: 800, w: 260, h: 340, scale: -1 },
      { kind: 'glowing_mushroom', x: 420, y: 1140 },
      { kind: 'glowing_mushroom', x: 1720, y: 1140 },
    ],
  },

  // ==================== FASE 1: MISSÃO 6 — BIBLIOTECA ESQUECIDA ====================
  p1_library: {
    id: 'p1_library',
    name: 'Biblioteca Esquecida',
    region: 'Biblioteca Esquecida',
    width: 2400,
    height: 1080,
    theme: 'forgotten_library',
    mapGrid: { gx: 8, gy: 2, gw: 2, gh: 1 },
    ambientDarkness: 0.3,
    platforms: [
      // Lower archive floor + flush drop-bridge over Vilarejo shaft (walk across or press Down to descend)
      { x: 0, y: 980, w: 340, h: 100, kind: 'stone', ornate: true },
      { x: 520, y: 980, w: 1880, h: 100, kind: 'stone', ornate: true },
      { x: 340, y: 980, w: 180, h: 18, kind: 'oneway' },
      { x: 340, y: 1020, w: 180, h: 18, kind: 'oneway' },
      // Mid archive terrace from Caminho Antigo
      { x: 0, y: 860, w: 300, h: 32, kind: 'stone', ornate: true },
      { x: 0, y: 0, w: 2400, h: 72, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 660, kind: 'stone' },
      { x: 2345, y: 0, w: 55, h: 760, kind: 'stone' },
      // Central grand skylight staircase steps & upper library catwalks
      { x: 640, y: 865, w: 220, h: 24, kind: 'wood' },
      { x: 920, y: 760, w: 280, h: 26, kind: 'stone', ornate: true },
      { x: 1240, y: 655, w: 240, h: 24, kind: 'wood' },
      { x: 1520, y: 550, w: 310, h: 28, kind: 'stone', ornate: true },
      { x: 1160, y: 440, w: 260, h: 24, kind: 'floating', ornate: true },
      { x: 780, y: 530, w: 240, h: 24, kind: 'stone', ornate: true },
      { x: 1890, y: 675, w: 220, h: 24, kind: 'oneway' },
      // Spectral secret loft above chandelier
      { x: 1560, y: 310, w: 250, h: 24, kind: 'floating', ornate: true, requiresLantern: true },
    ],
    swayPlants: [
      { x: 620, y: 980, h: 60, kind: 'vine' },
      { x: 1460, y: 980, h: 56, kind: 'fern' },
      { x: 2120, y: 980, h: 58, kind: 'vine' },
    ],
    destructibles: [
      { id: 'prop_p1_lib_urn1', x: 850, y: 936, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 6 },
      { id: 'prop_p1_lib_urn2', x: 1690, y: 506, w: 34, h: 44, kind: 'urn', hp: 1, rewardFragments: 6 },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'cp1_lib_1', x: 1050, y: 735, size: 'md', value: 7, hp: 2 },
      { id: 'cp1_lib_2', x: 1650, y: 525, size: 'lg', value: 10, hp: 3 },
      { id: 'cp1_lib_3', x: 2010, y: 650, size: 'md', value: 8, hp: 2 },
    ],
    chests: [
      { id: 'chest_p1_library', x: 890, y: 530, rewardFragments: 34, loreId: 'lore_p1_library' },
      { id: 'chest_p1_lib_lantern', x: 1675, y: 310, rewardFragments: 35, hpBonus: 1 },
    ],
    shrines: [],
    lorePickups: [],
    saveLanterns: [
      { id: 'save_p1_library', x: 600, y: 980, label: 'Lanterna da Biblioteca' },
    ],
    npcs: [
      {
        id: 'triss',
        name: 'Triss',
        title: 'Bruxa dos Arquivos',
        x: 1090,
        y: 980,
      },
    ],
    exits: [
      {
        id: 'exit_p1_library_to_pass',
        rect: { x: 0, y: 660, w: 55, h: 200 },
        targetRoomId: 'p1_ancient_pass',
        spawnX: 2210,
        spawnY: 390,
        direction: 'left',
        hint: 'Caminho Antigo',
      },
      {
        id: 'exit_p1_library_to_roots',
        rect: { x: 0, y: 880, w: 55, h: 100 },
        targetRoomId: 'p1_under_roots',
        spawnX: 2170,
        spawnY: 1040,
        direction: 'left',
        hint: 'Cavernas Subterrâneas',
      },
      {
        id: 'exit_p1_library_to_village',
        rect: { x: 340, y: 1025, w: 180, h: 55 },
        targetRoomId: 'p1_village',
        spawnX: 1030,
        spawnY: 130,
        direction: 'down',
        hint: 'Vilarejo Abandonado',
      },
      {
        id: 'exit_p1_library_to_sanctuary',
        rect: { x: 2345, y: 760, w: 55, h: 220 },
        targetRoomId: 'p1_memory_sanctuary',
        spawnX: 115,
        spawnY: 660,
        direction: 'right',
        hint: 'Santuário das Memórias',
      },
    ],
    enemies: [
      { id: 'ep1_l_specmoth1', type: 'spectral_moth', x: 880, y: 660, patrolMinX: 640, patrolMaxX: 1260, behavior: 'patrol', detectRange: 290 },
      { id: 'ep1_l_mite1', type: 'pitch_mite', x: 1460, y: 950, patrolMinX: 1260, patrolMaxX: 1820, behavior: 'ambush', detectRange: 250 },
      { id: 'ep1_l_moth2', type: 'ash_moth', x: 1540, y: 440, patrolMinX: 1200, patrolMaxX: 1860, behavior: 'ambush', detectRange: 240 },
      { id: 'ep1_l_root1', type: 'wandering_root', x: 2040, y: 924, patrolMinX: 1860, patrolMaxX: 2260, behavior: 'patrol', detectRange: 250 },
    ],
    decorations: [
      { kind: 'pillar', x: 740, y: 72, w: 62, h: 908 },
      { kind: 'pillar', x: 1760, y: 72, w: 62, h: 908 },
      { kind: 'lamp', x: 600, y: 790 },
      { kind: 'lamp', x: 1260, y: 470 },
      { kind: 'lamp', x: 2020, y: 790 },
    ],
  },

  // ==================== FASE 1: MISSÃO 7 — SANTUÁRIO DAS MEMÓRIAS (2º MINI-CHEFE) ====================
  p1_memory_sanctuary: {
    id: 'p1_memory_sanctuary',
    name: 'Santuário das Memórias',
    region: 'Santuário das Memórias',
    width: 2200,
    height: 980,
    theme: 'memory_sanctuary',
    mapGrid: { gx: 10, gy: 2, gw: 2, gh: 1 },
    ambientDarkness: 0.22,
    platforms: [
      { x: 0, y: 760, w: 2200, h: 220, kind: 'stone', ornate: true },
      { x: 0, y: 0, w: 2200, h: 68, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 540, kind: 'stone' },
      { x: 2145, y: 0, w: 55, h: 540, kind: 'stone' },
      // Amethyst pavilion tiered steps & star altar dais
      { x: 460, y: 635, w: 220, h: 24, kind: 'floating', ornate: true },
      { x: 1500, y: 635, w: 220, h: 24, kind: 'floating', ornate: true },
      { x: 890, y: 525, w: 420, h: 28, kind: 'stone', ornate: true },
    ],
    swayPlants: [
      { x: 280, y: 760, h: 56, kind: 'fern' },
      { x: 1920, y: 760, h: 56, kind: 'fern' },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'cp1_ms_1', x: 560, y: 610, size: 'lg', value: 9, hp: 3 },
      { id: 'cp1_ms_2', x: 1610, y: 610, size: 'lg', value: 9, hp: 3 },
    ],
    chests: [
      { id: 'chest_p1_sanctuary', x: 1100, y: 525, rewardFragments: 40, loreId: 'lore_p1_sanctuary' },
    ],
    shrines: [
      {
        id: 'shrine_p1_pulse',
        x: 1860,
        y: 760,
        abilityId: 'explosao_abismo',
        title: 'Altar da Estrela de Ametista',
        loreWhisper: 'O santuário desperta o Pulso do Abismo [R / V]: libere ondas de luz violeta ao redor de Nox.',
      },
    ],
    lorePickups: [],
    saveLanterns: [
      { id: 'save_p1_sanctuary', x: 220, y: 760, label: 'Lanterna do Santuário' },
    ],
    npcs: [],
    exits: [
      {
        id: 'exit_p1_sanctuary_to_library',
        rect: { x: 0, y: 540, w: 55, h: 220 },
        targetRoomId: 'p1_library',
        spawnX: 2220,
        spawnY: 880,
        direction: 'left',
        hint: 'Biblioteca Esquecida',
      },
      {
        id: 'exit_p1_sanctuary_to_lake',
        rect: { x: 2145, y: 540, w: 55, h: 220 },
        targetRoomId: 'p1_memory_lake',
        spawnX: 115,
        spawnY: 660,
        direction: 'right',
        hint: 'Lago das Memórias',
      },
    ],
    enemies: [
      { id: 'ep1_ms_moth1', type: 'ash_moth', x: 560, y: 540, patrolMinX: 380, patrolMaxX: 740, behavior: 'ambush', detectRange: 230 },
      {
        id: 'miniboss_memory_herald',
        type: 'memory_herald_miniboss',
        x: 1420,
        y: 632,
        patrolMinX: 720,
        patrolMaxX: 1840,
        behavior: 'guard',
        detectRange: 480,
      },
    ],
    decorations: [
      { kind: 'arch', x: 460, y: 460, w: 280, h: 300 },
      { kind: 'arch', x: 1460, y: 460, w: 280, h: 300 },
      { kind: 'orb', x: 1100, y: 380 },
    ],
  },

  // ==================== FASE 1: MISSÃO 8 — LAGO DAS MEMÓRIAS ====================
  p1_memory_lake: {
    id: 'p1_memory_lake',
    name: 'Lago das Memórias',
    region: 'Lago das Memórias',
    width: 2400,
    height: 980,
    theme: 'memory_lake',
    mapGrid: { gx: 12, gy: 2, gw: 2, gh: 1 },
    ambientDarkness: 0.2,
    platforms: [
      { x: 0, y: 740, w: 460, h: 240, kind: 'stone', ornate: true },
      { x: 460, y: 825, w: 1360, h: 155, kind: 'stone' },
      { x: 1820, y: 740, w: 580, h: 240, kind: 'stone', ornate: true },
      // Long wooden lake bridge + runic ring island + east shore (flush at y: 740)
      { x: 460, y: 740, w: 520, h: 22, kind: 'bridge', ornate: true },
      { x: 980, y: 730, w: 360, h: 28, kind: 'stone', ornate: true },
      { x: 1340, y: 740, w: 480, h: 22, kind: 'bridge', ornate: true },
      // Open waterfall sky & side walls (down shaft at x: 1960..2160 to Floresta dos Ecos!)
      { x: 0, y: 0, w: 2400, h: 65, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 520, kind: 'stone' },
      { x: 2345, y: 0, w: 55, h: 520, kind: 'stone' },
      // Lilac blossom floating islets
      { x: 640, y: 615, w: 190, h: 22, kind: 'floating', ornate: true },
      { x: 1470, y: 615, w: 190, h: 22, kind: 'floating', ornate: true },
    ],
    waterZones: [
      {
        id: 'water_p1_lake',
        x: 460,
        y: 755,
        w: 1360,
        h: 70,
        kind: 'reflection',
        secretText: 'As águas do Lago Silencioso refletem as estrelas antigas',
      },
    ],
    swayPlants: [
      { x: 290, y: 740, h: 62, kind: 'spore_reed' },
      { x: 540, y: 740, h: 48, kind: 'fern' },
      { x: 1710, y: 740, h: 48, kind: 'fern' },
      { x: 2210, y: 740, h: 64, kind: 'vine' },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'cp1_ml_1', x: 735, y: 590, size: 'md', value: 8, hp: 2 },
      { id: 'cp1_ml_2', x: 1160, y: 700, size: 'lg', value: 11, hp: 3 },
      { id: 'cp1_ml_3', x: 1565, y: 590, size: 'md', value: 8, hp: 2 },
    ],
    chests: [
      { id: 'chest_p1_lake', x: 1160, y: 725, rewardFragments: 34, loreId: 'lore_p1_lake' },
    ],
    shrines: [],
    lorePickups: [],
    saveLanterns: [
      { id: 'save_p1_lake', x: 220, y: 740, label: 'Lanterna do Lago Silencioso' },
    ],
    npcs: [
      {
        id: 'kuro',
        name: 'Mercador',
        title: 'Mercador das Águas',
        x: 1960,
        y: 740,
      },
    ],
    exits: [
      {
        id: 'exit_p1_lake_to_sanctuary',
        rect: { x: 0, y: 520, w: 55, h: 220 },
        targetRoomId: 'p1_memory_sanctuary',
        spawnX: 2020,
        spawnY: 660,
        direction: 'left',
        hint: 'Santuário das Memórias',
      },
      {
        id: 'exit_p1_lake_to_guardian',
        rect: { x: 2345, y: 520, w: 55, h: 220 },
        targetRoomId: 'p1_guardian_chamber',
        spawnX: 115,
        spawnY: 700,
        direction: 'right',
        hint: 'Câmara do Guardião',
      },
    ],
    enemies: [
      { id: 'ep1_ml_specmoth1', type: 'spectral_moth', x: 690, y: 640, patrolMinX: 480, patrolMaxX: 900, behavior: 'patrol', detectRange: 270 },
      { id: 'ep1_ml_moth1', type: 'ash_moth', x: 1150, y: 470, patrolMinX: 840, patrolMaxX: 1460, behavior: 'patrol', detectRange: 260 },
      { id: 'ep1_ml_slug1', type: 'moss_slug', x: 1580, y: 702, patrolMinX: 1410, patrolMaxX: 1790, behavior: 'ambush', detectRange: 240 },
    ],
    decorations: [
      { kind: 'echo_mirror', x: 1160, y: 540 },
      { kind: 'tree', x: 160, y: 490 },
      { kind: 'tree', x: 2180, y: 490 },
      { kind: 'glowing_mushroom', x: 350, y: 740 },
    ],
  },

  // ==================== FASE 1: MISSÃO 9 — CÂMARA DO GUARDIÃO (3º MINI-CHEFE) ====================
  p1_guardian_chamber: {
    id: 'p1_guardian_chamber',
    name: 'Câmara do Guardião',
    region: 'Câmara do Guardião',
    width: 2300,
    height: 1060,
    theme: 'guardian_chamber',
    mapGrid: { gx: 14, gy: 2, gw: 2, gh: 1 },
    ambientDarkness: 0.36,
    platforms: [
      { x: 0, y: 800, w: 2300, h: 260, kind: 'stone', ornate: true },
      { x: 0, y: 0, w: 2300, h: 78, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 580, kind: 'stone' },
      { x: 2245, y: 0, w: 55, h: 580, kind: 'stone' },
      // Rune-engraved cavern tiers & sentinel arena platforms
      { x: 460, y: 660, w: 240, h: 26, kind: 'floating', ornate: true },
      { x: 1580, y: 660, w: 240, h: 26, kind: 'floating', ornate: true },
      { x: 960, y: 555, w: 380, h: 28, kind: 'stone', ornate: true },
    ],
    rootSwitches: [
      { id: 'p1_guardian_sw', x: 1940, y: 800, label: 'Runa da Câmara do Guardião' },
    ],
    rootGates: [
      {
        id: 'p1_guardian_gate',
        x: 2150,
        y: 580,
        w: 36,
        h: 220,
        switchId: 'p1_guardian_sw',
        label: 'Portal Rúnico da Torre',
      },
    ],
    swayPlants: [
      { x: 240, y: 800, h: 64, kind: 'fern' },
      { x: 2040, y: 800, h: 64, kind: 'vine' },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'cp1_gc_1', x: 570, y: 635, size: 'lg', value: 10, hp: 3 },
      { id: 'cp1_gc_2', x: 1700, y: 635, size: 'lg', value: 10, hp: 3 },
    ],
    chests: [
      { id: 'chest_p1_guardian', x: 1150, y: 555, rewardFragments: 45, hpBonus: 1 },
    ],
    shrines: [],
    lorePickups: [],
    saveLanterns: [
      { id: 'save_p1_guardian', x: 210, y: 800, label: 'Lanterna da Câmara Rúnica' },
    ],
    npcs: [],
    exits: [
      {
        id: 'exit_p1_guardian_to_lake',
        rect: { x: 0, y: 580, w: 55, h: 220 },
        targetRoomId: 'p1_memory_lake',
        spawnX: 2210,
        spawnY: 645,
        direction: 'left',
        hint: 'Lago das Memórias',
      },
      {
        id: 'exit_p1_guardian_to_tower',
        rect: { x: 2245, y: 580, w: 55, h: 220 },
        targetRoomId: 'p1_cartographer_tower',
        spawnX: 120,
        spawnY: 1020,
        direction: 'right',
        hint: 'Torre do Cartógrafo',
      },
    ],
    enemies: [
      {
        id: 'miniboss_runic_sentinel',
        type: 'runic_sentinel_miniboss',
        x: 1380,
        y: 648,
        patrolMinX: 520,
        patrolMaxX: 1880,
        behavior: 'guard',
        detectRange: 480,
      },
    ],
    decorations: [
      { kind: 'arch', x: 420, y: 490, w: 300, h: 310 },
      { kind: 'arch', x: 1560, y: 490, w: 300, h: 310 },
      { kind: 'gnarled_roots', x: 960, y: 180, w: 360, h: 400, scale: 1 },
    ],
  },

  // ==================== FASE 1: MISSÃO 10 — TORRE DO CARTÓGRAFO (CHEFE PRINCIPAL: GUARDIÃO DAS RAÍZES) ====================
  p1_cartographer_tower: {
    id: 'p1_cartographer_tower',
    name: 'Torre do Cartógrafo',
    region: 'Torre do Cartógrafo',
    width: 2400,
    height: 1320,
    theme: 'cartographer_tower',
    mapGrid: { gx: 16, gy: 1, gw: 2, gh: 2 },
    ambientDarkness: 0.24,
    platforms: [
      // Lower citadel colonnade courtyard -> vertical tower ascent -> grand summit arena
      { x: 0, y: 1120, w: 1080, h: 200, kind: 'stone', ornate: true },
      { x: 0, y: 0, w: 2400, h: 72, kind: 'stone' },
      { x: 0, y: 0, w: 55, h: 900, kind: 'stone' },
      { x: 2345, y: 0, w: 55, h: 1320, kind: 'stone' },
      // Spire climb steps (<= 110px step)
      { x: 580, y: 1010, w: 220, h: 24, kind: 'floating', ornate: true },
      { x: 860, y: 900, w: 240, h: 26, kind: 'stone', ornate: true },
      { x: 590, y: 790, w: 220, h: 24, kind: 'oneway' },
      { x: 880, y: 690, w: 240, h: 26, kind: 'stone', ornate: true },
      // Grand Boss Arena Courtyard on upper east citadel terrace
      { x: 1140, y: 690, w: 1260, h: 630, kind: 'stone', ornate: true },
      { x: 1320, y: 560, w: 210, h: 24, kind: 'floating', ornate: true },
      { x: 1960, y: 560, w: 210, h: 24, kind: 'floating', ornate: true },
      { x: 1630, y: 450, w: 240, h: 24, kind: 'floating', ornate: true },
    ],
    swayPlants: [
      { x: 280, y: 1120, h: 66, kind: 'fern' },
      { x: 1250, y: 690, h: 64, kind: 'vine' },
      { x: 2180, y: 690, h: 64, kind: 'spore_reed' },
    ],
    breakableWalls: [],
    barriers: [],
    crystals: [
      { id: 'cp1_ct_1', x: 960, y: 875, size: 'lg', value: 12, hp: 3 },
      { id: 'cp1_ct_2', x: 1420, y: 535, size: 'md', value: 9, hp: 2 },
    ],
    chests: [
      { id: 'chest_p1_tower_eren', x: 2230, y: 690, rewardFragments: 55, loreId: 'lore_p1_tower_eren' },
    ],
    shrines: [],
    lorePickups: [],
    clues: [
      {
        id: 'clue_p1_tower_eren',
        x: 2150,
        y: 690,
        clueId: 'clue_p1_tower_eren',
        label: 'Inscrição de Eren na Cidadela',
        kind: 'inscription',
      },
    ],
    saveLanterns: [
      { id: 'save_p1_tower_base', x: 240, y: 1120, label: 'Lanterna da Colunata' },
      { id: 'save_p1_tower_summit', x: 1040, y: 690, label: 'Lanterna da Torre do Cartógrafo' },
    ],
    npcs: [],
    exits: [
      {
        id: 'exit_p1_tower_to_guardian',
        rect: { x: 0, y: 900, w: 55, h: 220 },
        targetRoomId: 'p1_guardian_chamber',
        spawnX: 2100,
        spawnY: 700,
        direction: 'left',
        hint: 'Câmara do Guardião',
      },
    ],
    enemies: [
      { id: 'ep1_ct_moth1', type: 'ash_moth', x: 740, y: 840, patrolMinX: 520, patrolMaxX: 980, behavior: 'ambush', detectRange: 250 },
      { id: 'ep1_ct_leaper1', type: 'spore_leaper', x: 920, y: 852, patrolMinX: 870, patrolMaxX: 1050, behavior: 'patrol', detectRange: 230 },
      {
        id: 'boss_phase1_root_guardian',
        type: 'root_guardian_phase1',
        x: 1840,
        y: 498,
        patrolMinX: 1240,
        patrolMaxX: 2220,
        behavior: 'guard',
        detectRange: 520,
      },
    ],
    decorations: [
      { kind: 'pillar', x: 340, y: 72, w: 68, h: 1048 },
      { kind: 'arch', x: 1160, y: 390, w: 260, h: 300 },
      { kind: 'arch', x: 2020, y: 390, w: 260, h: 300 },
      { kind: 'royal_banner', x: 1460, y: 85, h: 190 },
      { kind: 'royal_banner', x: 1960, y: 85, h: 190 },
    ],
  },
};

