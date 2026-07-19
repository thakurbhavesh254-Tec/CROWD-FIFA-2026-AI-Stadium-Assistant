import { Message } from '../types';

export interface LanguageInfo {
  code: string;
  name: string;
  flag: string;
  bcp47: string;
  welcome: string;
  suggestions: { text: string; icon: string }[];
}

export const SUPPORTED_LANGUAGES: LanguageInfo[] = [
  {
    code: 'en',
    name: 'English',
    flag: '🇺🇸',
    bcp47: 'en-US',
    welcome: 'Hello! I am your FIFA 2026 AI Assistant. Select a language or ask me any question about seating, gates, food, transport, or accessibility.',
    suggestions: [
      { text: 'Where is my seat?', icon: '🎟️' },
      { text: 'Which gate is closest to Section 114?', icon: '🚪' },
      { text: 'Find nearest family washrooms', icon: '🚻' },
      { text: 'What food stands are behind Sec 115?', icon: '🌭' },
      { text: 'How crowded is Gate B queue?', icon: '👥' },
      { text: 'Which parking has EV charging?', icon: '⚡' },
      { text: 'What is the fastest transit home?', icon: '🚇' },
      { text: 'Translate announcement audio', icon: '🗣️' },
      { text: 'What do I do in an emergency?', icon: '🚨' }
    ]
  },
  {
    code: 'es',
    name: 'Spanish',
    flag: '🇪🇸',
    bcp47: 'es-ES',
    welcome: '¡Hola! Soy tu Asistente IA de la FIFA 2026. Selecciona un idioma o hazme cualquier pregunta sobre asientos, puertas, comida, transporte o accesibilidad.',
    suggestions: [
      { text: '¿Dónde está mi asiento?', icon: '🎟️' },
      { text: '¿Qué puerta está más cerca de la Sección 114?', icon: '🚪' },
      { text: 'Encontrar los baños familiares más cercanos', icon: '🚻' },
      { text: '¿Qué puestos de comida hay detrás de la Sec 115?', icon: '🌭' },
      { text: '¿Qué tan concurrida está la fila de la Puerta B?', icon: '👥' },
      { text: '¿Qué estacionamiento tiene carga para vehículos eléctricos?', icon: '⚡' },
      { text: '¿Cuál es el transporte más rápido a casa?', icon: '🚇' },
      { text: 'Traducir audio de anuncios', icon: '🗣️' },
      { text: '¿Qué hago en una emergencia?', icon: '🚨' }
    ]
  },
  {
    code: 'fr',
    name: 'French',
    flag: '🇫🇷',
    bcp47: 'fr-FR',
    welcome: 'Bonjour! Je suis votre assistant IA FIFA 2026. Sélectionnez une langue ou posez-moi une question sur les sièges, portes, nourriture, transports ou l\'accessibilité.',
    suggestions: [
      { text: 'Où se trouve mon siège ?', icon: '🎟️' },
      { text: 'Quelle porte est la plus proche de la Section 114 ?', icon: '🚪' },
      { text: 'Trouver les toilettes familiales les plus proches', icon: '🚻' },
      { text: 'Quels stands de nourriture se trouvent derrière la Sec 115 ?', icon: '🌭' },
      { text: 'À quel point la file de la Porte B est-elle chargée ?', icon: '👥' },
      { text: 'Quel parking dispose de recharge pour véhicules électriques ?', icon: '⚡' },
      { text: 'Quel est le moyen le plus rapide pour rentrer ?', icon: '🚇' },
      { text: 'Traduire l\'annonce vocale', icon: '🗣️' },
      { text: 'Que faire en cas d\'urgence ?', icon: '🚨' }
    ]
  },
  {
    code: 'pt',
    name: 'Portuguese',
    flag: '🇵🇹',
    bcp47: 'pt-PT',
    welcome: 'Olá! Sou o seu Assistente IA da FIFA 2026. Selecione um idioma ou faça qualquer pergunta sobre assentos, portões, comida, transporte ou acessibilidade.',
    suggestions: [
      { text: 'Onde fica o meu assento?', icon: '🎟️' },
      { text: 'Qual portão é mais próximo da Seção 114?', icon: '🚪' },
      { text: 'Encontrar sanitários familiares mais próximos', icon: '🚻' },
      { text: 'Quais bancadas de comida ficam atrás da Sec 115?', icon: '🌭' },
      { text: 'Quão movimentada está a fila do Portão B?', icon: '👥' },
      { text: 'Qual estacionamento tem carregamento elétrico?', icon: '⚡' },
      { text: 'Qual é o transporte mais rápido para casa?', icon: '🚇' },
      { text: 'Traduzir áudio de anúncios', icon: '🗣️' },
      { text: 'O que fazer em caso de emergência?', icon: '🚨' }
    ]
  },
  {
    code: 'de',
    name: 'German',
    flag: '🇩🇪',
    bcp47: 'de-DE',
    welcome: 'Hallo! Ich bin Ihr FIFA 2026 KI-Assistent. Wählen Sie eine Sprache oder fragen Sie mich nach Sitzplätzen, Toren, Verpflegung, Transport oder Barrierefreiheit.',
    suggestions: [
      { text: 'Wo ist mein Sitzplatz?', icon: '🎟️' },
      { text: 'Welches Tor ist am nächsten zu Sektor 114?', icon: '🚪' },
      { text: 'Nächste Familien-WCs finden', icon: '🚻' },
      { text: 'Welche Essensstände sind hinter Sektor 115?', icon: '🌭' },
      { text: 'Wie voll ist die Schlange an Tor B?', icon: '👥' },
      { text: 'Welcher Parkplatz hat E-Ladestationen?', icon: '⚡' },
      { text: 'Was ist die schnellste Verbindung nach Hause?', icon: '🚇' },
      { text: 'Durchsage-Audio übersetzen', icon: '🗣️' },
      { text: 'Was tue ich im Notfall?', icon: '🚨' }
    ]
  },
  {
    code: 'ar',
    name: 'Arabic',
    flag: '🇸🇦',
    bcp47: 'ar-SA',
    welcome: 'مرحباً! أنا مساعد الذكاء الاصطناعي لكأس العالم 2026. اختر لغة أو اسألني أي سؤال حول المقاعد، البوابات، الطعام، المواصلات أو إمكانية الوصول.',
    suggestions: [
      { text: 'أين مقعدي؟', icon: '🎟️' },
      { text: 'ما هي الأقرب بوابة للقسم 114؟', icon: '🚪' },
      { text: 'العثور على أقرب دورات مياه عائلية', icon: '🚻' },
      { text: 'ما هي أكشاك الطعام خلف القسم 115؟', icon: '🌭' },
      { text: 'ما مدى ازدحام طابور البوابة B؟', icon: '👥' },
      { text: 'أي مواقف تحتوي على شحن السيارات الكهربائية؟', icon: '⚡' },
      { text: 'ما هي أسرع وسيلة مواصلات للعودة؟', icon: '🚇' },
      { text: 'ترجمة الإعلان الصوتي', icon: '🗣️' },
      { text: 'ماذا أفعل في حالة الطوارئ؟', icon: '🚨' }
    ]
  },
  {
    code: 'hi',
    name: 'Hindi',
    flag: '🇮🇳',
    bcp47: 'hi-IN',
    welcome: 'नमस्ते! मैं आपका FIFA 2026 AI सहायक हूँ। एक भाषा चुनें या सीट, गेट, भोजन, परिवहन या सुगम्यता के बारे में कोई भी प्रश्न पूछें।',
    suggestions: [
      { text: 'मेरी सीट कहाँ है?', icon: '🎟️' },
      { text: 'सेक्शन 114 के सबसे नजदीक कौन सा गेट है?', icon: '🚪' },
      { text: 'निकटतम पारिवारिक शौचालय खोजें', icon: '🚻' },
      { text: 'सेक्शन 115 के पीछे कौन से फ़ूड स्टॉल हैं?', icon: '🌭' },
      { text: 'गेट B की कतार कितनी भीड़भाड़ वाली है?', icon: '👥' },
      { text: 'किस पार्किंग में EV चार्जिंग है?', icon: '⚡' },
      { text: 'घर जाने के लिए सबसे तेज़ परिवहन कौन सा है?', icon: '🚇' },
      { text: 'घोषणा ऑडियो का अनुवाद करें', icon: '🗣️' },
      { text: 'आपात स्थिति में मुझे क्या करना चाहिए?', icon: '🚨' }
    ]
  },
  {
    code: 'ja',
    name: 'Japanese',
    flag: '🇯🇵',
    bcp47: 'ja-JP',
    welcome: 'こんにちは！FIFA 2026 AIアシスタントです。言語を選択するか、座席、ゲート、フード、交通機関、アクセシビリティについて質問してください。',
    suggestions: [
      { text: '私の座席はどこですか？', icon: '🎟️' },
      { text: 'セクション114に最も近いゲートはどれですか？', icon: '🚪' },
      { text: '最寄りのファミリートイレを探す', icon: '🚻' },
      { text: 'セクション115の後ろにあるフードスタンドは何ですか？', icon: '🌭' },
      { text: 'ゲートBの列はどのくらい混雑していますか？', icon: '👥' },
      { text: 'EV充電ができる駐車場はどれですか？', icon: '⚡' },
      { text: '帰宅するのに最速の交通手段は何ですか？', icon: '🚇' },
      { text: 'アナウンス音声の翻訳', icon: '🗣️' },
      { text: '緊急時にはどうすればよいですか？', icon: '🚨' }
    ]
  }
];

