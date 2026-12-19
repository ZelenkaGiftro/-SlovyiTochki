let playerX = 2
let dropX = randint(0, 4)
let dropY = 0
let score = 0

input.onButtonPressed(Button.A, function () {
    if (playerX > 0) {
        playerX += -1
    }
})

input.onButtonPressed(Button.B, function () {
    if (playerX < 4) {
        playerX += 1 
    }
})

basic.forever(function () {
    basic.clearScreen()
    led.plot(dropX, dropY)
    led.plot(playerX, 4)
    basic.pause(350)
    dropY += 1

    if (dropY == 4) {
        if (dropX == playerX) {
            score += 1
        } else {
            basic.showIcon(IconNames.No)
            basic.showNumber(score)
            score = 0
            basic.pause(500)
        }
        dropX = randint(0, 4)
        dropY = 0
    }
})


