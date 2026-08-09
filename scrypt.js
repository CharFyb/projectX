// selector

const select = document.getElementById('select')
const selectModal = document.getElementById('seleсtModal')

select.addEventListener('click', () => {
    if (selectModal.style.display === 'none') {
        selectModal.style.display = 'block'
        select.classList.add('active')
    } else {
        selectModal.style.display = 'none'
        select.classList.remove('active')
    }
})

// selector

//firstModal
const userName = document.getElementById('userName')
const inputFirstModal = document.getElementById('inputFirstModal')
const btnFirstModal = document.getElementById('btnFirstModal')
const firstModal = document.getElementById('firstModal')
const closeFirstModal = document.getElementById('firstModalClose')
btnFirstModal.addEventListener('click', () => {
    userName.textContent = `Вітаємо , ${inputFirstModal.value}`
    if (inputFirstModal.value) {
        firstModal.style.display = 'none'
    }

})
closeFirstModal.addEventListener('click', () => {

    if (!inputFirstModal.value) {
        userName.textContent = 'Вітаємо , гість'
    } else {
        userName.textContent = 'Вітаємо , гість'
    }
    firstModal.style.display = 'none'
})
// firstModal


//them
const them = document.getElementById('them')
const light = document.getElementById('light')
const sun = document.getElementById('sun')

let isDark = false

them.addEventListener('click', () => {
    isDark = !isDark

    if (isDark) {
        them.classList.add('active')
        light.style.transform = 'translateX(20px)'
        sun.src = './img/dark.svg'
    } else {
        them.classList.remove('active')
        light.style.transform = 'translateX(0)'
        sun.src = './img/buttonsun.svg'
    }
})
//them

//gameYear

const inputYear = document.getElementById('inputYear')
const btnYear = document.getElementById('btnYear')
const yearResult = document.getElementById('yearResult')

btnYear.addEventListener('click', (event) => {
    event.preventDefault()

    const year = Number(inputYear.value)
    yearResult.style.display = 'block'


    if (!inputYear.value.trim()) {
        yearResult.textContent = 'Ви не ввели рік народження!'
        yearResult.style.color = '#990000'
        return
    }

    if ((year % 4 === 0)) {
        yearResult.textContent = 'Ви народилися у високосний рік!'
        yearResult.style.color = '#039900'
    } else {
        yearResult.textContent = 'Ви народилися не у високосний рік!'
        yearResult.style.color = '#990000'
    }
})

//gameYear

//gameNumbers

const inputNum = document.getElementById('nmbrsInput')
const btnNum = document.getElementById('btnNmbrs')
const resultNum = document.getElementById('nmbrsResult')

btnNum.addEventListener('click', (event) => {
    event.preventDefault()

    if (!inputNum.value.trim()) {
        resultNum.textContent = 'Введіть число!'
        resultNum.style.color = '#990000'
        return
    }

    const number = Number(inputNum.value)

    if (number > 10) {
        resultNum.style.display = 'block'
        resultNum.textContent = 'Введіть число до 10 включно!'
        resultNum.style.color = '#990000'
        return
    }

    const randomNumber = Math.floor(Math.random() * 10) + 1

    if (number === randomNumber) {
        resultNum.style.display = 'block'
        resultNum.textContent = `Вітаю, ви вгадали число , ${randomNumber}!`
        resultNum.style.color = '#039900'
    } else {
        resultNum.style.display = 'block'
        resultNum.textContent = `Ви програли, комп’ютер загадав число ${randomNumber}`
        resultNum.style.color = '#990000'
    }
})

//gameNumbers

//cuefa

const stone = document.getElementById('stone')
const scisses = document.getElementById('scisses')
const paper = document.getElementById('paper')
const cuefaResult = document.getElementById('cuefaResult')
const options = ['камінь', 'ножиці', 'папір']
const enter = document.getElementById('cuefaEnter')
const scorePc = document.getElementById('scorePc')
const scoreYou = document.getElementById('scoreYou')
let scorePcNum = 0
let scoreYouNum = 0
let winer = ''

