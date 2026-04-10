function shippingCost() {
    let totalWeigth = Number(document.getElementById("totalWeigth").value);
    let isInternational = document.getElementById("isInternational").value === "true"
    let isUrgent = document.getElementById("isUrgent").value === "true"

    let extraCost = "";
    let rate = "";
    let mark = "";

    if (totalWeigth > 10) {
        extraCost = "The adicional shipping cost is $10.00 dollars"
    }else{
        extraCost = "There is not adicionali cost"
    }

    if (isInternational) {
        rate = "The international rate is $7.00 dollars"
    }else{
        rate = "The domestic rate is $2.00 dollars"
    }

    if (isUrgent) {
        mark = "Your package has been marked as priority"
    }else{
        mark = ""
    }


document.getElementById("shippingCost").innerHTML = extraCost + "<br>" + rate + "<br>" + mark

}