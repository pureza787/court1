import { useState } from "react";
import "./App.css";

const phrases = [
  "ม่าย",
  "Are you sure?",
  "Really sure?",
  "Please",
  "But I really love you",
  "But I really really love you",
  "You're breaking my heart :(",
];

function App() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = (noCount * 20) + 16;

  function getNoButtonText() {
    return phrases[Math.min(noCount, phrases.length - 1)];
  }

  return (
    <div className="val-container"> {
      yesPressed ? (
        <>
          <img src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" alt="yes-pic" />
          <div className="val-text">เย้ๆๆๆๆ</div>
        </>
      ) : (
        <>
          <img src="https://media.tenor.com/vknNeIAWurIAAAAi/tkthao219-bear.gihttps://tenor.com/en-GB/view/love-doggo-hearts-kiss-dog-gif-17871251f" alt="bear-asking" />
          <div className="val-text">จีบมานานแล้วนะเทอมีใจให้เราบ้างยัง?</div>
          <div>
              <button className="button yes-button" style={{ fontSize: yesButtonSize }}
                onClick={() => setYesPressed(true)}>
                มีแล้ว
              </button>
              <button onClick={() => setNoCount(noCount + 1)} className="button no-button">
                {getNoButtonText()}
              </button>
          </div>
        </>
      )}
      
    </div>
  );
};
export default App;
