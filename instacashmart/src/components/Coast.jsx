// A coastal pickup illustration drawn in layers, from the skyline to the shore.
export function Coast() {
  return (
    <svg className="coast" viewBox="0 0 560 340" aria-hidden="true">
      <defs>
        <linearGradient id="sea" x2="0" y2="1"><stop stopColor="#75d9ca"/><stop offset="1" stopColor="#b7eee2"/></linearGradient>
        <linearGradient id="pin" x2=".7" y2="1"><stop stopColor="#12bc82"/><stop offset="1" stopColor="#007453"/></linearGradient>
        <pattern id="glass" width="11" height="13" patternUnits="userSpaceOnUse"><rect x="3" y="4" width="5" height="7" rx="1" fill="#dafff5"/></pattern>
        <g id="palm" fill="#075a4c">
          <path d="M-4 0Q9-57 0-112Q17-88 6 0"/>
          <path d="M0-108Q-33-131-52-90Q-31-108-4-104Q-43-100-34-66Q-20-93 2-103Q25-92 27-65Q40-95 6-108Q36-107 53-93Q42-126 5-111Q20-139 44-135Q15-150 0-115Q-18-146-40-133Q-17-130 0-108"/>
        </g>
      </defs>
      <circle cx="288" cy="157" r="125" fill="#fff5d6"/>
      <g fill="white"><rect x="37" y="104" width="106" height="9" rx="5"/><rect x="82" y="93" width="43" height="12" rx="6"/><rect x="374" y="61" width="98" height="9" rx="5"/></g>
      <path fill="#9dd8c9" d="M0 225v-60h24v15h21v-44h28v57h30v-30h32v15h42v-51h29v56h34v-25h19v36h36v-64h30v44h19v-58h22v43h16v-6h48v37h70v-30h60v65Z"/>
      <g fill="#4aa994"><path d="M127 225v-74h38v74m13 0v-30h33v30m82 0v-46h35v46m12 0v-83h37v83m8 0v-57h28v57"/><path fill="url(#glass)" d="M130 155h32v65h-32zm213-9h31v72h-31z"/></g>
      <path fill="#278676" d="M0 204q21-30 51-9q16-21 41 4q38-30 74 4q20-9 39 7h153q24-28 47-9q32-32 59-8q63-46 96-4v41H0Z"/>
      <g transform="translate(440 218)">
        <path fill="#fff" d="M-22 0l10-135h24L22 0Z"/>
        <path fill="#f37550" d="M-19-33l2-28h34l2 28zm5-68l2-32h24l2 32z"/>
        <path fill="#104d46" d="M-19-129v-7h38v7zm6-8v-21h26v21zm-5-21l18-14l18 14zM-5 0v-16H5V0"/>
        <path fill="#ffdc86" d="M-8-141v-13H8v13Z"/>
      </g>
      <path fill="url(#sea)" d="M0 221h560v119H0Z"/>
      <path d="M0 219q250 7 305 44q25 14-71 23T97 340H0" fill="#ffedc7" stroke="white" strokeWidth="6"/>
      <path d="M326 243h62m-9 24h121m-160 33h71m-312-62h45m301 45h32" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      <use href="#palm" transform="translate(75 272) scale(1.24)"/><use href="#palm" transform="translate(24 278) scale(.77)"/><use href="#palm" transform="translate(510 220) scale(.67)"/>
      <path fill="#086957" d="M0 283q38-39 64-8q20-13 40 8q34-16 64 12L90 340H0Z"/>
      <path d="M166 87q8-4 16 5q3-10 14-10m165 11q7-6 14 2q2-9 11-9" stroke="#195e55" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <ellipse cx="265" cy="222" rx="36" ry="7" fill="#004d45" opacity=".23"/>
      <g className="pin-drop">
        <path d="M265 211C249 193 205 149 205 111a60 60 0 1 1 120 0c0 38-44 82-60 100Z" fill="url(#pin)" stroke="white" strokeWidth="6"/>
        <circle cx="265" cy="111" r="23" fill="white"/>
      </g>
    </svg>
  );
}
