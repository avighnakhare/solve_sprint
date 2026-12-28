"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const prompts = [
  {
    title: "What would you do with 50 leftover sandwiches?",
    problem: "A bakery closes in two hours and still has 50 sandwiches to sell. The owner worries that a daily sale will teach regulars to wait for a discount.",
    ask: "You have $100 and a week. How would you cut waste without losing full-price sales?",
    idea: "Offer afternoon meeting platters to nearby offices. Spend $30 on samples. For a week, count the sandwiches left at closing and track full-price orders. Did waste fall without hurting sales?",
  },
  {
    title: "The jeans fit until the first wash. Now what?",
    problem: "A clothing shop keeps getting returns after the first wash. The jeans shrink, and customers rarely read the care label.",
    ask: "You can change one thing at checkout. How would you help shoppers pick the right size?",
    idea: "Keep a washed pair next to a new pair so shoppers can compare the fit. Track how many pairs come back for sizing issues over the next month.",
  },
  {
    title: "Which plant needs watering today?",
    problem: "A shop sells herbs that need different amounts of water. A week later, customers call to ask which pot needs what.",
    ask: "How would you help them remember for less than 25 cents per plant?",
    idea: "Try a waterproof sticker with a simple soil test for each herb. Give half the customers a sticker and compare how often the two groups call with watering questions.",
  },
];

export function Practice() {
  const [index, setIndex] = useState(0);
  const prompt = prompts[index];
  return <section id="practice" className="ss-practice" aria-label="Practice challenges">
    <div className="ss-width ss-columns">
      <div>
        <h2>Practice challenge</h2>
        <div className="ss-controls">
          <button type="button" aria-label="Previous challenge" onClick={() => setIndex((index + prompts.length - 1) % prompts.length)}><ArrowLeft size={21}/></button>
          <span>{index + 1} of {prompts.length}</span>
          <button type="button" aria-label="Next challenge" onClick={() => setIndex((index + 1) % prompts.length)}><ArrowRight size={21}/></button>
        </div>
      </div>
      <div>
        <div aria-live="polite" aria-atomic="true">
          <h3>{prompt.title}</h3>
          <p>{prompt.problem}</p>
          <p>{prompt.ask}</p>
        </div>
        <details key={index}>
          <summary>See one possible answer</summary>
          <p>{prompt.idea}</p>
        </details>
      </div>
    </div>
  </section>;
}
