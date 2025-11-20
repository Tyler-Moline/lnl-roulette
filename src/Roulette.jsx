import React, { useState, useEffect } from "react";

export default function RouletteThing(props) {
  const [nums, setNums] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  const [curr, setCurr] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [msg, setMsg] = useState("");
  const [q, setQ] = useState({});
  const [w, setW] = useState(0);
  const [l, setL] = useState(0);
  const [c, setC] = useState(0);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (spinning === true) {
      setTimeout(() => {
        let r = Math.floor(Math.random() * nums.length);
        const result = nums[r];

        setCurr(result);
        setSpinning(false);

        if (selected != null && result === selected) {
          setW(w + 1);
          setMsg(`You picked ${selected} and it landed on ${result}. You WIN!`);
        } else if (selected != null) {
          setL(l + 1);
          setMsg(
            `You picked ${selected} but it landed on ${result}. You lose.`
          );
        } else {
          setMsg("Oops, no number selected?");
        }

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
  }, [spinning, curr]);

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
    setW(0);
    setL(0);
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

      <button onClick={() => dospin()}>SPIN</button>
      <button onClick={() => dospin()}>GO AGAIN</button>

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
        <p>Wins: {w}</p>
        <p>Losses: {l}</p>
      </div>

      {w > 3 && console.log("hot streak!")}

      <button onClick={() => resetAll()} style={{ marginTop: 20 }}>
        RESET
      </button>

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
