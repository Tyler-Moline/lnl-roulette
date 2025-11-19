import React, { useState, useEffect } from "react";

export default function RouletteThing(props) {
  const [nums, setNums] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  const [curr, setCurr] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [msg, setMsg] = useState("");
  const [q, setQ] = useState({});
  const [win, setWin] = useState(0);
  const [lose, setLose] = useState(0);
  const [c, setC] = useState(0);
  const [selected, setSelected] = useState(null); // user's chosen number 🎯

  // one giant effect… again 😈
  useEffect(() => {
    if (spinning === true) {
      setTimeout(() => {
        let r = Math.floor(Math.random() * nums.length);
        const result = nums[r];

        setCurr(result);
        setSpinning(false);

        // "real" roulette behavior: compare result vs selected
        if (selected != null && result === selected) {
          setWin(win + 1);
          setMsg(`You picked ${selected} and it landed on ${result}. You WIN!`);
        } else if (selected != null) {
          setLose(lose + 1);
          setMsg(
            `You picked ${selected} but it landed on ${result}. You lose.`
          );
        } else {
          // this shouldn't really happen, but chaos ¯\\_(ツ)_/¯
          setMsg("Oops, no number selected?");
        }

        // keep the old '7' easter egg because chaos
        if (result === 7) {
          fetch("https://api.quotable.io/random")
            .then((res) => res.json())
            .then((j) => {
              setQ(j);
            });
        }
      }, 500);
    }

    if (c > 5) {
      alert("Too many interacts! Slow down!");
    }
  }, [spinning, curr]); // yes, this deps array is still wrong on purpose

  function dospin() {
    if (selected == null) {
      setMsg("Pick a number first!");
      return;
    }

    setC(c + 1);
    setSpinning(true);
    setMsg("...");
  }

  function resetAll() {
    setNums([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    setWin(0);
    setLose(0);
    setC(0);
    setQ({});
    setMsg("reset… maybe good?");
    setCurr(null);
    setSelected(null);
  }

  return (
    <div style={{ padding: 10, border: "3px dashed red" }}>
      <h2>Roulette Chaos Machine!!!</h2>

      <p>Selected number: {selected != null ? selected : "none"}</p>

      {/* duplicated buttons */}
      <button onClick={() => dospin()}>SPIN</button>
      <button onClick={() => dospin()}>GO AGAIN</button>

      {/* weirdly structured UI */}
      {spinning ? (
        <p style={{ fontSize: 30 }}>Spinning...</p>
      ) : (
        <div>
          {curr ? (
            <p style={{ fontSize: 40 }}>Result: {curr}</p>
          ) : (
            <p>No spin yet</p>
          )}
        </div>
      )}

      <p>{msg}</p>

      {/* very messy nested ternaries */}
      {curr ? (
        curr === 7 ? (
          <div>
            <p style={{ color: "green" }}>JACKPOT!!!</p>
            <p>Quote: {q.content ? q.content : "loading or none?"}</p>
            <p>— {q.author}</p>
          </div>
        ) : curr === 12 ? (
          <p style={{ color: "red" }}>OUCH. Unlucky.</p>
        ) : (
          <p>Try again?</p>
        )
      ) : (
        <p></p>
      )}

      <div>
        <p>Wins: {win}</p>
        <p>Losses: {lose}</p>
      </div>

      {/* inline side effect for no reason */}
      {win > 3 && console.log("hot streak!")}

      <button onClick={() => resetAll()} style={{ marginTop: 20 }}>
        RESET
      </button>

      {/* number "wheel" — now clickable to choose your bet */}
      <div style={{ marginTop: 20 }}>
        {nums.map((n, i) => (
          <span
            key={i}
            onClick={() => setSelected(n)}
            style={{
              marginRight: 8,
              padding: "4px 6px",
              border: "1px solid",
              borderColor: selected === n ? "gold" : "gray",
              cursor: "pointer",
              backgroundColor: selected === n ? "yellow" : "transparent",
            }}
          >
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}
