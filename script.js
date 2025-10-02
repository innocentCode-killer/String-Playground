document.querySelector("button").onclick =
function analyze(){
 
let displyedResults = document.getElementById("displyInput").value;

let length = displyedResults.length;

let slice = displyedResults.slice(0 , -3);

let upper = displyedResults.toUpperCase();

let concatenated = `"${displyedResults}" has ${length} characters , starts with "${slice}", and like "${upper} in upper case.`;

document.getElementById("results").innerHTML = `
<p><b>Original:</b>${displyedResults}</p>
<p><b>length:</b>${length}</p>
<p><b>slice (0 , -3):</b>${slice}</p>
<p><b>upperCase:</b>${upper}</p>
<p><b>concatenated:</b>${concatenated}</p>

  `;
}
