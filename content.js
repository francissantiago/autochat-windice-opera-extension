// Mensagens categorizadas por horário para maior naturalidade
const mensagensPorHorario = {
    // 8:00 - 10:00 - Manhã inicial
    manha: [
        "Bom dia! Vamos começar o dia com sorte!",
        "Vamos começar o dia com sorte!",
        "Bom dia! Que a sorte sorria hoje!",
        "Bom dia! Que sorte seja nossa hoje!",
        "Que bom acordar com a sorte!",
        "Bora começar o dia tentando a sorte!",
        "Que nosso dia seja cheio de sorte!",
        "Que todos tenham um ótimo dia!",
        "Fala pessoal! Bons jogos ai turma!",
        "Bora tentar a sorte hoje!"
        // "Bom dia turma! Vamos começar bem o dia!",
        // "Fala pessoal! Será que hoje é meu dia?",
        // "Já botei o cafezim, agora é jogar sossegado.",
        // "Bora começar o dia tentando a sorte!",
        // "Bom dia! Que hoje seja produtivo pra todo mundo!",
        // "E aí galera, bora tentar a sorte hoje?",
        // "Café na mesa, agora é hora de jogar!",
        // "Começando o dia com o pé direito!",
        // "Manhã de sorte pra todo mundo!",
    ],

    // 10:00 - 14:00 - Meio da manhã até início da tarde
    meiodia: [
        "A manhã já foi, agora é hora de buscar bons resultados.",
        "Que venha uma tarde cheia de boas surpresas!",
        "Estamos na metade do dia, ainda dá tempo de brilhar!",
        "Hora perfeita para virar o jogo!",
        "Que o restante do dia seja de conquistas!",
        "Nada melhor que uma boa sorte no meio do dia.",
        "Energia renovada para encarar o restante da jornada.",
        "Bora movimentar essa sorte agora!",
        "Chegou o momento de fazer a sorte acontecer.",
        "Meio-dia passando, mas a sorte ainda está no ar!",
        "Que as próximas horas sejam positivas!",
        "A sorte anda por aí, vamos ao encontro dela!",
        "Que esse horário traga leveza e ganhos!",
        "O sol ainda brilha, e com ele, nossa sorte também!",
        "É agora que tudo começa a se alinhar.",
        "Um bom dia segue com atitude e foco!",
        "A melhor hora para acreditar é agora!",
        "Que a sorte caminhe conosco nesta fase do dia.",
        "Meio do dia com boas vibes e boas oportunidades.",
        "Que esse período seja de sorte e boas escolhas!",
        // "Alguém ganhando por aqui hoje?",
        // "Tá rendendo alguma coisa pra alguém por aí?",
        // "Será que agora vai?",
        // "Uai, esse dice tá é doido demais hoje kkkkkkkkk.",
        // "Óia, quase que bateu a meta agora!",
        // "Tô só de zóio aqui vendo o povo jogar.",
        // "Esse trem tá difícil hoje, sô.",
        // "Rapaz, esse chat tá fervendo hoje hahahahaha.",
        // "Hora do almoço e da sorte!",
        // "Vamos ver se a tarde vai ser melhor!",

    ],

    // 14:00 - 18:00 - Tarde
    tarde: [
        "Boa tarde! Vamos ver o que a sorte reserva para nós!",
        "Vamos ver o que a sorte reserva para nós!",
        "Boremos tentando a sorte!",
        "Bora pra melhorar nosso saldo!",
        "Que a nossa sorte esteja conosco!",
        "Boa tarde! Que nossa tarde seja produtiva!",
        "Vamos fazer desta tarde um momento de boas surpresas!",
        "A tarde chegou! E com ela, novas oportunidades!",
        "Mais uma chance, mais uma jogada, mais uma tarde!",
        "Que essa tarde nos traga aquela virada inesperada!",
        "É agora ou agora! Boa tarde e boa sorte!",
        "Uma nova tarde, uma nova chance! Bora pra cima!"
        // "Boa tarde pessoal! Como tá o jogo?",
        // "Hoje a sorte tá difícil.",
        // "Hoje tá mais difícil que ontem.",
        // "Tá tranquilo ou só impressão?",
        // "Deu ruim aqui, mas vamo que vamo.",
        // "É hoje que eu fico rico ou liso.",
        // "Esse tanto de vermelho tá tenso.",
        // "Tem hora que o trem parece que trava.",
        // "Eita, hoje o vento tá virando pro meu lado.",
        // "Poxa, jogo tá travando mais que internet ruim.",
        // "Tarde de estratégia e paciência!"
    ],

    // 18:00 - 22:00 - Noite
    noite: [
        "A noite começa com novas chances de vencer.",
        "Que o fim do dia traga boas recompensas.",
        "Ainda há tempo para a sorte nos surpreender.",
        "A energia da noite também traz boas oportunidades.",
        "O dia pode estar acabando, mas a sorte não.",
        "Chegou a hora de colher os frutos da persistência.",
        "Que a noite seja generosa com quem insiste.",
        "O esforço do dia pode render agora.",
        "Final de dia perfeito para alcançar bons resultados.",
        "Que essa noite feche o dia com chave de ouro.",
        "A persistência de hoje constrói o sucesso de amanhã.",
        "O céu escurece, mas a esperança continua acesa.",
        "A noite também é palco de grandes viradas.",
        "Que a sorte esteja presente nas últimas horas do dia.",
        "A jornada continua com fé e determinação.",
        "Nada como um fim de dia com boas surpresas.",
        "No silêncio da noite, a sorte pode falar alto.",
        "Que a tranquilidade da noite traga bons retornos.",
        "Ainda é tempo de mudar o rumo do dia.",
        "Que essa noite seja leve, produtiva e sortuda.",
        // "Boa noite galera! Vamos ver a sorte na noite!",
        // "Bora tentar a sorte agora. Uhuuu!",
        // "Opaaa! Já recuperei um pouco do prejuízo.",
        // "Agora foi no susto, mas bateu!",
        // "Mais um giro e eu paro… ou não.",
        // "Se ganhar eu dou até um pulo aqui.",
        // "Ê trem bão, ganhei na moral agora!",
        // "Ganhei! Agora vou sair igual mineiro: caladim e feliz.",
        // "Bons jogos ai turma!",
        // "Boa sorte a todos!",
        // "Noite é hora de arriscar mais!",
        // "Hoje é dia de ganhar, ou não.",
        // "A noite promete ser boa!"
    ]
};

