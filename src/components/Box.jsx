import React from "react";

const Box = ({ ind, ind2, pos, wall, handleSetMaze, gemPos }) => {
  const bg = ind == pos[0] && ind2 == pos[1] ? " bg-amber-400" : "";
  const gemBg = ind == gemPos[0] && ind2 == gemPos[1] ? " bg-blue-400" : "";

  return (
    <>
      <div className={`box border w-[40px] h-[40px] ${gemBg}  ${bg}`}>{}</div>
    </>
  );
};

export default Box;
