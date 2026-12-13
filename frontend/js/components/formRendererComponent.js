function renderForm(formElement, fields) {
    if (!formElement) {
        console.error("Elemento de formulário não encontrado!");
        return;
    }
    if (!fields || !Array.isArray(fields) || fields.length === 0) {
        console.error("Nenhum campo válido fornecido para renderizar!");
        return;
    }

    formElement.innerHTML = "";

    fields.forEach(field => {
        const elementField     = document.createElement("div");
        elementField.className = field.className || "mb-3";

        const elementFieldLabel = document.createElement("label");
        elementFieldLabel.classList.add("form-label");
        elementFieldLabel.setAttribute("for", field.id);
        elementFieldLabel.textContent = field.label;

        let elementFieldControl;

        if (field.tag === "select") {
            elementFieldControl = document.createElement("select");
            elementFieldControl.classList.add("form-select");

            if (Array.isArray(field.options)) {
                field.options.forEach(option => {
                    const elementOption       = document.createElement("option");
                    elementOption.value       = option.value;
                    elementOption.textContent = option.text;
                    elementFieldControl.appendChild(elementOption);
                });
            } else {
                Object.entries(field.options || {}).forEach(([value, text]) => {
                    const elementOption       = document.createElement("option");
                    elementOption.value       = value;
                    elementOption.textContent = text;
                    elementFieldControl.appendChild(elementOption);
                });
            }
        } else if (field.tag === "textarea") {
            elementFieldControl = document.createElement("textarea");
            elementFieldControl.classList.add("form-control");
            elementFieldControl.rows        = field.row        || 3;
            elementFieldControl.placeholder = field.placeholder || "";
        } else if (field.tag === "input") {
            elementFieldControl = document.createElement("input");
            elementFieldControl.classList.add("form-control");
            elementFieldControl.type        = field.type;
            elementFieldControl.placeholder = field.placeholder || "";
        } else {
            console.error(`Campo ${field.label} - Tag não suportada na renderização: ${field.tag}`);
            return;
        }

        elementFieldControl.id       = field.id;
        elementFieldControl.name     = field.name;
        elementFieldControl.required = field.required || false;

        elementField.appendChild(elementFieldLabel);
        elementField.appendChild(elementFieldControl);

        formElement.appendChild(elementField);
    });
};

export {
    renderForm,
};