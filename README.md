# 🎤 Text to Speech Converter

A clean and simple **Text-to-Speech (TTS) web application** built using HTML, CSS, and JavaScript. This project converts user input text into spoken audio using the browser's **Web Speech API**.

---

## 🚀 Live Demo  
👉 https://text-to-voice-converter-tau.vercel.app/
---
## 📸 Screenshots  

### 💬 Interface  
![UI](./1.png)
---

## 📌 Features

- 📝 Convert text into speech instantly  
- 🎙️ Multiple voice options (based on browser support)  
- 🌍 Supports different languages (if available)  
- 🎨 Clean and modern UI  
- ⚡ Lightweight and fast (no backend required)

---

## 🛠️ Tech Stack

- **HTML** → Structure  
- **CSS** → Styling & UI  
- **JavaScript** → Functionality  
- **Web Speech API** → Speech synthesis  

---

## 📂 Project Structure
```bash
📁 Text-to-Speech-Converter
│── index.html # Main HTML file
│── style.css # Styling file
│── script.js # Logic (Speech API)
│── README.md # Project documentation
```
---

## ⚙️ How It Works

1. The browser loads available voices using `speechSynthesis.getVoices()`  
2. These voices are displayed in the dropdown menu  
3. User enters text in the textarea  
4. User selects a voice  
5. On clicking **Listen**, the text is spoken using the selected voice  

---

## 🧠 Core JavaScript Logic

- `SpeechSynthesisUtterance()` → Creates speech object  
- `speechSynthesis.getVoices()` → Fetches available voices  
- `speechSynthesis.speak()` → Converts text to speech  
- `onvoiceschanged` → Ensures voices load properly  

---

## ▶️ How to Run Locally

1. Clone the repository  

```bash
git clone https://github.com/bs-bhaskar/text-to-voice-converter.git