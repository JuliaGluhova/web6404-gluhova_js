class Application {
    constructor(name, email, message) {
        this.name = name;
        this.email = email;
        this.message = message;
    }

    showInfo() {
        console.log("Новая заявка");
        console.log("Имя: " + this.name);
        console.log("Email: " + this.email);
        console.log("Сообщение: " + this.message);
    }
}

const form = document.getElementById("contact-form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const message = document.getElementById("message");
const agree = document.getElementById("agree");
const status = document.getElementById("status");

function validateName() {
    const error = document.getElementById("name-error");

    if (name.value.trim().length < 2) {
        error.textContent = "Введите не менее двух символов";
        return false;
    }

    error.textContent = "";
    return true;
}

function validateEmail() {
    const error = document.getElementById("email-error");

    if (!email.value.trim() || !email.validity.valid) {
        error.textContent = "Введите корректный Email";
        return false;
    }

    error.textContent = "";
    return true;
}

function validateMessage() {
    const error = document.getElementById("message-error");

    if (message.value.trim().length < 10) {
        error.textContent = "Введите не менее 10 символов";
        return false;
    }

    error.textContent = "";
    return true;
}

function validateAgree() {
    const error = document.getElementById("agree-error");

    if (!agree.checked) {
        error.textContent = "Необходимо дать согласие";
        return false;
    }

    error.textContent = "";
    return true;
}

name.addEventListener("input", validateName);
email.addEventListener("input", validateEmail);
message.addEventListener("input", validateMessage);
agree.addEventListener("change", validateAgree);

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();
    const isAgreeValid = validateAgree();

    if (isNameValid && isEmailValid &&
        isMessageValid && isAgreeValid) {

        const application = new Application(
            name.value,
            email.value,
            message.value
        );

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/applications",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(application)
                }
            );

            if (!response.ok) {
                throw new Error("Ошибка отправки");
            }

            application.showInfo();
            status.textContent = "Заявка успешно отправлена!";
            form.reset();

        } catch (error) {
            status.textContent = "Ошибка отправки заявки";
            console.error(error);
        }

    } else {
        status.textContent = "Исправьте ошибки в форме";
    }
});