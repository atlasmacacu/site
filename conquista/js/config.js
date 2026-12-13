// ===== CONFIGURAÇÃO DO "CONQUISTA DE MACACU" =====
window.CQ_CONFIG = {
  // Firebase da conta atlasmacacu@gmail.com (o mesmo dos outros jogos)
  firebase: {
    apiKey: "AIzaSyACOSS9vga1Nw6uEbksOYhZMm2_tFE6eNQ",
    authDomain: "atlasmacacu-d2fd3.firebaseapp.com",
    projectId: "atlasmacacu-d2fd3",
    storageBucket: "atlasmacacu-d2fd3.firebasestorage.app",
    messagingSenderId: "998354576277",
    appId: "1:998354576277:web:8cf3240035277cab888c9c",
    databaseURL: "https://atlasmacacu-d2fd3-default-rtdb.firebaseio.com"
  },
  colecao: "ranking_conquista",
  paginas: "../assets/atlas/paginas/"   // páginas do Atlas em imagem (p001.webp …)
};
window.JOGO_CONFIG = { firebase: window.CQ_CONFIG.firebase };
