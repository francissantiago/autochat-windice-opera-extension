// Variável para controlar a janela flutuante
let floatingWindow = null;

// Event listener para o clique no ícone da extensão
chrome.action.onClicked.addListener(async (tab) => {
  // Se a janela já existe, traz ela para frente
  if (floatingWindow) {
    try {
      await chrome.windows.update(floatingWindow.id, { focused: true });
      return;
    } catch (error) {
      // Janela não existe mais, resetar referência
      floatingWindow = null;
    }
  }  // Criar nova janela flutuante
  try {
    floatingWindow = await chrome.windows.create({
      url: chrome.runtime.getURL('floating-window.html'),
      type: 'popup',
      width: 350,
      height: 500,
      left: 100, // Posição fixa para evitar problemas
      top: 50,
      focused: true
    });
      // Listener para quando a janela for fechada
    chrome.windows.onRemoved.addListener((windowId) => {
      if (floatingWindow && windowId === floatingWindow.id) {
        floatingWindow = null;
      }
    });
  } catch (error) {
    console.error('Erro ao criar janela flutuante:', error);
  }
});

// Gerencia o estado da extensão
let state = {
  messagesForToday: 0,              // Total de mensagens enviadas hoje
  maxMessagesForToday: 0,           // Máximo de mensagens para o dia atual
  lastMessageDate: '',              // Última data em que mensagens foram enviadas
  sentMessagesToday: [],            // IDs das mensagens enviadas hoje (para evitar repetição)
  hourlyLimits: {},                 // Limites por hora {hora: {max: X, sent: Y}}
  currentHour: -1,                  // Hora atual para controle
  messagesThisHour: 0               // Mensagens enviadas na hora atual
};

// Histórico de mensagens enviadas hoje (com texto e timestamp)
let messageHistory = [];

// Configuração da extensão
let config = {
  enabled: true               // Se a extensão está ativada ou desativada
};

// Carregar estado salvo ou inicializar com valores padrão
chrome.runtime.onStartup.addListener(() => {
  loadState();
});

// Inicializar o estado quando a extensão é instalada/atualizada
chrome.runtime.onInstalled.addListener(() => {
  resetDailyState();
  saveState();
});

// Atualiza o histórico de mensagens ao salvar o estado
function saveState() {
  chrome.storage.local.set({ 
    state,
    messageHistory, // Garante que o histórico atualizado seja salvo
    enabled: config.enabled
  });
}

// Atualiza o histórico de mensagens ao carregar o estado
function loadState() {
  chrome.storage.local.get(['state', 'messageHistory', 'enabled'], (result) => {
    if (result.state) {
      state = result.state;
      // Verifica se é um novo dia
      const today = new Date().toDateString();
      if (state.lastMessageDate !== today) {
        // Preserva o estado atual antes de resetar
        const currentMessages = state.messagesForToday;
        const currentMax = state.maxMessagesForToday;
        
        resetDailyState();
        
        // Log para debug
        console.log(`Mudança de dia detectada. Mensagens anteriores: ${currentMessages}/${currentMax}`);
        saveState();
      }
    } else {
      resetDailyState();
      saveState();
    }

    // Carrega o histórico de mensagens
    if (result.messageHistory) {
      messageHistory = result.messageHistory;
    } else {
      messageHistory = [];
    }

    // Carrega configuração de habilitado
    if (result.enabled !== undefined) {
      config.enabled = result.enabled;
    }
  });
}

// Reset do estado diário
function resetDailyState() {
  const today = new Date().toDateString();
  
  // Só gera um novo limite se for realmente um novo dia ou se não existir
  if (state.lastMessageDate !== today || !state.maxMessagesForToday) {
    state.maxMessagesForToday = Math.floor(Math.random() * 16) + 15; // 15 a 30 por dia
  }
  
  state.lastMessageDate = today;
  state.messagesForToday = 0;
  state.sentMessagesToday = [];
  state.hourlyLimits = {};
  state.currentHour = -1;
  state.messagesThisHour = 0;
  messageHistory = []; // Limpa histórico de mensagens apenas em um novo dia real
  
  // Inicializa limites por hora para o período de funcionamento (8h às 22h)
  initializeHourlyLimits();
  
  console.log(`Novo dia: ${today}. Limite de mensagens definido para: ${state.maxMessagesForToday}`);
}

// Inicializa os limites por hora
function initializeHourlyLimits() {
  // Período de funcionamento: 8h às 22h (14 horas)
  const workingHours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
  
  // Distribui as mensagens ao longo do dia de forma aleatória
  let remainingMessages = state.maxMessagesForToday;
  
  workingHours.forEach((hour, index) => {
    let maxForHour;
    
    if (index === workingHours.length - 1) {
      // Última hora: pega o que sobrou
      maxForHour = remainingMessages;
    } else {
      // Define um limite aleatório entre 0 e 3 mensagens por hora
      maxForHour = Math.min(Math.floor(Math.random() * 4), remainingMessages);
      remainingMessages -= maxForHour;
    }
    
    state.hourlyLimits[hour] = {
      max: maxForHour,
      sent: 0
    };
  });
    console.log('Limites por hora inicializados:', state.hourlyLimits);
}

