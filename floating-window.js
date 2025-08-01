// Elementos da interface
const enableToggle = document.getElementById('enableToggle');
const statusText = document.getElementById('statusText');
const dailyStatus = document.getElementById('dailyStatus');
const hourlyStatus = document.getElementById('hourlyStatus');
const nextSend = document.getElementById('nextSend');
const messagesList = document.getElementById('messagesList');
const refreshBtn = document.getElementById('refreshBtn');
const resetBtn = document.getElementById('resetBtn');

// Controles da janela
const windowHeader = document.getElementById('windowHeader');
const minimizeBtn = document.getElementById('minimizeBtn');
const closeBtn = document.getElementById('closeBtn');
const pinBtn = document.getElementById('pinBtn');
const content = document.getElementById('content');

// Variáveis de estado
let extensionEnabled = false;
let extensionState = {};
let messageHistory = [];
let isDragging = false;
let dragOffset = { x: 0, y: 0 };
let isMinimized = false;
let isPinned = false;

// Inicialização
document.addEventListener('DOMContentLoaded', async () => {
    await loadState();
    setupEventListeners();
    setupWindowControls();
    updateUI();
    
    // Posicionar janela no canto superior direito
    positionWindow();
    
    // Atualizar dados a cada 30 segundos
    setInterval(async () => {
        await loadState();
        updateUI();
    }, 30000);
});

// Configurar controles da janela
function setupWindowControls() {
    // Arrastar janela
    windowHeader.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', stopDrag);
    
    // Minimizar
    minimizeBtn.addEventListener('click', toggleMinimize);
    
    // Fechar
    closeBtn.addEventListener('click', () => {
        window.close();
    });
    
    // Fixar
    pinBtn.addEventListener('click', togglePin);
    
    // Prevenir seleção de texto no header
    windowHeader.addEventListener('selectstart', (e) => e.preventDefault());
}

// Posicionar janela
function positionWindow() {
    const savedPosition = localStorage.getItem('windowPosition');
    if (savedPosition) {
        const pos = JSON.parse(savedPosition);
        document.body.style.position = 'fixed';
        document.body.style.left = pos.x + 'px';
        document.body.style.top = pos.y + 'px';
    } else {
        // Posição padrão no canto superior direito
        document.body.style.position = 'fixed';
        document.body.style.right = '20px';
        document.body.style.top = '20px';
        document.body.style.left = 'auto';
    }
    document.body.style.zIndex = '9999';
}

// Funções de arrastar
function startDrag(e) {
    isDragging = true;
    const rect = document.body.getBoundingClientRect();
    dragOffset.x = e.clientX - rect.left;
    dragOffset.y = e.clientY - rect.top;
    windowHeader.style.cursor = 'grabbing';
}

function drag(e) {
    if (!isDragging) return;
    
    e.preventDefault();
    const x = e.clientX - dragOffset.x;
    const y = e.clientY - dragOffset.y;
    
    // Limitar aos limites da tela
    const maxX = window.innerWidth - document.body.offsetWidth;
    const maxY = window.innerHeight - document.body.offsetHeight;
    
    const finalX = Math.max(0, Math.min(x, maxX));
    const finalY = Math.max(0, Math.min(y, maxY));
    
    document.body.style.left = finalX + 'px';
    document.body.style.top = finalY + 'px';
    document.body.style.right = 'auto';
}

function stopDrag() {
    if (isDragging) {
        isDragging = false;
        windowHeader.style.cursor = 'move';
        
        // Salvar posição
        const rect = document.body.getBoundingClientRect();
        localStorage.setItem('windowPosition', JSON.stringify({
            x: rect.left,
            y: rect.top
        }));
    }
}

// Minimizar/Expandir
function toggleMinimize() {
    isMinimized = !isMinimized;
    if (isMinimized) {
        content.style.display = 'none';
        minimizeBtn.textContent = '+';
        minimizeBtn.title = 'Expandir';
    } else {
        content.style.display = 'block';
        minimizeBtn.textContent = '−';
        minimizeBtn.title = 'Minimizar';
    }
}

// Fixar janela
function togglePin() {
    isPinned = !isPinned;
    if (isPinned) {
        document.body.style.zIndex = '99999';
        pinBtn.style.backgroundColor = '#e67e22';
        pinBtn.title = 'Desafixar janela';
    } else {
        document.body.style.zIndex = '9999';
        pinBtn.style.backgroundColor = '#27ae60';
        pinBtn.title = 'Fixar janela';
    }
}

// Carregar o estado atual da extensão
async function loadState() {
    try {
        // Obter estado do background script
        const response = await chrome.runtime.sendMessage({ action: "getState" });
        
        if (response) {
            extensionEnabled = response.enabled;
            extensionState = response.state || {};
            messageHistory = response.messageHistory || [];
        }
        
        // Obter próximo envio agendado do content script se disponível
        try {
            const tabs = await chrome.tabs.query({ url: "*://windice.io/pt/*" });
            if (tabs.length > 0) {
                const contentResponse = await chrome.tabs.sendMessage(tabs[0].id, { action: "getNextSendTime" });
                if (contentResponse && contentResponse.nextSendTime) {
                    extensionState.nextSendTime = contentResponse.nextSendTime;
                }
            }
        } catch (err) {
            console.log('Content script não está disponível');
        }
    } catch (error) {
        console.error('Erro ao carregar estado:', error);
        // Fallback para storage local
        try {
            const config = await chrome.storage.local.get(['enabled']);
            extensionEnabled = config.enabled === undefined ? true : config.enabled;
            
            const result = await chrome.storage.local.get(['state', 'messageHistory']);
            extensionState = result.state || {};
            messageHistory = result.messageHistory || [];
        } catch (fallbackError) {
            console.error('Erro no fallback:', fallbackError);
        }
    }
}

