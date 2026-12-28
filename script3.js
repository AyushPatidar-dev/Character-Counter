

let msg = document.getElementById("usermessage");
let counter = document.getElementById("charcount");
let errormsg = document.getElementById("message")

let maxChar = 100;

msg.addEventListener("input", () => {
  const text = msg.value;
  const count = text.length;
  counter.textContent = `${count}`;

  if (count >= maxChar) {
    msg.classList.remove("normal");
    msg.classList.remove("orange")
    msg.classList.add("error");

    counter.classList.remove("normal");
    counter.classList.remove("orange");
    counter.classList.add("error");

     errormsg.classList.remove("normal");
    errormsg.classList.remove("orange")
    errormsg.classList.add("error");

    errormsg.textContent = "Character limit reached!"
  
  } else if (count >= 50) {
    msg.classList.remove("normal");
    msg.classList.remove("error");
    msg.classList.add("orange");

    counter.classList.remove("normal");
    counter.classList.remove("error");
    counter.classList.add("orange");

     errormsg.classList.remove("normal");
    errormsg.classList.remove("error")
    errormsg.classList.add("orange");

    errormsg.textContent = "⚠️ You're approaching the character limit!"
  } else {
    msg.classList.remove("error");
    msg.classList.remove("orange")
    msg.classList.add("normal");

    counter.classList.remove("error");
    counter.classList.remove("orange")
    counter.classList.add("normal");

     errormsg.classList.remove("error");
    errormsg.classList.remove("orange")
    errormsg.classList.add("normal");
    errormsg.textContent = "";
  }

  
});