// Verifica se pode enviar mensagem na hora atual
function canSendMessageThisHour() {
  const currentHour = new Date().getHours();
  
  // Verifica se está no horário de funcionamento
  if (currentHour < 8 || currentHour >= 22) {
    return false;
  }
  
  // Se mudou de hora, reseta o contador da hora
  if (state.currentHour !== currentHour) {
    state.currentHour = currentHour;
    state.messagesThisHour = 0;
    
    // Se não existe limite para esta hora, inicializa
    if (!state.hourlyLimits[currentHour]) {
      state.hourlyLimits[currentHour] = {
        max: Math.floor(Math.random() * 3) + 1, // 1 a 3 mensagens por hora
        sent: 0
      };
    }
  }
  
  // Verifica se ainda pode enviar nesta hora
  const hourlyLimit = state.hourlyLimits[currentHour];
  return hourlyLimit && hourlyLimit.sent < hourlyLimit.max;
}

// Atualiza contador após envio de mensagem
function updateHourlyCounter() {
  const currentHour = new Date().getHours();
  
  if (state.hourlyLimits[currentHour]) {
    state.hourlyLimits[currentHour].sent++;
  }
  
  state.messagesThisHour++;
}

// Responde às mensagens da content script e do popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {  // Verificação se deve enviar mensagem (de content script)
  if (message.action === "checkShouldSendMessage") {
    // Carrega o estado atual antes de verificar
    chrome.storage.local.get(['state'], (result) => {
      if (result.state) {
        state = result.state;
      }
      
      // Verifica se é um novo dia
      const today = new Date().toDateString();
      if (state.lastMessageDate !== today) {
        console.log(`Detectado novo dia: ${today}, resetando estado...`);
        resetDailyState();
        saveState();
      }
      
      // Verifica se ainda pode enviar mensagens hoje, nesta hora e se está habilitado
      const canSendMore = state.messagesForToday < state.maxMessagesForToday && 
                         canSendMessageThisHour() && 
                         config.enabled;
      
      const currentHour = new Date().getHours();
      const hourlyInfo = state.hourlyLimits[currentHour] || { max: 0, sent: 0 };
      
      sendResponse({ 
        canSendMessage: canSendMore,
        messagesForToday: state.messagesForToday,
        maxMessagesForToday: state.maxMessagesForToday,
        sentMessageIds: state.sentMessagesToday,
        enabled: config.enabled,
        hourlyLimit: hourlyInfo.max,
        hourlyCount: hourlyInfo.sent,
        currentHour: currentHour
      });
    });
    return true; // Mantém a conexão aberta para resposta assíncrona
  }
  // Confirmação de mensagem enviada (de content script)
  else if (message.action === "messageSent") {
    handleMessageSent(message, sendResponse);
    return true;
  }
  // Solicitação para resetar contadores diários (do popup)
  else if (message.action === "resetDailyState") {
    resetDailyState();
    saveState();
    sendResponse({ success: true });
    console.log("Contadores diários resetados manualmente");
  }
  // Solicitação para obter o estado atual (do popup)
  else if (message.action === "getState") {
    sendResponse({
      state,
      messageHistory,
      enabled: config.enabled
    });
  }
  // Solicitação para alternar habilitado/desabilitado (do popup)
  else if (message.action === "setEnabled") {
    config.enabled = message.enabled;
    saveState();
    sendResponse({ success: true });
    console.log(`Extensão ${config.enabled ? 'habilitada' : 'desabilitada'}`);
  }
  
  return true; // Mantém a conexão aberta para respostas assíncronas
});

// Confirmação de mensagem enviada (de content script)
// Sempre carrega o estado completo antes de atualizar
async function handleMessageSent(message, sendResponse) {
  chrome.storage.local.get(['state', 'messageHistory'], (result) => {
    // Carrega o estado atual do storage
    if (result.state) {
      state = result.state;
    }
    
    let history = result.messageHistory || [];
    
    // Verifica se é um novo dia antes de atualizar
    const today = new Date().toDateString();
    if (state.lastMessageDate !== today) {
      resetDailyState();
      history = []; // Limpa o histórico para o novo dia
    }
    
    // Atualiza o estado após o envio de mensagem
    state.messagesForToday++;
    state.sentMessagesToday.push(message.messageId);
    
    // Atualiza contador por hora
    updateHourlyCounter();
    
    // Adiciona ao histórico de mensagens
    if (message.messageText) {
      const currentHour = new Date().getHours();
      history.push({
        text: message.messageText,
        timestamp: message.timestamp || Date.now(),
        id: message.messageId,
        hour: currentHour
      });
    }
    
    messageHistory = history;
    saveState();
      const currentHour = new Date().getHours();
    const hourlyInfo = state.hourlyLimits[currentHour] || { max: 0, sent: 0 };
    console.log(`Mensagem enviada (${state.messagesForToday}/${state.maxMessagesForToday}) - Hora ${currentHour}: (${hourlyInfo.sent}/${hourlyInfo.max})`);
    sendResponse({ success: true });
  });
}