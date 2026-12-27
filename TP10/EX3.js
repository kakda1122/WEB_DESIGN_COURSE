// function checkPassword(){
//     let password = $(".password").val();
//     if(checkPassword.length>=8){
//         $(".result").text("Strong password");
//     }else{
//         $(".result").text("Weak password");
//     }
    
//     }
function checkPassword() {
    const password = $('.password').val();
    const resultDiv = $('.result');
    
    // Password criteria
    const minLength = 8;
    const hasNumber = /[0-9]/.test(password);
    const hasSymbol = /[!@#$%^&*]/.test(password);
    
    let strengthMessage = '';
    let isStrong = true;

    if (password.length < minLength) {
        strengthMessage += `At least ${minLength} characters<br>`;
        isStrong = false;
    }
    if (!hasNumber) {
        strengthMessage += `At least 1 number (0-9)<br>`;
        isStrong = false;
    }
    if (!hasSymbol) {
        strengthMessage += `At least 1 symbol (e.g. ! @ # $ % ^ & *)<br>`;
        isStrong = false;
    }

    if (isStrong) {
        strengthMessage = "✔️ Strong Password";
        resultDiv.removeClass('weak').addClass('strong');
    } else {
        strengthMessage = `❌ Not Strong Yet<br>${strengthMessage}`;
        resultDiv.removeClass('strong').addClass('weak');
    }

    resultDiv.html(strengthMessage);
}