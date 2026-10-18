import type { Metadata } from "next";
import { HomeInteractions } from "@/components/home/HomeInteractions";
import "./home.css";

export const metadata: Metadata = {
  title: "SolveSprint — A student challenge day",
  description:
    "SolveSprint brings high school students and three local businesses together for a day of problem-solving at NC State. Event details to be announced.",
};

export default function HomePage() {
  return (
    <div className="ss-home" id="top">
      <HomeInteractions />
      {"\n    "}
      <a className="ss-skip" href="#main">
        {"Skip to content"}
      </a>
      {"\n    "}
      <header className="ss-site-header">
        {"\n      "}
        <div className="ss-header-inner">
          {"\n        "}
          <a className="ss-wordmark" href="#top" aria-label="SolveSprint home">
            {"solvesprint"}
          </a>
          {"\n        "}
          <nav className="ss-desktop-nav" aria-label="Main navigation">
            {"\n          "}
            <a href="#about">{"The event"}</a>
            <a href="#the-day">{"The day"}</a>
            <a href="#questions">{"Questions"}</a>
            {"\n        "}
          </nav>
          {"\n        "}
          <a
            className="ss-button ss-header-button"
            href="https://forms.gle/rwwLtgW6pSrJAxuHA"
            target="_blank"
            rel="noopener noreferrer"
          >
            {"Get updates\n          "}
            <svg
              className="ss-icon ss-icon-external"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              {"\n            "}
              <path
                d="M11 3h6v6M17 3l-8 8M8 4H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
            <span className="ss-sr-only">{" (opens in a new tab)"}</span>
          </a>
          {"\n        "}
          <details className="ss-mobile-menu">
            {"\n          "}
            <summary aria-label="Open menu">
              <span></span>
              <span></span>
            </summary>
            {"\n          "}
            <nav aria-label="Mobile navigation">
              {"\n            "}
              <a href="#about">{"The event"}</a>
              <a href="#the-day">{"The day"}</a>
              <a href="#questions">{"Questions"}</a>
              <a href="#people">{"Meet the organizers"}</a>
              {"\n          "}
            </nav>
            {"\n        "}
          </details>
          {"\n      "}
        </div>
        {"\n    "}
      </header>
      {"\n    "}
      <main id="main">
        {"\n      "}
        <section className="ss-hero" aria-labelledby="event-title">
          {"\n        "}
          <img
            className="ss-hero-scenery"
            src="/design-concept/assets/raleigh-garden-v1.webp"
            width="1672"
            height="941"
            alt=""
            fetchPriority="high"
          />
          {"\n        "}
          <div className="ss-hero-content ss-page-width">
            {"\n          "}
            <h1 id="event-title">{"SolveSprint"}</h1>
            {"\n          "}
            <p className="ss-hero-description">
              {"\n            High school teams work on problems"}
              <br className="ss-desktop-break" />
              {"\n            from three local businesses.\n          "}
            </p>
            {"\n          "}
            <div className="ss-event-invitation">
              {"\n            "}
              <p className="ss-invitation-host">
                {"\n              Hosted by NC State "}
                <span>{"in Raleigh, North Carolina"}</span>
                {"\n            "}
              </p>
              {"\n            "}
              <p className="ss-invitation-plan">
                {
                  "\n              We’ll post the date and campus room here when they’re confirmed.\n            "
                }
              </p>
              {"\n            "}
              <a
                className="ss-button ss-button-red"
                href="https://forms.gle/rwwLtgW6pSrJAxuHA"
                target="_blank"
                rel="noopener noreferrer"
              >
                {"Get event updates\n              "}
                <svg
                  className="ss-icon ss-icon-external"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  {"\n                "}
                  <path
                    d="M11 3h6v6M17 3l-8 8M8 4H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <span className="ss-sr-only">{" (opens in a new tab)"}</span>
              </a>
              {"\n            "}
              <p className="ss-invitation-note">
                {
                  "\n              Student interest form. Registration details will follow.\n            "
                }
              </p>
              {"\n          "}
            </div>
            {"\n          "}
            <a className="ss-hero-explore" href="#about">
              {"What happens at SolveSprint?\n            "}
              <svg
                className="ss-icon"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                {"\n              "}
                <path
                  d="m5 7 5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </a>
            {"\n        "}
          </div>
          {"\n        "}
          <div className="ss-campus-sign">
            {"\n          "}
            <span
              className="ss-sign-post ss-sign-post-left"
              aria-hidden="true"
            ></span>
            <span
              className="ss-sign-post ss-sign-post-right"
              aria-hidden="true"
            ></span>
            {"\n          "}
            <div className="ss-sign-face">
              {"\n            "}
              <img
                src="/design-concept/assets/nc-state-wolfpack.svg"
                width="76"
                height="104"
                alt="NC State Wolfpack logo"
              />
              {"\n          "}
            </div>
            {"\n        "}
          </div>
          {"\n      "}
        </section>
        {"\n      "}
        <section
          id="about"
          className="ss-about-section ss-section-space ss-page-width"
          aria-labelledby="about-title"
        >
          {"\n        "}
          <div className="ss-poster-wrap">
            {"\n          "}
            <div
              className="ss-event-cover"
              role="img"
              aria-label="SolveSprint student challenge day. Illustrated notebooks, a laptop, pencils, and hands working together around a table. Three local businesses, one winning team."
            >
              {"\n            "}
              <div className="ss-cover-top" aria-hidden="true">
                {"\n              "}
                <span>{"STUDENT CHALLENGE DAY"}</span>
                <span className="ss-cover-edition">{"IN PERSON"}</span>
                {"\n            "}
              </div>
              {"\n            "}
              <div className="ss-cover-title" aria-hidden="true">
                {"\n              Solve"}
                <br />
                <span>{"Sprint"}</span>
                <span className="ss-cover-period">{"."}</span>
                {"\n            "}
              </div>
              {"\n            "}
              <svg
                className="ss-desk-art"
                viewBox="0 0 500 285"
                fill="none"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
              >
                {"\n              "}
                <defs>
                  {"\n                "}
                  <pattern
                    id="paper-lines"
                    width="16"
                    height="16"
                    patternUnits="userSpaceOnUse"
                  >
                    {"\n                  "}
                    <path
                      d="M0 15.5H16"
                      stroke="#B93B2C"
                      strokeOpacity=".13"
                    ></path>
                    {"\n                "}
                  </pattern>
                  {"\n              "}
                </defs>
                {"\n              "}
                <path
                  d="M48 184C48 128 129 75 248 75C367 75 450 120 450 175C450 230 367 266 248 266C129 266 48 239 48 184Z"
                  fill="#B93B2C"
                ></path>
                {"\n              "}
                <path
                  d="M48 171C48 115 129 63 248 63C367 63 450 107 450 162C450 217 367 253 248 253C129 253 48 226 48 171Z"
                  fill="#FFF7E5"
                  stroke="#B93B2C"
                  strokeWidth="3"
                ></path>
                {"\n              "}
                <path
                  d="M198 74L205 20Q206 14 213 15L304 28Q309 29 309 35L303 89"
                  fill="#BFD0AE"
                  stroke="#B93B2C"
                  strokeWidth="3"
                  strokeLinejoin="round"
                ></path>
                {"\n              "}
                <path
                  d="M211 26L298 38L293 77L207 65Z"
                  fill="#FFF7E5"
                  stroke="#B93B2C"
                  strokeWidth="2.5"
                ></path>
                {"\n              "}
                <path
                  d="M197 74L303 89L321 111Q322 115 316 116L204 101L197 74Z"
                  fill="#BFD0AE"
                  stroke="#B93B2C"
                  strokeWidth="3"
                  strokeLinejoin="round"
                ></path>
                {"\n              "}
                <path
                  d="M245 49L252 56L269 44"
                  stroke="#B93B2C"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                {"\n              "}
                <path
                  d="M214 85L288 95M244 94L265 97"
                  stroke="#B93B2C"
                  strokeWidth="2"
                  strokeLinecap="round"
                ></path>
                {"\n              "}
                <g transform="rotate(-12 204 175)">
                  {"\n                "}
                  <path
                    d="M144 124H229V223H144Z"
                    fill="#F8C86B"
                    stroke="#B93B2C"
                    strokeWidth="2.5"
                  ></path>
                  {"\n                "}
                  <path
                    d="M150 117H235V216H150Z"
                    fill="#FFF7E5"
                    stroke="#B93B2C"
                    strokeWidth="2.5"
                  ></path>
                  {"\n                "}
                  <path
                    d="M150 117H235V216H150Z"
                    fill="url(#paper-lines)"
                  ></path>
                  {"\n                "}
                  <path
                    d="M164 117V216M155 126H160M155 143H160M155 160H160M155 177H160M155 194H160"
                    stroke="#B93B2C"
                    strokeWidth="2"
                  ></path>
                  {"\n                "}
                  <path
                    d="M178 138Q189 129 200 139Q214 151 222 137M177 164H218M177 178H207"
                    stroke="#B93B2C"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  ></path>
                  {"\n              "}
                </g>
                {"\n              "}
                <g transform="rotate(13 334 164)">
                  {"\n                "}
                  <path
                    d="M286 132H360V193H286Z"
                    fill="#F8C86B"
                    stroke="#B93B2C"
                    strokeWidth="2.5"
                  ></path>
                  {"\n                "}
                  <path
                    d="M299 151H345M299 163H337M299 175H323"
                    stroke="#B93B2C"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  ></path>
                  {"\n              "}
                </g>
                {"\n              "}
                <path
                  d="M384 109L404 90L422 108L403 126Z"
                  fill="#D7E2C4"
                  stroke="#B93B2C"
                  strokeWidth="2.5"
                ></path>
                {"\n              "}
                <path
                  d="M373 213L392 196L407 213L389 230Z"
                  fill="#E8A68E"
                  stroke="#B93B2C"
                  strokeWidth="2.5"
                ></path>
                {"\n              "}
                <path
                  d="M268 197L278 193L294 237L283 241Z"
                  fill="#F8C86B"
                  stroke="#B93B2C"
                  strokeWidth="2.5"
                ></path>
                {"\n              "}
                <path
                  d="M268 197L267 184L278 193M283 241L288 251L294 237"
                  fill="#FFF7E5"
                  stroke="#B93B2C"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                ></path>
                {"\n              "}
                <path
                  d="M0 84L71 111L97 103C104 100 109 106 105 112L99 120L122 116C130 115 133 121 128 126L112 138L120 141C127 146 124 151 118 151L89 149L69 139L0 123Z"
                  fill="#EFA58A"
                  stroke="#B93B2C"
                  strokeWidth="3"
                  strokeLinejoin="round"
                ></path>
                {"\n              "}
                <path
                  d="M0 81L46 98L37 137L0 128"
                  fill="#BFD0AE"
                  stroke="#B93B2C"
                  strokeWidth="3"
                ></path>
                {"\n              "}
                <path
                  d="M43 109L39 124"
                  stroke="#B93B2C"
                  strokeWidth="2"
                ></path>
                {"\n              "}
                <path
                  d="M500 38L422 54L397 41C392 37 386 41 388 47L397 60L376 65C366 69 367 75 374 76L389 75L376 83C369 88 374 94 382 91L403 83L425 83L500 69"
                  fill="#EFA58A"
                  stroke="#B93B2C"
                  strokeWidth="3"
                  strokeLinejoin="round"
                ></path>
                {"\n              "}
                <path
                  d="M500 32L456 42L464 85L500 77"
                  fill="#F8C86B"
                  stroke="#B93B2C"
                  strokeWidth="3"
                ></path>
                {"\n              "}
                <path
                  d="M460 55L463 69"
                  stroke="#B93B2C"
                  strokeWidth="2"
                ></path>
                {"\n              "}
                <path
                  d="M116 285L135 238L160 214L169 199C173 193 179 195 179 202L174 217L190 209C197 206 202 213 197 219L183 230L181 247L163 285"
                  fill="#EFA58A"
                  stroke="#B93B2C"
                  strokeWidth="3"
                  strokeLinejoin="round"
                ></path>
                {"\n              "}
                <path
                  d="M111 285L126 253L176 268L170 285"
                  fill="#C6D6C5"
                  stroke="#B93B2C"
                  strokeWidth="3"
                ></path>
                {"\n              "}
                <path
                  d="M95 66Q108 49 129 56M105 73Q118 61 134 67M333 18L339 4M344 28L359 22"
                  stroke="#B93B2C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                ></path>
                {"\n            "}
              </svg>
              {"\n            "}
              <div className="ss-cover-bottom" aria-hidden="true">
                {"\n              "}
                <span>{"3 LOCAL BUSINESSES"}</span>
                <span className="ss-cover-separator">{"/"}</span>
                <span>{"1 WINNING TEAM"}</span>
                {"\n            "}
              </div>
              {"\n          "}
            </div>
            {"\n          "}
            <span className="ss-poster-caption">
              {"Student challenge day · Raleigh, NC"}
            </span>
            {"\n        "}
          </div>
          {"\n        "}
          <div className="ss-about-copy">
            {"\n          "}
            <h2 id="about-title">{"What’s SolveSprint?"}</h2>
            {"\n          "}
            <p>
              {
                "\n            Your team competes in three 90-minute rounds. Each round brings\n            a new challenge from a different local business, followed by time\n            for the judges to review and score your solution.\n          "
              }
            </p>
            {"\n          "}
            <p>
              {
                "\n            Your solution could be a proposal, a design, a campaign, or a prototype.\n            Scores from all three rounds are added together. The team with\n            the highest combined score wins the grand award at the end.\n          "
              }
            </p>
            {"\n          "}
            <div className="ss-handwritten-note">
              {"\n            "}
              <span className="ss-note-underline">
                {"You don’t have to be a coder."}
              </span>
              {"\n            "}
              <p>{"Research, writing, design, and presenting count, too."}</p>
              {"\n          "}
            </div>
            {"\n          "}
            <a className="ss-text-link" href="#the-day">
              {"Here’s how the day works "}
            </a>
            {"\n        "}
          </div>
          {"\n      "}
        </section>
        {"\n      "}
        <section
          id="the-day"
          className="ss-day-section ss-section-space"
          aria-labelledby="day-title"
        >
          {"\n        "}
          <div className="ss-page-width">
            {"\n          "}
            <div className="ss-section-heading ss-centered">
              {"\n            "}
              <h2 id="day-title">{"How the day works"}</h2>
              {"\n            "}
              <p>{"Tentative schedule: 10:00 AM – 4:45 PM at NC State University."}</p>
              {"\n          "}
            </div>
            {"\n          "}
            <div className="ss-day-cards">
              {"\n            "}
              <article className="ss-day-card ss-meet-card">
                {"\n              "}
                <div className="ss-card-illustration" aria-hidden="true">
                  {"\n                "}
                  <svg viewBox="0 0 300 170" fill="none">
                    {"\n                  "}
                    <path
                      d="M28 139H274"
                      stroke="#B93B2C"
                      strokeWidth="2"
                      strokeLinecap="round"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M69 136V62H231V136"
                      fill="#FFF8EC"
                      stroke="#B93B2C"
                      strokeWidth="2.5"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M56 63L71 31H230L245 63"
                      fill="#F4B294"
                      stroke="#B93B2C"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M56 63H245V77C245 90 224 90 224 77C224 90 203 90 203 77C203 90 182 90 182 77C182 90 161 90 161 77C161 90 140 90 140 77C140 90 119 90 119 77C119 90 98 90 98 77C98 90 77 90 77 77C77 90 56 90 56 77V63Z"
                      fill="#F8D987"
                      stroke="#B93B2C"
                      strokeWidth="2.5"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M91 99H130V136H91Z"
                      fill="#E1E8D0"
                      stroke="#B93B2C"
                      strokeWidth="2"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M151 100H210V121H151Z"
                      fill="#F7DFCC"
                      stroke="#B93B2C"
                      strokeWidth="2"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M180 100V121M125 117H126M82 45H217"
                      stroke="#B93B2C"
                      strokeWidth="2"
                      strokeLinecap="round"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M259 105C247 89 250 78 258 74C264 69 270 76 268 83C279 74 287 80 285 88C284 95 270 101 259 105Z"
                      fill="#A5BC94"
                      stroke="#B93B2C"
                      strokeWidth="2"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M259 105L267 137M47 124L45 137"
                      stroke="#B93B2C"
                      strokeWidth="2"
                    ></path>
                    {"\n                  "}
                    <circle
                      cx="46"
                      cy="117"
                      r="9"
                      fill="#F4B294"
                      stroke="#B93B2C"
                      strokeWidth="2"
                    ></circle>
                    {"\n                "}
                  </svg>
                  {"\n              "}
                </div>
                {"\n              "}
                <div className="ss-day-card-body">
                  {"\n                "}
                  <div className="ss-step-label">
                    <span>{"01"}</span>
                  </div>
                  {"\n                "}
                  <h3>{"Meet the businesses."}</h3>
                  {"\n                "}
                  <p>
                    {
                      "\n                  Each business brings a different challenge. Every team competes\n                  in all three rounds, with one business featured per round.\n                "
                    }
                  </p>
                  {"\n              "}
                </div>
                {"\n            "}
              </article>
              {"\n            "}
              <article className="ss-day-card ss-make-card">
                {"\n              "}
                <div className="ss-card-illustration" aria-hidden="true">
                  {"\n                "}
                  <svg viewBox="0 0 300 170" fill="none">
                    {"\n                  "}
                    <g transform="rotate(-9 145 88)">
                      {"\n                    "}
                      <path
                        d="M69 24H205V147H69Z"
                        fill="#F8D987"
                        stroke="#B93B2C"
                        strokeWidth="2.5"
                      ></path>
                      {"\n                    "}
                      <path
                        d="M77 17H213V140H77Z"
                        fill="#FFF8EC"
                        stroke="#B93B2C"
                        strokeWidth="2.5"
                      ></path>
                      {"\n                    "}
                      <path
                        d="M99 17V140M82 28H92M82 48H92M82 68H92M82 88H92M82 108H92M82 128H92"
                        stroke="#B93B2C"
                        strokeWidth="2"
                      ></path>
                      {"\n                    "}
                      <path
                        d="M116 37H190M116 54H176M116 72H190"
                        stroke="#B93B2C"
                        strokeOpacity=".3"
                        strokeWidth="2"
                        strokeLinecap="round"
                      ></path>
                      {"\n                    "}
                      <path
                        d="M125 102L141 89L153 109L175 91L190 115H117L125 102Z"
                        fill="#D9E4C9"
                        stroke="#B93B2C"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      ></path>
                      {"\n                  "}
                    </g>
                    {"\n                  "}
                    <path
                      d="M217 56L229 51L254 127L242 131Z"
                      fill="#F8D987"
                      stroke="#B93B2C"
                      strokeWidth="2.5"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M217 56L216 41L229 51M242 131L251 141L254 127"
                      fill="#FFF8EC"
                      stroke="#B93B2C"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M26 111L43 104L48 122L30 129Z"
                      fill="#F4B294"
                      stroke="#B93B2C"
                      strokeWidth="2"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M242 23L247 12M254 32L267 28"
                      stroke="#B93B2C"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    ></path>
                    {"\n                "}
                  </svg>
                  {"\n              "}
                </div>
                {"\n              "}
                <div className="ss-day-card-body">
                  {"\n                "}
                  <div className="ss-step-label">
                    <span>{"02"}</span>
                  </div>
                  {"\n                "}
                  <h3>{"Compete in three rounds."}</h3>
                  {"\n                "}
                  <p>
                    {
                      "\n                  Your team gets 90 minutes for each business challenge. After\n                  every round, judges have time to review and score your work.\n                "
                    }
                  </p>
                  {"\n              "}
                </div>
                {"\n            "}
              </article>
              {"\n            "}
              <article className="ss-day-card ss-present-card">
                {"\n              "}
                <div className="ss-card-illustration" aria-hidden="true">
                  {"\n                "}
                  <svg viewBox="0 0 300 170" fill="none">
                    {"\n                  "}
                    <path
                      d="M70 25H237V117H70Z"
                      fill="#FFF8EC"
                      stroke="#B93B2C"
                      strokeWidth="2.5"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M65 23H242M154 117V143M135 145L154 131L175 145"
                      stroke="#B93B2C"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M97 90L120 71L145 80L170 52L203 66"
                      stroke="#B93B2C"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                    {"\n                  "}
                    <circle
                      cx="120"
                      cy="71"
                      r="4"
                      fill="#F8D987"
                      stroke="#B93B2C"
                      strokeWidth="2"
                    ></circle>
                    {"\n                  "}
                    <circle
                      cx="170"
                      cy="52"
                      r="4"
                      fill="#D9E4C9"
                      stroke="#B93B2C"
                      strokeWidth="2"
                    ></circle>
                    {"\n                  "}
                    <path
                      d="M98 41H128M98 49H117"
                      stroke="#B93B2C"
                      strokeOpacity=".4"
                      strokeWidth="2"
                      strokeLinecap="round"
                    ></path>
                    {"\n                  "}
                    <circle
                      cx="47"
                      cy="108"
                      r="12"
                      fill="#EFA58A"
                      stroke="#B93B2C"
                      strokeWidth="2"
                    ></circle>
                    {"\n                  "}
                    <path
                      d="M29 147V134C29 119 65 119 65 134V147M64 131L84 114"
                      fill="#D9E4C9"
                      stroke="#B93B2C"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    ></path>
                    {"\n                  "}
                    <path
                      d="M250 68L264 59M250 54L255 42"
                      stroke="#B93B2C"
                      strokeWidth="2"
                      strokeLinecap="round"
                    ></path>
                    {"\n                "}
                  </svg>
                  {"\n              "}
                </div>
                {"\n              "}
                <div className="ss-day-card-body">
                  {"\n                "}
                  <div className="ss-step-label">
                    <span>{"03"}</span>
                  </div>
                  {"\n                "}
                  <h3>{"Go for the grand win."}</h3>
                  {"\n                "}
                  <p>
                    {
                      "\n                  Your three round scores are added together. The highest total\n                  wins the grand award at the end of the day.\n                  Prizes are to be announced.\n                "
                    }
                  </p>
                  {"\n              "}
                </div>
                </article>
              {"\n          "}
            </div>
            {"\n\n          "}
            <div className="ss-schedule-wrapper">
              {"\n            "}
              <div className="ss-schedule-header">
                {"\n              "}
                <div className="ss-schedule-header-left">
                  {"\n                "}
                  <span className="ss-eyebrow">{"TENTATIVE SCHEDULE"}</span>
                  {"\n                "}
                  <h3>{"The plan for the day"}</h3>
                  {"\n                "}
                  <p>{"Every team takes on all three businesses, with 90 minutes per challenge. Judges score each round separately. The three scores are added together to decide the grand winner."}</p>
                  {"\n              "}
                </div>
                {"\n              "}
                <div className="ss-schedule-pills">
                  {"\n                "}
                  <span className="ss-schedule-pill is-ncsu">{"🐺 Hosted at NC State"}</span>
                  {"\n                "}
                  <span className="ss-schedule-pill">{"⏱️ 10:00 AM – 4:45 PM"}</span>
                  {"\n                "}
                  <span className="ss-schedule-pill">{"🍕 Free Lunch Included"}</span>
                  {"\n              "}
                </div>
                {"\n            "}
              </div>
              {"\n\n            "}
              <div className="ss-schedule-list">
                {"\n              "}
                <div className="ss-schedule-item">
                  {"\n                "}
                  <div className="ss-schedule-time">{"10:00 – 10:15 AM"}</div>
                  {"\n                "}
                  <div className="ss-schedule-info">
                    {"\n                  "}
                    <h4>{"Welcome to SolveSprint"}</h4>
                    {"\n                  "}
                    <p>{"Meet the organizers and learn how the three business challenges and round-by-round scoring will work."}</p>
                    {"\n                "}
                  </div>
                  {"\n                "}
                  <span className="ss-schedule-tag">{"Welcome"}</span>
                  {"\n              "}
                </div>
                {"\n\n              "}
                <div className="ss-schedule-item">
                  {"\n                "}
                  <div className="ss-schedule-time">{"10:15 – 10:25 AM"}</div>
                  {"\n                "}
                  <div className="ss-schedule-info">
                    {"\n                  "}
                    <h4>{"Find your team"}</h4>
                    {"\n                  "}
                    <p>{"Join a team of 2–4 students. Your team will compete in all three business challenges."}</p>
                    {"\n                "}
                  </div>
                  {"\n                "}
                  <span className="ss-schedule-tag">{"Teams"}</span>
                  {"\n              "}
                </div>
                {"\n\n              "}
                <div className="ss-schedule-item is-sprint">
                  {"\n                "}
                  <div className="ss-schedule-time">{"10:30 AM – 12:00 PM"}</div>
                  {"\n                "}
                  <div className="ss-schedule-info">
                    {"\n                  "}
                    <h4>{"Round 1: Business 1"}</h4>
                    {"\n                  "}
                    <p>{"Take on the first business’s challenge. Your team has 90 minutes to develop and finish its solution for this round."}</p>
                    {"\n                "}
                  </div>
                  {"\n                "}
                  <span className="ss-schedule-tag">{"90-minute round"}</span>
                  {"\n              "}
                </div>
                {"\n\n              "}
                <div className="ss-schedule-item is-lunch">
                  {"\n                "}
                  <div className="ss-schedule-time">{"12:00 – 12:30 PM"}</div>
                  {"\n                "}
                  <div className="ss-schedule-info">
                    {"\n                  "}
                    <h4>{"Round 1 judging & lunch"}</h4>
                    {"\n                  "}
                    <p>{"Judges review and score each team’s solution to Business 1’s challenge while students break for lunch."}</p>
                    {"\n                "}
                  </div>
                  {"\n                "}
                  <span className="ss-schedule-tag">{"Round 1 scoring"}</span>
                  {"\n              "}
                </div>
                {"\n\n              "}
                <div className="ss-schedule-item is-sprint">
                  {"\n                "}
                  <div className="ss-schedule-time">{"12:30 – 2:00 PM"}</div>
                  {"\n                "}
                  <div className="ss-schedule-info">
                    {"\n                  "}
                    <h4>{"Round 2: Business 2"}</h4>
                    {"\n                  "}
                    <p>{"A new business brings a new challenge. Your team gets another 90 minutes to develop a solution for Business 2."}</p>
                    {"\n                "}
                  </div>
                  {"\n                "}
                  <span className="ss-schedule-tag">{"90-minute round"}</span>
                  {"\n              "}
                </div>
                {"\n\n              "}
                <div className="ss-schedule-item is-judge">
                  {"\n                "}
                  <div className="ss-schedule-time">{"2:00 – 2:30 PM"}</div>
                  {"\n                "}
                  <div className="ss-schedule-info">
                    {"\n                  "}
                    <h4>{"Round 2 judging"}</h4>
                    {"\n                  "}
                    <p>{"Judges review and score each team’s solution to Business 2’s challenge before the final round begins."}</p>
                    {"\n                "}
                  </div>
                  {"\n                "}
                  <span className="ss-schedule-tag">{"Round 2 scoring"}</span>
                  {"\n              "}
                </div>
                {"\n\n              "}
                <div className="ss-schedule-item is-sprint">
                  {"\n                "}
                  <div className="ss-schedule-time">{"2:30 – 4:00 PM"}</div>
                  {"\n                "}
                  <div className="ss-schedule-info">
                    {"\n                  "}
                    <h4>{"Round 3: Business 3"}</h4>
                    {"\n                  "}
                    <p>{"Take on the third business’s challenge. Your team has 90 minutes to develop its solution for the final round."}</p>
                    {"\n                "}
                  </div>
                  {"\n                "}
                  <span className="ss-schedule-tag">{"90-minute round"}</span>
                  {"\n              "}
                </div>
                {"\n\n              "}
                <div className="ss-schedule-item is-judge">
                  {"\n                "}
                  <div className="ss-schedule-time">{"4:00 – 4:30 PM"}</div>
                  {"\n                "}
                  <div className="ss-schedule-info">
                    {"\n                  "}
                    <h4>{"Round 3 judging"}</h4>
                    {"\n                  "}
                    <p>{"Judges score each team’s solution to Business 3’s challenge, then add the scores from all three rounds."}</p>
                    {"\n                "}
                  </div>
                  {"\n                "}
                  <span className="ss-schedule-tag">{"Round 3 scoring"}</span>
                  {"\n              "}
                </div>
                {"\n\n              "}
                <div className="ss-schedule-item is-awards">
                  {"\n                "}
                  <div className="ss-schedule-time">{"4:30 – 4:45 PM"}</div>
                  {"\n                "}
                  <div className="ss-schedule-info">
                    {"\n                  "}
                    <h4>{"Grand awards & wrap-up"}</h4>
                    {"\n                  "}
                    <p>{"The team with the highest combined score across all three business challenges wins the grand award. Prize details are to be announced."}</p>
                    {"\n                "}
                  </div>
                  {"\n                "}
                  <span className="ss-schedule-tag">{"Awards"}</span>
                  {"\n              "}
                </div>
                {"\n            "}
              </div>
              {"\n          "}
            </div>
            {"\n        "}
          </div>
          {"\n      "}
        </section>
        {"\n      "}
        <section
          id="businesses"
          className="ss-lineup-section ss-page-width"
          aria-labelledby="lineup-title"
        >
          {"\n        "}
          <div className="ss-lineup-ticket">
            {"\n          "}
            <div className="ss-lineup-art" aria-hidden="true">
              {"\n            "}
              <span>{"01"}</span>
              <span>{"02"}</span>
              <span>{"03"}</span>
              {"\n          "}
            </div>
            {"\n          "}
            <div className="ss-lineup-copy">
              {"\n            "}
              <h2 id="lineup-title">{"The businesses"}</h2>
              {"\n            "}
              <p>
                {
                  "\n              The three company names and their challenge briefs are to be\n              announced.\n            "
                }
              </p>
              {"\n          "}
            </div>
            {"\n          "}
            <a
              className="ss-text-link"
              href="mailto:avighna.khare1@gmail.com?subject=SolveSprint%20Business%20Interest"
            >
              {"Bring a challenge\n            "}
              <svg
                className="ss-icon ss-icon-external"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                {"\n              "}
                <path
                  d="M11 3h6v6M17 3l-8 8M8 4H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </a>
            {"\n        "}
          </div>
          {"\n      "}
        </section>
        {"\n      "}
        <section
          id="people"
          className="ss-people-section ss-section-space ss-page-width"
          aria-labelledby="people-title"
        >
          {"\n        "}
          <figure className="ss-campus-photo">
            {"\n          "}
            <div className="ss-photo-tab" aria-hidden="true">
              {"A LOOK AROUND CAMPUS"}
            </div>
            {"\n          "}
            <img
              src="/design-concept/assets/students.webp"
              width="1200"
              height="863"
              alt="Students collaborating at NC State’s Entrepreneurship Garage"
              loading="lazy"
            />
            {"\n          "}
            <figcaption>
              {"\n            Inside the Entrepreneurship Garage"}
              <span>{"NC State Entrepreneurship · Photo: Lloyd Pugh"}</span>
              <a
                href="https://entrepreneurship.ncsu.edu/news/2025/03/13/the-albright-entrepreneurship-garage-is-a-space-for-collaboration-teamwork-and-more/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {"Photo story\n              "}
                <svg
                  className="ss-icon ss-icon-external"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  {"\n                "}
                  <path
                    d="M11 3h6v6M17 3l-8 8M8 4H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <span className="ss-sr-only">{" (opens in a new tab)"}</span>
              </a>
              {"\n          "}
            </figcaption>
            {"\n        "}
          </figure>
          {"\n        "}
          <div className="ss-people-copy">
            {"\n          "}
            <h2 id="people-title">{"Meet the organizers."}</h2>
            {"\n          "}
            <p>
              {"Have a question before you sign up?"}
              <br />
              {"Send us a note."}
            </p>
            {"\n          "}
            <div className="ss-organizer-list">
              {"\n            "}
              <div className="ss-organizer">
                {"\n              "}
                <img
                  src="/images/about/avighna-khare.png"
                  width="72"
                  height="72"
                  alt="Avighna Khare"
                />
                {"\n              "}
                <div>
                  {"\n                "}
                  <h3>{"Avighna Khare"}</h3>
                  {"\n                "}
                  <span>{"Co-founder"}</span>
                  {"\n              "}
                </div>
                {"\n            "}
              </div>
              {"\n            "}
              <div className="ss-organizer">
                {"\n              "}
                <img
                  src="/images/about/kavish-shah.png"
                  width="72"
                  height="72"
                  alt="Kavish Shah"
                />
                {"\n              "}
                <div>
                  {"\n                "}
                  <h3>{"Kavish Shah"}</h3>
                  {"\n                "}
                  <span>{"Co-founder"}</span>
                  {"\n              "}
                </div>
                {"\n            "}
              </div>
              {"\n          "}
            </div>
            {"\n          "}
            <a className="ss-text-link" href="mailto:avighna.khare1@gmail.com">
              {"Email the organizers\n            "}
              <svg
                className="ss-icon ss-icon-external"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                {"\n              "}
                <path
                  d="M11 3h6v6M17 3l-8 8M8 4H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </a>
            {"\n        "}
          </div>
          {"\n      "}
        </section>
        {"\n      "}
        <section
          id="questions"
          className="ss-faq-section ss-section-space"
          aria-labelledby="faq-title"
        >
          {"\n        "}
          <img
            className="ss-botanical ss-botanical-left"
            src="/design-concept/assets/garden-sprig.svg"
            width="260"
            height="450"
            alt=""
            loading="lazy"
          />
          <img
            className="ss-botanical ss-botanical-right"
            src="/design-concept/assets/garden-sprig.svg"
            width="260"
            height="450"
            alt=""
            loading="lazy"
          />
          {"\n        "}
          <div className="ss-faq-inner ss-page-width">
            {"\n          "}
            <div className="ss-faq-heading">
              {"\n            "}
              <h2 id="faq-title">{"Good to know."}</h2>
              {"\n            "}
              <p>
                {
                  "\n              Dates, admission details, and prizes are still to be announced.\n            "
                }
              </p>
              {"\n            "}
              <a
                className="ss-text-link"
                href="mailto:avighna.khare1@gmail.com"
              >
                {"Ask something else\n              "}
                <svg
                  className="ss-icon ss-icon-external"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  {"\n                "}
                  <path
                    d="M11 3h6v6M17 3l-8 8M8 4H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </a>
              {"\n          "}
            </div>
            {"\n          "}
            <div className="ss-faq-list">
              <details>
                <summary>How is the grand winner chosen?<span aria-hidden="true">+</span></summary>
                <p>Every team competes in all three business challenges. Each round lasts 90 minutes, followed by time for judges to review and score that round. Your Round 1, Round 2, and Round 3 scores are added together. The team with the highest total wins the grand award at the end of the day.</p>
              </details>
              {"\n            "}
              <details>
                {"\n              "}
                <summary>
                  {"\n                Can I come without a team?"}
                  <span aria-hidden="true">{"+"}</span>
                  {"\n              "}
                </summary>
                {"\n              "}
                <p>
                  {
                    "\n                Yes, you can fill out the interest form on your own. Team sizes\n                and team formation details will be shared when registration\n                opens.\n              "
                  }
                </p>
                {"\n            "}
              </details>
              {"\n            "}
              <details>
                {"\n              "}
                <summary>
                  {"\n                Do I need coding experience?"}
                  <span aria-hidden="true">{"+"}</span>
                  {"\n              "}
                </summary>
                {"\n              "}
                <p>
                  {
                    "\n                No. Your team can make a proposal, design, campaign, or\n                prototype. You can contribute through research, writing, design,\n                or presenting too.\n              "
                  }
                </p>
                {"\n            "}
              </details>
              {"\n            "}
              <details>
                {"\n              "}
                <summary>
                  {"\n                When and where is it happening?"}
                  <span aria-hidden="true">{"+"}</span>
                  {"\n              "}
                </summary>
                {"\n              "}
                <p>
                  {
                    "\n                At NC State University in Raleigh. Tentative event hours are\n                10:00 AM to 4:45 PM. Each business has its own 90-minute challenge,\n                followed by judging. Scores from all three rounds decide the grand winner.\n                Specific date, building, and room details will be announced soon.\n              "
                  }
                </p>
                {"\n            "}
              </details>
              {"\n            "}
              <details>
                {"\n              "}
                <summary>
                  {"\n                What does it cost? What are the prizes?"}
                  <span aria-hidden="true">{"+"}</span>
                  {"\n              "}
                </summary>
                {"\n              "}
                <p>
                  {
                    "\n                Admission details and prizes are to be announced. We’ll publish\n                them before registration opens.\n              "
                  }
                </p>
                {"\n            "}
              </details>
              {"\n            "}
              <details>
                {"\n              "}
                <summary>
                  {"\n                Does the interest form reserve a spot?"}
                  <span aria-hidden="true">{"+"}</span>
                  {"\n              "}
                </summary>
                {"\n              "}
                <p>
                  {
                    "\n                It lets us know you’re interested. Formal registration and any\n                admission details will be shared separately.\n              "
                  }
                </p>
                {"\n            "}
              </details>
              {"\n          "}
            </div>
            {"\n        "}
          </div>
          {"\n      "}
        </section>
        {"\n      "}
        <section
          className="ss-join-section ss-section-space ss-page-width"
          aria-labelledby="join-title"
        >
          {"\n        "}
          <div className="ss-join-note">
            {"\n          "}
            <div>
              {"\n            "}
              <h2 id="join-title">{"Get the event details."}</h2>
              {"\n            "}
              <p>
                {
                  "\n              Add your name to the student interest form. We’ll send the date\n              and registration information when they’re ready.\n            "
                }
              </p>
              {"\n          "}
            </div>
            {"\n          "}
            <div className="ss-join-action">
              {"\n            "}
              <a
                className="ss-button ss-button-red"
                href="https://forms.gle/rwwLtgW6pSrJAxuHA"
                target="_blank"
                rel="noopener noreferrer"
              >
                {"Get event updates\n              "}
                <svg
                  className="ss-icon ss-icon-external"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  {"\n                "}
                  <path
                    d="M11 3h6v6M17 3l-8 8M8 4H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <span className="ss-sr-only">{" (opens in a new tab)"}</span>
              </a>
              <small>{"Opens the student interest form"}</small>
              {"\n          "}
            </div>
            {"\n        "}
          </div>
          {"\n      "}
        </section>
        {"\n    "}
      </main>
      {"\n    "}
      <footer className="ss-site-footer">
        {"\n      "}
        <div className="ss-footer-inner ss-page-width">
          {"\n        "}
          <div>
            {"\n          "}
            <a className="ss-wordmark" href="#top">
              {"solvesprint"}
            </a>
            {"\n          "}
            <p>{"A student challenge day in Raleigh, NC."}</p>
            {"\n        "}
          </div>
          {"\n        "}
          <nav aria-label="Get involved">
            {"\n          "}
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdegSPqSJDPExL3szxtFmfEmC0Flkre3QbcQHnxnzQOEyLu8g/viewform"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"Volunteer interest\n            "}
              <svg
                className="ss-icon ss-icon-external"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                {"\n              "}
                <path
                  d="M11 3h6v6M17 3l-8 8M8 4H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              <span className="ss-sr-only">{" (opens in a new tab)"}</span>
            </a>
            <a href="mailto:avighna.khare1@gmail.com?subject=SolveSprint%20Business%20Interest">
              {"For local businesses\n            "}
              <svg
                className="ss-icon ss-icon-external"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                {"\n              "}
                <path
                  d="M11 3h6v6M17 3l-8 8M8 4H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </a>
            <a href="mailto:avighna.khare1@gmail.com">
              {"Say hello\n            "}
              <svg
                className="ss-icon ss-icon-external"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                {"\n              "}
                <path
                  d="M11 3h6v6M17 3l-8 8M8 4H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </a>
            {"\n        "}
          </nav>
          {"\n        "}
          <span className="ss-copyright">{"© 2026 SolveSprint"}</span>
          <a
            className="ss-skyline-credit"
            href="https://www.visitraleigh.com/meetings-and-conventions/convention-services/meeting-planners-digital-marketing-tool-kit/photos-and-video/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {"Skyline reference: Bryan Regan / visitRaleigh.com"}
            <span className="ss-sr-only">
              {"\n            (opens in a new tab)"}
            </span>
          </a>
          {"\n      "}
        </div>
        {"\n    "}
      </footer>
      {"\n  "}
    </div>
  );
}