// Função para obter mensagens do horário atual
function getMensagensDoHorario() {
    const hora = new Date().getHours();

    if (hora >= 8 && hora < 10) {
        return mensagensPorHorario.manha;
    } else if (hora >= 10 && hora < 14) {
        return mensagensPorHorario.meiodia;
    } else if (hora >= 14 && hora < 18) {
        return mensagensPorHorario.tarde;
    } else if (hora >= 18 && hora < 22) {
        return mensagensPorHorario.noite;
    }

    // Retorna mensagens do meio-dia como padrão
    return mensagensPorHorario.meiodia;
}

// Variáveis para controle interno
let proximoEnvioTimeout = null;
let proximoEnvioTimestamp = null;
let extensaoHabilitada = true;

// Função para gerar atraso aleatório entre os envios
// Calcula intervalos adequados com base no sistema de limite por hora
function getRandomDelay() {
    // Obtém horário atual e calcula quanto tempo resta na hora atual
    const agora = new Date();
    const horaAtual = agora.getHours();
    const minutoAtual = agora.getMinutes();

    // Verificar se estamos no período permitido (8h às 22h)
    if (horaAtual < 8 || horaAtual >= 22) {
        // Fora do período permitido, retorna 0 para usar função específica
        return 0;
    }

    // Calcular tempo restante na hora atual (em minutos)
    const minutosRestantesNaHora = 60 - minutoAtual;

    // Consultar informações do background sobre limites da hora atual
    return new Promise((resolve) => {
        chrome.runtime.sendMessage({ action: "checkShouldSendMessage" }, (response) => {
            if (!response) {
                // Fallback caso não receba resposta: intervalo entre 15-45 minutos
                resolve(Math.floor(Math.random() * (45 - 15 + 1) + 15) * 60 * 1000);
                return;
            }

            // Calcular quantas mensagens ainda podem ser enviadas nesta hora
            const hourlyInfo = response.hourlyLimit ? response.hourlyLimit - response.hourlyCount : 0;

            if (hourlyInfo <= 0) {
                // Não há mais mensagens para enviar nesta hora, aguarda próxima hora
                resolve(getIntervalToNextHour());
                return;
            }

            // Calcular intervalo baseado no tempo restante na hora e mensagens restantes
            let intervaloMinimo, intervaloMaximo;

            if (hourlyInfo === 1) {
                // Se for a última mensagem da hora, usar tempo restante da hora
                intervaloMinimo = Math.max(10, Math.floor(minutosRestantesNaHora * 0.3));
                intervaloMaximo = Math.min(50, Math.floor(minutosRestantesNaHora * 0.8));
            } else {
                // Distribuir o tempo entre as mensagens restantes da hora
                const tempoMedioPorMensagem = minutosRestantesNaHora / (hourlyInfo + 0.5);

                intervaloMinimo = Math.max(10, Math.floor(tempoMedioPorMensagem * 0.5));
                intervaloMaximo = Math.min(45, Math.floor(tempoMedioPorMensagem * 1.5));
            }

            // Garantir que intervaloMaximo seja sempre maior que intervaloMinimo
            if (intervaloMaximo <= intervaloMinimo) {
                intervaloMaximo = intervaloMinimo + 15;
            }

            // Gerar intervalo aleatório entre mínimo e máximo (em milissegundos)
            const intervaloMs = Math.floor(Math.random() * (intervaloMaximo - intervaloMinimo + 1) + intervaloMinimo) * 60 * 1000;

            console.log(`Próximo intervalo: ${Math.floor(intervaloMs / 60000)} minutos (entre ${intervaloMinimo}-${intervaloMaximo} min) - Hora ${horaAtual}: ${hourlyInfo} mensagens restantes`);
            resolve(intervaloMs);
        });
    });
}

