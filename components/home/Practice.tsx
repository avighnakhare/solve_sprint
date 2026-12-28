"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Sandwich, BusinessPrint } from "./SpotArt";

const prompts = [
  {
    title: <>50 sandwiches left.<br/>Two hours to close.</>,
    problem: "A bakery throws out food every night. The owner worries that a daily sale will teach regulars to wait for a discount.",
    ask: "You have $100 and a week. How would you cut waste without losing full-price sales?",
    idea: "Offer afternoon meeting platters to nearby offices. Spend $30 on samples. For a week, count the sandwiches left at closing and track full-price orders. Did waste fall without hurting sales?",
    art: <Sandwich />,
  },
  {
    title: <>The jeans fit.<br/>Until wash day.</>,
    problem: "A clothing shop keeps getting returns after the first wash. The jeans shrink, and customers rarely read the care label.",
    ask: "You can change one thing at checkout. How would you help shoppers pick the right size?",
    idea: "Keep a washed pair next to a new pair so shoppers can compare the fit. Track how many pairs come back for sizing issues over the next month.",
    art: <BusinessPrint index={1} />,
  },
  {
    title: <>Great plants.<br/>Forgetful owners.</>,
    problem: "A shop sells herbs that need different amounts of water. A week later, customers call to ask which pot needs what.",
    ask: "How would you help them remember for less than 25 cents per plant?",
    idea: "Try a waterproof sticker with a simple soil test for each herb. Give half the customers a sticker and compare how often the two groups call with watering questions.",
    art: <BusinessPrint index={2} />,
  },
];

export function Practice() {
  const [index, setIndex] = useState(0);
  const prompt = prompts[index];
  return <aside id="practice" className="ss-practice" aria-label="Practice challenges">
    <div className="ss-paper-head">
      <p className="ss-label">Practice {index + 1} / {prompts.length}</p>
      <button type="button" aria-label="Previous challenge" onClick={() => setIndex((index + prompts.length - 1) % prompts.length)}><ArrowLeft size={21}/></button>
      <button type="button" aria-label="Next challenge" onClick={() => setIndex((index + 1) % prompts.length)}><ArrowRight size={21}/></button>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div className="ss-prompt"><h3>{prompt.title}</h3>{prompt.art}</div>
      <p>{prompt.problem}</p>
      <p><strong>{prompt.ask}</strong></p>
    </div>
    <details key={index}>
      <summary>See one possible answer</summary>
      <p>{prompt.idea}</p>
    </details>
  </aside>;
}
