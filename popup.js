// Elementos da interface
const enableToggle = document.getElementById('enableToggle');
const statusText = document.getElementById('statusText');
const dailyStatus = document.getElementById('dailyStatus');
const hourlyStatus = document.getElementById('hourlyStatus');
const nextSend = document.getElementById('nextSend');
const messagesList = document.getElementById('messagesList');
const refreshBtn = document.getElementById('refreshBtn');
const resetBtn = document.getElementById('resetBtn');

// Referências para os dados da extensão
let extensionEnabled = false;
let extensionState = {};
let messageHistory = [];

// Inicialização
document.addEventListener('DOMContentLoaded', async () => {
    await loadState();
    setupEventListeners();
    updateUI();
});

// Carregar o estado atual da extensão
async function loadState() {
    try {
        // Carregar configuração de habilitado/desabilitado
        const config = await chrome.storage.local.get(['enabled']);
        extensionEnabled = config.enabled === undefined ? true : config.enabled;
        
        // Carregar estado atual da extensão
        const result = await chrome.storage.local.get(['state', 'messageHistory']);
        extensionState = result.state || {};
        messageHistory = result.messageHistory || [];
        
        // Obter próximo envio agendado
        const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tabs.length > 0) {
            try {
                // Tenta obter informações do content script
                const response = await chrome.tabs.sendMessage(tabs[0].id, { action: "getNextSendTime" });
                if (response && response.nextSendTime) {
                    extensionState.nextSendTime = response.nextSendTime;
                }
            } catch (err) {
                console.log('Content script não está disponível ou não respondeu');
            }
        }
    } catch (error) {
        console.error('Erro ao carregar estado:', error);
    }
}

// Configurar ouvintes de eventos
function setupEventListeners() {
    // Toggle para habilitar/desabilitar
    enableToggle.addEventListener('change', async () => {
        extensionEnabled = enableToggle.checked;
        await chrome.storage.local.set({ enabled: extensionEnabled });
        
        // Notificar as abas abertas sobre a mudança
        const tabs = await chrome.tabs.query({});
        for (const tab of tabs) {
            if (tab.url && tab.url.includes('windice.io/pt/')) {
                chrome.tabs.sendMessage(tab.id, { 
                    action: "toggleEnabled", 
                    enabled: extensionEnabled 
                }).catch(err => console.log(`Tab ${tab.id} não respondeu:`, err));
            }
        }
        
        updateUI();
    });
    
    // Botão de atualizar
    refreshBtn.addEventListener('click', async () => {
        await loadState();
        updateUI();
    });
    
    // Botão de resetar
    resetBtn.addEventListener('click', async () => {
        if (confirm('Tem certeza que deseja resetar os contadores diários? Isso reiniciará o sistema como se fosse um novo dia.')) {
            await chrome.runtime.sendMessage({ action: "resetDailyState" });
            await chrome.storage.local.set({ messageHistory: [] });
            setTimeout(async () => {
                await loadState();
                updateUI();
            }, 500);
        }
    });
}

