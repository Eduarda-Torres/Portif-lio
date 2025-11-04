function toggleTheme() {
    const html = document.documentElement;
    const themeToggle = document.querySelector('.theme-toggle');
    
    if (html.getAttribute('data-theme') === 'dark') {
        html.removeAttribute('data-theme');
        themeToggle.textContent = '☾';
    } else {
        html.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀';
    }
}

function handleSubmit(event) {
    event.preventDefault();
    alert('Mensagem enviada com sucesso!');
}

function celularF() {
    let celular = document.getElementById("celular").value


    if (celular[0] != "(") {

        if (celular[0] != undefined) {
            document.getElementById("celular").value ="(" + celular[0];
        }

    }
    if (celular[3] != ")") {

        if (celular[3] != undefined) {
            document.getElementById("celular").value = celular.slice(0, 3) + ")" + celular[3];
        }

    }

    if (celular[9] != "-") {

        if (celular[9] != undefined) {
            document.getElementById("celular").value = celular.slice(0, 9) + "-" + celular[9];
        }

    }
}

function abrirModal() {
    document.getElementById("meuModal").style.display = "block";
    document.getElementById("titulo").innerText = titulo;
}

function fecharModal() {
    document.getElementById("meuModal").style.display = "none";
}
