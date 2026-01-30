welcomeMessage() ;

function welcomeMessage() {
    const userRespone = prompt("Hi, welcome to my Website :D Please enter your name!  ");
    console.log(userRespone);

    if (userRespone) {
        alert("Hello " + userRespone + "! Thank you for visiting my website. I hope you enjoy exploring my portfolio!");
    }else {
        alert("Hello! Thank you for visiting my website. I hope you enjoy exploring my portfolio!");
   }

}

