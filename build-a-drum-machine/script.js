
const drumMachine = document.getElementById("drum-machine");
const padBank = document.getElementById("pad-bank");
const display = document.getElementById("display");
const drumPad = document.querySelectorAll(".drum-pad");
const drumPadAudio = document.querySelectorAll(".drum-pad audio");

for (let i = 0; i < drumPad.length; i++) {
  drumPad[i].addEventListener("click", (e) => {
    display.textContent = drumPad[i].textContent;
    drumPadAudio[i].play()
  })
}

document.addEventListener("keydown", (k) => {
  const regex = /[QWEASDZXC]/i;
  let key = k.key.toUpperCase();
  if (regex.test(key)) {
    for (let i = 0; i < drumPad.length; i++) {
      if (drumPad[i].textContent.trim() === key) {
        display.textContent = drumPad[i].textContent;
        drumPadAudio[i].play()
      }
    }
  }
})