function pcChoice() {
    const randonIndex = Math.floor(Math.random() * options.length)
    return options[randonIndex]
}

stone.addEventListener('click', () => {
    const pc = pcChoice()
    const you = 'камінь'
    cuefaResult.style.opacity = '0'

    if (you === pc) {
        cuefaResult.textContent = `Нічия! Комп’ютер обрав ${pc}`
        cuefaResult.style.color = '#000000'
        winer = "draw"
    } else if (you === 'камінь' && pc === 'ножиці') {
        cuefaResult.textContent = `Ви виграли! Комп’ютер обрав ${pc}`
        cuefaResult.style.color = '#039900'
        winer = 'you'

    } else {
        cuefaResult.textContent = `Ви програли! Комп’ютер обрав ${pc}`
        cuefaResult.style.color = '#990000'
        winer = 'pc'
    }
})

scisses.addEventListener('click', () => {
    const pc = pcChoice()
    const you = 'ножиці'
    cuefaResult.style.opacity = '0'

    if (you === pc) {
        cuefaResult.textContent = `Нічия! Комп’ютер обрав ${pc}`
        cuefaResult.style.color = '#000000'
        winer = "draw"
    } else if (you === 'ножиці' && pc === 'папір') {
        cuefaResult.textContent = `Ви виграли! Комп’ютер обрав ${pc}`
        cuefaResult.style.color = '#039900'
        winer = 'you'

    } else {
        cuefaResult.textContent = `Ви програли! Комп’ютер обрав ${pc}`
        cuefaResult.style.color = '#990000'
        winer = 'pc'

    }
})

paper.addEventListener('click', () => {
    const pc = pcChoice()
    const you = 'папір'
    cuefaResult.style.opacity = '0'

    if (you === pc) {
        cuefaResult.textContent = `Нічия! Комп’ютер обрав ${pc}`
        cuefaResult.style.color = '#000000  '
        winer = "draw"
    } else if (you === 'папір' && pc === 'камінь') {
        cuefaResult.textContent = `Ви виграли! Комп’ютер обрав ${pc}`
        cuefaResult.style.color = '#039900'
        winer = 'you'

    } else {
        cuefaResult.textContent = `Ви програли! Комп’ютер обрав ${pc}`
        cuefaResult.style.color = '#990000'
        winer = 'pc'

    }
})

enter.addEventListener('click', () => {
    cuefaResult.style.opacity = '1'
    if (winer === 'you') {
        addToYou()
        scoreYou.textContent = `Ви - ${scoreYouNum}`
    }
    if (winer === 'pc') {
        addToPc()
        scorePc.textContent = `Комп’ютер - ${scorePcNum}`
    }
    if (winer === 'draw') {
        addToPc()
        addToYou()
        scoreYou.textContent = `Ви - ${scoreYouNum}`
        scorePc.textContent = `Комп’ютер - ${scorePcNum}`
    }
})
function addToYou() {
    scoreYouNum++
    return scoreYouNum
}
function addToPc() {
    scorePcNum++
    return scorePcNum
}

//cuefa


//calcul

const firstCalculNum = document.getElementById('firstCalculNum')
const secondCalculNum = document.getElementById('secondCalculNum')
const actAdd = document.getElementById('calculAdd')
const actMinus = document.getElementById('calculMinus')
const actMulty = document.getElementById('calculMulty')
const actDivide = document.getElementById('calculDivide')
const smooth = document.getElementById('calculSmooth')
const calculResult = document.getElementById('calculResult')
let currentAction = ''

actAdd.addEventListener('click', () => {
    currentAction = '+'
});

actMinus.addEventListener('click', () => {
    currentAction = '-'
});

actMulty.addEventListener('click', () => {
    currentAction = '*'
});

actDivide.addEventListener('click', () => {
    currentAction = '/'
});

