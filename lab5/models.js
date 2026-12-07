const modelsList = document.getElementById("models-list");
const modelsStatus = document.getElementById("models-status");

async function loadModels() {
    try {
        const response = await fetch(
            "http://127.0.0.1:8000/models"
        );

        if (!response.ok) {
            throw new Error("Ошибка загрузки данных");
        }

        const result = await response.json();

        modelsList.innerHTML = "";

        result.data.forEach(function(model) {
            const card = document.createElement("div");
            card.className = "model";

            const title = document.createElement("h3");
            title.textContent = model.name;

            const year = document.createElement("p");
            year.textContent = "Год выпуска: " + model.year;

            const engine = document.createElement("p");
            engine.textContent = "Двигатель: " + model.engine;

            const price = document.createElement("p");
            price.textContent = "Цена: " + model.price;

            card.append(title, year, engine, price);
            modelsList.append(card);
        });

        modelsStatus.textContent = "";

    } catch (error) {
        modelsStatus.textContent = "Не удалось загрузить автомобили";
        console.error(error);
    }
}

loadModels();
setInterval(loadModels, 5000);