const ink = "#161d22";
const skin = "#ffcfad";
const shadow = "#ed926e";

function Lea() {
  return (
    <>
      <path fill={ink} d="M37 106Q18 76 41 45C61 16 111 15 129 40Q143 53 130 75L99 129H47Z" />
      <circle cx="45" cy="38" r="30" fill={ink} />
      <path
        d="M20 26Q47 27 52 62M28 17Q53 23 62 55M39 14Q66 23 69 44M32 44Q46 48 45 64"
        stroke="#647075"
        strokeWidth="1.5"
      />
      <path d="M29 66Q45 40 73 37" stroke="var(--pink)" strokeWidth="6" />
      <path
        fill={skin}
        d="M75 95L67 126 41 141Q94 192 127 143L102 130 103 116Q136 120 136 89L146 85 134 67Q134 48 116 38Q102 64 79 64L76 80C53 58 47 94 75 95Z"
      />
      <path fill={shadow} stroke="none" d="M102 114Q84 110 79 100Q86 121 101 125Z" />
      <path d="M104 116Q93 115 87 110M65 82Q72 81 72 88M119 98Q127 102 134 96" />
      <circle cx="70" cy="96" r="7" fill="var(--yellow)" />
      <path d="M107 61Q113 57 120 59M80 76L100 71" />
      <ellipse cx="116" cy="73" rx="16" ry="15" fill="#ffffff38" strokeWidth="3.8" />
      <path d="M133 69L141 67" strokeWidth="4" />
      <ellipse cx="121" cy="73" rx="2.8" ry="5" fill={ink} stroke="none" />
      <path d="M106 82L118 64M110 85L115 77" stroke="white" strokeWidth="2" />
      <path fill="var(--pink)" d="M4 197Q5 144 60 128Q93 156 112 133Q149 144 156 197Z" />
      <path d="M58 127Q92 158 114 132M63 121Q89 145 109 129" strokeWidth="5" />
      <path d="M39 152L55 187M122 157L133 190" />
      <path d="M18 146L154 170M13 160L154 184M18 174L154 198" strokeWidth="6" />
    </>
  );
}
function Sam() {
  return (
    <>
      <path
        d="M63 102C40 101 48 81 52 72Q24 62 45 44Q38 22 64 24Q77 0 98 18Q118 0 133 25Q161 24 155 50Q175 64 156 82Q166 105 136 109L131 123 67 114Z"
        fill={ink}
      />
      <path
        d="M59 50Q77 62 96 48Q94 64 113 66L115 80C132 59 148 89 124 96L129 128 157 143 84 170 89 115Q54 119 56 93L45 88 55 73Z"
        fill="#c57852"
      />
      <path d="M90 114Q105 112 115 104L89 128Z" fill="#9c5037" stroke="none" />
      <path d="M86 115Q97 114 103 111M124 87Q126 80 132 81M64 65Q71 60 80 65M57 99Q68 105 77 97" />
      <ellipse cx="69" cy="77" rx="3" ry="5" fill={ink} stroke="none" />
      <path strokeDasharray="1 5" d="M81 86H97M85 91H96" />
      <path
        d="M55 39Q60 28 72 34Q77 17 95 27M111 24Q124 19 126 36Q145 33 144 50"
        stroke="#647075"
        strokeWidth="2"
      />
      <path d="M124 94V101" stroke="var(--yellow)" strokeWidth="4" />
      <path
        d="M38 193Q39 151 74 138L79 123 91 120Q87 139 103 139L124 117Q158 106 164 129Q168 139 153 148Q174 156 181 197Z"
        fill="var(--yellow)"
      />
      <path d="M79 123L95 145 103 139M99 145Q128 127 146 131M153 148L146 144M137 159L128 189M71 160L67 189" />
      <path d="M85 148L81 175M105 150L107 185" strokeWidth="4" />
    </>
  );
}

export function Portrait({ admin = false }: { admin?: boolean }) {
  const id = admin ? "lea" : "sam";
  return (
    <svg
      viewBox="0 0 180 190"
      aria-hidden="true"
      fill="none"
      stroke={ink}
      strokeWidth="2.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <clipPath id={id}>
          <path d="M0 0H180V100a90 90 0 0 1-180 0Z" />
        </clipPath>
        <pattern id={`stripe-${id}`} width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 6L6 0" strokeWidth="1" opacity=".42" />
        </pattern>
      </defs>
      <circle cx="90" cy="100" r="89" fill={admin ? "var(--coral)" : "#ff93c9"} />
      <circle cx="90" cy="100" r="89" fill={`url(#stripe-${id})`} />
      <g clipPath={`url(#${id})`}>{admin ? <Lea /> : <Sam />}</g>
    </svg>
  );
}
