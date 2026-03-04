import React, { useEffect } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import "./VoiceControl.scss";

const VoiceControl = ({ SetWindowstate }) => {
  // Define your voice commands
  const commands = [
    {
      command: "open camera",
      callback: () => SetWindowstate(prev => ({ ...prev, camera: true })),
    },
    {
      command: "close camera",
      callback: () => SetWindowstate(prev => ({ ...prev, camera: false })),
    },
    {
      command: "open spotify",
      callback: () => SetWindowstate(prev => ({ ...prev, spotify: true })),
    },
    {
      command: "close spotify",
      callback: () => SetWindowstate(prev => ({ ...prev, spotify: false })),
    },
    {
      command: "open resume",
      callback: () => SetWindowstate(prev => ({ ...prev, resume: true })),
    },
    {
      command: "close resume",
      callback: () => SetWindowstate(prev => ({ ...prev, resume: false })),
    },
    {
      command: "open github",
      callback: () => SetWindowstate(prev => ({ ...prev, github: true })),
    },
    {
      command: "close github",
      callback: () => SetWindowstate(prev => ({ ...prev, github: false })),
    },
    {
      command: "open notes",
      callback: () => SetWindowstate(prev => ({ ...prev, note: true })),
    },
    {
      command: "close notes",
      callback: () => SetWindowstate(prev => ({ ...prev, note: false })),
    },
    {
      command: "open terminal",
      callback: () => SetWindowstate(prev => ({ ...prev, cli: true })),
    },
    {
      command: "close terminal",
      callback: () => SetWindowstate(prev => ({ ...prev, cli: false })),
    },
  ];

  const { transcript, listening, resetTranscript } = useSpeechRecognition({ commands });

  useEffect(() => {
    if (!SpeechRecognition.browserSupportsSpeechRecognition()) {
      alert("Your browser does not support voice commands!");
    }
  }, []);

  return (
    <div className="voice-control">
      <p>🎤 Voice Commands Active</p>
      <p>Listening: {listening ? "Yes" : "No"}</p>
      <button onClick={SpeechRecognition.startListening}>Start Listening</button>
      <button onClick={SpeechRecognition.stopListening}>Stop Listening</button>
      <button onClick={resetTranscript}>Reset Transcript</button>
      <p>Transcript: {transcript}</p>
    </div>
  );
};

export default VoiceControl;