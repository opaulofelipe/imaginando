// Lógica compartilhada pelos modos local e online.
const groups = [
  ['Tipo','O que é?','🧍 Pessoa|🐾 Animal|🌿 Natureza|🍎 Comida|📦 Objeto|🏠 Lugar|🚗 Veículo|🎬 Obra|💡 Ideia|👥 Grupo|🦸 Herói|🧙 Magia|📖 Livro|🎭 Arte|🔧 Ferramenta|👑 Realeza|🤖 Robô|👻 Fantasma'],
  ['Ação','O que faz?','🏃 Correr|✈️ Voar|🏊 Nadar|🍴 Comer|🗣️ Falar|🛠️ Construir|✂️ Cortar|🎵 Fazer som|😴 Dormir|⚔️ Lutar|🔎 Procurar|💃 Dançar|🧗 Subir|💥 Explodir|🎤 Cantar|✍️ Escrever|🤝 Ajudar|⏳ Esperar'],
  ['Traço','Como é?','🔺 Pontudo|⭕ Redondo|📏 Comprido|🐘 Grande|🐜 Pequeno|🪨 Duro|☁️ Macio|🔥 Quente|❄️ Frio|⚡ Rápido|🐢 Lento|💪 Forte|💧 Líquido|💀 Perigoso|🍯 Doce|🤫 Silencioso|🏺 Antigo|✨ Brilhante'],
  ['Cor','Qual é a cor?','🔴 Vermelho|🟠 Laranja|🟡 Amarelo|🟢 Verde|🔵 Azul|🟣 Roxo|🟤 Marrom|⚫ Preto|⚪ Branco|🌸 Rosa|🩶 Cinza|🥇 Dourado|🥈 Prateado|🌈 Colorido|💎 Transparente|🌑 Escuro|💡 Claro|🦓 Listrado'],
  ['Tema','Onde ou qual tema?','🏡 Casa|🏙️ Cidade|🌳 Floresta|🌊 Água|🌌 Espaço|🏫 Escola|💼 Trabalho|⚽ Esporte|🏰 História|❤️ Amor|😂 Humor|😢 Tristeza|😱 Medo|🧪 Ciência|🇧🇷 Brasil|💰 Dinheiro|🕰️ Tempo|🌍 Mundo']
].map(([label,title,raw],g)=>({label,title,items:raw.split('|').map((s,i)=>({id:g*18+i,emoji:s.slice(0,s.indexOf(' ')),label:s.slice(s.indexOf(' ')+1)}))}));
const icons=groups.flatMap(g=>g.items);
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^(o|a|os|as|the)\s+/,'').replace(/[^a-z0-9]/g,'');
const match=(w,guess)=>!!norm(guess)&&[w.palavra,...(w.aceita||[])].some(a=>norm(a)===norm(guess));
const randomId=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),x=>x.toString(16).padStart(2,'0')).join('');
const list=x=>Object.values(x||{});
const total=s=>s.names.length*s.cycles;
const ownerIndex=s=>s.round%s.names.length;
const turnIndex=s=>(ownerIndex(s)+1+list(s.history).length%(s.names.length-1))%s.names.length;
function draw(words,s,previous=''){
  const pool=words.filter(w=>s.cats.includes(w.cat)&&w.palavra!==previous);
  const unused=pool.filter(w=>!list(s.used).includes(w.palavra));
  const options=unused.length?unused:pool;
  return options[Math.floor(Math.random()*options.length)];
}
function start(names,ids,settings){
  return nextRound({names,ids,...settings,round:-1,scores:names.map(()=>0)});
}
function nextRound(s){
  const {names,ids,cycles,tries,cats,show,scores}=s;
  const round=s.round+1;
  return {names,ids,cycles,tries,cats,show,scores,round,used:list(s.used),key:randomId(),stage:'choose',giver:ids[round%names.length],rev:randomId()};
}
function publish(s,chosen,word){
  if(s.stage!=='choose'||!chosen.length||chosen.length>5||new Set(chosen).size!==chosen.length||chosen.some(i=>!icons[i]))throw Error('Escolha de 1 a 5 símbolos.');
  return {...s,clues:chosen,category:s.show?word.cat:'',stage:'guess',turn:s.ids[turnIndex(s)],rev:randomId()};
}
function evaluate(s,word,guess){
  const player=turnIndex(s),history=[...list(s.history),{player,guess}];
  const next={...s,history,rev:randomId()};
  delete next.pending;
  const hit=match(word,guess);
  if(!hit&&history.length<s.tries*(s.names.length-1)){
    next.turn=s.ids[turnIndex(next)];
    return next;
  }
  next.stage='result';
  next.answer=word.palavra;
  next.category=word.cat;
  next.used=[...list(s.used),word.palavra];
  next.winner=hit?player:-1;
  if(hit){
    next.scores=[...s.scores];
    next.scores[player]+=2;
    next.scores[ownerIndex(s)]++;
  }
  return next;
}
