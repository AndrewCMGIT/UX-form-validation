// drop down other for cost.html

var select = document.getElementById("travelOptions");
var travelOtherInput = document.getElementById("travelOtherInput");

select.addEventListener("change", function() {
    if(this.value === "Other") {
        travelOtherInput.style.display = "block";

        travelOtherInput.setAttribute("required", "required");
    } else {
       travelOtherInput.style.display = "none";
       travelOtherInput.removeAttribute("required");
    }
});