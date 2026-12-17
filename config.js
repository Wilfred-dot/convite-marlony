/* =====================================================================
   CONFIGURAÇÃO DO CONVITE — edita só este ficheiro
   (hora, local, contactos, textos, programa)
   ===================================================================== */
window.CONFIG = {

  /* ---- DATA E HORA (hora de Moçambique, +02:00) ----
     Para mudar a hora da festa, altera só esta linha.
     A contagem, o programa, o calendário e os lembretes seguem esta hora. */
  dataFesta: "2026-12-19T16:00:00+02:00",
  prazoRsvp: "2026-12-18T23:59:00+02:00",   // prazo para confirmar presença

  /* ---- QUEM ---- */
  nome: "Marlony Mário Farelo Ferrão",
  nomeCurto: "Marlony",
  curso: "Licenciatura em Administração Pública",
  universidade: "Universidade Zambeze",
  faculdade: "",                            // vazio = não aparece
  tituloLinha1: "Convite de Graduação",
  tituloLinha2: "da Licenciatura de",
  anos: "",                                 // vazio = não aparece

  /* ---- LOCAL (por ordem: do mais geral ao destino) ---- */
  localRota: [
    { titulo: "Bairro Manganhe" },
    { titulo: "Ocas" },
    { titulo: "Escola Pérola de África" },
    { titulo: "Casa do Marlony" }
  ],
  /* ---- MAPA ----
     O botão abre a app de mapas do telemóvel. Quando tiveres a localização
     exacta, preenche lat e lng (ex.: -19.8436 e 34.8389) — no Google Maps,
     carrega e segura no local e copia os números. Para iPhone podes
     colar um link do Apple Maps em linkApple. */
  mapa: {
    nome: "Casa do Marlony",
    consulta: "Escola Pérola de África, Manganhe, Beira, Moçambique",
    linkApple: "",
    lat: null,
    lng: null
  },

  /* ---- CONTACTOS (só números, sem +258) ---- */
  whatsappRsvp: "258848207828",            // recebe as confirmações
  contactosDirecao: [                      // para chegar ao local (lado a lado)
    { nome: "Marlony", etiqueta: "Tmcel",    numero: "834058355" },
    { nome: "Marlony", etiqueta: "Vodacom",  numero: "848207828" }
  ],
  contactosDuvidas: [                      // para dúvidas
    { nome: "Marlony", etiqueta: "Tmcel",    numero: "834058355" },
    { nome: "Marlony", etiqueta: "Vodacom",  numero: "848207828" }
  ],

  /* ---- PRESENTE ---- */
  presente: {
    titular: "Marlony Mário Farelo Ferrão",
    contas: [
      { rotulo: "M-Pesa", numero: "848207828" },   // Vodacom (84)
      { rotulo: "mKesh",  numero: "834058355" }    // Tmcel (83)
    ]
  },

  /* ---- TEXTOS ----
     Mudam sozinhos conforme o convidado:
       {convidar}  -> "vos convidar" (com &)  |  "convidá-lo(a)" (um convidado)
       {Confirma}  -> "Confirmem"    (com &)  |  "Confirme"
       {tua}       -> "vossa"        (com &)  |  "sua"
       {voce}      -> "vocês"        (com &)  |  "você"                    */
  fraseCapa: "Servir com ética e compromisso.",
  abertura: "Após anos de dedicação, esforço e perseverança, concluí a minha licenciatura. Com gratidão a Deus e à minha família, tenho a honra de {convidar} para partilhar comigo a alegria desta conquista.",
  agradecimento: "Agradeço a Deus, à minha família, aos docentes e aos amigos que caminharam comigo até aqui.",
  presenteTexto: "Os presentes são bem-vindos e serão recebidos com muito carinho.",
  presenteFisicoTitulo: "Presente físico",
  presenteFisicoTexto: "Entregue em mão no dia da festa.",
  presenteDigitalTitulo: "Transferência móvel",
  presenteDigitalTexto: "Envie pelo M-Pesa ou pelo mKesh.",
  presenteDigitalBotao: "Ver números",
  rsvpTexto: "{Confirma} a {tua} presença até",
  fraseFinal: "A {tua} presença tornará este dia ainda mais especial.",
  despedida: "Com carinho, espero por {voce}",

  /* ---- ASSINATURA (uma linha por item) ---- */
  rodape: ["Marlony Mário Farelo Ferrão", "Licenciado em Administração Pública – 2026"],

  /* ---- PROGRAMA ----
     "minutos" = minutos depois da hora de início da festa (16h00).
     Os horários aparecem calculados a partir de dataFesta.            */
  programa: [
    { minutos: 0,   texto: "Recepção dos convidados" },   // 16h00
    { minutos: 30,  texto: "Jogos" },                     // 16h30
    { minutos: 80,  texto: "Oração e corte do bolo" },    // 17h20
    { minutos: 120, texto: "Jantar" },                    // 18h00
    { minutos: 180, texto: "Abertura de sala" }           // 19h00
  ],

  /* ---- IMAGENS E MÚSICA ---- */
  fotoFormal: "assets/foto-formal.webp",
  logo: "assets/logo-unizambeze.webp",
  galeria: ["assets/momento-1.webp", "assets/momento-2.webp"],
  musica: "assets/musica.mp3",
  volumeMusica: 0.5,

  /* ---- ESTILO ----
     true  = toques de Administração Pública (balança, colunas, §, Nº, frase a escrever)
     false = só o clássico de graduação                                  */
  toquesAP: true
};
