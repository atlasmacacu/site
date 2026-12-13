// ===== CONFIGURAÇÃO DO "QUEM ESTÁ POLUINDO?" =====
window.QEP_CONFIG = {
  // Firebase da conta atlasmacacu@gmail.com (o mesmo dos outros jogos)
  firebase: {
    apiKey: "AIzaSyACOSS9vga1Nw6uEbksOYhZMm2_tFE6eNQ",
    authDomain: "atlasmacacu-d2fd3.firebaseapp.com",
    projectId: "atlasmacacu-d2fd3",
    storageBucket: "atlasmacacu-d2fd3.firebasestorage.app",
    messagingSenderId: "998354576277",
    appId: "1:998354576277:web:8cf3240035277cab888c9c",
    // Realtime Database (tempo real das salas). Se o banco for criado em outra região, copie aqui o endereço
    // que aparece no topo da aba "Data" do Realtime Database.
    databaseURL: "https://atlasmacacu-d2fd3-default-rtdb.firebaseio.com"
  },
  colecao: "ranking_qep",
  pdfAtlas: "https://drive.google.com/drive/folders/1NIJ4GwaJuhInFjxwfEyhYuZCTSGy4Cqh"
};
// o editor e a leitura do que foi publicado usam o mesmo Firebase
window.JOGO_CONFIG = { firebase: window.QEP_CONFIG.firebase };
