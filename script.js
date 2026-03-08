const text = `Norazalea Batrisyiaa, aku nak mintak maaff sumpah aku nak mintak maaf kat kauu sumpahh tuk harini
sumpahh aku nak mitakkkkk maaff azaleaa sema yang aku buat kat kauu leaa. yee memang betul aku memang sayangkan kau
sebabtu aku sanggup buat ape je tuk kau happy ngn akuu and aku nak mintak maaf ape yang terjadi dalamm karaoke tadii yeee
sumpahh sorryy gilee yerrr aku sorryy aku tauu kau tak selesaa and bende ni first timee aku and aku tk pernah buat noty noty ceni but u are the first person aku macam ni
soo takde makne aku nak noty ngn orang lainnn memang kau sorang je azaleaa sebab perasaann sayang aku ni tetap ade ngn kauu
hmmmm sorryy aku tau ape yang kauu rase ann ann sorryyy sorryy sbb nekan kauu pasni aku tkk nekan dahh tadi sebab aku excited skit sooo aku jadi centu
lagi unn tu first time aku leaa before this aku hanya tengokk and right noww aku dapat rasa bendee tu but aku takkan buat kat pp lainn sbb kau orang first aku dah buat cenii soo it's onlyy youu azaleaa. 
jangann sedih sedihh yeerr aku taknakk kau sedihh lagii auu aku ade ngnn kau alwayss yerr hmmm aku tau kau tak biase ngn laki lain
aku sumpahh rase bersalahh gilaa hmmm but if next timee kau nak repeat jumpa aku okey jerr aku alwayss okay asal dengan kauu azaleaa sebabb aku memang
dah sayang kauu gila gilaa sangat sanagatt soo please jangan tinggalkan akuu pleasee hmmmm i hopee you be hapyy sumpahh aku nak mintak mmaf lagi sekalii auu sumpahh hmm aku taknak tengok
kau sedihh auuu aku sayang kauu byee norazaleaa byee loveeyousoomuchh thank youu soo muchh for todayy. ❤️
`;

let i = 0;
let speed = 35;

/* typing animation */

function typeWriter(){

const typing = document.getElementById("typing");

if(!typing) return;

if(i < text.length){

typing.innerHTML += text.charAt(i);

i++;

setTimeout(typeWriter, speed);

}
else{

const btn = document.getElementById("memBtn");

if(btn){
btn.classList.add("show");
}

}

}

/* page load */

window.onload = function(){

typeWriter();

createHearts();

const music = document.getElementById("bgMusic");

/* restore saved music time */

const savedTime = localStorage.getItem("musicTime");

if(savedTime && music){
music.currentTime = savedTime;
}

/* allow play on user interaction */

document.body.addEventListener("click", () => {

if(music){
music.play();
}

});

};

/* go to memories page */

function goMemories(){

const music = document.getElementById("bgMusic");

/* save current music time */

if(music){
localStorage.setItem("musicTime", music.currentTime);
}

document.body.style.transition = "1s";
document.body.style.opacity = "0";

setTimeout(() => {

window.location.href = "memories.html";

}, 900);

}

/* floating hearts */

function createHearts(){

for(let i = 0; i < 40; i++){

let heart = document.createElement("div");

heart.classList.add("heart");

heart.innerHTML = "❤";

heart.style.left = Math.random() * 100 + "%";

heart.style.animationDuration = (5 + Math.random() * 5) + "s";

heart.style.fontSize = (15 + Math.random() * 25) + "px";

document.body.appendChild(heart);

}

}