smooth.addEventListener('click', (event) => {
    event.preventDefault()

    const firstNum = Number(firstCalculNum.value)
    const secondNum = Number(secondCalculNum.value)

    let actionEnd = 0


    if (currentAction === '+') {
        actionEnd = firstNum + secondNum
    } else if (currentAction === '-') {
        actionEnd = firstNum - secondNum
    } else if (currentAction === '*') {
        actionEnd = firstNum * secondNum
    } else if (currentAction === '/') {
        if (secondNum === 0) {
            actionEnd = "На 0 не можна"
            calculResult.style.padding = '10px 10px'
        } else {
            actionEnd = firstNum / secondNum
        }
    } else {
        actionEnd = "Оберіть дію"
        calculResult.style.padding = '10px 15px'

    }

    calculResult.textContent = actionEnd
});

//calcul

//time

const timeInput = document.getElementById('timeInput')
const btnTime = document.getElementById('btnTime')
const resultTime = document.getElementById('resultTime')

btnTime.addEventListener('click', (event) => {
    event.preventDefault()
    const minutes = Number(timeInput.value)
    const days = Math.floor(minutes / 1440)
    const reminingMinutes = minutes % 1440
    const hours = Math.floor(reminingMinutes / 60)
    const mins = reminingMinutes % 60
    resultTime.textContent = `${days} дн. ${hours}год. ${mins}хв.`
})

//time

//dino
const gameBox = document.getElementById("gameZone")
const person = document.getElementById("pers")
const enemy = document.getElementById("enemy")
const ground = document.getElementById("gress")

let personY = 15
let velocityY = 0
let enemyX = gameBox.clientWidth
let groundPosition = 0

const gravity = 0.8
const jumpPower = 14
const enemySpeed = 5

let isJumping = false
let isGameOver = false
let isGameStarted = false

document.addEventListener("keydown", (event) => {
    if (event.code !== "Space") return

    event.preventDefault()

    if (!isGameStarted) {
        startGame()
    } else if (isGameOver) {
        restartGame()
    } else {
        jump()
    }
})

function startGame() {
    isGameStarted = true
    requestAnimationFrame(gameLoop)
}

function jump() {
    if (isJumping) return

    isJumping = true
    velocityY = jumpPower
}

function updatePerson() {
    if (!isJumping) return

    personY += velocityY
    velocityY -= gravity

    if (personY <= 15) {
        personY = 15
        velocityY = 0
        isJumping = false
    }

    person.style.bottom = `${personY}px`
}

function updateEnemy() {
    enemyX -= enemySpeed

    if (enemyX < -enemy.offsetWidth) {
        enemyX = gameBox.clientWidth
    }

    enemy.style.left = `${enemyX}px`
}

function updateGround() {
    groundPosition -= enemySpeed
    ground.style.backgroundPositionX = `${groundPosition}px`
}

function checkCollision() {
    const personRect = person.getBoundingClientRect()
    const enemyRect = enemy.getBoundingClientRect()

    const collision =
        personRect.right - 10 > enemyRect.left + 10 &&
        personRect.left + 10 < enemyRect.right - 20 &&
        personRect.bottom - 5 > enemyRect.top + 15 &&
        personRect.top + 8 < enemyRect.bottom - 5

    if (collision) {
        isGameOver = true
    }
}

function gameLoop() {
    if (isGameOver) return

    updatePerson()
    updateEnemy()
    updateGround()
    checkCollision()

    requestAnimationFrame(gameLoop)
}

function restartGame() {
    isGameOver = false
    isJumping = false

    personY = 15
    velocityY = 0
    person.style.bottom = "15px"

    enemyX = gameBox.clientWidth
    enemy.style.left = `${enemyX}px`

    groundPosition = 0
    ground.style.backgroundPositionX = "0px"

    requestAnimationFrame(gameLoop)
}

//dino

//football
const pool = document.getElementById('pool')
const ball = document.getElementById('ball')

pool.addEventListener('click', (event) => {
    const rect = pool.getBoundingClientRect()

    const halfWidth = ball.offsetWidth / 2
    const halfHeight = ball.offsetHeight / 2

    let x = event.clientX - rect.left
    let y = event.clientY - rect.top

    x = Math.max(halfWidth, Math.min(x, rect.width - halfWidth))
    y = Math.max(halfHeight, Math.min(y, rect.height - halfHeight))

    ball.style.left = `${x}px`
    ball.style.top = `${y}px`
})