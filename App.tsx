import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { PACKAGES } from './constants';
import { Category, Package, PaymentMethod, Transaction, ViewState, Language, Theme } from './types';
import { Button, Card, Header, PackageItem, LoadingSpinner } from './components/Components';
import { 
  Wifi, 
  History, 
  HeadphonesIcon, 
  CreditCard, 
  CheckCircle2, 
  Lock, 
  Settings, 
  ChevronRight, 
  User as UserIcon, 
  Upload, 
  Send, 
  MessageCircle, 
  Bot,
  X,
  Sparkles,
  Moon,
  Sun
} from 'lucide-react';

// --- TRANSLATIONS ---
const TRANSLATIONS = {
  pt: {
    welcome: 'Olá',
    connect: 'Conecte-se com a rede mais rápida de Moçambique.',
    buyData: 'Comprar Dados',
    history: 'Histórico',
    highlights: 'Destaques Diamante',
    support: 'Suporte ao Cliente',
    choosePackage: 'Escolha seu Pacote',
    checkout: 'Checkout',
    summary: 'Resumo do pedido',
    selectMethod: 'Selecione o método',
    manual: 'Manual',
    cardDesc: 'Visa / Mastercard',
    processing: 'Processando',
    verifying: 'Verificando dados...',
    success: 'Sucesso',
    orderSent: 'Pedido Enviado!',
    paymentApproved: 'Pagamento Aprovado!',
    thankYou: 'Agradecemos a sua preferência.',
    package: 'Pacote',
    value: 'Valor',
    toNumber: 'Para o número',
    whatsappInst: 'O WhatsApp foi aberto. Envie a foto do comprovativo na conversa.',
    backHome: 'Voltar ao Início',
    transferTo: '1. Transfira o valor para:',
    attachProof: '2. Anexar Comprovativo (Foto/Print)',
    tapToSelect: 'Toque para selecionar imagem',
    recipientNum: '3. Número para receber Megas',
    cardNumber: 'Número do Cartão',
    sendWhatsapp: 'Enviar via WhatsApp',
    pay: 'Pagar',
    secure: 'Transação Segura e Criptografada',
    noHistory: 'Nenhuma compra realizada ainda.',
    howHelp: 'Como podemos ajudar?',
    teamAvailable: 'Nossa equipe está disponível 24/7.',
    callSupport: 'Ligar para Suporte',
    chatWhatsapp: 'Chat no WhatsApp',
    adminPanel: 'Painel Admin',
    totalSales: 'Vendas Totais',
    revenue: 'Receita',
    activePackages: 'Pacotes Ativos',
    demoMode: 'Modo de demonstração.',
    insertRecipient: 'Insira o número destinatário.',
    insertCard: 'Insira um cartão válido.',
    pending: 'Pendente',
    waiting: 'Aguardando',
    aiHelp: 'IA VodaBot',
    aiWelcome: 'Olá! Sou o VodaBot. Posso ajudar a escolher o melhor pacote ou tirar dúvidas sobre pagamentos.',
    typeMessage: 'Digite sua mensagem...',
    // Categories mappings
    cat_daily: 'Diários',
    cat_premium3: 'Premium 3 Dias',
    cat_weekly_basic: 'Semanais Básicos',
    cat_weekly_premium: 'Semanais Premium',
    cat_diamond: 'Diamante Mensal'
  },
  en: {
    welcome: 'Hello',
    connect: 'Connect with the fastest network in Mozambique.',
    buyData: 'Buy Data',
    history: 'History',
    highlights: 'Diamond Highlights',
    support: 'Customer Support',
    choosePackage: 'Choose your Package',
    checkout: 'Checkout',
    summary: 'Order Summary',
    selectMethod: 'Select Method',
    manual: 'Manual',
    cardDesc: 'Visa / Mastercard',
    processing: 'Processing',
    verifying: 'Verifying data...',
    success: 'Success',
    orderSent: 'Order Sent!',
    paymentApproved: 'Payment Approved!',
    thankYou: 'Thank you for your preference.',
    package: 'Package',
    value: 'Amount',
    toNumber: 'To number',
    whatsappInst: 'WhatsApp opened. Send the proof of payment photo in the chat.',
    backHome: 'Back to Home',
    transferTo: '1. Transfer amount to:',
    attachProof: '2. Attach Proof (Photo/Screenshot)',
    tapToSelect: 'Tap to select image',
    recipientNum: '3. Number to receive Data',
    cardNumber: 'Card Number',
    sendWhatsapp: 'Send via WhatsApp',
    pay: 'Pay',
    secure: 'Secure & Encrypted Transaction',
    noHistory: 'No purchases yet.',
    howHelp: 'How can we help?',
    teamAvailable: 'Our team is available 24/7.',
    callSupport: 'Call Support',
    chatWhatsapp: 'Chat on WhatsApp',
    adminPanel: 'Admin Panel',
    totalSales: 'Total Sales',
    revenue: 'Revenue',
    activePackages: 'Active Packages',
    demoMode: 'Demo Mode.',
    insertRecipient: 'Insert recipient number.',
    insertCard: 'Insert valid card number.',
    pending: 'Pending',
    waiting: 'Waiting',
    aiHelp: 'VodaBot AI',
    aiWelcome: 'Hi! I am VodaBot. I can help you choose the best package or answer payment questions.',
    typeMessage: 'Type your message...',
    cat_daily: 'Daily',
    cat_premium3: 'Premium 3 Days',
    cat_weekly_basic: 'Weekly Basic',
    cat_weekly_premium: 'Weekly Premium',
    cat_diamond: 'Diamond Monthly'
  },
  fr: {
    welcome: 'Bonjour',
    connect: 'Connectez-vous au réseau le plus rapide du Mozambique.',
    buyData: 'Acheter Données',
    history: 'Historique',
    highlights: 'Points Forts Diamant',
    support: 'Service Client',
    choosePackage: 'Choisissez votre forfait',
    checkout: 'Paiement',
    summary: 'Résumé de la commande',
    selectMethod: 'Sélectionner la méthode',
    manual: 'Manuel',
    cardDesc: 'Visa / Mastercard',
    processing: 'Traitement',
    verifying: 'Vérification des données...',
    success: 'Succès',
    orderSent: 'Commande Envoyée!',
    paymentApproved: 'Paiement Approuvé!',
    thankYou: 'Merci de votre préférence.',
    package: 'Forfait',
    value: 'Montant',
    toNumber: 'Au numéro',
    whatsappInst: 'WhatsApp ouvert. Envoyez la photo de la preuve de paiement.',
    backHome: 'Retour à l\'accueil',
    transferTo: '1. Transférez le montant à :',
    attachProof: '2. Joindre la preuve (Photo)',
    tapToSelect: 'Appuyez pour sélectionner',
    recipientNum: '3. Numéro pour recevoir les données',
    cardNumber: 'Numéro de carte',
    sendWhatsapp: 'Envoyer via WhatsApp',
    pay: 'Payer',
    secure: 'Transaction sécurisée et cryptée',
    noHistory: 'Aucun achat pour le moment.',
    howHelp: 'Comment pouvons-nous aider ?',
    teamAvailable: 'Notre équipe est disponible 24/7.',
    callSupport: 'Appeler le support',
    chatWhatsapp: 'Discuter sur WhatsApp',
    adminPanel: 'Panneau d\'administration',
    totalSales: 'Ventes totales',
    revenue: 'Revenus',
    activePackages: 'Forfaits actifs',
    demoMode: 'Mode démo.',
    insertRecipient: 'Insérer le numéro du destinataire.',
    insertCard: 'Insérer un numéro de carte valide.',
    pending: 'En attente',
    waiting: 'En attente',
    aiHelp: 'IA VodaBot',
    aiWelcome: 'Salut! Je suis VodaBot. Je peux vous aider à choisir le meilleur forfait ou répondre aux questions de paiement.',
    typeMessage: 'Tapez votre message...',
    cat_daily: 'Quotidien',
    cat_premium3: 'Premium 3 Jours',
    cat_weekly_basic: 'Hebdo Basique',
    cat_weekly_premium: 'Hebdo Premium',
    cat_diamond: 'Diamant Mensuel'
  }
};

