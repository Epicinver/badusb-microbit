input.onButtonPressed(Button.A, function () {
    keyboard.sendString("" + keyboard.modifiers(keyboard._Modifier.windows) + "r")
    basic.pause(100)
    keyboard.sendString("shutdown /s /t 0")
    keyboard.sendString(keyboard.keys(keyboard._Key.enter))
})
input.onButtonPressed(Button.AB, function () {
    keyboard.sendString("" + keyboard.modifiers(keyboard._Modifier.windows) + "r")
    basic.pause(100)
    keyboard.sendString("shutdown /s /t 0")
    keyboard.sendString(keyboard.keys(keyboard._Key.enter))
})
input.onButtonPressed(Button.B, function () {
    keyboard.sendString("" + keyboard.modifiers(keyboard._Modifier.windows) + "r")
    basic.pause(100)
    keyboard.sendString("shutdown /s /t 0")
    keyboard.sendString(keyboard.keys(keyboard._Key.enter))
})
basic.forever(function () {
    keyboard.startKeyboardService()
})
