//*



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
btnFirstModal.addEventListener('click', (event) => {
    userName.textContent = `Вітаємо , ${inputFirstModal.value}`
    event.preventDefault()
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
        cuefaResult.style.color = 'var(--text)'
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
        cuefaResult.style.color = 'var(--text)'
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
        cuefaResult.style.color = 'var(--text)'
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
const gameOver = document.getElementById("gameOver")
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
        personRect.right - 10 > enemyRect.left + 15 &&
        personRect.left + 10 < enemyRect.right - 25 &&
        personRect.bottom - 5 > enemyRect.top + 15 &&
        personRect.top + 8 < enemyRect.bottom - 5

    if (collision) {
        isGameOver = true
        gameOver.style.opacity = '1'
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
    gameOver.style.opacity = '0'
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

//football

//bigernum

const first = document.getElementById('first')
const second = document.getElementById('second')
const third = document.getElementById('third')
const result = document.getElementById('result')

function findBiggest() {
    if (first.value && second.value && third.value) {

        const biggest = Math.max(
            Number(first.value),
            Number(second.value),
            Number(third.value)
        )

        result.textContent = `Найбільше число, яке ви ввели - ${biggest}`
    }
}

first.addEventListener('input', findBiggest)
second.addEventListener('input', findBiggest)
third.addEventListener('input', findBiggest)


//slider

const carusel = document.getElementById('carusel')
const btnLeft = document.getElementById('btnLeft')
const btnRight = document.getElementById('btnRight')
const dotsContainer = document.getElementById('sliderDots')

if (carusel && btnLeft && btnRight && dotsContainer) {
    const cards = carusel.querySelectorAll('.mainBox_workers--box--card')

    cards.forEach((card, index) => {
        const dot = document.createElement('button')

        dot.classList.add('dot')

        if (index === 0) {
            dot.classList.add('active')
        }

        dotsContainer.appendChild(dot)

        dot.addEventListener('click', () => {
            card.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            })
        })
    })

    const dots = dotsContainer.querySelectorAll('.dot')

    function updateDots() {
        const carouselCenter = carusel.scrollLeft + carusel.clientWidth / 2

        let activeIndex = 0
        let minDistance = Infinity

        cards.forEach((card, index) => {
            const cardCenter = card.offsetLeft + card.offsetWidth / 2
            const distance = Math.abs(carouselCenter - cardCenter)

            if (distance < minDistance) {
                minDistance = distance
                activeIndex = index
            }
        })

        dots.forEach(dot => dot.classList.remove('active'))

        if (dots[activeIndex]) {
            dots[activeIndex].classList.add('active')
        }
    }

    btnLeft.addEventListener('click', () => {
        carusel.scrollBy({
            left: -240,
            behavior: 'smooth'
        })
    })

    btnRight.addEventListener('click', () => {
        carusel.scrollBy({
            left: 240,
            behavior: 'smooth'
        })
    })

    carusel.addEventListener('scroll', updateDots)
}
//slider

//them
const them = document.getElementById('them')
const light = document.getElementById('light')
const sun = document.getElementById('sun')
const logo = document.getElementById('logo')
const stoneImg = document.getElementById('stoneImg')
const paperImg = document.getElementById('paperImg')
const scissesImg = document.getElementById('scissesImg')
const lineL = document.querySelectorAll('.line')
const search = document.querySelectorAll('.search')
const timeline = document.getElementById('timeline')
const main = document.querySelector('main')
const body = document.body
const openSelect = document.getElementById('openSelect')
const btnSlLeft = document.getElementById('btnSlLeft')
const btnSlRight = document.getElementById('btnSlRight')
const FootLogo = document.getElementById('footLogo')


let isDark = false

them.addEventListener('click', () => {
    isDark = !isDark

    document.body.classList.toggle('dark', isDark)

    if (isDark) {
        them.classList.add('active')

        light.style.transform = 'translateX(20px)'
        sun.src = './img/dark.svg'

        logo.src = './img/logoLight.svg'
        stoneImg.src = './img/blackstone.svg'
        paperImg.src = './img/paper Dark.svg'
        scissesImg.src = './img/scissors Dark.svg'
        FootLogo.src = './img/lightFootLogo.svg'
        openSelect.src = './img/lightSelect.svg'
        btnSlRight.src = './img/rightLight.svg'
        btnSlLeft.src = './img/lightLeft.svg'

        lineL.forEach((line) => {
            line.src = './img/lineLight.svg'
        })

        search.forEach((item) => {
            item.src = './img/searchDark.svg'
        })

        timeline.src = './img/whiteTimeLine.svg'

        body.style.backgroundColor = '#0B0F16'
        main.style.backgroundImage = 'url("./img/mainBgDark.svg")'
    } else {
        them.classList.remove('active')

        light.style.transform = 'translateX(0)'
        sun.src = './img/buttonsun.svg'

        logo.src = './img/logo.svg'
        stoneImg.src = './img/stone .svg'
        paperImg.src = './img/paper .svg'
        scissesImg.src = './img/scissors .svg'
        FootLogo.src = './img/footerLogo.svg'
        openSelect.src = './img/openSelect.svg'
        btnSlRight.src = "./img/right.svg"
        btnSlLeft.src = './img/left.svg'

        lineL.forEach((line) => {
            line.src = './img/line.svg'
        })

        search.forEach((item) => {
            item.src = './img/search.svg'
        })

        timeline.src = './img/timeline.svg'

        body.style.backgroundColor = '#EEEEEE'
        main.style.backgroundImage = 'url("./img/mainBg.svg")'
    }
})
//them



//elBosseDeFinale

const scientists = [
    {
        name: "Albert",
        surname: "Einstein",
        born: 1879,
        dead: 1955,
        id: 1
    },
    {
        name: "Isaac",
        surname: "Newton",
        born: 1643,
        dead: 1727,
        id: 2
    },
    {
        name: "Galileo",
        surname: "Galilei",
        born: 1564,
        dead: 1642,
        id: 3
    },
    {
        name: "Marie",
        surname: "Curie",
        born: 1867,
        dead: 1934,
        id: 4
    },
    {
        name: "Johannes",
        surname: "Kepler",
        born: 1571,
        dead: 1630,
        id: 5
    },
    {
        name: "Nicolaus",
        surname: "Copernicus",
        born: 1473,
        dead: 1543,
        id: 6
    },
    {
        name: "Max",
        surname: "Planck",
        born: 1858,
        dead: 1947,
        id: 7
    },
    {
        name: "Katherine",
        surname: "Blodgett",
        born: 1898,
        dead: 1979,
        id: 8
    },
    {
        name: "Ada",
        surname: "Lovelace",
        born: 1815,
        dead: 1852,
        id: 9
    },
    {
        name: "Sarah E.",
        surname: "Goode",
        born: 1855,
        dead: 1905,
        id: 10
    },
    {
        name: "Lise",
        surname: "Meitner",
        born: 1878,
        dead: 1968,
        id: 11
    },
    {
        name: "Hanna",
        surname: "Hammarström",
        born: 1829,
        dead: 1909,
        id: 12
    }
]

const century19 = document.getElementById("century19")
const einstein = document.getElementById("einstein")
const alphabet = document.getElementById("alphabet")
const letterC = document.getElementById("letterC")
const lifespan = document.getElementById("lifespan")
const letterA = document.getElementById("letterA")
const latest = document.getElementById("latest")
const lifeRange = document.getElementById("lifeRange")
const initials = document.getElementById("initials")

const cards = document.querySelectorAll(".mainBox_boss--box--card")

function renderScientists(array) {
    cards.forEach((card, index) => {
        const name = card.querySelector(".mainBox_boss--box--card--name")
        const date = card.querySelector(".mainBox_boss--box--card--date")

        if (array[index]) {
            name.textContent = `${array[index].name} ${array[index].surname}`
            date.textContent = `${array[index].born} - ${array[index].dead}`
            card.style.display = "block"
        } else {
            name.textContent = ""
            date.textContent = ""
            card.style.display = "none"
        }
    })
}

renderScientists(scientists)

century19.addEventListener("click", () => {
    const result = scientists.filter((i) => {
        return i.born >= 1801 && i.born <= 1900
    })

    renderScientists(result)
})

einstein.addEventListener("click", () => {
    const result = scientists.filter((i) => {
        return i.surname === "Einstein"
    })

    renderScientists(result)
})

alphabet.addEventListener("click", () => {
    const result = [...scientists].sort((a, b) => {
        return a.surname.localeCompare(b.surname)
    })

    renderScientists(result)
})

letterC.addEventListener("click", () => {
    const result = scientists.filter((i) => {
        return i.surname.startsWith("C")
    })

    renderScientists(result)
})

lifespan.addEventListener("click", () => {
    const result = [...scientists].sort((a, b) => {
        return (a.dead - a.born) - (b.dead - b.born)
    })

    renderScientists(result)
})

letterA.addEventListener("click", () => {
    const result = scientists.filter((i) => {
        return !i.name.startsWith("A")
    })

    renderScientists(result)
})

latest.addEventListener("click", () => {
    const result = [...scientists].sort((a, b) => {
        return b.born - a.born
    })

    renderScientists([result[0]])
})

lifeRange.addEventListener("click", () => {
    const result = [...scientists].sort((a, b) => {
        return (a.dead - a.born) - (b.dead - b.born)
    })

    renderScientists([
        result[result.length - 1],
        result[0]
    ])
})

initials.addEventListener("click", () => {
    const result = scientists.filter((i) => {
        return i.name[0] === i.surname[0]
    })

    renderScientists(result)
})

//elBosseDeFinale

const yearGame = document.getElementById('yearGame')
const numbers = document.getElementById('numbers')
const cuefa = document.getElementById('cuefa')
const calcul = document.getElementById('calcul')
const time = document.getElementById('time')
const dino = document.getElementById('dino')
const football = document.getElementById('football')
const biggernumber = document.getElementById('biggernumber')
const workers = document.getElementById('workers')
const boss = document.getElementById('boss')
const numericalBtn = document.getElementById('numericalBtn')
const gameBtn = document.getElementById('gameBtn')
const acquaintanceBtn = document.getElementById('acquaintanceBtn')


const games = [
    {
        id: 1,
        name: 'Високосний калькулятор',
        category: 'numerical',
        element: yearGame
    },
    {
        id: 2,
        name: 'Вгадай число',
        category: 'numerical',
        element: numbers
    },
    {
        id: 3,
        name: 'Камінь-Ножиці-Папір',
        category: 'game',
        element: cuefa
    },
    {
        id: 4,
        name: 'Калькулятор',
        category: 'numerical',
        element: calcul
    },
    {
        id: 5,
        name: 'Калькулятор часу',
        category: 'numerical',
        element: time
    },
    {
        id: 6,
        name: 'Google динозаврик',
        category: 'game',
        element: dino
    },
    {
        id: 7,
        name: 'Футбол',
        category: 'game',
        element: football
    },
    {
        id: 8,
        name: 'Найбільше число',
        category: 'numerical',
        element: biggernumber
    },
    {
        id: 9,
        name: 'Наша команда',
        category: 'acquaintance',
        element: workers
    },
    {
        id: 10,
        name: 'Вчений',
        category: 'acquaintance',
        element: boss
    }
]


function filterGames(category) {
    games.forEach((game) => {
        if (game.category !== category) {
            game.element.style.display = 'none'
        } else {
            game.element.style.removeProperty('display')
        }
    })
}


numericalBtn.addEventListener('click', () => {
    filterGames('numerical')
})

gameBtn.addEventListener('click', () => {
    filterGames('game')
})

acquaintanceBtn.addEventListener('click', () => {
    filterGames('acquaintance')
})





















//footer input

const footInp = document.getElementById('footInp')
const footBtn = document.getElementById('footBtn')
const tyouModal = document.querySelector('.tyouModal')
const tyouClose = document.getElementById('tyouClose')
const tyouOverlay = document.querySelector('.tyouOverlay')

footBtn.addEventListener('click', (event) => {
    event.preventDefault()

    if (footInp.value) {
        if (footInp.value.endsWith('@gmail.com')) {
            tyouModal.classList.add('active')
            tyouOverlay.classList.add('active')
            footInp.value = ''
        } else {
            alert('E-mail набран не вірно')
        }
    } else {
        alert('Спочатку введіть ваш E-mail')
    }
})

tyouClose.addEventListener('click', () => {
    tyouModal.classList.remove('active')
    tyouOverlay.classList.remove('active')
})









