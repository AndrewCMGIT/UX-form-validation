  var checkbox = document.getElementById("check");
  var iban = document.getElementById("iban");
  var swift = document.getElementById("swift");

  function ibanSwift() {
 
    if(this.checked) {
      iban.style.display = "block";
      swift.style.display = "block";
      
      document.getElementById("ibanNeeded").required = true;
      document.getElementById("swiftNeeded").required = true;

    } else {
      iban.style.display = "none";
      swift.style.display = "none";
      
      document.getElementById("ibanNeeded").required = false;
      document.getElementById("swiftNeeded").required = false;
      
    }
  }

  checkbox.addEventListener("change", ibanSwift);

  ibanSwift();