// Envia uma mensagem aleatória que não foi usada hoje
function enviarMensagem() {
    // Verifica se está dentro do horário permitido (08:00 - 22:00)
    const agora = new Date();
    const hora = agora.getHours();
    const dentroDoHorarioPermitido = hora >= 8 && hora < 22;

    if (!dentroDoHorarioPermitido) {
        console.log(`Fora do horário permitido (${hora}h). Esperando até as 08:00.`);
        agendarProximoEnvioNoHorarioPermitido();
        return;
    }

    // Verifica com o background se ainda pode enviar mensagens hoje
    chrome.runtime.sendMessage({ action: "checkShouldSendMessage" }, (response) => {
        if (!response) {
            console.log("Não foi possível obter resposta do background script");
            agendarProximoEnvio(true);
            return;
        }

        // Se a extensão estiver desabilitada, apenas agenda próximo check
        extensaoHabilitada = response.enabled !== false;
        if (!extensaoHabilitada) {
            console.log("Extensão desabilitada, verificando novamente em 5 minutos");
            agendarProximoEnvio(false, 5 * 60 * 1000); // verifica em 5 minutos
            return;
        }

        // Se não puder enviar mais mensagens hoje ou nesta hora
        if (!response.canSendMessage) {
            const hourlyInfo = response.hourlyLimit ? `${response.hourlyCount}/${response.hourlyLimit}` : 'N/A';
            console.log(`Limite atingido - Diário: (${response.messagesForToday}/${response.maxMessagesForToday}) | Hora ${response.currentHour}: (${hourlyInfo}). Tentando novamente mais tarde.`);

            // Se atingiu o limite diário, agenda para amanhã
            if (response.messagesForToday >= response.maxMessagesForToday) {
                agendarProximoEnvio(true);
            } else {
                // Se atingiu apenas o limite da hora, agenda para a próxima hora
                agendarProximoEnvio(false, getIntervalToNextHour());
            }
            return;
        }

        // Obtém as mensagens do horário atual
        const mensagensDoHorario = getMensagensDoHorario();

        // Filtra mensagens que ainda não foram enviadas hoje (usando índice global)
        const mensagensDisponiveis = [];
        mensagensDoHorario.forEach(mensagem => {
            // Cria um ID único baseado no texto da mensagem
            const messageId = btoa(mensagem).replace(/[^a-zA-Z0-9]/g, '').substring(0, 10);
            if (!response.sentMessageIds.includes(messageId)) {
                mensagensDisponiveis.push({ text: mensagem, id: messageId });
            }
        }); let mensagemObj;

        if (mensagensDisponiveis.length === 0) {
            console.warn("Todas as mensagens do horário já foram usadas hoje, tentando outras mensagens");
            // Se não há mensagens disponíveis do horário atual, tenta todas as mensagens
            const todasMensagens = Object.values(mensagensPorHorario).flat();
            const mensagemAleatoria = todasMensagens[Math.floor(Math.random() * todasMensagens.length)];
            const messageId = btoa(mensagemAleatoria).replace(/[^a-zA-Z0-9]/g, '').substring(0, 10);
            mensagemObj = { text: mensagemAleatoria, id: messageId };
        } else {
            // Seleciona uma mensagem aleatória das disponíveis
            const randomIndex = Math.floor(Math.random() * mensagensDisponiveis.length);
            mensagemObj = mensagensDisponiveis[randomIndex];
        }

        enviarMensagemNoChat(mensagemObj.text, mensagemObj.id);
    });
}

