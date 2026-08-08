let home=0,guest=0,hf=0,gf=0,ht=7,gt=7,q=1;
const hs=document.getElementById('homeScore');
const gs=document.getElementById('guestScore');

function update(){
    hs.textContent=home;
    gs.textContent=guest;
    hs.classList.remove('leading');
    gs.classList.remove('leading');
    if(home>guest)hs.classList.add('leading');
    else if(guest>home)gs.classList.add('leading');
}

function addHome(x){
    home += x;
    update();
}

function addGuest(x){
    guest += x;
    update();
}

function foul(t){
    if(t==='home'){
        hf++;
        document.getElementById('hf').textContent=hf;
    } else{
        gf++;
        document.getElementById('gf').textContent=gf;
    }
}

function timeoutTeam(t){
    if(t==='home'&&ht>0){
        ht--;
        document.getElementById('ht').textContent=ht;
    }
    if(t==='guest'&&gt>0){
        gt--;
        document.getElementById('gt').textContent=gt;
    }
}

function newGame(){
    home=guest=hf=gf=0; ht=gt=7; q=1;
    document.getElementById('hf').textContent=0;
    document.getElementById('gf').textContent=0;
    document.getElementById('ht').textContent=7;
    document.getElementById('gt').textContent=7;
    document.getElementById('quarter').textContent='Quarter: 1';
    resetTimer();
    update(); 
}

function nextQuarter(){
    if(q<4)q++;
    document.getElementById('quarter').textContent='Quarter: +q';
}

let total=600,intv=null;
function renderTimer(){
    let m=Math.floor(total/60), s=total%60;
    document.getElementById('timer').textContent=m+":"+(s<10?"0"+s:s);
}

function startTimer(){
    if(intv)return;
    intv=setInterval(()=>{
        if(total>0){
            total--;
            renderTimer();
        } else{
            clearInterval(intv);
            intv=null;
            alert("Game Over!");
        }
    }, 1000);
}

function pauseTimer(){
    clearInterval(intv);
    intv=null;
}

function resetTimer(){
    pauseTimer();
    total=600;
    renderTimer();
}

function toggleTheme(){
    document.body.classList.toggle('light');
}
renderTimer();
update();
