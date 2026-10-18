import Image from "next/image";
import { NCStateLogo } from "@/components/brand/NCStateLogo";

export function CampusFeature() {
  return <section id="nc-state" className="campus-section" aria-labelledby="campus-heading"><div className="site-container campus-layout">
    <figure className="campus-photo"><Image src="/images/campus/entrepreneurship-garage.webp" alt="Students gathering in the open coworking space at NC State’s Entrepreneurship Garage" width={1200} height={675} sizes="(max-width: 850px) 100vw, 50vw" />
      <figcaption>Campus photography: NC State Entrepreneurship. Event room to be announced.</figcaption>
    </figure>
    <div className="campus-copy"><span className="eyebrow">Our campus setting</span><NCStateLogo />
      <h2 id="campus-heading" className="section-title">A place to<br /><em>think and do.</em></h2>
      <p>High school students. Local business owners. One room at NC State, with the space to ask better questions and explore what comes next.</p>
      <p className="campus-location">NC State University · Raleigh, North Carolina<br /><span>Building &amp; room to be announced</span></p>
      <a className="text-link" href="https://entrepreneurship.ncsu.edu/" target="_blank" rel="noopener noreferrer">Explore NC State Entrepreneurship <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
    </div>
  </div></section>;
}