// Atualizar a interface do usuário
async function updateUI() {
    // Atualizar o toggle
    enableToggle.checked = extensionEnabled;
    statusText.textContent = extensionEnabled ? 'Ativado' : 'Desativado';
    statusText.style.color = extensionEnabled ? '#27ae60' : '#e74c3c';
      // Atualizar status diário
    if (extensionState && extensionState.messagesForToday !== undefined) {
        dailyStatus.textContent = `${extensionState.messagesForToday}/${extensionState.maxMessagesForToday} mensagens enviadas hoje`;
    } else {
        dailyStatus.textContent = 'Nenhum dado disponível';
    }
    
    // Atualizar status da hora atual
    updateHourlyStatus();
    
    // Verificar abas abertas do Windice
    let windiceAbaAberta = false;
    const tabs = await chrome.tabs.query({});
    for (const tab of tabs) {
        if (tab.url && (tab.url.includes('windice.io/pt/') || tab.url.includes('windice.org/pt/'))) {
            windiceAbaAberta = true;
            break;
        }
    }
    if (!windiceAbaAberta) {
        nextSend.textContent = 'Abra o site Windice para ativar o envio automático!';
        nextSend.style.color = '#e67e22';
        // Adiciona aviso visual
        if (!document.getElementById('windice-warning')) {
            const aviso = document.createElement('div');
            aviso.id = 'windice-warning';
            aviso.className = 'alert-info';
            aviso.style.background = '#fffbe6';
            aviso.style.color = '#b26a00';
            aviso.style.borderLeft = '3px solid #e67e22';
            aviso.innerHTML = '<b>Atenção:</b> Nenhuma aba do Windice está aberta. O envio automático só funciona com o site aberto.';
            nextSend.parentNode.insertBefore(aviso, nextSend.nextSibling);
        }
    } else {
        nextSend.style.color = '';
        const aviso = document.getElementById('windice-warning');
        if (aviso) aviso.remove();
        if (extensionState && extensionState.nextSendTime) {
            const nextTime = new Date(extensionState.nextSendTime);
            const now = new Date();
            if (nextTime > now) {
                const diffMs = nextTime - now;
                const diffMins = Math.floor(diffMs / (1000 * 60));
                const diffHrs = Math.floor(diffMins / 60);
                const remainingMins = diffMins % 60;
                if (diffHrs > 0) {
                    nextSend.textContent = `Em ~${diffHrs}h ${remainingMins}min (${nextTime.toLocaleTimeString()})`;
                } else {
                    nextSend.textContent = `Em ~${remainingMins} minutos (${nextTime.toLocaleTimeString()})`;
                }
            } else {
                nextSend.textContent = 'Aguardando nova programação...';
            }
        } else if (!extensionEnabled) {
            nextSend.textContent = 'Sistema desativado';
        } else {
            nextSend.textContent = 'Não agendado ou aguardando acesso ao site';
        }
    }
    
    // Atualizar lista de mensagens
    updateMessagesList();
}

// Atualizar a lista de mensagens enviadas
function updateMessagesList() {
    messagesList.innerHTML = '';
    
    if (messageHistory && messageHistory.length > 0) {
        // Ordenar do mais recente para o mais antigo
        messageHistory.sort((a, b) => b.timestamp - a.timestamp);
        
        // Adicionar cabeçalho com informação sobre intervalos
        if (messageHistory.length > 1) {
            const calculosIntervalos = calcularIntervalos(messageHistory);
            
            const infoIntervalos = document.createElement('div');
            infoIntervalos.className = 'interval-info';
            infoIntervalos.innerHTML = `
                <strong>Intervalos:</strong> ${calculosIntervalos.intervaloMedio} minutos em média<br>
                <small>Mín: ${calculosIntervalos.intervaloMinimo} min | Máx: ${calculosIntervalos.intervaloMaximo} min</small>
            `;
            messagesList.appendChild(infoIntervalos);
        }
        
        // Adicionar cada mensagem à lista
        for (let i = 0; i < messageHistory.length; i++) {
            const msg = messageHistory[i];
            const msgTime = new Date(msg.timestamp);
            const messageItem = document.createElement('div');
            messageItem.className = 'message-item';
            
            const messageText = document.createElement('span');
            messageText.className = 'message-text';
            messageText.title = msg.text; // Texto completo no tooltip
            messageText.textContent = msg.text.length > 30 ? msg.text.substring(0, 30) + '...' : msg.text;
              const messageTime = document.createElement('span');
            messageTime.className = 'message-time';
            
            // Incluir informação do horário se disponível
            let timeText = msgTime.toLocaleTimeString();
            if (msg.hour !== undefined) {
                timeText += ` (${msg.hour}h)`;
            }
            messageTime.textContent = timeText;
            
            // Adicionar informação sobre intervalo entre esta mensagem e a anterior
            if (i < messageHistory.length - 1) {
                const msgAnterior = messageHistory[i + 1]; // +1 porque estamos indo do mais recente ao mais antigo
                const intervaloMs = msg.timestamp - msgAnterior.timestamp;
                const intervaloMin = Math.round(intervaloMs / (60 * 1000));
                
                if (intervaloMin < 30) {
                    messageItem.style.backgroundColor = '#ffebee'; // Vermelho claro para alertar
                    messageText.title += ` - ALERTA: Intervalo muito curto (${intervaloMin} min)`;
                }
                
                messageTime.textContent += ` (+${intervaloMin}min)`;
            }
            
            messageItem.appendChild(messageText);
            messageItem.appendChild(messageTime);
            messagesList.appendChild(messageItem);
        }
    } else {
        const messageItem = document.createElement('div');
        messageItem.className = 'message-item';
        
        const messageText = document.createElement('span');
        messageText.className = 'message-text';
        messageText.textContent = 'Nenhuma mensagem enviada hoje';
        
        messageItem.appendChild(messageText);
        messagesList.appendChild(messageItem);
    }
}