export const getLanguageInfo = (langCode: string): LanguageInfo => {
  return SUPPORTED_LANGUAGES.find(l => l.code === langCode) || SUPPORTED_LANGUAGES[0];
};

// Multilingual Mock Knowledge Base
const MULTILINGUAL_KNOWLEDGE: Record<string, Record<string, string>> = {
  seat: {
    en: "🎫 **Section 114, Row F, Seat 14**:\nEnter the stadium via **Gate C** (shortest lines). Take the main escalator to Level 1, turn right, and walk 40m past the Food Court. Follow the signage for Aisle 114. Wheelchair-accessible seating is in Row A.",
    es: "🎫 **Sección 114, Fila F, Asiento 14**:\nIngresa al estadio por la **Puerta C** (filas más cortas). Toma la escalera mecánica principal al Nivel 1, gira a la derecha y camina 40m pasando el Patio de Comidas. Sigue las señales para el Pasillo 114.",
    fr: "🎫 **Section 114, Rang F, Siège 14**:\nEntrez par la **Porte C** (files les plus courtes). Prenez l'escalier mécanique principal jusqu'au niveau 1, tournez à droite et marchez 40m. Suivez les panneaux pour l'allée 114.",
    pt: "🎫 **Seção 114, Fila F, Assento 14**:\nEntre no estádio pelo **Portão C** (filas mais curtas). Pegue a escada rolante principal para o Nível 1, vire à direita e caminhe 40m passando pela Praça de Alimentação.",
    de: "🎫 **Sektor 114, Reihe F, Sitz 14**:\nBetreten Sie das Stadion über **Tor C** (kürzeste Wartezeit). Nehmen Sie die Hauptreppe zum Level 1, biegen Sie rechts ab und gehen Sie 40m am Food Court vorbei.",
    ar: "🎫 **القسم 114، الصف F، المقعد 14**:\nادخل الاستاد عبر **البوابة C** (أقصر الطوابير). خذ السلم الكهربائي الرئيسي إلى المستوى 1، وانعطف يميناً، وامشِ 40 متراً بعد مجمع المطاعم.",
    hi: "🎫 **सेक्शन 114, पंक्ति F, सीट 14**:\n**गेट C** (सबसे छोटी कतार) से स्टेडियम में प्रवेश करें। मुख्य एस्केलेटर से लेवल 1 पर जाएं, दाएं मुड़ें और फ़ूड कोर्ट से 40 मीटर आगे चलें।",
    ja: "🎫 **セクション114、F列、14番座席**:\n**ゲートC**（最も待ち時間が短い）から入場してください。中央エスカレーターでレベル1に上がり、右折してフードコートを過ぎて40m進みます。"
  },
  gate: {
    en: "🚪 **Closest Gate**: **Gate C** is your optimal entry gate, located just 120m from Sec 114. Wait time is **3 minutes** (Low Density). Avoid Gate B (~25 min wait).",
    es: "🚪 **Puerta recomendada**: La **Puerta C** es tu entrada óptima, a solo 120m de la Sec 114. El tiempo de espera es de **3 minutos**. Evita la Puerta B (espera ~25 min).",
    fr: "🚪 **Porte recommandée**: La **Porte C** est idéale, située à 120m de la Sec 114. Temps d'attente: **3 minutes**. Évitez la Porte B (attente ~25 min).",
    pt: "🚪 **Portão recomendado**: O **Portão C** é o ideal, situado a 120m da Sec 114. Tempo de espera: **3 minutos**. Evite o Portão B (~25 min de espera).",
    de: "🚪 **Empfohlenes Tor**: **Tor C** ist optimal, nur 120m von Sektor 114 entfernt. Wartezeit beträgt **3 Minuten**. Vermeiden Sie Tor B (~25 Min. Wartezeit).",
    ar: "🚪 **البوابة الموصى بها**: **البوابة C** هي الأفضل، وتقع على بعد 120 متر من القسم 114. وقت الانتظار **3 دقائق**. تجنب البوابة B (انتظار ~25 دقيقة).",
    hi: "🚪 **अनुशंसित गेट**: **गेट C** आपका सबसे अच्छा प्रवेश द्वार है, जो सेक 114 से 120 मीटर दूर है। प्रतीक्षा समय **3 मिनट** है। गेट B से बचें (~25 मिनट प्रतीक्षा)।",
    ja: "🚪 **推奨ゲート**: **ゲートC**が最適で、セクション114からわずか120mです。待ち時間は**3分**です。ゲートB（約25分待ち）は避けてください。"
  },
  food: {
    en: "🌭 **Food Stands (behind Sec 115)**:\n1. **NYC Halal Cart** (Gyro & Falafel - 5m line)\n2. **Stadium Pizza Co** (Gluten-free option - 12m line)\n3. **El Capitan Tacos** (Tacos & Margaritas - 8m line)\n🚰 Free water station available next to Stadium Pizza.",
    es: "🌭 **Puestos de comida (detrás de la Sec 115)**:\n1. **NYC Halal Cart** (Gyro y Falafel - fila 5m)\n2. **Stadium Pizza Co** (Opción sin gluten - fila 12m)\n3. **El Capitan Tacos** (Tacos y Margaritas - fila 8m)\n🚰 Estación de agua gratuita junto a Stadium Pizza.",
    fr: "🌭 **Stands de nourriture (derrière Sec 115)**:\n1. **NYC Halal Cart** (Gyro & Falafels - 5 min d'attente)\n2. **Stadium Pizza Co** (Sans gluten disponible - 12 min d'attente)\n3. **El Capitan Tacos** (Tacos & Margaritas - 8 min d'attente)",
    pt: "🌭 **Praça de Alimentação (atrás da Sec 115)**:\n1. **NYC Halal Cart** (Gyro e Falafel - 5 min)\n2. **Stadium Pizza Co** (Opção sem glúten - 12 min)\n3. **El Capitan Tacos** (Tacos e Margaritas - 8 min)",
    de: "🌭 **Essensstände (hinter Sektor 115)**:\n1. **NYC Halal Cart** (Gyro & Falafel - 5 Min. Schlange)\n2. **Stadium Pizza Co** (Glutenfrei verfügbar - 12 Min. Schlange)\n3. **El Capitan Tacos** (Tacos & Margaritas - 8 Min. Schlange)",
    ar: "🌭 **أكشاك الطعام (خلف القسم 115)**:\n1. **NYC Halal Cart** (جايرو وفلافل - طابور 5 دقائق)\n2. **Stadium Pizza Co** (خيار خالي من الغلوتين - 12 دقيقة)\n3. **El Capitan Tacos** (تاكو ومشروبات - 8 دقائق)",
    hi: "🌭 **फ़ूड स्टॉल (सेक 115 के पीछे)**:\n1. **NYC Halal Cart** (जायरो और फ़लाफ़ेल - 5 मिनट लाइन)\n2. **Stadium Pizza Co** (ग्लूटेन-फ्री विकल्प - 12 मिनट लाइन)\n3. **El Capitan Tacos** (टैकोस - 8 मिनट लाइन)",
    ja: "🌭 **フードスタンド（セクション115裏）**:\n1. **NYC Halal Cart** (ジャイロ＆ファラフェル - 列5分)\n2. **Stadium Pizza Co** (グルテンフリー対応 - 列12分)\n3. **El Capitan Tacos** (タコス - 列8分)"
  },
  washroom: {
    en: "🚻 **Restroom Locations**:\n- **Behind Sec 112**: Male, Female, and Wheelchair-Accessible washrooms.\n- **Behind Sec 116**: Gender-neutral and Family room with baby changing station.",
    es: "🚻 **Ubicación de Baños**:\n- **Detrás de Sec 112**: Baños para Hombres, Mujeres y Accesibles.\n- **Detrás de Sec 116**: Baño familiar y neutro con cambiador de bebés.",
    fr: "🚻 **Emplacement des toilettes**:\n- **Derrière Sec 112**: Toilettes Hommes, Femmes et PMR.\n- **Derrière Sec 116**: Toilettes familiales avec table à langer.",
    pt: "🚻 **Banheiros**:\n- **Atrás da Sec 112**: Banheiros Masculino, Feminino e Acessível.\n- **Atrás da Sec 116**: Banheiro familiar com trocador de bebês.",
    de: "🚻 **Standorte der Toiletten**:\n- **Hinter Sektor 112**: Herren, Damen und Barrierefreie WCs.\n- **Hinter Sektor 116**: Barrierefreies Familien-WC mit Wickeltisch.",
    ar: "🚻 **مواقع دورات المياه**:\n- **خلف القسم 112**: دورات مياه للرجال، النساء، وذوي الاحتياجات الخاصة.\n- **خلف القسم 116**: حمام عائلي محايد مزود بمكان لتغيير للأطفال.",
    hi: "🚻 **शौचालय स्थान**:\n- **सेक 112 के पीछे**: पुरुष, महिला और व्हीलचेयर-सुलभ शौचालय।\n- **सेक 116 के पीछे**: बेबी चेंजिंग स्टेशन के साथ पारिवारिक शौचालय।",
    ja: "🚻 **トイレの場所**:\n- **セクション112裏**: 男性用、女性用、車椅子対応トイレ。\n- **セクション116裏**: ベビーベッド付きファミリー・多目的トイレ。"
  },
  crowd: {
    en: "👥 **Gate B Crowd Status**: **HIGH DENSITY** (~25 min queue wait).\n💡 **AI Recommendation**: Walk 150m to **Gate C** (3 min wait) or **Gate D** (5 min wait) for immediate access.",
    es: "👥 **Estado de Puerta B**: **ALTA DENSIDAD** (espera ~25 min).\n💡 **Recomendación IA**: Camina 150m hacia la **Puerta C** (3 min de espera) o **Puerta D** (5 min).",
    fr: "👥 **Statut Porte B**: **FORTE AFFLUENCE** (~25 min d'attente).\n💡 **Recommandation IA**: Marchez 150m vers la **Porte C** (3 min d'attente) ou **Porte D** (5 min).",
    pt: "👥 **Status do Portão B**: **ALTA DENSIDADE** (~25 min de espera).\n💡 **Recomendação IA**: Caminhe 150m até o **Portão C** (3 min) ou **Portão D** (5 min).",
    de: "👥 **Status Tor B**: **HOHE DICHTE** (~25 Min. Wartezeit).\n💡 **KI-Empfehlung**: Gehen Sie 150m zu **Tor C** (3 Min.) oder **Tor D** (5 Min.).",
    ar: "👥 **حالة البوابة B**: **ازدحام شديد** (~25 دقيقة انتظار).\n💡 **توصية الذكاء الاصطناعي**: امشِ 150 متراً إلى **البوابة C** (انتظار 3 دقائق).",
    hi: "👥 **गेट B भीड़ स्थिति**: **उच्च घनत्व** (~25 मिनट प्रतीक्षा)।\n💡 **AI सलाह**: त्वरित प्रवेश के लिए **गेट C** (3 मिनट प्रतीक्षा) पर जाएं।",
    ja: "👥 **ゲートB混雑状況**: **大混雑**（約25分待ち）。\n💡 **AI推奨**: 150m移動して**ゲートC**（待ち時間3分）をご利用ください。"
  },
  parking: {
    en: "⚡ **EV Parking & Charging**:\nAvailable in **Parking Lot P3 (North)**, Rows C & D. Includes 18 dual-head Type-2 chargers. Charging fee included in matchday pass.",
    es: "⚡ **Estacionamiento y Carga EV**:\nDisponible en **Lote P3 (Norte)**, Filas C y D. Cuenta con 18 cargadores Tipo-2 de doble cabezal.",
    fr: "⚡ **Parking et Recharge VE**:\nDisponible sur le **Parking P3 (Nord)**, rangées C & D. 18 bornes de recharge de Type 2 disponibles.",
    pt: "⚡ **Estacionamento EV**:\nDisponível no **Estacionamento P3 (Norte)**, Filas C e D. Possui 18 carregadores Tipo-2.",
    de: "⚡ **E-Ladestationen**:\nVerfügbar auf **Parkplatz P3 (Nord)**, Reihen C & D. 18 Ladepunkte (Typ-2) vorhanden.",
    ar: "⚡ **مواقف شحن السيارات الكهربائية**:\nمتوفرة في **موقف السيارات P3 (الصف الشمالي)**، الصفوف C و D. تحتوي على 18 شاحناً.",
    hi: "⚡ **EV पार्किंग और चार्जिंग**:\n**पार्किंग लॉट P3 (उत्तर)**, पंक्तियों C और D में उपलब्ध। 18 टाइप-2 चार्जर शामिल हैं।",
    ja: "⚡ **EV駐車場＆充電**:\n**駐車場P3 (North)**のC・D列にあります。18基のType-2充電器を完備しています。"
  },
  transit: {
    en: "🚇 **Fastest Transit**:\nThe **MetLife Express Subway Link (Line 6)** runs every 3 minutes from Stadium Central Station. Walking route takes 7 minutes.",
    es: "🚇 **Transporte más rápido**:\nEl **MetLife Express Subway (Línea 6)** sale cada 3 minutos desde la Estación Central. El trayecto a pie es de 7 minutos.",
    fr: "🚇 **Transport le plus rapide**:\nLe **MetLife Express Subway (Ligne 6)** circule toutes les 3 minutes depuis la gare centrale du stade.",
    pt: "🚇 **Transporte mais rápido**:\nO **MetLife Express Subway (Linha 6)** circula a cada 3 minutos a partir da Estação Central do Estádio.",
    de: "🚇 **Schnellster Transport**:\nDie **MetLife Express U-Bahn (Linie 6)** fährt alle 3 Minuten ab Stadion Central Station.",
    ar: "🚇 **أسرع مواصلات**:\n**مترو MetLife السريع (الخط 6)** يعمل كل 3 دقائق من المحطة المركزية.",
    hi: "🚇 **सबसे तेज़ परिवहन**:\n**MetLife एक्सप्रेस सबवे लिंक (लाइन 6)** स्टेडियम सेंट्रल स्टेशन से हर 3 मिनट में चलती है।",
    ja: "🚇 **最速の交通手段**:\n**MetLifeエクスプレス地下鉄（6号線）**がスタジアム中央駅から3分間隔で運行中。"
  },
  emergency: {
    en: "🚨 **Emergency Protocols**:\n1. Remain calm and follow venue announcement speaker prompts.\n2. Nearest safe exit path: **Exit Corridor 3** behind Sec 112.\n3. Assembly Point: **Plaza Green A (North)**. Do NOT use elevators.",
    es: "🚨 **Protocolo de Emergencia**:\n1. Mantén la calma y sigue las instrucciones por altavoz.\n2. Salida más cercana: **Pasillo de Salida 3** detrás de la Sec 112.\n3. Punto de Encuentro: **Plaza Green A (Norte)**. NO uses ascensores.",
    fr: "🚨 **Protocole d'Urgence**:\n1. Restez calme et suivez les consignes vocales du stade.\n2. Sortie de secours la plus proche: **Couloir de Sortie 3** derrière Sec 112.\n3. Point de rassemblement: **Plaza Green A (Nord)**.",
    pt: "🚨 **Protocolo de Emergência**:\n1. Mantenha a calma e siga as instruções dos alto-falantes.\n2. Saída de emergência mais próxima: **Corredor de Saída 3** atrás da Sec 112.\n3. Ponto de Encontro: **Plaza Green A (Norte)**.",
    de: "🚨 **Notfallprotokoll**:\n1. Ruhe bewahren und den Lautsprecherdurchsagen folgen.\n2. Nächster Fluchtweg: **Ausgangskorridor 3** hinter Sektor 112.\n3. Sammelstelle: **Plaza Green A (Nord)**. KEINE Aufzüge benutzen.",
    ar: "🚨 **بروتوكول الطوارئ**:\n1. حافظ على هدوئك واتبع مكبرات الصوت.\n2. أقرب مخرج آمن: **ممر الخروج 3** خلف القسم 112.\n3. نقطة التجمع: **Plaza Green A (الشمال)**.",
    hi: "🚨 **आपातकालीन प्रोटोकॉल**:\n1. शांत रहें और लाउडस्पीकर निर्देशों का पालन करें।\n2. निकटतम सुरक्षित निकास: सेक 112 के पीछे **निकास गलियारा 3**।\n3. सभा स्थल: **प्लाज़ा ग्रीन A (उत्तर)**। लिफ्ट का उपयोग न करें।",
    ja: "🚨 **緊急時プロトコル**:\n1. 落ち着いて館内アナウンスに従ってください。\n2. 最寄りの避難経路: セクション112裏の**非常通路3**。\n3. 集合場所: **プラザグリーンA (North)**。エレベーターは使用禁止です。"
  },
  default: {
    en: "🤖 Thank you for your question. Based on live MetLife Stadium telemetry, Section 114 is accessible via Gate C. Restrooms are located behind Sec 112 & 116. Gate C currently has a 3 min queue wait.",
    es: "🤖 Gracias por tu pregunta. Según la telemetría del estadio, la Sección 114 es accesible por la Puerta C. Los baños están detrás de la Sec 112 y 116. La Puerta C tiene 3 min de espera.",
    fr: "🤖 Merci pour votre question. Selon la télémétrie du stade, la Section 114 est accessible par la Porte C. Les toilettes se trouvent derrière les Sec 112 & 116. Temps d'attente Porte C: 3 min.",
    pt: "🤖 Obrigado pela sua pergunta. Com base na telemetria do estádio, a Seção 114 é acessível pelo Portão C. Os banheiros ficam atrás das Sec 112 e 116. O Portão C tem 3 min de espera.",
    de: "🤖 Vielen Dank für Ihre Frage. Laut Live-Daten ist Sektor 114 über Tor C erreichbar. WCs befinden sich hinter Sektor 112 & 116. Tor C hat 3 Min. Wartezeit.",
    ar: "🤖 شكراً لسؤالك. بناءً على بيانات الاستاد المباشرة، يمكن الوصول إلى القسم 114 عبر البوابة C. تقع دورات المياه خلف القسمين 112 و 116. وقت انتظار البوابة C هو 3 دقائق.",
    hi: "🤖 आपके प्रश्न के लिए धन्यवाद। लाइव डेटा के अनुसार, सेक्शन 114 गेट C के माध्यम से सुलभ है। शौचालय सेक 112 और 116 के पीछे हैं।",
    ja: "🤖 ご質問ありがとうございます。ライヴデータによると、セクション114はゲートCから入場可能です。トイレはセクション112と116の裏にあります。"
  }
};

