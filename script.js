// respuestas base (usa las 15 preguntas que preparaste)
const responses = {
  "barba": "Lava tu barba con shampoo especial y usa aceite natural para mantenerla suave e hidratada. 🧴",
  "bigote": "Peina y recorta el bigote con tijeras pequeñas para mantener buena forma. ✂️",
  "recortar": "Recorta la barba cada 2 semanas para mantener definición. ⏱️",
  "corte": "Los cortes más populares: fade, pompadour y undercut. 💇‍♂️",
  "moda": "Los cortes más populares: fade, pompadour y undercut. 💇‍♂️",
  "caspa": "Usa shampoo anticaspa suave y aceite de árbol de té. 🌿",
  "productos": "Usa pomadas sin alcohol o ceras naturales para no resecar el cabello. 🧴",
  "aceite": "Aceite de argán o jojoba son excelentes para barba y cabello. 🌰",
  "abundante": "Mejora la alimentación y masajea la zona para estimular crecimiento. 🥦",
  "redonda": "Una barba corta con patillas marcadas alarga el rostro visualmente. 👌",
  "acondicionador": "Sí, ayuda a mantener la barba suave y manejable. 💆‍♂️",
  "seco": "Usa mascarillas hidratantes y evita calor excesivo. 💧",
  "rizado": "Un fade con la parte superior natural se ve moderno y fácil de mantener. ✨",
  "granitos": "Lava bien la zona y evita tocar la barba con manos sucias. 🚫",
  "alimentos": "Consume pescado, huevo, espinaca y nueces para apoyar el crecimiento. 🥚",
  "look": "Cuida la barba, mantén un buen corte y viste con confianza. 😎"
};

const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

function appendMessage(text, className){
  const d = document.createElement('div');
  d.className = className;
  d.textContent = text;
  chatBox.appendChild(d);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// evento click y Enter
sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') handleSend();
});

function handleSend(){
  const text = userInput.value.trim();
  if(!text) return;
  appendMessage("🧔 " + text, "user-message");
  userInput.value = "";

  // buscar palabra clave en el mensaje
  const lower = text.toLowerCase();
  let reply = "🤔 No entendí bien. Pregunta sobre cortes, barba o cuidado personal.";
  for(const key in responses){
    if(lower.includes(key)){
      reply = responses[key];
      break;
    }
  }

  // simular breve "pensar"
  setTimeout(()=> appendMessage(reply, "bot-message"), 450);
}
