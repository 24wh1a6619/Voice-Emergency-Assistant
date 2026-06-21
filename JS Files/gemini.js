async function analyzeEmergency(text){

const API_KEY="YOUR_GEMINI_KEY";

const response=
await fetch(

"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key="+API_KEY,

{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

contents:[{
parts:[{
text:
`
Classify emergency:

${text}

Return:
Category
Severity
Confidence
`
}]
}]

})

});

const data=
await response.json();

document.getElementById(
"analysis"
).innerText=
data.candidates[0].content.parts[0].text;

}