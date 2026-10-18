const steps = [
  { title: "Meet the businesses.", description: "Three local businesses each bring a different problem. Every team competes in all three challenges." },
  { title: "Compete in three rounds.", description: "Your team gets 90 minutes per business challenge. Judges have time to review and score your solution after each round." },
  { title: "Go for the grand win.", description: "Your three round scores are added together. The team with the highest total wins the grand award at the end of the day." },
];

export function Experience() {
  return <section id="experience" className="experience-section section-space" aria-labelledby="experience-heading"><div className="site-container">
    <div className="section-topline"><span className="eyebrow">01 / The experience</span><span className="section-aside">Curiosity is a good place to start.</span></div>
    <div className="experience-heading-row"><h2 id="experience-heading" className="section-title">A different kind<br /><em>of school day.</em></h2>
      <p>Three local businesses each bring a real problem. Your team takes on all three in separate 90-minute rounds, with time for judges to score each challenge afterward.</p>
    </div>
    <div className="experience-steps">{steps.map((step, index) => <article key={step.title}>
      <span className="step-number">0{index + 1}<span aria-hidden="true">↗</span></span><h3>{step.title}</h3><p>{step.description}</p>
    </article>)}</div>
    <div className="experience-footnote"><span>Good with ideas? Design? Research? Presenting?</span><strong>You’re in the right place. No coding experience required.</strong></div>
  </div></section>;
}