// Função para calcular estatísticas de intervalos entre mensagens
function calcularIntervalos(mensagens) {
    if (mensagens.length < 2) {
        return { intervaloMedio: 'N/A', intervaloMinimo: 'N/A', intervaloMaximo: 'N/A' };
    }
    
    // Ordenar do mais antigo para o mais recente para calcular intervalos
    const msgOrdenadas = [...mensagens].sort((a, b) => a.timestamp - b.timestamp);
    
    let somaIntervalos = 0;
    let intervaloMinimo = Infinity;
    let intervaloMaximo = 0;
    let intervalosValidos = 0;
    
    for (let i = 1; i < msgOrdenadas.length; i++) {
        const intervaloMs = msgOrdenadas[i].timestamp - msgOrdenadas[i-1].timestamp;
        const intervaloMin = Math.round(intervaloMs / (60 * 1000));
        
        // Considera apenas intervalos válidos (maiores que 1 minuto para evitar erros)
        if (intervaloMin > 1) {
            somaIntervalos += intervaloMin;
            intervaloMinimo = Math.min(intervaloMinimo, intervaloMin);
            intervaloMaximo = Math.max(intervaloMaximo, intervaloMin);
            intervalosValidos++;
        }
    }
    
    const intervaloMedio = intervalosValidos > 0 
        ? Math.round(somaIntervalos / intervalosValidos) 
        : 'N/A';
    
    return {
        intervaloMedio: intervaloMedio === 'N/A' ? 'N/A' : intervaloMedio,
        intervaloMinimo: intervaloMinimo === Infinity ? 'N/A' : intervaloMinimo,
        intervaloMaximo: intervaloMaximo === 0 ? 'N/A' : intervaloMaximo
    };
}

// Atualizar status da hora atual
function updateHourlyStatus() {
    const currentHour = new Date().getHours();
    
    if (extensionState && extensionState.hourlyLimits) {
        const hourlyInfo = extensionState.hourlyLimits[currentHour];
        
        if (hourlyInfo) {
            hourlyStatus.textContent = `Hora ${currentHour}h: ${hourlyInfo.sent}/${hourlyInfo.max} mensagens`;
            
            // Adicionar indicação visual do período do dia
            let periodo = '';
            if (currentHour >= 8 && currentHour < 10) {
                periodo = ' (Manhã)';
            } else if (currentHour >= 10 && currentHour < 14) {
                periodo = ' (Meio-dia)';
            } else if (currentHour >= 14 && currentHour < 18) {
                periodo = ' (Tarde)';
            } else if (currentHour >= 18 && currentHour < 22) {
                periodo = ' (Noite)';
            } else {
                periodo = ' (Fora do horário)';
            }
            
            hourlyStatus.textContent += periodo;
        } else {
            if (currentHour >= 8 && currentHour < 22) {
                hourlyStatus.textContent = `Hora ${currentHour}h: Limite não definido`;
            } else {
                hourlyStatus.textContent = `Hora ${currentHour}h: Fora do horário de operação`;
            }
        }
    } else {
        hourlyStatus.textContent = 'Dados da hora não disponíveis';
    }
}