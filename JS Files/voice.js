const SpeechRecognition=
window.SpeechRecognition ||
window.webkitSpeechRecognition;

const recognition=
new SpeechRecognition();

recognition.continuous=true;

recognition.onresult=(event)=>{

const transcript=
event.results[event.results.length-1][0].transcript;

document.getElementById(
"speechOutput"
).innerText=transcript;

analyzeEmergency(transcript);

};

function startListening(){

recognition.start();

}