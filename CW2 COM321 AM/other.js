var select = document.getElementById("schoolOptions");
var schoolOtherInput = document.getElementById("schoolOtherInput");

select.addEventListener("change", function() {
    if(this.value === "Other") {
        schoolOtherInput.style.display = "block";

        schoolOtherInput.setAttribute("required", "required")
    } else {
        schoolOtherInput.style.display = "none";
        schoolOtherInput.removeAttribute("required")
    }
});

var select = document.getElementById("vistOptions");
var purposeOtherInput = document.getElementById("purposeOtherInput");

select.addEventListener("change", function() {
    if(this.value === "Other") {
        purposeOtherInput.style.display = "block";

        purposeOtherInput.setAttribute("required", "required")
    } else {
        purposeOtherInput.style.display = "none";
        purposeOtherInput.removeAttribute("required")
    }
});