/**
 * Generate smart AI response using Gemini API with explicit language prompt
 * or falling back to the smart multilingual stadium knowledge engine.
 */
export async function generateAIResponse(
  userMessage: string,
  history: Message[],
  selectedLang: string = 'en'
): Promise<string> {
  const langInfo = getLanguageInfo(selectedLang);
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';

  if (apiKey && apiKey.startsWith('AIzaSy')) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

      const contents = history
        .filter(m => !m.id.includes('init'))
        .map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        }));

      contents.push({
        role: 'user',
        parts: [{ text: userMessage }]
      });

      const systemInstruction = `You are the FIFA 2026 AI Stadium Assistant for MetLife Stadium, East Rutherford.
CRITICAL MANDATE: You MUST write your ENTIRE response in ${langInfo.name} (${langInfo.code}).
Provide concise, helpful, friendly guidance for matchday fans.
Key stadium facts:
- Seat: Section 114, Row F, Seat 14. Access via Gate C (3m wait time).
- Gate B is congested (25m wait). Recommend Gate C or D.
- Restrooms: Behind Sec 112 (Male/Female/Accessible) and Sec 116 (Family/Baby changing).
- Food: NYC Halal, Stadium Pizza, El Capitan Tacos behind Sec 115. Free water station next to Pizza.
- EV Parking: Lot P3 (North), Rows C & D.
- Transit: MetLife Express Subway Link (Line 6) runs every 3 mins.
- Emergency: Exit Corridor 3 behind Sec 112. Assembly Point Plaza Green A.
Keep responses friendly, helpful, under 140 words, and formatted using Markdown.`;

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents,
          systemInstruction: { parts: [{ text: systemInstruction }] },
          generationConfig: { temperature: 0.7, maxOutputTokens: 450 }
        })
      });

      if (response.ok) {
        const data = await response.json();
        const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (responseText) return responseText;
      }
    } catch (e) {
      console.warn("Gemini API call warning, falling back to smart multilingual engine:", e);
    }
  }

  // Fallback to Smart Multilingual Knowledge Engine
  return matchMultilingualFallback(userMessage, selectedLang);
}