const App = () => {
  // App State
  const [view, setView] = useState<ViewState>('HOME');
  const [lang, setLang] = useState<Language>('pt'); // Default language
  const [theme, setTheme] = useState<Theme>('light');
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.DAILY);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [paymentStep, setPaymentStep] = useState<'METHOD' | 'DETAILS' | 'PROCESSING' | 'SUCCESS'>('METHOD');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  
  // Chatbot State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'model', text: string}[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Transaction Form States
  const [recipientNumber, setRecipientNumber] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [proofFile, setProofFile] = useState<File | null>(null);

  // Helper for translations
  const t = TRANSLATIONS[lang];

  // Helper to translate Categories
  const getCategoryLabel = (cat: Category) => {
    switch (cat) {
      case Category.DAILY: return t.cat_daily;
      case Category.PREMIUM_3DAYS: return t.cat_premium3;
      case Category.WEEKLY_BASIC: return t.cat_weekly_basic;
      case Category.WEEKLY_PREMIUM: return t.cat_weekly_premium;
      case Category.DIAMOND: return t.cat_diamond;
      default: return cat;
    }
  };

  // Scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isChatOpen]);

  // Load data from localStorage
  useEffect(() => {
    const savedTx = localStorage.getItem('vodacom_history');
    if (savedTx) {
      setTransactions(JSON.parse(savedTx));
    }
    
    // Load Theme
    const savedTheme = localStorage.getItem('vodacom_theme') as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  // Sync Theme with DOM
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('vodacom_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // AI Chat Logic
  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    
    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatInput("");
    setIsThinking(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Build context about packages for the AI
      const packagesContext = PACKAGES.map(p => 
        `- ${p.data} (${p.category}): ${p.price} MT`
      ).join('\n');

      const systemInstruction = `
        Você é o VodaBot, um assistente virtual inteligente e amigável do aplicativo 'Vodacom MegaStore'.
        
        Seu objetivo é ajudar os clientes a:
        1. Escolher o melhor pacote de dados com base no valor que querem gastar.
        2. Tirar dúvidas sobre pagamentos (M-Pesa, E-Mola, Cartão).
        3. Resolver problemas básicos.

        Informações importantes da loja:
        - M-Pesa: Enviar para 855065109 (Elias Manuel Cassete).
        - E-Mola: Enviar para 876884980 (CELINA MANUEL CASSETE).
        - Aceitamos cartões Visa/Mastercard.
        - O cliente deve enviar o comprovativo no WhatsApp após pagar via M-Pesa/E-Mola.

        Lista de Pacotes disponíveis:
        ${packagesContext}

        Regras de comportamento:
        - Responda no idioma que o usuário estiver usando (Português, Inglês ou Francês). O idioma atual selecionado é: ${lang}.
        - Seja conciso, use emojis e seja muito educado.
        - Se o usuário perguntar "qual o melhor pacote para 50MT?", analise a lista e sugira opções próximas.
        - Nunca invente pacotes que não estão na lista.
      `;

      const historyContext = chatMessages.slice(-5).map(m => `${m.role === 'user' ? 'Cliente' : 'VodaBot'}: ${m.text}`).join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            role: 'user',
            parts: [{ text: `Contexto da conversa anterior:\n${historyContext}\n\nNova mensagem do cliente: ${userMsg}` }]
          }
        ],
        config: {
          systemInstruction: systemInstruction,
        }
      });

      const aiText = response.text;
      setChatMessages(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (error) {
      console.error(error);
      setChatMessages(prev => [...prev, { role: 'model', text: "Desculpe, estou com dificuldades de conexão no momento. Tente novamente mais tarde." }]);
    } finally {
      setIsThinking(false);
    }
  };

  const saveTransaction = (newTx: Transaction) => {
    const updated = [newTx, ...transactions];
    setTransactions(updated);
    localStorage.setItem('vodacom_history', JSON.stringify(updated));
  };

  const handleBuyClick = (pkg: Package) => {
    setSelectedPackage(pkg);
    setPaymentStep('METHOD');
    setPaymentMethod(null);
    setRecipientNumber('');
    setCardNumber('');
    setProofFile(null);
    setView('PAYMENT');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setProofFile(e.target.files[0]);
    }
  };

  const sendToWhatsApp = () => {
    if (recipientNumber.length < 9) {
      alert(t.insertRecipient);
      return;
    }
    if (!selectedPackage || !paymentMethod) return;

    const tx: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      packageName: selectedPackage.data,
      amount: selectedPackage.price,
      method: paymentMethod,
      status: 'Success'
    };
    saveTransaction(tx);

    const text = `*Nova Compra - Vodacom MegaStore*%0A%0A` +
      `👤 *Cliente:* Cliente MegaStore%0A` +
      `📦 *Pacote:* ${selectedPackage.data}%0A` +
      `💰 *Valor:* ${selectedPackage.price} MT%0A` +
      `💳 *Via:* ${paymentMethod}%0A` +
      `📱 *Número para receber:* ${recipientNumber}%0A%0A` +
      `📎 *Comprovativo:* (Envio a imagem em seguida)`;

    const url = `https://wa.me/258855065109?text=${text}`;
    window.open(url, '_blank');

    setPaymentStep('SUCCESS');
  };

  const processCardPayment = () => {
    if (!selectedPackage) return;
    if (cardNumber.length < 16) {
      alert(t.insertCard);
      return;
    }

    setPaymentStep('PROCESSING');

    setTimeout(() => {
      const tx: Transaction = {
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString(),
        packageName: selectedPackage.data,
        amount: selectedPackage.price,
        method: PaymentMethod.CARD,
        status: 'Success'
      };
      saveTransaction(tx);
      setPaymentStep('SUCCESS');
    }, 2500);
  };

  const LanguageSelector = ({ dark = false }) => (
    <div className="flex gap-2">
       {['pt', 'en', 'fr'].map((l) => (
         <button 
           key={l} 
           onClick={() => setLang(l as Language)}
           className={`text-xs font-bold px-2 py-1 rounded transition-colors uppercase ${
             lang === l 
               ? 'bg-vodacom-red text-white' 
               : 'text-white/60 hover:text-white bg-black/20'
           }`}
         >
           {l}
         </button>
       ))}
    </div>
  );

  // --- RENDER CHATBOT ---
  const renderChatbot = () => (
    <>
      {/* FAB */}
      <button 
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-vodacom-red rounded-full shadow-2xl flex items-center justify-center text-white z-50 hover:bg-red-700 transition-all hover:scale-105"
      >
        {isChatOpen ? <X size={24} /> : <Bot size={28} />}
        {!isChatOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-white"></span>
          </span>
        )}
      </button>

      {/* Chat Window */}
      {isChatOpen && (
        <div className="fixed bottom-24 right-6 w-[85vw] max-w-sm bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-200 h-[500px]">
          {/* Chat Header */}
          <div className="bg-vodacom-red p-4 flex items-center gap-3 shadow-md">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="text-white font-bold">{t.aiHelp}</h3>
              <p className="text-red-100 text-xs flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                Online
              </p>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 bg-gray-50 dark:bg-gray-900 p-4 overflow-y-auto space-y-3">
             {/* Welcome Message */}
             <div className="flex gap-2">
               <div className="w-8 h-8 rounded-full bg-vodacom-red flex items-center justify-center text-white shrink-0 mt-1">
                 <Bot size={14} />
               </div>
               <div className="bg-white dark:bg-gray-800 p-3 rounded-2xl rounded-tl-none text-sm text-gray-700 dark:text-gray-200 shadow-sm border border-gray-100 dark:border-gray-700">
                 {t.aiWelcome}
               </div>
             </div>

             {/* Dynamic Messages */}
             {chatMessages.map((msg, idx) => (
               <div key={idx} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 ${msg.role === 'user' ? 'bg-gray-800 dark:bg-gray-600 text-white' : 'bg-vodacom-red text-white'}`}>
                   {msg.role === 'user' ? <UserIcon size={14} /> : <Bot size={14} />}
                 </div>
                 <div className={`p-3 rounded-2xl text-sm shadow-sm max-w-[80%] ${
                   msg.role === 'user' 
                     ? 'bg-gray-800 dark:bg-gray-600 text-white rounded-tr-none' 
                     : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-100 dark:border-gray-700 rounded-tl-none'
                 }`}>
                   {msg.text}
                 </div>
               </div>
             ))}

             {isThinking && (
               <div className="flex gap-2">
                 <div className="w-8 h-8 rounded-full bg-vodacom-red flex items-center justify-center text-white shrink-0 mt-1">
                   <Bot size={14} />
                 </div>
                 <div className="bg-white dark:bg-gray-800 p-3 rounded-2xl rounded-tl-none text-sm text-gray-500 dark:text-gray-400 shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-1">
                   <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                   <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                   <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                 </div>
               </div>
             )}
             <div ref={chatEndRef} />
          </div>

          {/* Chat Input */}
          <div className="p-3 bg-white dark:bg-gray-800 border-t dark:border-gray-700 flex gap-2">
            <input 
              type="text" 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={t.typeMessage}
              className="flex-1 bg-gray-100 dark:bg-gray-700 dark:text-white rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-vodacom-red placeholder-gray-500 dark:placeholder-gray-400"
            />
            <button 
              onClick={handleSendMessage}
              disabled={isThinking || !chatInput.trim()}
              className="w-10 h-10 bg-vodacom-red text-white rounded-full flex items-center justify-center hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );

  // --- VIEWS ---

  const renderHome = () => (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 pb-safe transition-colors">
      <div className="bg-vodacom-red text-white p-6 pb-12 rounded-b-[2.5rem] shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
        <div className="relative z-10 flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <div className="bg-white p-1.5 rounded-full">
               <div className="w-6 h-6 bg-vodacom-red rounded-full flex items-center justify-center text-white font-bold text-xs italic">V</div>
            </div>
            <span className="font-bold text-xl tracking-wide">MegaStore</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="p-2 text-white/80 hover:text-white rounded-full bg-black/20">
               {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <LanguageSelector />
            <button onClick={() => setView('ADMIN')} className="text-white/80 p-2"><Settings size={20} /></button>
          </div>
        </div>
        
        <h2 className="text-3xl font-bold mb-2">{t.welcome}, Cliente</h2>
        <p className="text-red-100 opacity-90 mb-6">{t.connect}</p>

        <div className="grid grid-cols-2 gap-4">
           <button 
             onClick={() => setView('PACKAGES')}
             className="bg-white dark:bg-gray-800 text-vodacom-red p-4 rounded-xl shadow-lg flex flex-col items-center justify-center gap-2 transition-transform active:scale-95"
           >
             <div className="p-3 bg-red-50 dark:bg-gray-700 rounded-full">
               <Wifi size={24} />
             </div>
             <span className="font-bold dark:text-white">{t.buyData}</span>
           </button>
           <button 
             onClick={() => setView('HISTORY')}
             className="bg-black/20 backdrop-blur-sm text-white border border-white/20 p-4 rounded-xl flex flex-col items-center justify-center gap-2 transition-transform active:scale-95"
           >
             <div className="p-3 bg-white/10 rounded-full">
               <History size={24} />
             </div>
             <span className="font-bold">{t.history}</span>
           </button>
        </div>
      </div>

      <div className="p-6 -mt-6">
        <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
          <span className="w-1 h-6 bg-vodacom-red rounded-full"></span>
          {t.highlights}
        </h3>
        <div className="space-y-3">
          {PACKAGES.filter(p => p.category === Category.DIAMOND).slice(0, 2).map(pkg => (
            <PackageItem key={pkg.id} pkg={pkg} onBuy={handleBuyClick} />
          ))}
        </div>

        <div className="mt-6">
          <Button variant="outline" fullWidth onClick={() => setView('SUPPORT')}>
            <HeadphonesIcon size={18} /> {t.support}
          </Button>
        </div>
      </div>
    </div>
  );

  const renderPackages = () => {
    const categories = Object.values(Category);
    const filteredPackages = PACKAGES.filter(p => p.category === selectedCategory);

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors">
        <Header title={t.choosePackage} onBack={() => setView('HOME')} />
        
        {/* Categories Tabs */}
        <div className="bg-white dark:bg-gray-800 shadow-sm sticky top-[60px] z-40 overflow-x-auto hide-scrollbar border-b dark:border-gray-700">
          <div className="flex px-4 py-2 gap-2 min-w-max">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap
                  ${selectedCategory === cat 
                    ? 'bg-black text-white dark:bg-white dark:text-black' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'}`}
              >
                {getCategoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 flex-1 overflow-y-auto">
          <div className="space-y-1">
            {filteredPackages.map(pkg => (
              <PackageItem key={pkg.id} pkg={pkg} onBuy={handleBuyClick} />
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderPayment = () => {
    if (!selectedPackage) return null;
    
    // Check if it is a mobile money method
    const isMobilePayment = paymentMethod === PaymentMethod.MPESA || paymentMethod === PaymentMethod.EMOLA;

    if (paymentStep === 'PROCESSING') {
      return (
        <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col items-center justify-center p-6 text-center">
          <LoadingSpinner />
          <h2 className="mt-6 text-xl font-bold text-gray-800 dark:text-white">{t.processing}</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2">{t.verifying}</p>
        </div>
      );
    }

    if (paymentStep === 'SUCCESS') {
      return (
        <div className="min-h-screen bg-green-50 dark:bg-gray-900 flex flex-col items-center justify-center p-6 text-center animate-in fade-in zoom-in duration-300">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white mb-6 shadow-xl shadow-green-200">
            <CheckCircle2 size={56} strokeWidth={3} />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            {isMobilePayment ? t.orderSent : t.paymentApproved}
          </h2>
          
          <p className="text-gray-500 dark:text-gray-300 mb-8 font-medium text-sm">
             {t.thankYou}
          </p>

          <div className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-green-100 dark:border-gray-700 overflow-hidden mb-6">
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-center border-b border-gray-50 dark:border-gray-700 pb-2">
                <span className="text-gray-500 dark:text-gray-400 text-sm">{t.package}</span>
                <span className="font-bold text-gray-800 dark:text-white">{selectedPackage.data}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-50 dark:border-gray-700 pb-2">
                <span className="text-gray-500 dark:text-gray-400 text-sm">{t.value}</span>
                <span className="font-bold text-vodacom-red">{selectedPackage.price} MT</span>
              </div>
              {recipientNumber && (
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 dark:text-gray-400 text-sm">{t.toNumber}</span>
                  <span className="font-mono text-gray-800 dark:text-white">{recipientNumber}</span>
                </div>
              )}
            </div>
            {isMobilePayment && (
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 text-left border-t border-blue-100 dark:border-blue-800">
                <div className="flex items-start gap-3">
                  <MessageCircle className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" size={18} />
                  <p className="text-xs text-blue-800 dark:text-blue-200 leading-relaxed">
                    {t.whatsappInst}
                  </p>
                </div>
              </div>
            )}
          </div>
          
          <div className="w-full max-w-sm">
            <Button fullWidth onClick={() => setView('HOME')} className="bg-green-600 hover:bg-green-700 shadow-green-200 border-none text-white">
              {t.backHome}
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col relative transition-colors">
        <Header title={t.checkout} onBack={() => {
          if (paymentStep === 'DETAILS') setPaymentStep('METHOD');
          else setView('PACKAGES');
        }} />

        <div className="p-4 flex-1">
          <Card className="mb-6 border-l-4 border-l-vodacom-red">
            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">{t.summary}</p>
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{selectedPackage.data}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{getCategoryLabel(selectedPackage.category)}</p>
              </div>
              <span className="text-xl font-bold text-vodacom-red">{selectedPackage.price} MT</span>
            </div>
          </Card>

          {paymentStep === 'METHOD' && (
            <div className="space-y-4">
              <h3 className="font-bold text-gray-700 dark:text-gray-200">{t.selectMethod}</h3>
              
              {/* M-PESA BUTTON */}
              <button 
                onClick={() => { setPaymentMethod(PaymentMethod.MPESA); setPaymentStep('DETAILS'); }}
                className="w-full bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex items-center justify-between hover:border-vodacom-red dark:hover:border-vodacom-red transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">M</div>
                  <div className="text-left">
                    <p className="font-bold text-gray-800 dark:text-white">M-Pesa</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Vodacom ({t.manual})</p>
                  </div>
                </div>
                <ChevronRight className="text-gray-400" />
              </button>

              {/* E-MOLA BUTTON */}
              <button 
                onClick={() => { setPaymentMethod(PaymentMethod.EMOLA); setPaymentStep('DETAILS'); }}
                className="w-full bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex items-center justify-between hover:border-orange-500 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">E</div>
                  <div className="text-left">
                    <p className="font-bold text-gray-800 dark:text-white">E-Mola</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Movitel ({t.manual})</p>
                  </div>
                </div>
                <ChevronRight className="text-gray-400" />
              </button>

              {/* CARD BUTTON */}
              <button 
                onClick={() => { setPaymentMethod(PaymentMethod.CARD); setPaymentStep('DETAILS'); }}
                className="w-full bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex items-center justify-between hover:border-blue-500 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                    <CreditCard size={20} />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-gray-800 dark:text-white">{PaymentMethod.CARD}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{t.cardDesc}</p>
                  </div>
                </div>
                <ChevronRight className="text-gray-400" />
              </button>
            </div>
          )}

          {paymentStep === 'DETAILS' && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
                <div className="font-bold text-lg mb-4 flex items-center gap-3 dark:text-white">
                  {/* Dynamic Icon in Header */}
                  {paymentMethod === PaymentMethod.MPESA && (
                    <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white font-bold text-sm">M</div>
                  )}
                  {paymentMethod === PaymentMethod.EMOLA && (
                    <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center text-white font-bold text-sm">E</div>
                  )}
                  {paymentMethod === PaymentMethod.CARD && (
                    <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white">
                      <CreditCard size={18} />
                    </div>
                  )}
                  
                  <span>
                    {paymentMethod === PaymentMethod.MPESA ? 'M-Pesa' : paymentMethod === PaymentMethod.EMOLA ? 'E-Mola' : t.cardNumber}
                  </span>
                </div>

                {isMobilePayment ? (
                  <div className="space-y-6">
                    {/* STEP 1: INSTRUCTIONS */}
                    <div className={`border p-4 rounded-lg ${
                      paymentMethod === PaymentMethod.EMOLA 
                        ? 'bg-orange-50 border-orange-200 dark:bg-orange-900/20 dark:border-orange-800' 
                        : 'bg-gray-50 border-gray-200 dark:bg-gray-700 dark:border-gray-600'
                    }`}>
                       <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider mb-2">{t.transferTo}</p>
                       <div className="flex items-start gap-3">
                         <div className={`p-2 rounded-full mt-1 ${
                           paymentMethod === PaymentMethod.EMOLA 
                             ? 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-400' 
                             : 'bg-red-100 text-vodacom-red dark:bg-red-900 dark:text-red-400'
                         }`}>
                           <UserIcon size={20} />
                         </div>
                         <div>
                           <p className="text-lg font-bold text-gray-900 dark:text-white">
                             {paymentMethod === PaymentMethod.MPESA ? 'Elias Manuel Cassete' : 'CELINA MANUEL CASSETE'}
                           </p>
                           <p className="text-base text-gray-600 dark:text-gray-300 font-mono tracking-wide mt-0.5">
                             {paymentMethod === PaymentMethod.MPESA ? '85 506 5109' : '87 688 4980'}
                           </p>
                         </div>
                       </div>
                       
                       {/* USSD Helper */}
                       <div className="mt-3 text-xs text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 p-2 rounded border border-gray-100/50 dark:border-gray-600 shadow-sm">
                         {paymentMethod === PaymentMethod.MPESA ? (
                           <>Disque <b>*150#</b> &gt; Opção 1 &gt; Introduza <b>855065109</b></>
                         ) : (
                           <>Disque <b>*898#</b> &gt; Transferir &gt; Introduza <b>876884980</b></>
                         )}
                         <span className="block mt-1 font-medium">{t.value}: {selectedPackage.price} MT</span>
                       </div>
                    </div>

                    {/* STEP 2: UPLOAD PROOF */}
                    <div className="space-y-2">
                       <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">{t.attachProof}</p>
                       <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                {proofFile ? (
                                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                                    <CheckCircle2 size={20} />
                                    <span className="text-sm font-medium">{proofFile.name.substring(0, 20)}...</span>
                                  </div>
                                ) : (
                                  <>
                                    <Upload className="w-6 h-6 text-gray-400 dark:text-gray-500 mb-1" />
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{t.tapToSelect}</p>
                                  </>
                                )}
                            </div>
                            <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                        </label>
                    </div>

                    {/* STEP 3: RECIPIENT NUMBER */}
                    <div className="space-y-2">
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">{t.recipientNum}</p>
                      <input 
                        type="tel" 
                        placeholder="84 / 85 XXX XXXX"
                        value={recipientNumber}
                        onChange={(e) => setRecipientNumber(e.target.value)}
                        className="w-full p-4 bg-black text-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 focus:border-vodacom-red focus:ring-1 focus:ring-vodacom-red outline-none text-lg font-mono placeholder-gray-500"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">{t.cardNumber}</label>
                      <input 
                        type="text" 
                        placeholder="0000 0000 0000 0000"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full p-4 bg-gray-50 dark:bg-gray-700 dark:text-white rounded-lg border border-gray-200 dark:border-gray-600 focus:border-blue-500 outline-none font-mono"
                      />
                    </div>
                    <div className="flex gap-4">
                      <input type="text" placeholder="MM/AA" className="w-1/2 p-4 bg-gray-50 dark:bg-gray-700 dark:text-white rounded-lg border border-gray-200 dark:border-gray-600 outline-none text-center" />
                      <input type="text" placeholder="CVV" className="w-1/2 p-4 bg-gray-50 dark:bg-gray-700 dark:text-white rounded-lg border border-gray-200 dark:border-gray-600 outline-none text-center" />
                    </div>
                  </div>
                )}
              </div>

              {isMobilePayment ? (
                 <Button 
                   fullWidth 
                   onClick={sendToWhatsApp} 
                   className="bg-[#25D366] hover:bg-[#128C7E] shadow-green-200 text-white"
                 >
                   <MessageCircle size={20} className="mr-2" />
                   {t.sendWhatsapp}
                 </Button>
              ) : (
                <>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 justify-center">
                    <Lock size={14} />
                    <span className="text-xs">{t.secure}</span>
                  </div>
                  <Button fullWidth onClick={processCardPayment}>
                    {t.pay} {selectedPackage.price} MT
                  </Button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderHistory = () => (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header title={t.history} onBack={() => setView('HOME')} />
      <div className="p-4">
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 text-gray-400 dark:text-gray-600">
            <History size={48} className="mb-4 opacity-20" />
            <p>{t.noHistory}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map(tx => (
              <div key={tx.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm flex justify-between items-center border border-gray-100 dark:border-gray-700">
                <div>
                  <p className="font-bold text-gray-800 dark:text-white">{tx.packageName}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(tx.date).toLocaleDateString()} • {new Date(tx.date).toLocaleTimeString()}
                  </p>
                  <span className={`inline-flex items-center text-[10px] px-2 py-0.5 rounded mt-1 ${
                    tx.status === 'Pending' 
                      ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' 
                      : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                  }`}>
                    {tx.method} {tx.status === 'Pending' && `(${t.pending})`}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block font-bold text-vodacom-red">-{tx.amount} MT</span>
                  {tx.status === 'Success' ? (
                     <span className="text-[10px] text-green-600 dark:text-green-400 font-medium bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded inline-block mt-1">{t.success}</span>
                  ) : (
                     <span className="text-[10px] text-yellow-600 dark:text-yellow-400 font-medium bg-yellow-50 dark:bg-yellow-900/20 px-2 py-0.5 rounded inline-block mt-1">{t.waiting}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderSupport = () => (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <Header title={t.support} onBack={() => setView('HOME')} />
      <div className="p-6 text-center space-y-8 mt-10">
        <div className="w-24 h-24 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto text-vodacom-red">
          <HeadphonesIcon size={40} />
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-2 dark:text-white">{t.howHelp}</h2>
          <p className="text-gray-500 dark:text-gray-400">{t.teamAvailable}</p>
        </div>
        
        <div className="space-y-4">
          <Button variant="outline" fullWidth onClick={() => window.location.href = "tel:+258855065109"}>
            {t.callSupport} (+258 85 506 5109)
          </Button>
          <Button variant="secondary" fullWidth onClick={() => window.open("https://wa.me/258855065109", "_blank")}>
            {t.chatWhatsapp}
          </Button>
        </div>
      </div>
    </div>
  );

  const renderAdmin = () => (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
       <Header title={t.adminPanel} onBack={() => setView('HOME')} />
       <div className="p-4 space-y-4">
         <div className="grid grid-cols-2 gap-4">
           <Card className="p-6 text-center">
             <div className="text-3xl font-bold text-vodacom-red">{transactions.length}</div>
             <div className="text-xs text-gray-500 dark:text-gray-400 uppercase mt-1">{t.totalSales}</div>
           </Card>
           <Card className="p-6 text-center">
             <div className="text-3xl font-bold text-gray-800 dark:text-white">
               {transactions.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()} MT
             </div>
             <div className="text-xs text-gray-500 dark:text-gray-400 uppercase mt-1">{t.revenue}</div>
           </Card>
         </div>

         <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border dark:border-gray-700">
           <div className="p-4 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-800 font-bold text-gray-700 dark:text-gray-200">{t.activePackages} ({PACKAGES.length})</div>
           <div className="max-h-64 overflow-y-auto">
             {PACKAGES.slice(0, 5).map(p => (
               <div key={p.id} className="p-3 border-b dark:border-gray-700 flex justify-between text-sm dark:text-gray-300">
                 <span>{p.data}</span>
                 <span className="text-gray-500 dark:text-gray-400">{p.price} MT</span>
               </div>
             ))}
             <div className="p-3 text-center text-xs text-gray-400 italic">...e mais {PACKAGES.length - 5} pacotes</div>
           </div>
         </div>
         
         <div className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 p-4 rounded-lg text-sm text-yellow-800 dark:text-yellow-400">
           ⚠️ {t.demoMode}
         </div>
       </div>
    </div>
  );

  return (
    <>
      {view === 'HOME' && renderHome()}
      {view === 'PACKAGES' && renderPackages()}
      {view === 'PAYMENT' && renderPayment()}
      {view === 'HISTORY' && renderHistory()}
      {view === 'SUPPORT' && renderSupport()}
      {view === 'ADMIN' && renderAdmin()}
      {renderChatbot()}
    </>
  );
};

export default App;