// Função para calcular intervalo até a próxima hora
function getIntervalToNextHour() {
    const agora = new Date();
    const proximaHora = new Date(agora);
    proximaHora.setHours(agora.getHours() + 1, 0, 0, 0);

    // Adiciona um pequeno atraso aleatório após a mudança de hora (0-10 minutos)
    const atrasoAleatorio = Math.floor(Math.random() * 10) * 60 * 1000;

    return (proximaHora - agora) + atrasoAleatorio;
}

// Envia a mensagem no chat e notifica o background
function enviarMensagemNoChat(msg, messageId) {
    // Sistema de segurança para evitar envios muito próximos
    const ultimoEnvio = localStorage.getItem('ultimoEnvioTimestamp');
    const agora = Date.now();

    if (ultimoEnvio) {
        const tempoDesdeUltimoEnvio = agora - parseInt(ultimoEnvio);
        // Verifica se passou menos de 10 minutos desde o último envio (ajustado para sistema por hora)
        const tempoMinimoEntreEnvios = 10 * 60 * 1000; // 10 minutos

        if (tempoDesdeUltimoEnvio < tempoMinimoEntreEnvios) {
            console.error(`⚠️ BLOQUEIO DE SEGURANÇA: Tentativa de envio muito rápido detectada! Último envio há ${Math.floor(tempoDesdeUltimoEnvio / 60000)} minutos. Mínimo permitido: 10 minutos.`);
            console.log(`Reagendando para garantir intervalo seguro`);

            // Calcula quanto tempo falta para completar o intervalo mínimo
            const tempoRestante = tempoMinimoEntreEnvios - tempoDesdeUltimoEnvio;
            // Adiciona um tempo extra aleatório (5-15 minutos) para maior segurança
            const tempoExtra = Math.floor(Math.random() * (15 - 5 + 1) + 5) * 60 * 1000;

            setTimeout(() => {
                agendarProximoEnvio(false, tempoExtra);
            }, tempoRestante);

            return;
        }
    }

    const textarea = document.querySelector('#chatMsg');
    const botao = document.querySelector('.chat-input-send button');

    if (!textarea || !botao) {
        console.warn("Elemento de chat não encontrado, tentando novamente em 5 minutos");
        setTimeout(enviarMensagem, 5 * 60 * 1000);
        return;
    }

    textarea.value = msg;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));

    setTimeout(() => {
        botao.click();
        console.log("Mensagem enviada:", msg);

        const timestamp = Date.now();
        // Salva o timestamp do envio para controle de segurança
        localStorage.setItem('ultimoEnvioTimestamp', timestamp.toString());

        // Notifica o background script sobre o envio bem-sucedido
        chrome.runtime.sendMessage({
            action: "messageSent",
            messageId: messageId,
            messageText: msg,
            timestamp: timestamp
        }, () => {
            agendarProximoEnvio();
        });
    }, 500);
}

