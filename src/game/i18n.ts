import { KeybindAction, LocaleCode } from './types';

export interface TranslationBundle {
  localeName: string;
  mainMenu: {
    subtitle: string;
    startGame: string;
    continue: string;
    noSave: string;
    fragments: string;
    options: string;
    achievements: string;
    extras: string;
    footerHint: string;
    back: string;
    achievementsTitle: string;
    achievementsCount: string;
    unlockedBadge: string;
    hiddenBadge: string;
    extrasTitle: string;
    extrasSubtitle: string;
  };
  pauseMenu: {
    resume: string;
    options: string;
    quitToMenu: string;
  };
  saveProfiles: {
    title: string;
    newGame: string;
    deleteSave: string;
    confirmDelete: string;
    cancelDelete: string;
    back: string;
    abilitiesLabel: string;
    loreLabel: string;
    lastSavedLabel: string;
    emptyHint: string;
  };
  settings: {
    rootTitle: string;
    catGame: string;
    catAudio: string;
    catVideo: string;
    catGraphics: string;
    catControls: string;
    catLanguage: string;
    resumeGame: string;
    saveAndReturnTitle: string;
    back: string;
    apply: string;
    resetDefaults: string;
    pendingChanges: string;
    footerHint: string;

    // Unsaved changes modal
    unsavedTitle: string;
    unsavedDesc: string;
    applyAndBack: string;
    discardChanges: string;
    keepEditing: string;

    // Video confirmation modal
    videoConfirmTitle: string;
    videoConfirmDesc: string;
    keepVideoSettings: string;
    revertVideoSettings: string;

    // Audio category
    audioTitle: string;
    muteAll: string;
    masterVolume: string;
    musicVolume: string;
    sfxVolume: string;
    ambientVolume: string;
    on: string;
    off: string;

    // Video category
    videoTitle: string;
    resolution: string;
    resolutionAuto: string;
    displayMode: string;
    windowed: string;
    fullscreen: string;
    fullscreenBlockedHint: string;
    vsync: string;
    vsyncBrowser: string;
    fpsCap: string;
    fpsUnlimited: string;
    screenScale: string;
    brightness: string;
    adjust: string;
    advancedVideo: string;

    // Advanced Video settings
    advancedVideoTitle: string;
    particleEffectsLabel: string;
    particleEffectsDesc: string;
    particleNormal: string;
    particleReduced: string;
    particleHigh: string;
    particleUltra: string;
    blurQualityLabel: string;
    blurQualityDesc: string;
    ditheringLabel: string;
    ditheringDesc: string;
    filmGrainLabel: string;
    filmGrainDesc: string;

    // Graphics category
    graphicsTitle: string;
    graphicsQuality: string;
    shadowQuality: string;
    particleIntensity: string;
    lightingQuality: string;
    visualEffects: string;
    postProcessing: string;
    qualityLow: string;
    qualityMedium: string;
    qualityHigh: string;
    qualityUltra: string;
    qualityCustom: string;
    ppSubtle: string;

    // Accessibility / Game Options
    gameOptionsTitle: string;
    screenShake: string;
    shakeOff: string;
    shakeReduced: string;
    shakeFull: string;
    reduceFlashes: string;
    vfxAccessibility: string;
    vfxReduced: string;
    vfxMedium: string;
    vfxFull: string;
    readabilityMode: string;
    readabilityStandard: string;
    readabilityHigh: string;
    saveManagement: string;
    exportSave: string;
    deleteSave: string;
    confirmDeleteSave: string;

    // Controls & Keyboard
    controlsTitle: string;
    keyboardConfig: string;
    gamepadStatus: string;
    gamepadConnected: string;
    gamepadNone: string;
    gamepadVibration: string;
    keyboardTitle: string;
    pressAnyKey: string;
    rebindHint: string;
    cancelRebindHint: string;
    keyConflictToast: string;

    // Language
    languageTitle: string;
    languageSelect: string;
    languageHint: string;
  };
  actions: Record<KeybindAction, string>;
  calibration: {
    scalePrompt: string;
    brightnessPrompt: string;
    scaleLabel: string;
    brightnessLabel: string;
    done: string;
    previewCaption: string;
  };
  hud: {
    settingsTooltip: string;
    healTooltip: string;
    lanternTooltip: string;
    tideBlessing: string;
    submerged: string;
    talkPrompt: string;
    touchPrompt: string;
    pullPrompt: string;
    restPrompt: string;
    absorbPrompt: string;
    chestLifePrompt: string;
    chestPrompt: string;
    lorePrompt: string;
    examinePrompt: string;
    tutorialMove: string;
    tutorialJump: string;
    tutorialAttack: string;
    tutorialDash: string;
    tutorialCharged: string;
  };
}

