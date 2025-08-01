# 🎰 Auto Chat Windice - Extensão Opera

Extensão para o navegador Opera que automatiza o envio de mensagens no chat do Windice.io com um **widget flutuante integrado** à página.

## ✨ Características Principais

### 🔥 Widget Flutuante Moderno
- **Interface integrada** diretamente na página do Windice
- **Design moderno** com gradientes e efeitos blur
- **Totalmente arrastável** com salvamento de posição
- **Arraste sem seleção** de texto durante movimento
- **Minimizável** para não atrapalhar a navegação
- **Atualização em tempo real** de todos os dados

### 📊 Monitoramento Completo
- **Status visual** (ativo/inativo) com indicadores coloridos
- **Contadores diários**: mensagens enviadas/limite (ex: 45/50)
- **Contador por hora** com reset automático
- **Timer da próxima mensagem** com contagem regressiva
- **Histórico recente** das últimas 3 mensagens enviadas

### 🎮 Controles Intuitivos
- **Toggle principal** para ativar/desativar o sistema
- **Botão Atualizar** para sincronizar dados
- **Botão Reset** para reiniciar contadores
- **Interface responsiva** que se adapta ao conteúdo

## 🚀 Como Instalar

### 1. Carregar no Opera
```bash
# Execute o script PowerShell
.\load-extension.ps1
```

**OU manualmente:**
1. Abra o Opera
2. Digite `opera://extensions/`
3. Ative o "Modo do desenvolvedor"
4. Clique "Carregar sem compactação"
5. Selecione a pasta da extensão

### 2. Usar o Widget
1. Acesse **windice.io**
2. O widget aparecerá automaticamente
3. Configure suas preferências
4. Aproveite o chat automatizado!

## 🎯 Funcionalidades Detalhadas

### Widget Principal
- **Posição persistente**: Lembra onde você deixou
- **Drag & Drop**: Arraste pela barra superior
- **Minimizar/Expandir**: Clique no botão [-]/[+]
- **Design responsivo**: Se adapta ao conteúdo

### Sistema de Mensagens
- **Envio automático** com intervalos configuráveis
- **Lista personalizada** de mensagens variadas
- **Controle de frequência** (por hora e por dia)
- **Histórico detalhado** com timestamps

### Segurança e Limites
- **Proteção anti-spam**: Limites por hora (10) e dia (50)
- **Intervalos inteligentes**: 3-8 minutos entre mensagens
- **Reset automático**: Contadores zerados à meia-noite
- **Fallbacks robustos**: Sistema continua mesmo com erros

## 📁 Estrutura do Projeto

```
autochat-windice-opera-extension/
├── 📄 manifest.json          # Configuração da extensão
├── 🎨 floating-widget.css    # Estilos do widget
├── 🚀 content.js            # Script principal + widget
├── ⚙️ background.js         # Gerenciamento de estado
├── 🎪 popup.html            # Interface popup (backup)
├── 🎮 popup.js              # Lógica do popup
├── 🧪 test-widget.html      # Página de teste
└── 📜 load-extension.ps1    # Script de instalação
```

## 🧪 Como Testar

### Teste Rápido
1. Abra `test-widget.html` no navegador
2. Verifique se o widget aparece
3. Teste todas as funcionalidades
4. Use o checklist na página

### Teste Real
1. Vá para windice.io
2. Faça login normalmente
3. O widget deve aparecer automaticamente
4. Ative o sistema e monitore

## ⚙️ Configurações Avançadas

### Limites Personalizados
```javascript
// Em background.js - você pode modificar:
const LIMITE_MENSAGENS_POR_HORA = 10;
const LIMITE_MENSAGENS_POR_DIA = 50;
const INTERVALO_MIN = 3 * 60 * 1000; // 3 minutos
const INTERVALO_MAX = 8 * 60 * 1000; // 8 minutos
```

### Mensagens Personalizadas
```javascript
// Lista de mensagens pode ser expandida
const mensagens = [
    "🎰 Boa sorte para todos!",
    "🔥 Vamos ganhar hoje!",
    // Adicione suas mensagens aqui
];
```

## 🎨 Interface do Widget

```
┌─────────────────────────────────┐
│ 🎰 Auto Chat Windice        [-] │ ← Barra de título (arrastável)
├─────────────────────────────────┤
│ Status: ● Ativo                 │ ← Indicador visual
│                                 │
│ Mensagens: 23/50  ⏰ Esta hora: 3│ ← Contadores
│ Próxima em: 04:32               │ ← Timer
│                                 │
│ ┌─ Histórico ──────────────────┐ │
│ │ 14:25 - Boa sorte para todos!│ │ ← Últimas mensagens
│ │ 14:18 - Vamos ganhar hoje!   │ │
│ │ 14:10 - Que a sorte sorria!  │ │
│ └───────────────────────────────┘ │
│                                 │
│ [Toggle: ON]  [Atualizar] [Reset]│ ← Controles
└─────────────────────────────────┘
```

## 🐛 Resolução de Problemas

### Widget não aparece
- ✅ Verifique se está no windice.io
- ✅ Recarregue a página (F5)
- ✅ Verifique se a extensão está ativada

### Mensagens não enviam
- ✅ Verifique se o toggle está ativado
- ✅ Confirme se não atingiu os limites
- ✅ Verifique se está logado no Windice

### Widget bugado
- ✅ Clique em "Reset" no widget
- ✅ Recarregue a extensão no Opera
- ✅ Limpe o cache do navegador

## 🔄 Changelog

### v2.1.0 - Melhorias UX (29/05/2025)
- 🖱️ Prevenção de seleção durante arraste do widget
- 🛡️ Overlay de proteção para melhor experiência de arraste
- 🔧 Otimizações de CSS para melhor performance

### v2.0.0 - Widget Flutuante
- ✨ Widget flutuante integrado à página
- 📊 Monitoramento em tempo real
- 🎨 Interface moderna com animações
- 🔧 Controles completos inline

### v1.0.0 - Versão Inicial
- 🚀 Sistema básico de auto-chat
- 🎪 Interface popup
- ⚙️ Configurações básicas

## 📞 Suporte

Para problemas ou sugestões:
1. Verifique a seção de resolução de problemas
2. Teste com a página `test-widget.html`
3. Abra uma issue no repositório
4. Inclua logs do console (F12 → Console)

---

**🎰 Desenvolvido para a comunidade Windice**  
*Use com responsabilidade e respeite os termos de uso da plataforma*
