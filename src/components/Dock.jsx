import "./dock.scss";
import github from "../assets/github.svg";
import note from "../assets/note.svg";
import pdf from "../assets/pdf.svg";
import calendar from "../assets/calendar.svg";
import spotify from "../assets/spotify.svg";
import mail from "../assets/mail.svg";
import link from "../assets/link.svg";
import cli from "../assets/cli.svg";

// eslint-disable-next-line no-unused-vars
const Dock = ({ windowstate, SetWindowstate }) => {
  return (
    <footer className="dock">
      <div
        onClick={() =>
          SetWindowstate(prev => ({ ...prev, github: true }))
        }
        className="icon github"
      >
        <img src={github} alt="GitHub" />
      </div>

      <div
        onClick={() =>
          SetWindowstate(prev => ({ ...prev, note: true }))
        }
        className="icon note"
      >
        <img src={note} alt="Notes" />
      </div>

      <div
        onClick={() =>
          SetWindowstate(prev => ({ ...prev, resume: true }))
        }
        className="icon pdf"
      >
        <img src={pdf} alt="PDF" />
      </div>

      <div
      onClick={()=>{window.open('https://calendar.google.com/calendar/u/0/r?pli=1','_blank')}}
      className="icon calendar">
        <img src={calendar} alt="Calendar" />
      </div>

      <div
        onClick={() =>
          SetWindowstate(prev => ({ ...prev, spotify: true }))
        }
        className="icon spotify"
      >
        <img src={spotify} alt="Spotify" />
      </div>

      <div 
      onClick={()=>(window.open('mailto:shubham@example.com','_blank'))}
      className="icon mail">
        <img src={mail} alt="Mail" />
      </div>

      <div 
      onClick={()=>{window.open('https://www.linkedin.com/in/shubham-kumar-b99925337/', '_blank')}}
      className="icon link">
        <img src={link} alt="Link" />
      </div>

      <div
        onClick={() =>
          SetWindowstate(prev => ({ ...prev, cli: true }))
        }
        className="icon cli"
      >
        <img src={cli} alt="CLI" />

        
      </div>
    </footer>
  );
};

export default Dock;