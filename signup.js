function signup() {

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirm").value;
    var message = document.getElementById("message");

    /* Empty field validation */
    if (name == "" || email == "" || password == "" || confirmPassword == "") {
        message.innerHTML = "All fields are required";
        message.style.color = "red";
        return;
    }

    /* Simple email validation */
    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        message.innerHTML = "Please enter a valid email";
        message.style.color = "red";
        return;
    }

    /* Password match check */
    if (password != confirmPassword) {
        message.innerHTML = "Passwords do not match";
        message.style.color = "red";
        return;
    }

    /* Store data in localStorage */
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    /* Success message */
    message.innerHTML = "Signup successful! Please login.";
    message.style.color = "green";
}
