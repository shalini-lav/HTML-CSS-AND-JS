const para = document.getElementById("para");

para.addEventListener("input", function () {
  this.style.height = "auto"; 
  this.style.height = this.scrollHeight + "px"; 
});

function convert() {
   let ans = document.getElementById("para").value.trim();
   let words = ans.split(/\s+/);
   let count = 0;

   for (let word of words) {
     if (word !== "") {
       count++;
     }
   }

   document.getElementById("result").innerHTML = "Total Words: " + count;
}