export const TRANSLATIONS: Record<LocaleCode, TranslationBundle> = {
  'pt-BR': {
    localeName: 'Português (Brasil)',
    mainMenu: {
      subtitle: 'CRÔNICAS DE NYMORA',
      startGame: 'INICIAR JORNADA',
      continue: 'CONTINUAR',
      noSave: 'Nenhuma lembrança salva',
      fragments: 'Fragmentos',
      options: 'OPÇÕES',
      achievements: 'CONQUISTAS',
      extras: 'EXTRAS',
      footerHint: 'Use ↑ ↓ ou o mouse para navegar · Enter para confirmar',
      back: 'VOLTAR',
      achievementsTitle: 'CONQUISTAS',
      achievementsCount: 'ecos gravados',
      unlockedBadge: '◆ DESBLOQUEADA',
      hiddenBadge: '◇ OCULTA',
      extrasTitle: 'CRÔNICAS & BESTIÁRIO',
      extrasSubtitle: 'Registros das criaturas e guardiões de Nymora',
    },
    pauseMenu: {
      resume: 'CONTINUAR',
      options: 'OPÇÕES',
      quitToMenu: 'SAIR PARA O MENU',
    },
    saveProfiles: {
      title: 'SELECIONAR PERFIL',
      newGame: 'NOVO JOGO',
      deleteSave: 'DELETAR JOGO SALVO',
      confirmDelete: 'CONFIRMAR',
      cancelDelete: 'CANCELAR',
      back: 'VOLTAR',
      abilitiesLabel: 'Habilidades',
      loreLabel: 'Memórias',
      lastSavedLabel: 'Salvo às',
      emptyHint: 'Iniciar uma nova jornada em Nymora',
    },
    settings: {
      rootTitle: 'OPÇÕES',
      catGame: 'ACESSIBILIDADE & JOGO',
      catAudio: 'ÁUDIO',
      catVideo: 'VÍDEO',
      catGraphics: 'GRÁFICOS',
      catControls: 'CONTROLES',
      catLanguage: 'IDIOMA',
      resumeGame: 'VOLTAR AO JOGO',
      saveAndReturnTitle: 'SALVAR E IR AO MENU PRINCIPAL',
      back: 'VOLTAR',
      apply: 'APLICAR',
      resetDefaults: 'RESTAURAR PADRÕES',
      pendingChanges: 'Alterações pendentes',
      footerHint: '↑ ↓ Navegar · ← → Ajustar · Enter Confirmar · Esc Voltar',

      unsavedTitle: 'ALTERAÇÕES NÃO APLICADAS',
      unsavedDesc: 'Existem ajustes pendentes nesta sessão. Deseja aplicá-los antes de sair?',
      applyAndBack: 'APLICAR E VOLTAR',
      discardChanges: 'DESCARTAR',
      keepEditing: 'CONTINUAR EDITANDO',

      videoConfirmTitle: 'MANTER ALTERAÇÕES DE VÍDEO?',
      videoConfirmDesc: 'As configurações de vídeo foram aplicadas. Revertendo automaticamente em',
      keepVideoSettings: 'MANTER',
      revertVideoSettings: 'REVERTER',

      audioTitle: 'ÁUDIO',
      muteAll: 'SILENCIAR ÁUDIO',
      masterVolume: 'VOLUME GERAL',
      musicVolume: 'VOLUME DA MÚSICA',
      sfxVolume: 'VOLUME DOS EFEITOS SONOROS',
      ambientVolume: 'VOLUME DOS SONS AMBIENTES',
      on: 'Ligado',
      off: 'Desligado',

      videoTitle: 'VÍDEO',
      resolution: 'RESOLUÇÃO',
      resolutionAuto: 'Nativa (Auto)',
      displayMode: 'MODO DE EXIBIÇÃO',
      windowed: 'Modo Janela',
      fullscreen: 'Tela Cheia',
      fullscreenBlockedHint: 'Tela cheia indisponível no modo incorporado.',
      vsync: 'SINCRONIZAÇÃO VERTICAL (V-SYNC)',
      vsyncBrowser: 'Ligado (Navegador)',
      fpsCap: 'LIMITE DE FPS',
      fpsUnlimited: 'Ilimitado',
      screenScale: 'ESCALA DA TELA',
      brightness: 'BRILHO',
      adjust: 'CALIBRAR',
      advancedVideo: 'CONFIGURAÇÕES AVANÇADAS',

      advancedVideoTitle: 'CONFIGURAÇÕES AVANÇADAS',
      particleEffectsLabel: 'EFEITOS DE PARTÍCULAS',
      particleEffectsDesc: 'Reduza para melhorar o desempenho em computadores fracos.',
      particleNormal: 'Normal',
      particleReduced: 'Baixo',
      particleHigh: 'Alto',
      particleUltra: 'Ultra',
      blurQualityLabel: 'QUALIDADE DO DESFOQUE',
      blurQualityDesc: 'Controla o desfoque atmosférico, brilho da lanterna e sombras suaves.',
      ditheringLabel: 'DITHERING',
      ditheringDesc: 'Suaviza transições de gradientes escuros nas cavernas do Abismo.',
      filmGrainLabel: 'GRANULAÇÃO DO FILME',
      filmGrainDesc: 'Adiciona uma textura cinematográfica sutil sobre a tela.',

      graphicsTitle: 'GRÁFICOS',
      graphicsQuality: 'QUALIDADE GERAL',
      shadowQuality: 'QUALIDADE DAS SOMBRAS',
      particleIntensity: 'INTENSIDADE DAS PARTÍCULAS',
      lightingQuality: 'QUALIDADE DA ILUMINAÇÃO',
      visualEffects: 'EFEITOS VISUAIS',
      postProcessing: 'PÓS-PROCESSAMENTO',
      qualityLow: 'Baixo',
      qualityMedium: 'Médio',
      qualityHigh: 'Alto',
      qualityUltra: 'Ultra',
      qualityCustom: 'Personalizado',
      ppSubtle: 'Sutil',

      gameOptionsTitle: 'ACESSIBILIDADE & OPÇÕES DE JOGO',
      screenShake: 'TREMOR DE TELA',
      shakeOff: 'Desligado',
      shakeReduced: 'Reduzido',
      shakeFull: 'Normal',
      reduceFlashes: 'REDUZIR FLASHES',
      vfxAccessibility: 'INTENSIDADE DOS EFEITOS VISUAIS',
      vfxReduced: 'Reduzida',
      vfxMedium: 'Média',
      vfxFull: 'Completa',
      readabilityMode: 'LEGIBILIDADE DA INTERFACE',
      readabilityStandard: 'Padrão',
      readabilityHigh: 'Alta Legibilidade',
      saveManagement: 'MEMÓRIAS SALVAS',
      exportSave: 'Exportar Save (.JSON)',
      deleteSave: 'Apagar Save Atual',
      confirmDeleteSave: 'Confirmar Exclusão',

      controlsTitle: 'CONTROLES',
      keyboardConfig: 'TECLADO',
      gamepadStatus: 'CONTROLE',
      gamepadConnected: 'Conectado',
      gamepadNone: 'Nenhum detectado',
      gamepadVibration: 'VIBRAÇÃO DO CONTROLE',
      keyboardTitle: 'TECLADO',
      pressAnyKey: 'Pressione tecla...',
      rebindHint: 'Clique em uma ação ou pressione Enter para reconfigurar',
      cancelRebindHint: 'Esc cancela a captura',
      keyConflictToast: 'Teclas trocadas para evitar conflito.',

      languageTitle: 'IDIOMA',
      languageSelect: 'IDIOMA DO JOGO',
      languageHint: 'Estrutura preparada para novos idiomas de Nymora.',
    },
    actions: {
      up: 'Cima',
      down: 'Baixo',
      left: 'Esquerda',
      right: 'Direita',
      jump: 'Pular',
      attack: 'Atacar',
      dash: 'Esquiva / Eco',
      lance: 'Lança Etérea',
      pulse: 'Pulso do Abismo',
      heal: 'Curar (Lembrança)',
      interact: 'Interagir / Examinar',
      lanternReveal: 'Chama Reveladora',
      inventory: 'Mochila',
      journal: 'Diário',
      map: 'Mapa',
    },
    calibration: {
      scalePrompt: 'Ajuste até a moldura tocar nas bordas da tela.',
      brightnessPrompt: 'Ajuste o brilho para o nível desejado.',
      scaleLabel: 'ESCALA',
      brightnessLabel: 'BRILHO',
      done: 'FEITO',
      previewCaption: 'Passagem dos Cristais · Nymora',
    },
    hud: {
      settingsTooltip: 'Configurações [Esc]',
      healTooltip: 'Última Lembrança',
      lanternTooltip: 'Chama Reveladora',
      tideBlessing: 'MARÉS',
      submerged: 'SUBMERSO',
      talkPrompt: 'Conversar com',
      touchPrompt: 'Tocar',
      pullPrompt: 'Puxar',
      restPrompt: 'Descansar na',
      absorbPrompt: 'Absorver',
      chestLifePrompt: 'Abrir Relicário de Vida',
      chestPrompt: 'Abrir Baú Antigo',
      lorePrompt: 'Tocar Memória',
      examinePrompt: 'Examinar',
      tutorialMove: 'Mover',
      tutorialJump: 'Pular',
      tutorialAttack: 'Espada',
      tutorialDash: 'Esquivar',
      tutorialCharged: 'Segure {KEY} para Ataque Carregado',
    },
  },
  'en-US': {
    localeName: 'English',
    mainMenu: {
      subtitle: 'CHRONICLES OF NYMORA',
      startGame: 'START GAME',
      continue: 'CONTINUE',
      noSave: 'No saved memory',
      fragments: 'Fragments',
      options: 'OPTIONS',
      achievements: 'ACHIEVEMENTS',
      extras: 'EXTRAS',
      footerHint: 'Use ↑ ↓ or mouse to navigate · Enter to confirm',
      back: 'BACK',
      achievementsTitle: 'ACHIEVEMENTS',
      achievementsCount: 'recorded echoes',
      unlockedBadge: '◆ UNLOCKED',
      hiddenBadge: '◇ HIDDEN',
      extrasTitle: 'CHRONICLES & BESTIARY',
      extrasSubtitle: 'Records of Nymora creatures and guardians',
    },
    pauseMenu: {
      resume: 'CONTINUE',
      options: 'OPTIONS',
      quitToMenu: 'QUIT TO MENU',
    },
    saveProfiles: {
      title: 'SELECT PROFILE',
      newGame: 'NEW GAME',
      deleteSave: 'DELETE SAVE',
      confirmDelete: 'CONFIRM',
      cancelDelete: 'CANCEL',
      back: 'BACK',
      abilitiesLabel: 'Abilities',
      loreLabel: 'Memories',
      lastSavedLabel: 'Saved at',
      emptyHint: 'Begin a new journey into Nymora',
    },
    settings: {
      rootTitle: 'OPTIONS',
      catGame: 'ACCESSIBILITY & GAME',
      catAudio: 'AUDIO',
      catVideo: 'VIDEO',
      catGraphics: 'GRAPHICS',
      catControls: 'CONTROLS',
      catLanguage: 'LANGUAGE',
      resumeGame: 'RESUME GAME',
      saveAndReturnTitle: 'SAVE & RETURN TO TITLE',
      back: 'BACK',
      apply: 'APPLY',
      resetDefaults: 'RESET DEFAULTS',
      pendingChanges: 'Unapplied changes',
      footerHint: '↑ ↓ Navigate · ← → Adjust · Enter Confirm · Esc Back',

      unsavedTitle: 'UNAPPLIED CHANGES',
      unsavedDesc: 'You have pending changes. Would you like to apply them before leaving?',
      applyAndBack: 'APPLY & BACK',
      discardChanges: 'DISCARD',
      keepEditing: 'KEEP EDITING',

      videoConfirmTitle: 'KEEP VIDEO SETTINGS?',
      videoConfirmDesc: 'Video settings were applied. Reverting automatically in',
      keepVideoSettings: 'KEEP',
      revertVideoSettings: 'REVERT',

      audioTitle: 'AUDIO',
      muteAll: 'MUTE ALL AUDIO',
      masterVolume: 'MASTER VOLUME',
      musicVolume: 'MUSIC VOLUME',
      sfxVolume: 'SOUND EFFECTS VOLUME',
      ambientVolume: 'AMBIENT VOLUME',
      on: 'On',
      off: 'Off',

      videoTitle: 'VIDEO',
      resolution: 'RESOLUTION',
      resolutionAuto: 'Native (Auto)',
      displayMode: 'DISPLAY MODE',
      windowed: 'Windowed',
      fullscreen: 'Fullscreen',
      fullscreenBlockedHint: 'Fullscreen is restricted in embedded mode.',
      vsync: 'V-SYNC',
      vsyncBrowser: 'On (Browser)',
      fpsCap: 'FRAME RATE CAP',
      fpsUnlimited: 'Unlimited',
      screenScale: 'SCREEN SCALE',
      brightness: 'BRIGHTNESS',
      adjust: 'CALIBRATE',
      advancedVideo: 'ADVANCED SETTINGS',

      advancedVideoTitle: 'ADVANCED SETTINGS',
      particleEffectsLabel: 'PARTICLE EFFECTS',
      particleEffectsDesc: 'Lower to improve performance on slower devices.',
      particleNormal: 'Normal',
      particleReduced: 'Low',
      particleHigh: 'High',
      particleUltra: 'Ultra',
      blurQualityLabel: 'BLUR QUALITY',
      blurQualityDesc: 'Controls atmospheric backdrop blur, lantern glow, and soft shadows.',
      ditheringLabel: 'DITHERING',
      ditheringDesc: 'Smooths dark gradient transitions across the abyssal caverns.',
      filmGrainLabel: 'FILM GRAIN',
      filmGrainDesc: 'Adds a subtle atmospheric film texture across the screen.',

      graphicsTitle: 'GRAPHICS',
      graphicsQuality: 'OVERALL QUALITY',
      shadowQuality: 'SHADOW QUALITY',
      particleIntensity: 'PARTICLE INTENSITY',
      lightingQuality: 'LIGHTING QUALITY',
      visualEffects: 'VISUAL EFFECTS',
      postProcessing: 'POST-PROCESSING',
      qualityLow: 'Low',
      qualityMedium: 'Medium',
      qualityHigh: 'High',
      qualityUltra: 'Ultra',
      qualityCustom: 'Custom',
      ppSubtle: 'Subtle',

      gameOptionsTitle: 'ACCESSIBILITY & GAME OPTIONS',
      screenShake: 'SCREEN SHAKE',
      shakeOff: 'Off',
      shakeReduced: 'Reduced',
      shakeFull: 'Full',
      reduceFlashes: 'REDUCE FLASHES',
      vfxAccessibility: 'VISUAL EFFECTS INTENSITY',
      vfxReduced: 'Reduced',
      vfxMedium: 'Medium',
      vfxFull: 'Full',
      readabilityMode: 'INTERFACE READABILITY',
      readabilityStandard: 'Standard',
      readabilityHigh: 'High Legibility',
      saveManagement: 'SAVED MEMORIES',
      exportSave: 'Export Save (.JSON)',
      deleteSave: 'Delete Current Save',
      confirmDeleteSave: 'Confirm Deletion',

      controlsTitle: 'CONTROLS',
      keyboardConfig: 'KEYBOARD',
      gamepadStatus: 'CONTROLLER',
      gamepadConnected: 'Connected',
      gamepadNone: 'None detected',
      gamepadVibration: 'CONTROLLER RUMBLE',
      keyboardTitle: 'KEYBOARD',
      pressAnyKey: 'Press a key...',
      rebindHint: 'Click an action or press Enter to rebind',
      cancelRebindHint: 'Esc cancels capture',
      keyConflictToast: 'Keys swapped to resolve binding conflict.',

      languageTitle: 'LANGUAGE',
      languageSelect: 'GAME LANGUAGE',
      languageHint: 'Modular dictionary ready for additional languages.',
    },
    actions: {
      up: 'Up',
      down: 'Down',
      left: 'Left',
      right: 'Right',
      jump: 'Jump',
      attack: 'Attack',
      dash: 'Dash / Echo',
      lance: 'Abyssal Lance',
      pulse: 'Abyssal Pulse',
      heal: 'Focus Heal',
      interact: 'Interact / Examine',
      lanternReveal: 'Lantern Reveal',
      inventory: 'Backpack',
      journal: 'Journal',
      map: 'Map',
    },
    calibration: {
      scalePrompt: 'Adjust until the frame touches the edges of your screen.',
      brightnessPrompt: 'Adjust brightness to your preferred level.',
      scaleLabel: 'SCALE',
      brightnessLabel: 'BRIGHTNESS',
      done: 'DONE',
      previewCaption: 'Crystal Passage · Nymora',
    },
    hud: {
      settingsTooltip: 'Settings [Esc]',
      healTooltip: 'Last Memory',
      lanternTooltip: 'Revealing Flame',
      tideBlessing: 'TIDES',
      submerged: 'SUBMERGED',
      talkPrompt: 'Talk to',
      touchPrompt: 'Touch',
      pullPrompt: 'Pull',
      restPrompt: 'Rest at',
      absorbPrompt: 'Absorb',
      chestLifePrompt: 'Open Vitality Reliquary',
      chestPrompt: 'Open Ancient Chest',
      lorePrompt: 'Touch Memory',
      examinePrompt: 'Examine',
      tutorialMove: 'Move',
      tutorialJump: 'Jump',
      tutorialAttack: 'Blade',
      tutorialDash: 'Dash',
      tutorialCharged: 'Hold {KEY} for Charged Slash',
    },
  },
};

export const AVAILABLE_LOCALES: Array<{ code: LocaleCode; label: string }> = [
  { code: 'pt-BR', label: TRANSLATIONS['pt-BR'].localeName },
  { code: 'en-US', label: TRANSLATIONS['en-US'].localeName },
];

export function getT(lang: LocaleCode = 'pt-BR'): TranslationBundle {
  return TRANSLATIONS[lang] ?? TRANSLATIONS['pt-BR'];
}
