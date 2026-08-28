import React, { useState } from 'react';
import { 
  Zap, 
  Send, 
  Plus, 
  MessageSquare, 
  Radio, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  Key, 
  Server, 
  Bell, 
  Activity, 
  Sparkles, 
  Copy, 
  ExternalLink, 
  Save, 
  RotateCcw, 
  Terminal, 
  Layers, 
  Clock, 
  Flame, 
  Hash, 
  Share2, 
  Lock, 
  Check, 
  ChevronRight, 
  TrendingUp, 
  DollarSign, 
  Coins,
  Bot
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DiscordWebhookConfig {
  id: string;
  name: string;
  url: string;
  events: string[];
  enabled: boolean;
  roleMentionId?: string;
  avatarUrl?: string;
}

interface WebhookLogEntry {
  id: string;
  statusCode: number;
  statusText: string;
  event: string;
  destination: 'Discord' | 'Telegram';
  targetChannel: string;
  timestamp: string;
  payloadPreview: string;
}

interface AdminWebhooksViewProps {
  onNotify: (msg: string) => void;
}

export const AdminWebhooksView: React.FC<AdminWebhooksViewProps> = ({ onNotify }) => {
  // =========================================================================
  // 1. TOP METRICS STATE
  // =========================================================================
  const [discordStatus] = useState<{ status: 'CONNECTED' | 'DISCONNECTED'; guilds: number; latency: number }>({
    status: 'CONNECTED',
    guilds: 14,
    latency: 45
  });

  const [telegramStatus] = useState<{ status: 'CONNECTED' | 'DISCONNECTED'; subscribers: number }>({
    status: 'CONNECTED',
    subscribers: 3420
  });

  const [totalMessagesSent24h, setTotalMessagesSent24h] = useState<number>(18912);

  // =========================================================================
  // 2. DISCORD WEBHOOKS STATE
  // =========================================================================
  const [discordWebhooks, setDiscordWebhooks] = useState<DiscordWebhookConfig[]>([
    {
      id: 'webhook-1',
      name: 'Webhook #1 - Alertas de Subasta VIP',
      url: 'https://discord.com/api/webhooks/1283918293819283/aBcDeFgHiJkLmNoPqRsTuVwXyZ_99182',
      events: ['Flipping de Oro', 'Rutas Top g/h', 'Cambios de Precio > 15%'],
      enabled: true,
      roleMentionId: '@RoleID_VipSnipers'
    },
    {
      id: 'webhook-2',
      name: 'Webhook #2 - Registro de Repartos & Boosts',
      url: 'https://discord.com/api/webhooks/9812739182739182/zYxWvUtSrQpOnMlKjIhGfEdCbA_11203',
      events: ['Nuevas Runs Registradas', 'Reportes de Comisiones'],
      enabled: true,
      roleMentionId: '@RoleID_Boosters'
    }
  ]);

  // Modal for new webhook
  const [isNewWebhookModalOpen, setIsNewWebhookModalOpen] = useState<boolean>(false);
  const [newWebhookName, setNewWebhookName] = useState<string>('');
  const [newWebhookUrl, setNewWebhookUrl] = useState<string>('');
  const [newWebhookRole, setNewWebhookRole] = useState<string>('');
  const [newWebhookSelectedEvents, setNewWebhookSelectedEvents] = useState<string[]>([
    'Flipping de Oro'
  ]);

  // =========================================================================
  // 3. TELEGRAM BOT STATE & EMBED BUILDER
  // =========================================================================
  const [telegramBotToken, setTelegramBotToken] = useState<string>('7482910394:AAFz9182-xYz_AbCdEfGhIjKlMnOpQrStUv');
  const [showTelegramToken, setShowTelegramToken] = useState<boolean>(false);
  const [telegramChannelId, setTelegramChannelId] = useState<string>('@WoWGoldTracker_VIPAlerts');
  
  // Template format selection
  const [selectedTemplate, setSelectedTemplate] = useState<'auction_item' | 'mplus_run' | 'arbitrage_burst'>('auction_item');
  const [includeAppButton, setIncludeAppButton] = useState<boolean>(true);

  // Custom template markdown
  const [templateMarkdown, setTemplateMarkdown] = useState<string>(
    `🚨 *ALERTA DE FLIPPING EN TIEMPO REAL* 🚨\n\n` +
    `📦 **Ítem:** [Loto Arcano] (Calidad Épica R3)\n` +
    `💰 **Precio Detectado:** 150g (Precio normal: 200g)\n` +
    `📈 **Margen de Ganancia Estimado:** +25% (+50g/u)\n` +
    `⚡ **Volumen Disponible:** 420 unidades en Subasta\n` +
    `🎯 **Reino:** Quel'Thalas-US / Ragnaros-US\n\n` +
    `👑 *Exclusivo para Miembros VIP WoW Gold Tracker 13.0*`
  );

  // =========================================================================
  // 4. WEBHOOK PAYLOAD LOGS (LAST 5 CALLS)
  // =========================================================================
  const [payloadLogs, setPayloadLogs] = useState<WebhookLogEntry[]>([
    {
      id: 'log-101',
      statusCode: 200,
      statusText: '200 OK',
      event: 'Flipping: [Loto Arcano]',
      destination: 'Discord',
      targetChannel: '#vip-auction-snipes',
      timestamp: 'Hoy a las 16:32:10',
      payloadPreview: '{"embeds": [{"title": "Alerta de Flipping", "description": "Loto Arcano a 150g (+25%)", "color": 16763904}]}'
    },
    {
      id: 'log-102',
      statusCode: 200,
      statusText: '200 OK',
      event: 'Run Registrada: #RUN-9842',
      destination: 'Discord',
      targetChannel: '#boost-settlements',
      timestamp: 'Hoy a las 16:30:45',
      payloadPreview: '{"content": "<@&1092839182> Nueva run completada: M+15 Criptas (68,000g net)"}'
    },
    {
      id: 'log-103',
      statusCode: 200,
      statusText: '200 OK',
      event: 'Telegram Broadcast: VIP Alert',
      destination: 'Telegram',
      targetChannel: '@WoWGoldTracker_VIPAlerts',
      timestamp: 'Hoy a las 16:28:12',
      payloadPreview: '{"chat_id": "@WoWGoldTracker_VIPAlerts", "text": "🚨 ALERTA: Frasco del Vacío -18% en AH"}'
    },
    {
      id: 'log-104',
      statusCode: 429,
      statusText: '429 Rate Limit (Discord)',
      event: 'Bulk Price Scan Burst',
      destination: 'Discord',
      targetChannel: '#general-alerts',
      timestamp: 'Hoy a las 16:15:00',
      payloadPreview: '{"retry_after": 1.25, "global": false, "message": "You are being rate limited."}'
    },
    {
      id: 'log-105',
      statusCode: 200,
      statusText: '200 OK',
      event: 'Ruta Top g/h: Minería Quel\'Danas',
      destination: 'Telegram',
      targetChannel: '@WoWGoldTracker_VIPAlerts',
      timestamp: 'Hoy a las 16:02:22',
      payloadPreview: '{"chat_id": "@WoWGoldTracker_VIPAlerts", "text": "⛏️ RUTA RECOMENDADA: 120k g/h estimada"}'
    }
  ]);

  // Handle Send Test Message for a Discord Webhook
  const handleTestDiscordWebhook = (webhook: DiscordWebhookConfig) => {
    const newLog: WebhookLogEntry = {
      id: `log-${Date.now()}`,
      statusCode: 200,
      statusText: '200 OK',
      event: `Test Payload (${webhook.name})`,
      destination: 'Discord',
      targetChannel: webhook.name.includes('VIP') ? '#vip-auction-snipes' : '#boost-settlements',
      timestamp: 'Ahora mismo',
      payloadPreview: `{"content": "⚡ Mensaje de prueba enviado exitosamente a ${webhook.name}."}`
    };

    setPayloadLogs([newLog, ...payloadLogs.slice(0, 4)]);
    setTotalMessagesSent24h(prev => prev + 1);
    onNotify(`Mensaje de prueba enviado con éxito a ${webhook.name}`);
  };

  // Handle Test All Webhooks
  const handleTestAllWebhooks = () => {
    const testCount = discordWebhooks.length + 1; // + Telegram
    setTotalMessagesSent24h(prev => prev + testCount);

    const newLogs: WebhookLogEntry[] = [
      {
        id: `log-${Date.now()}-1`,
        statusCode: 200,
        statusText: '200 OK',
        event: 'Global Test: Telegram Ping',
        destination: 'Telegram',
        targetChannel: telegramChannelId,
        timestamp: 'Ahora mismo',
        payloadPreview: '{"chat_id": "' + telegramChannelId + '", "text": "✅ Webhook Test Ping OK (Bot 13.0)"}'
      },
      ...discordWebhooks.map((w, idx) => ({
        id: `log-${Date.now()}-${idx + 2}`,
        statusCode: 200,
        statusText: '200 OK',
        event: `Global Test: ${w.name}`,
        destination: 'Discord' as const,
        targetChannel: w.name.includes('VIP') ? '#vip-auction-snipes' : '#boost-settlements',
        timestamp: 'Ahora mismo',
        payloadPreview: `{"content": "⚡ Global test broadcast OK (${w.name})"}`
      }))
    ];

    setPayloadLogs([...newLogs, ...payloadLogs.slice(0, 5 - newLogs.length)]);
    onNotify(`Prueba global completada: ${testCount} endpoints respondieron 200 OK.`);
  };

  // Handle Add New Webhook
  const handleCreateWebhook = () => {
    if (!newWebhookName.trim() || !newWebhookUrl.trim()) {
      onNotify('Por favor completa el nombre y la URL del Webhook');
      return;
    }

    const created: DiscordWebhookConfig = {
      id: `webhook-${Date.now()}`,
      name: newWebhookName.trim(),
      url: newWebhookUrl.trim(),
      events: newWebhookSelectedEvents.length > 0 ? newWebhookSelectedEvents : ['Flipping de Oro'],
      enabled: true,
      roleMentionId: newWebhookRole.trim() || undefined
    };

    setDiscordWebhooks([...discordWebhooks, created]);
    setIsNewWebhookModalOpen(false);
    setNewWebhookName('');
    setNewWebhookUrl('');
    setNewWebhookRole('');
    onNotify(`Webhook "${created.name}" configurado y activado`);
  };

  // Save All Settings
  const handleSaveAllSettings = () => {
    onNotify('Configuraciones de Webhooks, Bot de Telegram y Plantillas guardadas correctamente.');
  };

  // Reset Keys
  const handleResetKeys = () => {
    setTelegramBotToken('7482910394:AAFz9182-xYz_AbCdEfGhIjKlMnOpQrStUv');
    onNotify('Keys y tokens restablecidos a los valores seguros iniciales');
  };

  // Preset Template loader
  const handleSelectTemplate = (templateKey: 'auction_item' | 'mplus_run' | 'arbitrage_burst') => {
    setSelectedTemplate(templateKey);
    if (templateKey === 'auction_item') {
      setTemplateMarkdown(
        `🚨 *ALERTA DE FLIPPING EN TIEMPO REAL* 🚨\n\n` +
        `📦 **Ítem:** [Loto Arcano] (Calidad Épica R3)\n` +
        `💰 **Precio Detectado:** 150g (Precio normal: 200g)\n` +
        `📈 **Margen de Ganancia Estimado:** +25% (+50g/u)\n` +
        `⚡ **Volumen Disponible:** 420 unidades en Subasta\n` +
        `🎯 **Reino:** Quel'Thalas-US / Ragnaros-US\n\n` +
        `👑 *Exclusivo para Miembros VIP WoW Gold Tracker 13.0*`
      );
    } else if (templateKey === 'mplus_run') {
      setTemplateMarkdown(
        `🏆 *REPARTO DE MÍTICA+ COMPLETADO* 🏆\n\n` +
        `🗝️ **Mazmorra:** Criptas de Quel'Thalas (+15 en Tiempo)\n` +
        `💰 **Pozo Neto Total:** 68,000g\n` +
        `👥 **Pago Individual por Booster:** 17,000g (4 Jugadores)\n` +
        `🛡️ **Líder de Grupo:** VoidLeader#1102\n` +
        `📝 **ID de Auditoría:** #RUN-9842\n\n` +
        `✨ *Verificado automáticamente por Audit Ledger 13.0*`
      );
    } else {
      setTemplateMarkdown(
        `⚡ *BURST DE ARBITRAJE ENTRE REINOS* ⚡\n\n` +
        `🔄 **Material:** Mena de Bismuto R3\n` +
        `📉 **Compra en:** Quel'Thalas-US @ 42g/u\n` +
        `📈 **Venta en:** Area52-US @ 68g/u\n` +
        `💎 **Ganancia Neta Estimada:** +61.9% (+26g por unidad)\n\n` +
        `🚀 *Ejecuta antes de la próxima sincronización de 1 min.*`
      );
    }
  };

  return (
    <div className="w-full space-y-5 font-sans animate-in fade-in duration-300">
      
      {/* =========================================================================
          1. ENCABEZADO DE LA SECCIÓN (SECTION HEADER)
          ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="font-cinzel text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
              Configuración de Webhooks & Integración de Bot
            </h2>
            <span className="text-[10px] font-mono font-bold text-indigo-300 px-2 py-0.5 rounded-full bg-indigo-950/70 border border-indigo-500/40 flex items-center gap-1">
              <Bot className="w-3 h-3 text-indigo-400" />
              <span>Bot Gateway 13.0</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-purple-300/80 font-rajdhani font-semibold mt-0.5">
            Gestión de endpoints de notificaciones en tiempo real para canales de Discord, Telegram y alertas push VIP.
          </p>
        </div>

        {/* Botones de Acción */}
        <div className="flex flex-wrap items-center gap-2.5">
          
          {/* Botón Secundario: Probar Todos los Webhooks */}
          <button
            onClick={handleTestAllWebhooks}
            className="px-4 py-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-700/60 text-purple-200 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer shadow-lg"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>Probar Todos los Webhooks ⚡</span>
          </button>

          {/* Botón Primario: + Nuevo Webhook (Dorado) */}
          <motion.button
            id="admin-create-webhook-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsNewWebhookModalOpen(true)}
            className="px-4 py-2 rounded-xl font-cinzel font-bold text-xs sm:text-sm text-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 border border-amber-300 shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4 text-black stroke-[3]" />
            <span>+ Nuevo Webhook</span>
          </motion.button>

        </div>
      </div>

      {/* =========================================================================
          2. TARJETAS DE ESTADO DE LA RED DE BOTS (TOP CONNECTIVITY GRID)
          ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Card 1: Bot de Discord */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-indigo-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Bot de Discord (Gateway)
            </span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-xl sm:text-2xl font-black text-indigo-300 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>CONECTADO</span>
            </div>
            <div className="text-[11px] font-mono text-purple-300/80 font-medium flex items-center justify-between mt-1">
              <span>{discordStatus.guilds} Servidores activos (Guilds)</span>
              <span className="text-emerald-400 font-bold">{discordStatus.latency}ms</span>
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-[95%]" />
          </div>
        </div>

        {/* Card 2: Bot de Telegram */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-cyan-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Bot de Telegram (Push Alerts)
            </span>
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Send className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-xl sm:text-2xl font-black text-cyan-300 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>CONECTADO</span>
            </div>
            <div className="text-[11px] font-mono text-purple-300/80 font-medium flex items-center justify-between mt-1">
              <span>Canales & Grupos Suscritos:</span>
              <span className="text-cyan-300 font-bold">{telegramStatus.subscribers.toLocaleString()} Chats</span>
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 w-[90%]" />
          </div>
        </div>

        {/* Card 3: Mensajes Enviados (24h) */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-amber-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Mensajes Enviados (24h)
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Radio className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-xl sm:text-2xl font-black text-amber-400 gold-text-glow flex items-center gap-2">
              <span>{totalMessagesSent24h.toLocaleString()}</span>
              <span className="text-xs font-mono text-purple-300 font-normal">Envíos</span>
            </div>
            <div className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-emerald-400" />
              <span>99.98% tasa de entrega exitosa</span>
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-400 to-yellow-400 w-[88%]" />
          </div>
        </div>

      </div>

      {/* =========================================================================
          3. PANEL DE CONFIGURACIÓN DE WEBHOOKS (LAYOUT DE 2 COLUMNAS)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        
        {/* =======================================================================
            COLUMNA IZQUIERDA: Canales de Discord (Discord Webhook Hub)
            ======================================================================= */}
        <div className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 p-5 shadow-2xl backdrop-blur-xl space-y-4">
          
          {/* Header Discord */}
          <div className="flex items-center justify-between pb-3 border-b border-purple-800/60">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#5865F2]/20 border border-[#5865F2]/40 flex items-center justify-center text-[#5865F2]">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-cinzel text-sm sm:text-base font-bold text-white flex items-center gap-2">
                  <span>Canales de Discord (Discord Webhook Hub)</span>
                </h3>
                <p className="text-[11px] text-purple-300/70 font-rajdhani">
                  Endpoints de Discord activos para emisión automática de alertas.
                </p>
              </div>
            </div>

            <span className="text-[10px] font-mono font-bold text-[#5865F2] bg-[#5865F2]/10 border border-[#5865F2]/30 px-2 py-0.5 rounded-full">
              {discordWebhooks.length} Canales
            </span>
          </div>

          {/* Lista de Webhooks de Discord */}
          <div className="space-y-4 text-xs">
            {discordWebhooks.map((webhook, idx) => (
              <div 
                key={webhook.id}
                className="p-4 rounded-xl bg-purple-950/40 border border-purple-800/50 space-y-3 relative group hover:border-purple-600/60 transition-all"
              >
                {/* Header Webhook */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-purple-900/80 border border-purple-700/60 flex items-center justify-center text-purple-300 font-mono font-bold text-[10px]">
                      #{idx + 1}
                    </span>
                    <span className="font-bold text-white font-rajdhani text-xs sm:text-sm">
                      {webhook.name}
                    </span>
                  </div>

                  {/* Toggle Habilitado */}
                  <div className="flex items-center gap-2">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={webhook.enabled}
                        onChange={(e) => {
                          const updated = discordWebhooks.map(w => w.id === webhook.id ? { ...w, enabled: e.target.checked } : w);
                          setDiscordWebhooks(updated);
                          onNotify(`Webhook "${webhook.name}" ${e.target.checked ? 'habilitado' : 'deshabilitado'}`);
                        }}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-purple-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-purple-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500 border border-purple-800"></div>
                    </label>

                    <button
                      onClick={() => {
                        setDiscordWebhooks(discordWebhooks.filter(w => w.id !== webhook.id));
                        onNotify(`Webhook "${webhook.name}" eliminado`);
                      }}
                      className="p-1 rounded-lg hover:bg-rose-950/80 text-purple-400 hover:text-rose-400 transition-colors"
                      title="Eliminar Webhook"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* URL Input */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-purple-300/70">
                    URL del Webhook de Discord
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={webhook.url}
                      onChange={(e) => {
                        const updated = discordWebhooks.map(w => w.id === webhook.id ? { ...w, url: e.target.value } : w);
                        setDiscordWebhooks(updated);
                      }}
                      className="w-full pl-3 pr-8 py-1.5 rounded-lg bg-[#0c061a] border border-purple-700/60 font-mono text-[11px] text-purple-200 focus:outline-none focus:border-amber-400"
                    />
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(webhook.url);
                        onNotify('URL del Webhook copiada al portapapeles');
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-purple-400 hover:text-white"
                      title="Copiar URL"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Eventos & Role Mention */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  
                  {/* Eventos */}
                  <div>
                    <label className="block text-[10px] font-mono text-purple-300/70 mb-1">
                      Eventos Suscritos
                    </label>
                    <div className="flex flex-wrap gap-1">
                      {webhook.events.map((ev) => (
                        <span key={ev} className="px-2 py-0.5 rounded bg-purple-900/60 border border-purple-700/50 text-purple-200 text-[10px] font-mono">
                          {ev}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* ID de Rol Discord */}
                  <div>
                    <label className="block text-[10px] font-mono text-purple-300/70 mb-1">
                      Mención de Rol (@RoleID)
                    </label>
                    <input
                      type="text"
                      placeholder="@RoleID_Boosters"
                      value={webhook.roleMentionId || ''}
                      onChange={(e) => {
                        const updated = discordWebhooks.map(w => w.id === webhook.id ? { ...w, roleMentionId: e.target.value } : w);
                        setDiscordWebhooks(updated);
                      }}
                      className="w-full px-2.5 py-1 rounded-lg bg-[#0c061a] border border-purple-700/60 font-mono text-[11px] text-amber-300 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                </div>

                {/* Action button: Enviar Mensaje de Prueba */}
                <div className="pt-2 flex justify-end border-t border-purple-900/40">
                  <button
                    onClick={() => handleTestDiscordWebhook(webhook)}
                    className="px-3 py-1.5 rounded-lg bg-indigo-950 hover:bg-indigo-900 border border-indigo-700/60 text-indigo-200 hover:text-white transition-colors text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3 h-3 text-indigo-400" />
                    <span>Enviar Mensaje de Prueba</span>
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* =======================================================================
            COLUMNA DERECHA: Integración de Telegram & Plantillas (Embed Builder)
            ======================================================================= */}
        <div className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 p-5 shadow-2xl backdrop-blur-xl space-y-4">
          
          {/* Header Telegram */}
          <div className="flex items-center justify-between pb-3 border-b border-purple-800/60">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                <Send className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-cinzel text-sm sm:text-base font-bold text-white flex items-center gap-2">
                  <span>Telegram Bot & Embed Builder</span>
                </h3>
                <p className="text-[11px] text-purple-300/70 font-rajdhani">
                  API Key, Chat IDs de canales y editor visual de plantillas Markdown.
                </p>
              </div>
            </div>

            <span className="text-[10px] font-mono font-bold text-cyan-300 bg-cyan-950/80 border border-cyan-700/50 px-2 py-0.5 rounded-full">
              Markdown V2
            </span>
          </div>

          <div className="space-y-4 text-xs">
            
            {/* Telegram Bot Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              {/* Bot Token */}
              <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-800/50 space-y-1">
                <label className="block text-[10px] font-mono text-purple-300/70">
                  Bot Token (Telegram API Key)
                </label>
                <div className="relative">
                  <input
                    type={showTelegramToken ? 'text' : 'password'}
                    value={telegramBotToken}
                    onChange={(e) => setTelegramBotToken(e.target.value)}
                    className="w-full pl-2.5 pr-8 py-1.5 rounded-lg bg-[#0c061a] border border-purple-700/60 font-mono text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowTelegramToken(!showTelegramToken)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-purple-400 hover:text-white cursor-pointer"
                  >
                    {showTelegramToken ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Default Channel / Group Chat ID */}
              <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-800/50 space-y-1">
                <label className="block text-[10px] font-mono text-purple-300/70">
                  Channel ID / Group Chat ID
                </label>
                <input
                  type="text"
                  value={telegramChannelId}
                  onChange={(e) => setTelegramChannelId(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-[#0c061a] border border-purple-700/60 font-mono text-xs text-cyan-300 focus:outline-none focus:border-cyan-400"
                />
              </div>

            </div>

            {/* Template Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-[11px] font-rajdhani font-bold text-white">
                  Editor de Plantilla de Mensaje (Embed / Message Format)
                </label>
                
                {/* Select Preset */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleSelectTemplate('auction_item')}
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer transition-colors ${
                      selectedTemplate === 'auction_item'
                        ? 'bg-amber-500 text-black font-bold'
                        : 'bg-purple-950 text-purple-300 hover:text-white border border-purple-800/60'
                    }`}
                  >
                    Subasta Flipping
                  </button>
                  <button
                    onClick={() => handleSelectTemplate('mplus_run')}
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer transition-colors ${
                      selectedTemplate === 'mplus_run'
                        ? 'bg-cyan-500 text-black font-bold'
                        : 'bg-purple-950 text-purple-300 hover:text-white border border-purple-800/60'
                    }`}
                  >
                    Resumen M+
                  </button>
                  <button
                    onClick={() => handleSelectTemplate('arbitrage_burst')}
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer transition-colors ${
                      selectedTemplate === 'arbitrage_burst'
                        ? 'bg-indigo-500 text-white font-bold'
                        : 'bg-purple-950 text-purple-300 hover:text-white border border-purple-800/60'
                    }`}
                  >
                    Arbitraje
                  </button>
                </div>
              </div>

              {/* Textarea Markdown */}
              <div className="relative">
                <textarea
                  rows={6}
                  value={templateMarkdown}
                  onChange={(e) => setTemplateMarkdown(e.target.value)}
                  className="w-full p-3 rounded-xl bg-[#0c061a] border border-purple-700/60 font-mono text-xs text-purple-200 focus:outline-none focus:border-amber-400 resize-none leading-relaxed"
                />
              </div>
            </div>

            {/* Toggle: Botón directo con link a la app */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-purple-950/40 border border-purple-800/40">
              <div className="flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-cyan-400" />
                <div>
                  <span className="font-bold text-white font-rajdhani text-xs">
                    Incluir botón directo al Auction Terminal
                  </span>
                  <p className="text-[10px] text-purple-300/70">
                    Añade un botón inline de Telegram / Discord para abrir la oferta directamente en el navegador.
                  </p>
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeAppButton}
                  onChange={(e) => setIncludeAppButton(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-purple-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-purple-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-500 border border-purple-800"></div>
              </label>
            </div>

            {/* Live Message Preview */}
            <div className="p-3 rounded-xl bg-[#0e071e] border border-cyan-900/40 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono text-cyan-300 border-b border-cyan-950 pb-1.5">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  <span>Preview en Vivo (Discord Embed & Telegram Output)</span>
                </span>
                <span className="text-purple-400">Canal: {telegramChannelId}</span>
              </div>

              <div className="bg-black/60 p-3 rounded-lg border-l-4 border-amber-400 font-mono text-[11px] text-purple-100 whitespace-pre-wrap leading-relaxed">
                {templateMarkdown}
              </div>

              {includeAppButton && (
                <div className="flex justify-end pt-1">
                  <span className="px-3 py-1 rounded-lg bg-cyan-950 text-cyan-300 border border-cyan-600/50 text-[10px] font-bold font-mono flex items-center gap-1 shadow-sm">
                    <span>🔗 Abrir en WoW Gold Tracker (Web)</span>
                  </span>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* =========================================================================
          4. REGISTRO DE DISPAROS DE WEBHOOKS EN VIVO (WEBHOOK PAYLOAD LOGS)
          ========================================================================= */}
      <div className="rounded-2xl border border-purple-800/60 bg-black/90 p-4 sm:p-5 shadow-2xl backdrop-blur-xl space-y-3 font-mono">
        
        {/* Header Console */}
        <div className="flex items-center justify-between pb-2 border-b border-purple-900/40">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span className="font-cinzel text-xs sm:text-sm font-bold text-white">
              Registro de Disparos de Webhooks en Vivo (Webhook Payload Logs)
            </span>
          </div>
          <span className="text-[10px] text-purple-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Streaming Live Gateway 13.0</span>
          </span>
        </div>

        {/* Logs Table / Terminal List */}
        <div className="space-y-2 text-xs">
          {payloadLogs.map((log) => {
            const is200 = log.statusCode === 200;
            const is429 = log.statusCode === 429;
            const is500 = log.statusCode >= 500;

            return (
              <div 
                key={log.id}
                className="p-2.5 rounded-xl bg-[#0a0514] border border-purple-900/30 flex flex-col md:flex-row md:items-center justify-between gap-2 hover:border-purple-700/50 transition-colors"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  {/* Status badge */}
                  {is200 && (
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold text-[10px]">
                      {log.statusText}
                    </span>
                  )}
                  {is429 && (
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/40 font-bold text-[10px]">
                      {log.statusText}
                    </span>
                  )}
                  {is500 && (
                    <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/40 font-bold text-[10px]">
                      {log.statusText}
                    </span>
                  )}

                  {/* Destination */}
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    log.destination === 'Discord' 
                      ? 'bg-indigo-950/80 text-indigo-300 border border-indigo-700/50' 
                      : 'bg-cyan-950/80 text-cyan-300 border border-cyan-700/50'
                  }`}>
                    {log.destination}
                  </span>

                  {/* Event */}
                  <span className="text-white font-semibold text-xs">{log.event}</span>

                  {/* Channel */}
                  <span className="text-purple-400 text-[11px]">→ {log.targetChannel}</span>
                </div>

                <div className="flex items-center gap-3 text-[10px] text-purple-400">
                  <span className="truncate max-w-[280px] text-purple-300/70 font-mono hidden lg:inline">
                    {log.payloadPreview}
                  </span>
                  <span className="font-mono text-purple-400 shrink-0">{log.timestamp}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* =========================================================================
          5. BOTONES DE ACCIÓN AL PIE
          ========================================================================= */}
      <div className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 p-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-purple-300/80 font-rajdhani">
        
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            Todos los webhooks están cifrados mediante TLS 1.3 y certificados por Blizzard API Partner Gateway.
          </span>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
          {/* Resetear Keys */}
          <button
            onClick={handleResetKeys}
            className="px-3.5 py-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-800/60 text-purple-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer font-semibold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Resetear Keys</span>
          </button>

          {/* Guardar Configuración de Integraciones */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSaveAllSettings}
            className="px-5 py-2 rounded-xl font-cinzel font-bold text-xs sm:text-sm text-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 border border-amber-300 shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <Save className="w-4 h-4 text-black stroke-[2.5]" />
            <span>Guardar Configuración de Integraciones</span>
          </motion.button>
        </div>

      </div>

      {/* =========================================================================
          MODAL: + NUEVO WEBHOOK DE DISCORD
          ========================================================================= */}
      <AnimatePresence>
        {isNewWebhookModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg bg-[#0c061a] border border-purple-700/80 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-purple-800/60">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#5865F2]/20 border border-[#5865F2]/40 flex items-center justify-center text-[#5865F2]">
                    <Plus className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-base font-bold text-white">
                      Registrar Nuevo Webhook de Discord
                    </h3>
                    <p className="text-xs text-purple-300/70">
                      Conecta un canal de texto para recibir transmisiones en tiempo real.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsNewWebhookModalOpen(false)}
                  className="p-1 rounded-lg bg-purple-950 text-purple-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                    Nombre Descriptivo del Canal / Webhook
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. #alertas-oro-subasta-eu"
                    value={newWebhookName}
                    onChange={(e) => setNewWebhookName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-purple-950/70 border border-purple-700/60 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                    URL del Webhook (Discord API)
                  </label>
                  <input
                    type="text"
                    placeholder="https://discord.com/api/webhooks/..."
                    value={newWebhookUrl}
                    onChange={(e) => setNewWebhookUrl(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-purple-950/70 border border-purple-700/60 text-white font-mono text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                    Mención de Rol (@RoleID Opcional)
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. @RoleID_Snipers"
                    value={newWebhookRole}
                    onChange={(e) => setNewWebhookRole(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-purple-950/70 border border-purple-700/60 text-amber-300 font-mono text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-purple-300 font-rajdhani font-semibold mb-1.5">
                    Seleccionar Eventos a Transmitir
                  </label>
                  <div className="space-y-1.5">
                    {['Flipping de Oro', 'Rutas Top g/h', 'Cambios de Precio > 15%', 'Nuevas Runs Registradas', 'Reportes de Comisiones'].map((ev) => (
                      <label key={ev} className="flex items-center gap-2 p-2 rounded-lg bg-purple-950/40 border border-purple-800/40 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newWebhookSelectedEvents.includes(ev)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setNewWebhookSelectedEvents([...newWebhookSelectedEvents, ev]);
                            } else {
                              setNewWebhookSelectedEvents(newWebhookSelectedEvents.filter(x => x !== ev));
                            }
                          }}
                          className="rounded accent-amber-400"
                        />
                        <span className="text-purple-200 text-xs font-medium">{ev}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-purple-800/60 flex items-center justify-end gap-2">
                <button
                  onClick={() => setIsNewWebhookModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-purple-950 hover:bg-purple-900 text-purple-300 text-xs font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleCreateWebhook}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 text-black font-cinzel font-bold text-xs cursor-pointer shadow-lg"
                >
                  Guardar & Conectar
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
