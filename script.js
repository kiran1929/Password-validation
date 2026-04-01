document.querySelector("#password").addEventListener("focus", function (e) {
    let msg = document.querySelector("#msg");

    msg.innerHTML = "<p style='color: goldenrod;'>Password must contain at least 1 uppercase letter and 1 number</p>";
});

document.querySelector("#password").addEventListener("blur", function (e) {
    let msg = document.querySelector("#msg");
    let password = e.target.value;

    // Regex: at least one uppercase + at least one digit
    let regex = /^(?=.*[A-Z])(?=.*\d).+$/;

    if (password === "") {
        msg.innerHTML = "<p style='color: red;'>Password is required</p>";
    } 
    else if (!regex.test(password)) {
        msg.innerHTML = "<p style='color: red;'>Must contain 1 uppercase and 1 number</p>";
    } 
    else {
        msg.innerHTML = "<p style='color: green;'>Valid password</p>";
    }
});
