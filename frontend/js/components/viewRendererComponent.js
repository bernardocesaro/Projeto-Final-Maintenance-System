function renderTableDataActions(elementTableRow, record) {
    const elementTableDataActions = document.createElement("td");
    elementTableDataActions.classList.add("text-center");

    const elementEditButton = document.createElement("button");
    elementEditButton.classList.add("btn", "btn-sm", "btn-primary", "me-2");
    elementEditButton.type           = "button";
    elementEditButton.textContent    = "Editar";
    elementEditButton.dataset.id     = record.id;
    elementEditButton.dataset.action = "edit";

    const elementDeleteButton = document.createElement("button");
    elementDeleteButton.classList.add("btn", "btn-sm", "btn-danger");
    elementDeleteButton.type           = "button";
    elementDeleteButton.textContent    = "Excluir";
    elementDeleteButton.dataset.id     = record.id;
    elementDeleteButton.dataset.action = "delete";

    elementTableDataActions.appendChild(elementEditButton);
    elementTableDataActions.appendChild(elementDeleteButton);

    elementTableRow.appendChild(elementTableDataActions);
}

function renderTableHead(elementTableHead, fields) {
    elementTableHead.innerHTML = "";

    const elementTableRow = document.createElement("tr");

    fields.forEach(field => {
        const elementTableHeader       = document.createElement("th");
        elementTableHeader.textContent = field.label; 
        elementTableRow.appendChild(elementTableHeader);
    });

    const elementTableHeaderActions       = document.createElement("th");
    elementTableHeaderActions.textContent = "Ações";
    elementTableRow.appendChild(elementTableHeaderActions);

    elementTableHead.appendChild(elementTableRow);
};

async function loadRecords(reqFunction) {
    try {
        const records = await reqFunction();
        console.info("Sucesso ao carregar os registros!");
        return records;
    } catch (error) {
        console.error("Erro ao carregar os registros: ", error);
        return [];
    }
}

async function renderTableBody(elementTableBody, fields, reqFunctionGetAll) {
    if (!elementTableBody) {
        console.error("Elemento de corpo da tabela não encontrado!");
        return [];
    }
    if (!fields || !Array.isArray(fields) || fields.length === 0) {
        console.error("Nenhum campo válido fornecido para renderizar!");
        return [];
    }

    const records = await loadRecords(reqFunctionGetAll);

    elementTableBody.innerHTML = "";

    records.forEach(record => {
        const elementTableRow      = document.createElement("tr");
        elementTableRow.dataset.id = record.id;

        fields.forEach(field => {
            const elementTableData       = document.createElement("td");
            elementTableData.textContent = record[field.name] ?? "-"; 
            elementTableRow.appendChild(elementTableData);
        });
        renderTableDataActions(elementTableRow, record);

        elementTableBody.appendChild(elementTableRow);
    });
};

async function renderTable(elementTableHead, elementTableBody, fields, { formUrl, reqFunctionGetAll, reqFunctionDelete }) {
    if (!elementTableHead || !elementTableBody) {
        console.error("Elemento de cabeçalho ou corpo da tabela não encontrado!");
        return [];
    }
    if (!fields || !Array.isArray(fields) || fields.length === 0) {
        console.error("Nenhum campo válido fornecido para renderizar!");
        return [];
    }

    renderTableHead(elementTableHead, fields);
    await renderTableBody(elementTableBody, fields,  reqFunctionGetAll);

    elementTableBody.addEventListener("click", async (event) => {
        const elementButton = event.target.closest("button[data-action]");
        if (!elementButton) return;

        const id     = elementButton.dataset.id;
        const action = elementButton.dataset.action;

        if (action === "edit") {
            console.info(`Editando registro com Id: ${id}`);
            window.location.href = `${formUrl}.html?id=${id}`;
        }
        if (action === "delete") {
            console.info(`Excluindo registro com Id: ${id}`);
            if (!confirm("Tem certeza que deseja excluir este registro?")) {
                console.info("Exclusão cancelada pelo usuário.");
                return;
            }

            try {
                elementButton.disabled = true;
                await reqFunctionDelete(id);
                console.info(`Registro com Id: ${id} excluído com sucesso!`);

                await renderTableBody(elementTableBody, fields,  reqFunctionGetAll);
            } catch (error) {
                elementButton.disabled = false;
                console.error("Erro ao excluir registro:", error);
            }
        }
    });
};

export {
    renderTable,
    renderTableBody,
};