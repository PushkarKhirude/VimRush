import { useState } from "react";
import Box from "./components/Box";

//-0--------------------------------------------------------------

function App() {
  const arr = new Array(20).fill(0);
  const arrInt = new Array(20).fill(arr);
  const [curPos, setCurPos] = useState([0, 0]);
  const [gemPos, setGemPos] = useState([0, 0]);

  const randomGem = () => {
    const min = 0;
    const max = 19;
    const rand = Math.floor(Math.random() * (max - min + 1)) + min;
    return rand;
  };

  const handleDown = () => {
    //console.log(curPos);
    if (curPos[0] == arrInt.length - 1) {
      return;
    }
    const d = [...curPos];
    d[0] = curPos[0] + 1;
    if (gemPos[0] == d[0] && gemPos[1] == d[1]) {
      const i = randomGem();
      const j = randomGem();
      setGemPos([i, j]);
    }

    setCurPos(d);
  };
  const handleUp = () => {
    //console.log(curPos);
    if (curPos[0] == 0) {
      return;
    }
    const d = [...curPos];
    d[0] = curPos[0] - 1;
    if (gemPos[0] == d[0] && gemPos[1] == d[1]) {
      const i = randomGem();
      const j = randomGem();
      setGemPos([i, j]);
    }

    setCurPos(d);
  };
  const handleLeft = () => {
    //console.log(curPos);
    if (curPos[1] == 0) {
      return;
    }
    const d = [...curPos];
    d[1] = curPos[1] - 1;
    if (gemPos[0] == d[0] && gemPos[1] == d[1]) {
      const i = randomGem();
      const j = randomGem();
      setGemPos([i, j]);
    }

    setCurPos(d);
  };
  const handleRight = () => {
    //console.log(curPos);
    if (curPos[1] == arrInt.length - 1) {
      return;
    }
    const d = [...curPos];
    d[1] = curPos[1] + 1;
    if (gemPos[0] == d[0] && gemPos[1] == d[1]) {
      const i = randomGem();
      const j = randomGem();
      setGemPos([i, j]);
    }

    setCurPos(d);
  };

  const handleKeyDown = (e) => {
    if (e.key === "j") handleDown();
    if (e.key === "k") handleUp();
    if (e.key === "h") handleLeft();
    if (e.key === "l") handleRight();
  };

  return (
    <div className="mt-5 grid-container" tabIndex={0} onKeyDown={handleKeyDown}>
      {arrInt.map((item, ind) => (
        <div key={ind} className="flex justify-center">
          {item.map((item2, ind2) => (
            <Box
              key={`${ind},${ind2}`}
              ind={ind}
              ind2={ind2}
              pos={curPos}
              gemPos={gemPos}
              wall={item2}
            /> //pos is your current position in grid
          ))}
        </div>
      ))}
      <div className="flex justify-center button-container">
        <button className="border cursor-pointer p-2 m-2" onClick={handleLeft}>
          h
        </button>
        <button className="border cursor-pointer p-2 m-2" onClick={handleDown}>
          j
        </button>
        <button className="border cursor-pointer p-2 m-2" onClick={handleUp}>
          k
        </button>

        <button className="border cursor-pointer p-2 m-2" onClick={handleRight}>
          l
        </button>
      </div>
    </div>
  );
}

export default App;
