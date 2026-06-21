function speakGuidance(text){

const speech=
new SpeechSynthesisUtterance(text);

speechSynthesis.speak(speech);

}

function stopSpeech(){

speechSynthesis.cancel();

}