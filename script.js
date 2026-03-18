function generatePassword() {
    const length = document.getElementById("length").value;
    const uppercase = document.getElementById("uppercase").checked;
    const lowercase = document.getElementById("lowercase").checked;
    const numbers = document.getElementById("numbers").checked;
    const symbols = document.getElementById("symbols").checked;

    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerChars = "abcdefghijklmnopqrstuvwxyz";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+[]{}";

    let allChars = "";

    if (uppercase) allChars += upperChars;
    if (lowercase) allChars += lowerChars;
    if (numbers) allChars += numberChars;
    if (symbols) allChars += symbolChars;
    if (allChars === ""){
        alert("Cochez une minimum une case");
        return;
    }

    let password = "";

    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
    }

    document.getElementById("password").value = password;
    updateStrength(password);
}

function copyPassword(){
    const password = document.getElementById("password");
    password.select();
    document.execCommand("copy");
}

function updateStrength(password){
    const strengthBar = document.getElementById("strength");

    let strength = 0;

    if (password.length >= 8) strength++;
    if(/[A-Z]/.test(password)) strength++;
    if(/[0-9]/.test(password)) strength++;
    if(/[^A-Za-z0-9]/.test(password)) strength++;

    //Reset de la barre
    strengthBar.className = "h-2 rounded";

    if (strength === 1){
        strengthBar.style.width = "25%";
        strengthBar.classList.add("bg-red-500");
    } else if (strength === 2){
        strengthBar.style.width = "50%";
        strengthBar.classList.add("bg-orange-500");
    } else if (strength === 3){
        strengthBar.style.width = "75%";
        strengthBar.classList.add("bg-yellow-500");
    } else if (strength === 4){
        strengthBar.style.width = "100%";
        strengthBar.classList.add("bg-green-500");
    } else {
        strengthBar.style.width = "0%";
    }
}