// Agenda o próximo envio baseado no tempo ou no dia seguinte
async function agendarProximoEnvio(proximoDia = false, tempoPersonalizado = null) {
    // Limpa timeout anterior se existir
    if (proximoEnvioTimeout) {
        clearTimeout(proximoEnvioTimeout);
        proximoEnvioTimeout = null;
    }

    const agora = new Date();
    const hora = agora.getHours();
    const dentroDoHorarioPermitido = hora >= 8 && hora < 22;

    // Se estiver fora do horário permitido, usar função específica
    if (!dentroDoHorarioPermitido) {
        console.log(`Fora do horário permitido (${hora}h). Reagendando para o horário permitido.`);
        agendarProximoEnvioNoHorarioPermitido();
        return;
    }

    let proximoIntervalo;

    if (proximoDia) {
        // Calcula o tempo até 8:00 do próximo dia
        const amanha = new Date(agora);
        amanha.setDate(amanha.getDate() + 1);
        amanha.setHours(8, Math.floor(Math.random() * 30), 0, 0); // 8:00 - 8:29

        proximoIntervalo = amanha.getTime() - agora.getTime();
        console.log(`Próxima mensagem amanhã às ${amanha.toLocaleTimeString()}, em aproximadamente ${Math.floor(proximoIntervalo / 3600000)} horas`);
    } else if (tempoPersonalizado !== null) {
        proximoIntervalo = tempoPersonalizado;
        console.log(`Próxima verificação em ${Math.floor(proximoIntervalo / 60000)} minutos`);
    } else {
        // Agora espera a Promise ser resolvida
        try {
            proximoIntervalo = await getRandomDelay();

            // Se retornou 0, significa que precisa usar o agendamento para o próximo período válido
            if (proximoIntervalo === 0) {
                console.log('Período inadequado para envio, reagendando para o próximo período válido');
                agendarProximoEnvioNoHorarioPermitido();
                return;
            }

            // Verificar se o próximo envio ultrapassa as 22h
            const proximoEnvioHora = new Date(agora.getTime() + proximoIntervalo);
            if (proximoEnvioHora.getHours() >= 22 || proximoEnvioHora.getHours() < 8) {
                console.log(`Próximo envio cairia fora do horário permitido (${proximoEnvioHora.toLocaleTimeString()}). Reagendando.`);
                agendarProximoEnvioNoHorarioPermitido();
                return;
            }

            console.log(`Próxima mensagem em aproximadamente ${Math.floor(proximoIntervalo / 60000)} minutos (${proximoEnvioHora.toLocaleTimeString()})`);
        } catch (error) {
            console.error('Erro ao calcular próximo intervalo:', error);
            // Fallback para intervalo seguro (60-120 minutos)
            proximoIntervalo = Math.floor(Math.random() * (120 - 60 + 1) + 60) * 60 * 1000;
        }
    }

    // Registra o timestamp do próximo envio para a interface
    proximoEnvioTimestamp = Date.now() + proximoIntervalo;

    // Agenda o próximo envio
    proximoEnvioTimeout = setTimeout(enviarMensagem, proximoIntervalo);
}

// Agenda o próximo envio, considerando o horário permitido
function agendarProximoEnvioNoHorarioPermitido() {
    const agora = new Date();
    const hora = agora.getHours();
    let proximaData = new Date();

    // Se for depois das 22h, agendar para as 8h do dia seguinte
    if (hora >= 22) {
        proximaData.setDate(proximaData.getDate() + 1);
        proximaData.setHours(8, Math.floor(Math.random() * 30), 0, 0); // 8:00 - 8:29
    }
    // Se for antes das 8h, agendar para as 8h do mesmo dia
    else if (hora < 8) {
        proximaData.setHours(8, Math.floor(Math.random() * 30), 0, 0); // 8:00 - 8:29
    }

    const tempoAteProximoEnvio = proximaData.getTime() - agora.getTime();
    console.log(`Próximo envio agendado para ${proximaData.toLocaleTimeString()} (em aproximadamente ${Math.floor(tempoAteProximoEnvio / 3600000)} horas)`);

    // Registra o timestamp do próximo envio para a interface
    proximoEnvioTimestamp = proximaData.getTime();

    // Agenda o próximo envio
    if (proximoEnvioTimeout) {
        clearTimeout(proximoEnvioTimeout);
    }
    proximoEnvioTimeout = setTimeout(enviarMensagem, tempoAteProximoEnvio);
}

