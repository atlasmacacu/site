// ===== CONFIGURAÇÃO DO JOGO DE PALAVRAS =====
window.JOGO_CONFIG = {
  nome: "Palavra do Atlas",          // nome do jogo (aparece no título)
  tentativas: 6,                     // tentativas por palavra
  inicio: "2026-12-01",              // dia da palavra nº 1 (as outras seguem a lista de js/palavras.js)
  pdfAtlas: "https://drive.google.com/drive/u/1/folders/1NIJ4GwaJuhInFjxwfEyhYuZCTSGy4Cqh",
  // Ranking online: mesmo projeto Firebase do "Onde fica?", coleção separada
  firebase: {
    apiKey: "AIzaSyDIlZtEI46LhqPNlBNM0dL07xjYkJdoiIo",
    authDomain: "macacu-3a46d.firebaseapp.com",
    projectId: "macacu-3a46d",
    storageBucket: "macacu-3a46d.firebasestorage.app",
    messagingSenderId: "749456548858",
    appId: "1:749456548858:web:199ed8fa3f50f9422afa43"
  },
  colecao: "ranking_palavras"
};
