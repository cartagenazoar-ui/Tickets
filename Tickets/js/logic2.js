function totalWirhdrawal() {
    let balance = Number(document.getElementById("totalBalance").value);
    let withdrawAmount = Number(document.getElementById("withdrawal").value);
    let status = "";

    if (balance < 0) {
        status = "Cuenta bloqueada";
    } else if (withdrawAmount > balance) {
        status = "Transacción denegada";
    } else {
        status = "Transacción aprobada";
    }

    document.getElementById("totalWithdrawal").textContent = "Financial statement: " + status;
}