// Widget flutuante na página
let floatingWidget = null;
let widgetDragging = false;
let widgetOffset = { x: 0, y: 0 };
let isWidgetMinimized = false;

// Criar widget flutuante na página
function createFloatingWidget() {
    if (floatingWidget) return;

    floatingWidget = document.createElement('div');
    floatingWidget.className = 'autochat-floating-widget';
    floatingWidget.innerHTML = `
        <div class="autochat-widget-header" id="autochat-header">
            <h3 class="autochat-widget-title">
                <span class="autochat-status-indicator" id="autochat-indicator"></span>
                Auto Chat Windice
            </h3>
            <div class="autochat-widget-controls">
                <button class="autochat-widget-btn autochat-minimize-btn" id="autochat-minimize">−</button>
                <button class="autochat-widget-btn autochat-close-btn" id="autochat-close">×</button>
            </div>
        </div>
        <div class="autochat-widget-content" id="autochat-content">
            <div class="autochat-status-section">
                <span style="font-size: 12px; font-weight: bold;">Status:</span>
                <div class="autochat-toggle-container">
                    <label class="autochat-toggle">
                        <input type="checkbox" id="autochat-enable-toggle">
                        <span class="autochat-slider"></span>
                    </label>
                    <span class="autochat-status-text" id="autochat-status">Carregando...</span>
                </div>
            </div>
            
            <div class="autochat-info-grid">
                <div class="autochat-info-item">
                    <div class="autochat-info-label">Diário</div>
                    <div class="autochat-info-value" id="autochat-daily">0/0</div>
                </div>
                <div class="autochat-info-item">
                    <div class="autochat-info-label">Hora</div>
                    <div class="autochat-info-value" id="autochat-hourly">0/0</div>
                </div>
                <div class="autochat-info-item">
                    <div class="autochat-info-label">Próximo</div>
                    <div class="autochat-info-value" id="autochat-next">-</div>
                </div>
                <div class="autochat-info-item">
                    <div class="autochat-info-label">Operação</div>
                    <div class="autochat-info-value">8h-22h</div>
                </div>
            </div>
            
            <div class="autochat-messages-section">
                <div class="autochat-messages-title">Últimas mensagens:</div>
                <div class="autochat-messages-list" id="autochat-messages">
                    <div class="autochat-message-item">
                        <span class="autochat-message-text">Carregando histórico...</span>
                    </div>
                </div>
            </div>
            
            <div class="autochat-actions">
                <button class="autochat-btn" id="autochat-refresh">Atualizar</button>
                <button class="autochat-btn autochat-btn-danger" id="autochat-reset">Reset</button>
            </div>
        </div>
    `;

    document.body.appendChild(floatingWidget);
    setupWidgetControls();
    loadWidgetPosition();
    updateWidgetData();

    // Atualizar dados a cada 30 segundos
    setInterval(updateWidgetData, 30000);
}

// Configurar controles do widget
function setupWidgetControls() {
    const header = document.getElementById('autochat-header');
    const minimizeBtn = document.getElementById('autochat-minimize');
    const closeBtn = document.getElementById('autochat-close');
    const enableToggle = document.getElementById('autochat-enable-toggle');
    const refreshBtn = document.getElementById('autochat-refresh');
    const resetBtn = document.getElementById('autochat-reset');

    // Arrastar widget
    header.addEventListener('mousedown', startWidgetDrag);
    document.addEventListener('mousemove', dragWidget);
    document.addEventListener('mouseup', stopWidgetDrag);

    // Minimizar
    minimizeBtn.addEventListener('click', toggleWidgetMinimize);

    // Fechar
    closeBtn.addEventListener('click', () => {
        if (floatingWidget) {
            floatingWidget.remove();
            floatingWidget = null;
        }
    });
    // Toggle de ativação
    enableToggle.addEventListener('change', async (e) => {
        extensaoHabilitada = e.target.checked;
        await chrome.runtime.sendMessage({
            action: "setEnabled",
            enabled: extensaoHabilitada
        });
        updateWidgetStatus();
    });

    // Botão atualizar
    refreshBtn.addEventListener('click', updateWidgetData);

    // Botão reset
    resetBtn.addEventListener('click', async () => {
        if (confirm('Tem certeza que deseja resetar todos os contadores?')) {
            await chrome.runtime.sendMessage({ action: "resetDailyState" });
            updateWidgetData();
        }
    });
}

