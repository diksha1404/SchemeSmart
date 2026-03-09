document.getElementById("schemeForm").addEventListener("submit", async function(e){

e.preventDefault();

const data = {

age: document.getElementById("age").value,
gender: document.getElementById("gender").value.toLowerCase(),
caste: document.getElementById("caste").value.toLowerCase(),
occupation: document.getElementById("occupation").value.toLowerCase(),
income: document.getElementById("income").value,
disability: document.getElementById("disability").value === "true"

};

try{

const res = await fetch("/api/schemes/recommend",{

method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify(data)

});

const result = await res.json();

let html = "<h3>Recommended Schemes</h3>";

if(result.recommendedSchemes && result.recommendedSchemes.length > 0){

result.recommendedSchemes.forEach(s=>{

html += `<p>✔ ${s.schemeName} (Score: ${s.score})</p>`;

});

}else{

html += "<p>No schemes found.</p>";

}

document.getElementById("results").innerHTML = html;

}catch(error){

console.log(error);
document.getElementById("results").innerHTML = "Error fetching schemes";

}

});