/**
 * Match query against multilingual knowledge categories
 */
export function matchMultilingualFallback(query: string, langCode: string): string {
  const lower = query.toLowerCase().trim();
  const lang = MULTILINGUAL_KNOWLEDGE.seat[langCode] ? langCode : 'en';

  if (lower.includes('seat') || lower.includes('asiento') || lower.includes('siège') || lower.includes('sitz') || lower.includes('مقعد') || lower.includes('सीट') || lower.includes('座席') || lower.includes('114')) {
    return MULTILINGUAL_KNOWLEDGE.seat[lang];
  }
  if (lower.includes('gate') || lower.includes('puerta') || lower.includes('porte') || lower.includes('portão') || lower.includes('tor') || lower.includes('بوابة') || lower.includes('गेट') || lower.includes('ゲート') || lower.includes('entry')) {
    return MULTILINGUAL_KNOWLEDGE.gate[lang];
  }
  if (lower.includes('food') || lower.includes('eat') || lower.includes('comida') || lower.includes('nourriture') || lower.includes('essen') || lower.includes('طعام') || lower.includes('खाना') || lower.includes(' भोजन') || lower.includes('フード') || lower.includes('115') || lower.includes('taco') || lower.includes('pizza')) {
    return MULTILINGUAL_KNOWLEDGE.food[lang];
  }
  if (lower.includes('washroom') || lower.includes('restroom') || lower.includes('toilet') || lower.includes('baño') || lower.includes('toilettes') || lower.includes('wc') || lower.includes('حمام') || lower.includes('शौचालय') || lower.includes('トイレ')) {
    return MULTILINGUAL_KNOWLEDGE.washroom[lang];
  }
  if (lower.includes('crowd') || lower.includes('queue') || lower.includes('wait') || lower.includes('fila') || lower.includes('attente') || lower.includes('ازدحام') || lower.includes('भीड़') || lower.includes('混雑')) {
    return MULTILINGUAL_KNOWLEDGE.crowd[lang];
  }
  if (lower.includes('ev') || lower.includes('park') || lower.includes('charg') || lower.includes('estacionamiento') || lower.includes('parking') || lower.includes('موقف') || lower.includes('पार्किंग') || lower.includes('駐車場')) {
    return MULTILINGUAL_KNOWLEDGE.parking[lang];
  }
  if (lower.includes('transit') || lower.includes('subway') || lower.includes('train') || lower.includes('bus') || lower.includes('transporte') || lower.includes('مواصلات') || lower.includes('परिवहन') || lower.includes('交通')) {
    return MULTILINGUAL_KNOWLEDGE.transit[lang];
  }
  if (lower.includes('emergency') || lower.includes('help') || lower.includes('danger') || lower.includes('emergencia') || lower.includes('urgence') || lower.includes('notfall') || lower.includes('طوارئ') || lower.includes('आपात') || lower.includes('緊急')) {
    return MULTILINGUAL_KNOWLEDGE.emergency[lang];
  }

  return MULTILINGUAL_KNOWLEDGE.default[lang];
}