// Funções de arrastar widget
function startWidgetDrag(e) {
    widgetDragging = true;
    const rect = floatingWidget.getBoundingClientRect();
    widgetOffset.x = e.clientX - rect.left;
    widgetOffset.y = e.clientY - rect.top;
    document.getElementById('autochat-header').style.cursor = 'grabbing';

    // Aplicar classe para prevenir seleção de texto durante o arraste
    // Isso resolve o problema de elementos da página sendo selecionados durante o drag
    document.body.classList.add('autochat-dragging');
}

function dragWidget(e) {
    if (!widgetDragging) return;

    e.preventDefault();
    const x = e.clientX - widgetOffset.x;
    const y = e.clientY - widgetOffset.y;

    // Limitar aos limites da tela
    const maxX = window.innerWidth - floatingWidget.offsetWidth;
    const maxY = window.innerHeight - floatingWidget.offsetHeight;

    const finalX = Math.max(0, Math.min(x, maxX));
    const finalY = Math.max(0, Math.min(y, maxY));

    floatingWidget.style.left = finalX + 'px';
    floatingWidget.style.top = finalY + 'px';
    floatingWidget.style.right = 'auto';
}

function stopWidgetDrag() {
    if (widgetDragging) {
        widgetDragging = false;
        document.getElementById('autochat-header').style.cursor = 'move';
        saveWidgetPosition();

        // Remover classe de prevenção de seleção
        document.body.classList.remove('autochat-dragging');
    }
}

// Minimizar widget
function toggleWidgetMinimize() {
    isWidgetMinimized = !isWidgetMinimized;
    const content = document.getElementById('autochat-content');
    const minimizeBtn = document.getElementById('autochat-minimize');

    if (isWidgetMinimized) {
        content.style.display = 'none';
        minimizeBtn.textContent = '+';
        floatingWidget.classList.add('minimized');
    } else {
        content.style.display = 'block';
        minimizeBtn.textContent = '−';
        floatingWidget.classList.remove('minimized');
    }
}

// Salvar posição do widget
function saveWidgetPosition() {
    if (floatingWidget) {
        const rect = floatingWidget.getBoundingClientRect();
        localStorage.setItem('autochat-widget-position', JSON.stringify({
            x: rect.left,
            y: rect.top
        }));
    }
}

// Carregar posição do widget
function loadWidgetPosition() {
    const savedPosition = localStorage.getItem('autochat-widget-position');
    if (savedPosition) {
        const pos = JSON.parse(savedPosition);
        floatingWidget.style.left = pos.x + 'px';
        floatingWidget.style.top = pos.y + 'px';
        floatingWidget.style.right = 'auto';
    }
}

// Atualizar dados do widget
async function updateWidgetData() {
    try {
        const response = await chrome.runtime.sendMessage({ action: "getState" });
        if (response) {
            updateWidgetStatus(response.enabled);
            updateWidgetStats(response.state);
            updateWidgetMessages(response.messageHistory);
        }
    } catch (error) {
        console.log('Erro ao atualizar dados do widget:', error);
    }
}

// Atualizar status do widget
function updateWidgetStatus(enabled = extensaoHabilitada) {
    const statusText = document.getElementById('autochat-status');
    const indicator = document.getElementById('autochat-indicator');
    const toggle = document.getElementById('autochat-enable-toggle');

    if (statusText) {
        statusText.textContent = enabled ? 'Ativo' : 'Inativo';
    }

    if (indicator) {
        indicator.className = enabled ?
            'autochat-status-indicator autochat-status-active' :
            'autochat-status-indicator autochat-status-inactive';
    }

    if (toggle) {
        toggle.checked = enabled;
    }
}

