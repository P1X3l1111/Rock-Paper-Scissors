let buttons = document.querySelector('.buttons')
let restart = document.querySelector('.btn1')
let buttonsAI = document.querySelector('#buttonsAI')

let containerRight = document.querySelector('#containerRight')
let containerLeft = document.querySelector('#containerLeft')

let scoreH = document.querySelector('#scoreH')
let scoreE = document.querySelector('#scoreE')
let scoreA = document.querySelector('#scoreA')

let topblock = document.querySelector('#topblock')
let count = 1

let s_H = 0
let s_E = 0
let s_A = 0

console.log(buttons)

let aichoises = ['rock', 'paper', 'scisors']

buttons.addEventListener('click', (e) => {
    let player = e.target.id
    let ai = aichoises[Math.floor(Math.random() * 3)]
    
    console.log('AI:',ai)

    console.log('HUMAN:',player)

    if(player === ai){
        console.log('Egalitate!')
        scoreE.textContent = Number(scoreE.textContent) +1
        containerLeft.style.backgroundColor='#FAF5E4'
        containerRight.style.backgroundColor='#FAF5E4'
        buttons.style.display='none'
        buttonsAI.style.display='none'
        s_H = scoreH.textContent
        scoreH.textContent='Tie'
        scoreH.style.color='#FFFF4E'
        scoreA.textContent='Tie'
        scoreA.style.color='#FFFF4E'
        setTimeout(() => {
            containerLeft.style.backgroundColor='#FAF5E4'
            containerRight.style.backgroundColor='#FAF5E4'
            buttons.style.display='flex'
            buttonsAI.style.display='flex'
            scoreH.textContent=s_H
            scoreH.style.color='#2E2E2E'
            scoreA.textContent=s_A
            scoreA.style.color='#2E2E2E'
        }, 2000);
        
    }
    else if(player==='rock' && ai==='scisors' || player==='paper' && ai==='rock' || player==='scisors' && ai==='paper'){
        console.log('Player won!')
        scoreH.textContent = Number(scoreH.textContent) +1
        containerLeft.style.backgroundColor='#429942'
        containerRight.style.backgroundColor='#F58181'
        buttons.style.display='none'
        buttonsAI.style.display='none'
        s_H = scoreH.textContent
        scoreH.textContent='win'
        scoreH.style.color='#3ACC81'
        scoreA.textContent='lose'
        scoreA.style.color='#E84548'
        setTimeout(() => {
            containerLeft.style.backgroundColor='#FAF5E4'
            containerRight.style.backgroundColor='#FAF5E4'
            buttons.style.display='flex'
            buttonsAI.style.display='block'
            scoreH.textContent=s_H
            scoreH.style.color='#2E2E2E'
            scoreA.textContent=s_A
            scoreA.style.color='#2E2E2E'
        }, 2000);
    }
    else if(player==='rock' && ai==='paper' || player==='paper' && ai===' scisors' || player==='scisors' && ai==='rock'){
        console.log('AI won!')
        scoreA.textContent = Number(scoreA.textContent) +1
        s_A=scoreA.textContent
        
        containerLeft.style.backgroundColor='#F58181'
        containerRight.style.backgroundColor='#429942'
        buttons.style.display='none'
        buttonsAI.style.display='none'
        s_H = scoreH.textContent
        scoreH.textContent='lose'
        scoreH.style.color='#E84548'
        scoreA.textContent='win'
        scoreA.style.color='#3ACC81'
        setTimeout(() => {
            containerLeft.style.backgroundColor='#FAF5E4'
            containerRight.style.backgroundColor='#FAF5E4'
            buttons.style.display='flex'
            buttonsAI.style.display='block'
            scoreH.textContent=s_H
            scoreH.style.color='#2E2E2E'
            scoreA.textContent=s_A
            scoreA.style.color='#2E2E2E'
        }, 2000);
    }
    if(player){
        let rockIcon = '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M80-80h800L640-400l-200-80-120-160H80v560Zm80-80v-64l80 26 361-120 119 158H160Zm80-122-80-27v-75l80 26 158-52 96 43-254 85Zm500-118 180-80v-160l-180-40-100 80v120l100 80Zm-500-42-80-27v-91h120l65 83-105 35Zm512-51-32-25v-44l40-32 80 18v44l-88 39ZM480-640l200-80v-200l-200-40-120 80v160l120 80Zm9-90-49-33v-74l57-38 103 21v80l-111 44Z"/></svg>'
        let paperIcon = '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M120-80v-800l60 60 60-60 60 60 60-60 60 60 60-60 60 60 60-60 60 60 60-60 60 60 60-60v800l-60-60-60 60-60-60-60 60-60-60-60 60-60-60-60 60-60-60-60 60-60-60-60 60Zm120-200h480v-80H240v80Zm0-160h480v-80H240v80Zm0-160h480v-80H240v80Zm-40 404h560v-568H200v568Zm0-568v568-568Z"/></svg>'
        let scisorsIcon = '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M760-120 480-400l-94 94q8 15 11 32t3 34q0 66-47 113T240-80q-66 0-113-47T80-240q0-66 47-113t113-47q17 0 34 3t32 11l94-94-94-94q-15 8-32 11t-34 3q-66 0-113-47T80-720q0-66 47-113t113-47q66 0 113 47t47 113q0 17-3 34t-11 32l494 494v40H760ZM600-520l-80-80 240-240h120v40L600-520ZM240-640q33 0 56.5-23.5T320-720q0-33-23.5-56.5T240-800q-33 0-56.5 23.5T160-720q0 33 23.5 56.5T240-640Zm240 180q8 0 14-6t6-14q0-8-6-14t-14-6q-8 0-14 6t-6 14q0 8 6 14t14 6ZM240-160q33 0 56.5-23.5T320-240q0-33-23.5-56.5T240-320q-33 0-56.5 23.5T160-240q0 33 23.5 56.5T240-160Z"/></svg>'
        let block = document.createElement('div')
        block.id = 'block'
        let pH = document.createElement('p')
        let pR = document.createElement('p')
        let pA = document.createElement('p')
        if(player === 'rock'){
            pH.innerHTML = rockIcon
        }
        else if(player === 'paper'){
            pH.innerHTML = paperIcon
        }
        else if(player === 'scisors'){
            pH.innerHTML = scisorsIcon
        }
        if(ai === 'rock'){
            pA.innerHTML = rockIcon
        }
        else if(ai === 'paper'){
            pA.innerHTML = paperIcon
        }
        else if(ai === 'scisors'){
            pA.innerHTML = scisorsIcon
        }
        pR.textContent = `Round ${count}`
        pR.id = 'round'
        count++
        block.appendChild(pH)
        block.appendChild(pR)
        block.appendChild(pA)
        topblock.appendChild(block)
    }
})
restart.addEventListener('click',() => {
    scoreH.textContent = 0
    scoreE.textContent = 0
    scoreA.textContent = 0
    topblock.textContent = ''
    count = 1
})

