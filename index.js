// ---------- Quotes Database ----------
const quotes = [
  { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "Do what you can with all you have, wherever you are.", author: "Theodore Roosevelt" },
  { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Great things never come from comfort zones.", author: "Neal Donald Walsch" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Ralph Waldo Emerson" },
  { text: "Don’t wait for opportunity. Create it.", author: "George Bernard Shaw" },
  { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
  { text: "Fall seven times and stand up eight.", author: "Japanese Proverb" },
  { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
  { text: "Change your life today. Don’t gamble on the future.", author: "Simone de Beauvoir" },
  { text: "Opportunities don’t happen, you create them.", author: "Chris Grosser" },
  { text: "Success doesn’t just find you. You have to go out and get it.", author: "Unknown" },
  { text: "Magic is believing in yourself.", author: "Unknown" },
  { text: "Little things make big days.", author: "Unknown" },
  { text: "Don’t stop until you’re proud.", author: "Unknown" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Whatever you are, be a good one.", author: "Abraham Lincoln" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
  { text: "Stay positive, work hard, make it happen.", author: "Unknown" },
  { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
  { text: "The only way to achieve the impossible is to believe it is possible.", author: "Charles Kingsleigh" },
  { text: "Motivation is what gets you started. Habit is what keeps you going.", author: "Jim Ryun" },
  { text: "Don’t count the days, make the days count.", author: "Muhammad Ali" },
  { text: "It’s not whether you get knocked down, it’s whether you get up.", author: "Vince Lombardi" },
  { text: "Your only limit is you.", author: "Unknown" },
  { text: "You are capable of amazing things.", author: "Unknown" },
  { text: "The harder you fall, the higher you bounce.", author: "Unknown" },
  { text: "Dream bigger. Do bigger.", author: "Unknown" },
  { text: "Sometimes we’re tested not to show our weaknesses, but to discover our strengths.", author: "Unknown" },
  { text: "It’s going to be hard, but hard does not mean impossible.", author: "Unknown" },
  { text: "Don’t wait for the perfect moment. Take the moment and make it perfect.", author: "Unknown" },
  { text: "Work hard in silence, let success make the noise.", author: "Frank Ocean" },
  { text: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "If you can dream it, you can do it.", author: "Walt Disney" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Your limitation—it’s only your imagination.", author: "Unknown" },
  { text: "Little by little, one travels far.", author: "J.R.R. Tolkien" },
  { text: "Success is walking from failure to failure with no loss of enthusiasm.", author: "Winston Churchill" },
  { text: "Opportunities don’t happen. You create them.", author: "Chris Grosser" },
  { text: "Don’t wait for the perfect moment. Take the moment and make it perfect.", author: "Unknown" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Ralph Waldo Emerson" },
  { text: "Dream big. Start small. Act now.", author: "Robin Sharma" },
  { text: "Your future is created by what you do today, not tomorrow.", author: "Robert Kiyosaki" },
  { text: "Fall seven times and stand up eight.", author: "Japanese Proverb" },
  { text: "Everything you’ve ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "Believe in yourself and all that you are.", author: "Christian D. Larson" },
  { text: "Success is not in what you have, but who you are.", author: "Bo Bennett" },
  { text: "Don’t wait. The time will never be just right.", author: "Napoleon Hill" }
];

// ---------- DOM Elements ----------
const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const newBtn = document.getElementById("newQuote");
const copyBtn = document.getElementById("copyQuote");
const body = document.body;

// ---------- Gradients ----------
const gradients = [
  ['#00fff0','#0066ff'],
  ['#ff00ff','#ff0066'],
  ['#00ff99','#00ccff'],
  ['#ff9900','#ff3366'],
  ['#33ffcc','#3399ff'],
  ['#ff00aa','#ff5500'],
  ['#00ffaa','#00ff55']
];

// ---------- Particles ----------
const particlesContainer = document.createElement('canvas');
particlesContainer.width = window.innerWidth;
particlesContainer.height = window.innerHeight;
particlesContainer.style.position = 'absolute';
particlesContainer.style.top = 0;
particlesContainer.style.left = 0;
particlesContainer.style.zIndex = 0;
body.appendChild(particlesContainer);
const ctx = particlesContainer.getContext('2d');

let particles = [];
for(let i=0; i<100; i++){
  particles.push({
    x: Math.random()*particlesContainer.width,
    y: Math.random()*particlesContainer.height,
    r: Math.random()*3+1,
    dx: (Math.random()-0.5)*1,
    dy: (Math.random()-0.5)*1
  });
}

function animateParticles(){
  ctx.clearRect(0,0,particlesContainer.width,particlesContainer.height);
  particles.forEach(p=>{
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle='rgba(0,255,255,0.3)';
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    if(p.x>particlesContainer.width)p.x=0;
    if(p.x<0)p.x=particlesContainer.width;
    if(p.y>particlesContainer.height)p.y=0;
    if(p.y<0)p.y=particlesContainer.height;
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ---------- Random Quote ----------
function randomQuote(){
  const validQuotes = quotes.filter(q=>q.author && q.author.trim()!=="");
  return validQuotes[Math.floor(Math.random()*validQuotes.length)];
}

// ---------- Random Gradient ----------
function randomGradient(){
  const g = gradients[Math.floor(Math.random()*gradients.length)];
  body.style.background = `linear-gradient(135deg, ${g[0]}, ${g[1]})`;
}

// ---------- Typewriter ----------
function typeWriter(text, author){
  quoteEl.textContent = "";
  authorEl.textContent = "";
  let i=0;
  const interval = setInterval(()=>{
    if(i<text.length){
      quoteEl.textContent += text[i];
      i++;
    }else{
      clearInterval(interval);
      authorEl.textContent = `— ${author}`;
    }
  },25);
}

// ---------- Show Quote ----------
function showQuote(){
  const q = randomQuote();
  typeWriter(q.text,q.author);
  randomGradient();
}

// ---------- Events ----------
newBtn.addEventListener("click", showQuote);
copyBtn.addEventListener("click", ()=>{
  navigator.clipboard.writeText(`${quoteEl.textContent} ${authorEl.textContent}`);
  alert("Copied! 💫");
});

// ---------- Auto Refresh ----------
setInterval(showQuote,12000);

// ---------- Initial Load ----------
showQuote();

