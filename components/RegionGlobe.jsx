// Ilustración decorativa de la región, sin peticiones a servicios de mapas.
export default function RegionGlobe({ className }) {
  return (
    <svg className={className} viewBox="0 0 420 320" aria-hidden="true" fill="none">
      <defs>
        <radialGradient id="ocean" cx="30%" cy="16%" r="89%">
          <stop stopColor="#8977fa" />
          <stop offset=".62" stopColor="#5230bb" />
          <stop offset="1" stopColor="#281661" />
        </radialGradient>
        <linearGradient id="rim" x2=".55" y2="1">
          <stop stopColor="#e1e1ff" />
          <stop offset="1" stopColor="#aa7bff" stopOpacity="0" />
        </linearGradient>
        <pattern id="land" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.45" fill="#ecebff" />
        </pattern>
        <clipPath id="planet"><circle cx="219" cy="166" r="144" /></clipPath>
      </defs>

      <g stroke="#cabffe" strokeOpacity=".35">
        <ellipse cx="220" cy="167" rx="210" ry="64" transform="rotate(-26 220 167)" />
        <ellipse cx="218" cy="172" rx="197" ry="77" transform="rotate(29 218 172)" strokeDasharray="3 6" />
      </g>
      <g clipPath="url(#planet)">
        <circle cx="219" cy="166" r="144" fill="url(#ocean)" />
        <g stroke="#ecebff" strokeOpacity=".17" strokeWidth=".8" transform="rotate(-12 219 166)">
          <ellipse cx="219" cy="166" rx="116" ry="144" />
          <ellipse cx="219" cy="166" rx="65" ry="144" />
          <path d="M219 22v288M75 166h288M78 120Q219 100 360 120M98 76Q219 48 340 76M78 212Q219 232 360 212M98 256Q219 284 340 256" />
        </g>
        <g fill="url(#land)">
          <path d="M90 25 190 5 268 29 263 49 247 57 241 52 233 65 218 72 216 83 207 92 211 107 203 102 198 93 187 96 180 92 168 94 161 105 161 115 171 122 181 114 191 114 186 126 179 128 188 138 194 136 196 146 206 151 211 158 203 157 195 151 183 145 171 135 162 136 148 129 142 117 131 107 126 96 119 91 126 110 120 104 111 91 101 85 93 67Z" />
          <path d="M208 146 221 139 234 146 245 145 255 151 263 151 273 164 286 167 301 177 298 188 291 197 287 209 274 215 269 228 256 235 251 250 242 253 239 261 230 267 228 278 236 286 224 284 218 274 219 254 222 239 220 223 218 207 207 199 202 187 195 176 203 165 203 153Z" />
          <path d="M195 113 205 113 222 121 217 124 207 120ZM225 121 240 124 235 128 226 127ZM245 126l6 1-2 3-5-1ZM344 131 360 120 372 136 364 202 350 191 335 184 327 177 330 161Z" />
        </g>
      </g>
      <circle cx="219" cy="166" r="144" stroke="url(#rim)" strokeWidth="1.6" />
      <path d="M32 230C8 319 384 151 410 85" stroke="#ddd6ff" strokeOpacity=".48" />
      <path d="M154 119Q244 57 219 161Q157 175 222 236" stroke="#ffef64" strokeWidth="1.8" strokeDasharray="4 4" strokeLinecap="round" />
      {[[154,119], [219,161], [222,236]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r="11" fill="#ffeb44" opacity=".26" />
          <circle r="6" fill="#fff447" stroke="#483094" strokeWidth="2" />
        </g>
      ))}
      <g fill="#fff6a8">
        <circle cx="60" cy="133" r="2.5" />
        <circle cx="383" cy="114" r="3.5" />
        <path d="M104 34l1.5 6 6 1.5-6 1.5L104 49l-1.5-6-6-1.5 6-1.5ZM363 216l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" />
      </g>
    </svg>
  );
}