// Atualizar estatísticas do widget
function updateWidgetStats(state) {
    if (!state) return;

    const dailyElement = document.getElementById('autochat-daily');
    const hourlyElement = document.getElementById('autochat-hourly');
    const nextElement = document.getElementById('autochat-next');

    if (dailyElement) {
        dailyElement.textContent = `${state.messagesForToday || 0}/${state.maxMessagesForToday || 0}`;
    }

    if (hourlyElement) {
        const currentHour = new Date().getHours();
        const hourlyLimit = state.hourlyLimits && state.hourlyLimits[currentHour] ?
            state.hourlyLimits[currentHour].max : 0;
        const hourlyCount = state.hourlyLimits && state.hourlyLimits[currentHour] ?
            state.hourlyLimits[currentHour].sent : 0;
        hourlyElement.textContent = `${hourlyCount}/${hourlyLimit}`;
    } if (nextElement && proximoEnvioTimestamp) {
        const now = new Date();
        const next = new Date(proximoEnvioTimestamp);
        if (next > now) {
            const diffMs = next - now;
            const diffMins = Math.ceil(diffMs / (1000 * 60));
            if (diffMins < 60) {
                nextElement.textContent = `${diffMins}m`;
            } else {
                const hours = Math.floor(diffMins / 60);
                const mins = diffMins % 60;
                nextElement.textContent = `${hours}h${mins}m`;
            }
        } else {
            nextElement.textContent = 'Agora';
        }
    } else if (nextElement) {
        nextElement.textContent = '-';
    }
}

// Atualizar mensagens do widget
function updateWidgetMessages(messageHistory) {
    const messagesElement = document.getElementById('autochat-messages');
    if (!messagesElement || !messageHistory || messageHistory.length === 0) {
        if (messagesElement) {
            messagesElement.innerHTML = '<div class="autochat-message-item"><span class="autochat-message-text">Nenhuma mensagem hoje</span></div>';
        }
        return;
    }

    const recentMessages = messageHistory.slice(-3).reverse();
    messagesElement.innerHTML = recentMessages.map(msg => {
        const time = new Date(msg.timestamp);
        const timeStr = time.toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
        });
        const messageText = msg.text || msg.message || 'Mensagem enviada';

        return `
            <div class="autochat-message-item">
                <span class="autochat-message-text" title="${messageText}">${messageText}</span>
                <span class="autochat-message-time">${timeStr}</span>
            </div>
        `;
    }).join('');
}

// Manipula mensagens do popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    // Solicita informações sobre o próximo envio
    if (message.action === "getNextSendTime") {
        sendResponse({
            nextSendTime: proximoEnvioTimestamp,
            enabled: extensaoHabilitada
        });
    }
    // Ativa/desativa a extensão
    else if (message.action === "toggleEnabled") {
        extensaoHabilitada = message.enabled;

        if (!extensaoHabilitada && proximoEnvioTimeout) {
            // Se desabilitar, cancela o próximo envio programado
            clearTimeout(proximoEnvioTimeout);
            proximoEnvioTimeout = null;
            proximoEnvioTimestamp = null;
            console.log("Extensão desabilitada, envios cancelados");
        } else if (extensaoHabilitada && !proximoEnvioTimeout) {
            // Se reabilitar, agenda próximo envio em 1 minuto
            console.log("Extensão reabilitada, agendando próximo envio");
            agendarProximoEnvio(false, 60 * 1000); // 1 minuto
        }

        sendResponse({ success: true });
    }

    return true; // Mantém a conexão aberta para respostas assíncronas
});

// Inicia o processo após a página carregar
window.addEventListener('load', () => {
    // Verifica se a extensão está habilitada
    chrome.runtime.sendMessage({ action: "checkShouldSendMessage" }, (response) => {
        if (response) {
            extensaoHabilitada = response.enabled !== false;

            if (extensaoHabilitada) {
                // Espera 5 segundos antes do primeiro envio
                console.log("Iniciando serviço de mensagens automáticas");
                setTimeout(enviarMensagem, 5000);
            } else {
                console.log("Extensão está desabilitada, não iniciando envios");
            }
        } else {
            // Tenta iniciar mesmo sem resposta
            setTimeout(enviarMensagem, 5000);
        }
    });

    // Cria o widget flutuante
    createFloatingWidget();
});