// Configurar listeners de eventos
function setupEventListeners() {    // Toggle principal
    enableToggle.addEventListener('change', async (e) => {
        extensionEnabled = e.target.checked;
        
        // Enviar mensagem para o background script
        try {
            await chrome.runtime.sendMessage({ 
                action: "setEnabled", 
                enabled: extensionEnabled 
            });
        } catch (err) {
            console.error('Erro ao alterar status:', err);
        }
        
        updateUI();
    });

    // Botão de atualizar
    refreshBtn.addEventListener('click', async () => {
        await loadState();
        updateUI();
    });    // Botão de reset
    resetBtn.addEventListener('click', async () => {
        if (confirm('Tem certeza que deseja resetar todos os contadores?')) {
            // Enviar mensagem para o background script resetar
            try {
                await chrome.runtime.sendMessage({ action: "resetDailyState" });
                
                // Recarregar dados
                extensionState = {};
                messageHistory = [];
                await loadState();
                updateUI();
            } catch (err) {
                console.error('Erro ao resetar:', err);
            }
        }
    });
}

// Atualizar interface
function updateUI() {
    // Atualizar toggle e status
    enableToggle.checked = extensionEnabled;
    statusText.textContent = extensionEnabled ? 'Ativado' : 'Desativado';
    statusText.style.color = extensionEnabled ? '#27ae60' : '#e74c3c';

    // Atualizar status diário
    updateDailyStatus();
    
    // Atualizar status da hora
    updateHourlyStatus();

    // Atualizar próximo envio
    updateNextSend();

    // Atualizar lista de mensagens
    updateMessagesList();
}

// Atualizar status diário
function updateDailyStatus() {
    if (extensionState.messagesSentToday !== undefined && extensionState.dailyLimit !== undefined) {
        const percentage = extensionState.dailyLimit > 0 ? 
            Math.round((extensionState.messagesSentToday / extensionState.dailyLimit) * 100) : 0;
        dailyStatus.textContent = `${extensionState.messagesSentToday}/${extensionState.dailyLimit} (${percentage}%)`;
        
        if (percentage >= 90) {
            dailyStatus.style.color = '#e74c3c';
        } else if (percentage >= 70) {
            dailyStatus.style.color = '#f39c12';
        } else {
            dailyStatus.style.color = '#27ae60';
        }
    } else {
        dailyStatus.textContent = 'Dados não disponíveis';
        dailyStatus.style.color = '#777';
    }
}

// Atualizar status da hora atual
function updateHourlyStatus() {
    const now = new Date();
    const currentHour = now.getHours();
    
    if (extensionState.hourlyLimits && extensionState.messagesThisHour !== undefined) {
        const hourlyLimit = extensionState.hourlyLimits[currentHour] || 0;
        const messagesSent = extensionState.messagesThisHour || 0;
        
        hourlyStatus.textContent = `${messagesSent}/${hourlyLimit} mensagens`;
        
        if (messagesSent >= hourlyLimit) {
            hourlyStatus.style.color = '#e74c3c';
        } else if (messagesSent >= hourlyLimit * 0.8) {
            hourlyStatus.style.color = '#f39c12';
        } else {
            hourlyStatus.style.color = '#27ae60';
        }
    } else {
        hourlyStatus.textContent = 'Dados não disponíveis';
        hourlyStatus.style.color = '#777';
    }
}

// Atualizar próximo envio
function updateNextSend() {
    if (extensionState.nextSendTime) {
        const nextTime = new Date(extensionState.nextSendTime);
        const now = new Date();
        
        if (nextTime > now) {
            const diffMs = nextTime - now;
            const diffMins = Math.ceil(diffMs / (1000 * 60));
            
            if (diffMins < 60) {
                nextSend.textContent = `${diffMins} minutos`;
            } else {
                const hours = Math.floor(diffMins / 60);
                const mins = diffMins % 60;
                nextSend.textContent = `${hours}h ${mins}m`;
            }
            nextSend.style.color = '#2196F3';
        } else {
            nextSend.textContent = 'Processando...';
            nextSend.style.color = '#f39c12';
        }
    } else {
        if (extensionEnabled) {
            nextSend.textContent = 'Calculando...';
            nextSend.style.color = '#777';
        } else {
            nextSend.textContent = 'Extensão desativada';
            nextSend.style.color = '#e74c3c';
        }
    }
}

// Atualizar lista de mensagens
function updateMessagesList() {
    if (messageHistory && messageHistory.length > 0) {
        const recentMessages = messageHistory.slice(-5).reverse();
        
        messagesList.innerHTML = recentMessages.map(msg => {
            const time = new Date(msg.timestamp);
            const timeStr = time.toLocaleTimeString('pt-BR', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });
            
            // Usar msg.text em vez de msg.message
            const messageText = msg.text || msg.message || 'Mensagem enviada';
            
            return `
                <div class="message-item">
                    <span class="message-text" title="${messageText}">${messageText}</span>
                    <span class="message-time">${timeStr}</span>
                </div>
            `;
        }).join('');
    } else {
        messagesList.innerHTML = '<div class="message-item"><span class="message-text">Nenhuma mensagem enviada hoje</span></div>';
    }
}
