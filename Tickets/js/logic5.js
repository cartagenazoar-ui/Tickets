function checkAccess() {
    let isPaid = document.getElementById("isPaid").checked;
    let plan = document.getElementById("plan").value;
    let accessLevel = "";

    if (!isPaid) {
        accessLevel = "blocked";
    } else if (plan === "premium") {
        accessLevel = "full";
    } else if (plan === "basic") {
        accessLevel = "limited";
    }

    document.getElementById("accessLevel").textContent = "Access level: " + accessLevel;
}