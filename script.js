//this is a built-in browser object(web speech API)
let speech=new SpeechSynthesisUtterance();//it convert your text into audio

//this is the empty array all the voices(male/female, English/Hindi) from browser store here
let voices=[];

let voiceSelect=document.querySelector("select");//grab selected dropdown



///////////////////////////////////////////////////////////////////////////////////
// window.speechSynthesis.onvoiceschanged=()=>{
//     voices=window.speechSynthesis.getVoices();
//     speech.voice=voices[0];

//     voices.forEach((voice,i)=>{
//         voiceSelect.Options[i]=new Option(voice.name,i);
//     });
// };
/////////////////////////////////////////////////////////////////////////////////



//main engin function
// 👉 function s' work:
// take voices from Browser
// then put in Dropdown
function loadVoices() {
    voices = window.speechSynthesis.getVoices();//fetch all the voices in browser 

    voiceSelect.innerHTML = ""; // clear old options in dropdown to prevent dublecasy

    voices.forEach((voice, i) => {//👉 Loop through voices
        let option = new Option(voice.name + " (" + voice.lang + ")", i);
        // voice.name → voice name
        // voice.lang → language (en-US, hi-IN etc.)
        // i → index (for later use)
        voiceSelect.add(option);//push options to dropdown
    });

    if (voices.length > 0) {//if voices featch then first voice default set
        speech.voice = voices[0]; // default
    }
}

// sometimes not give voises quickly. it can be delay in load
// when voice ready -> function call
window.speechSynthesis.onvoiceschanged = loadVoices;

// Direct call (backup call) works if event not fire
loadVoices();


document.querySelector("button").addEventListener("click",()=>{//when user click listen button
    speech.text=document.querySelector("textarea").value;//what ever user write in text area put un speech

    speech.voice=voices[voiceSelect.value];
    // 👉 Importan t logic:
    // voiceSelect.value = index
    // voices[index] = selected voice
    window.speechSynthesis.speak(speech);//browser starts speak
});

// 🔥 Full Flow (real understanding)
// Page load
// Voices load hoti hain
// Dropdown fill hota hai
// User text likhta hai
// Voice choose karta hai
// Button click → system bolta hai 🎤