/**
 * Translate stadium announcement text into the target language
 */
export function translateStadiumAnnouncement(text: string, targetLangCode: string): string {
  const sampleTranslations: Record<string, string> = {
    en: `[Translated to English]: "Attention fans, Gate B is experiencing brief queue hold-ups. We advise Section 112-118 ticket holders to proceed towards Gate C for entry."`,
    es: `[Traducido al Español]: "Atención aficionados, la Puerta B presenta demoras breves en la fila. Recomendamos a los espectadores de las Secciones 112-118 dirigirse a la Puerta C."`,
    fr: `[Traduit en Français]: "Attention chers supporters, la Porte B connaît de légers ralentissements. Nous conseillons aux détenteurs de billets pour les sections 112-118 de se diriger vers la Porte C."`,
    pt: `[Traduzido para Português]: "Atenção torcedores, o Portão B apresenta breves retenções na fila. Aconselhamos os torcedores das Seções 112-118 a se dirigirem ao Portão C."`,
    de: `[Ins Deutsche übersetzt]: "Achtung Fans, an Tor B kommt es zu kurzen Verzögerungen. Wir empfehlen Ticketinhabern der Sektoren 112-118, zu Tor C zu gehen."`,
    ar: `[مترجم إلى العربية]: "تنبيه للجماهير، تشهد البوابة B تأخيرات قصيرة في الطابور. ننصح حاملي تذاكر الأقسام 112-118 بالتوجه نحو البوابة C."`,
    hi: `[हिंदी में अनुवादित]: "प्रशंसकों ध्यान दें, गेट B की कतार में थोड़ी देरी हो रही है। हम सेक्शन 112-118 टिकट धारकों को प्रवेश के लिए गेट C की ओर जाने की सलाह देते हैं।"`,
    ja: `[日本語訳]: "サポーターの皆様へ案内です。ゲートBの列で一時的な遅延が発生しています。セクション112-118のチケットをお持ちの方は、ゲートCへお進みください。"`
  };

  return sampleTranslations[targetLangCode] || sampleTranslations.en;
}
