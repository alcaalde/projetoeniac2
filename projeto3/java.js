document.addEventListener("DOMContentLoaded", () => {

    console.log("Home carregada com sucesso!");

    // Botão principal
    document.querySelectorAll(".btn-dark").forEach(btn => {
        btn.addEventListener("click", () => {
            alert("Este botão abrirá uma nova página ou ação.");
        });
    });

    // Botões claros
    document.querySelectorAll(".btn-light").forEach(btn => {
        btn.addEventListener("click", () => {
            alert("Ação secundária ativada.");
        });
    });
});