class Speech {
    static lang = 'en-US';
    static rate = 1;
    static pitch = 1;
    static volume = 1;
    static voice = null;

    static speak(text, lang = this.lang, rate = this.rate, pitch = this.pitch, volume = this.volume, voice = this.voice) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = lang;
            utterance.rate = rate;
            utterance.pitch = pitch;
            utterance.volume = volume;
            if (voice) {
                utterance.voice = voice;
            }
            window.speechSynthesis.speak(utterance);
        }
        else {
            alert("Speech Synthesis not supported in this browser.");
        }
    }
}