// Small two-dimensional illustrations for the printed program.
export function Sandwich() {
  return <svg aria-hidden="true" viewBox="0 0 126 102" className="ss-sandwich" fill="none" stroke="#5c2d1f" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round">
    <path fill="#cf793f" d="M10 52 59 30l57 18-1 19-68 26Q27 85 10 68Z"/>
    <path fill="#fff4cd" d="m10 54 58-23 48 19-69 29Z"/>
    <path fill="#78914a" d="M10 45Q-1 57 19 60q-2 12 16 8 9 15 27 2 17 3 22-10 15 3 19-7 17 4 17-11L73 26Z"/>
    <path fill="#cc4930" d="m21 45 5 9q30 24 86-11l-1-12Z"/>
    <path fill="#ffbd29" d="m15 45 28 20 24-13 19 7 6-15 24-10-57-7Z"/>
    <path fill="#df9053" d="M9 31q34 10 68-17l38 7v13L47 59 9 44Z"/>
    <path fill="#fff3c2" d="M9 31 68 8q13-6 23 2 26 0 24 12L47 47Z"/>
    <path d="m56 19 9-3m3 14 8-3m-42 4 5-2m7 18 1 11m0 21v12"/>
  </svg>;
}

export function BusinessPrint({ index }: { index: number }) {
  const flower = <g>
    <path fill="#5b8958" d="M59 73Q23 73 22 43q26 0 37 30Zm4 1Q70 40 95 42 91 69 63 74Z"/>
    <path d="M60 74Q65 54 57 34M42 57l15 14m8-3 13-13"/>
    <path fill="#fff8e7" d="M54 15c14-26 24-4 14 5 26-10 23 17 4 13 17 14-5 24-12 9-13 21-28 4-15-8-27 0-17-22 1-15-12-16 5-21 8-4Z"/>
    <circle cx="57" cy="28" r="10" fill="#ffbc31"/>
    <path fill="#c8623d" d="M33 75h53l-7 29H41Z"/><path fill="#ed975a" d="M30 69h59v11H30Z"/>
    <path d="m43 84 3 13" stroke="#ffbd8b"/>
  </g>;
  const denim = <g transform="rotate(9 60 56)">
    <path d="M16 12h88v82l-44 13-44-13Z" fill="#274867"/>
    <path d="M28 35h64v43L60 93 28 78Z" fill="#527996" />
    <path d="M28 41h64M16 25h88M34 47v27l26 13 26-13V47M34 56q18 0 26 15 8-15 26-15" stroke="#ffce6b" strokeWidth="2.1" strokeDasharray="4 4"/>
    <path fill="#c1533b" d="M92 43h8v17h-8Z"/>
    <path d="M25 9h9v21h-9Zm60 0h9v21h-9Z" fill="#527996"/>
  </g>;
  const transfer = <g transform="rotate(-7 60 54)">
    <path fill="#f5c967" d="M18 23h55v70H18Z"/>
    <path fill="#fff8e7" d="M31 11h47l16 17v60H31Z"/>
    <path fill="#ef9457" d="M78 11v17h16Z"/>
    <path d="M43 27h22M43 39h37M43 51h16"/>
    <path strokeWidth="4" d="M8 62h30q9 0 9 9v4q0 9 9 9h12M59 76l9 8-9 8"/>
    <circle cx="9" cy="62" r="6" fill="#c8623d"/>
    <circle cx="90" cy="84" r="18" fill="#51855d"/><path stroke="#fff9ed" d="m82 84 6 6 11-13"/>
  </g>;
  return <svg className="ss-print" aria-hidden="true" width="120" height="114" fill="none" viewBox="0 0 120 114" stroke="#173c32" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    {[transfer, denim, flower][index]}
  </svg>;
}
