import { ArtworkMotif } from '../types/destination';

interface DestinationArtworkProps {
  motif: ArtworkMotif;
  district: string;
  tamilName?: string;
}

export function DestinationArtwork({ motif, district, tamilName }: DestinationArtworkProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#eef3f2] flex flex-col justify-between p-5 select-none">
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 h-full w-full text-[#0e4d45]"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {motif === 'coastal-wave' && (
          <g fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5">
            <path d="M-20 180 Q 60 150, 140 180 T 300 180 T 440 180" />
            <path d="M-20 205 Q 60 175, 140 205 T 300 205 T 440 205" />
            <path d="M-20 230 Q 60 200, 140 230 T 300 230 T 440 230" />
            <path d="M-20 255 Q 60 225, 140 255 T 300 255 T 440 255" />
            <circle cx="290" cy="95" r="34" fill="currentColor" fillOpacity="0.08" strokeOpacity="0.25" />
            <line x1="0" y1="145" x2="400" y2="145" strokeOpacity="0.16" />
          </g>
        )}

        {motif === 'mountain-contour' && (
          <g fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5">
            <path d="M-10 265 L 85 130 L 150 205 L 235 95 L 330 215 L 410 160 L 410 310 L -10 310 Z" fill="currentColor" fillOpacity="0.05" />
            <path d="M-10 285 L 115 165 L 195 235 L 285 140 L 410 245" />
            <ellipse cx="235" cy="95" rx="68" ry="18" strokeDasharray="4 5" strokeOpacity="0.18" />
            <circle cx="235" cy="95" r="4" fill="currentColor" fillOpacity="0.35" />
          </g>
        )}

        {motif === 'tea-terrace' && (
          <g fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5">
            <path d="M-20 120 C 90 95, 220 165, 420 110" />
            <path d="M-20 148 C 90 123, 220 193, 420 138" />
            <path d="M-20 176 C 90 151, 220 221, 420 166" />
            <path d="M-20 204 C 90 179, 220 249, 420 194" />
            <path d="M-20 232 C 90 207, 220 277, 420 222" />
            <path d="M-20 260 C 90 235, 220 305, 420 250" />
            <circle cx="110" cy="70" r="26" fill="currentColor" fillOpacity="0.08" />
          </g>
        )}

        {motif === 'temple-gopuram' && (
          <g fill="none" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.4">
            <path d="M120 255 L145 190 L255 190 L280 255 Z" fill="currentColor" fillOpacity="0.05" />
            <path d="M142 190 L160 140 L240 140 L258 190 Z" />
            <path d="M158 140 L172 102 L228 102 L242 140 Z" />
            <path d="M174 102 L184 74 L216 74 L226 102 Z" />
            <line x1="200" y1="54" x2="200" y2="74" />
            <circle cx="200" cy="52" r="3" fill="currentColor" fillOpacity="0.4" />
            <line x1="80" y1="255" x2="320" y2="255" strokeOpacity="0.3" />
            <rect x="184" y="218" width="32" height="37" fill="currentColor" fillOpacity="0.07" />
          </g>
        )}

        {motif === 'tile-geometry' && (
          <g fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.2">
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4].map((col) => {
                const x = col * 84 + 16;
                const y = row * 84 + 10;
                return (
                  <g key={`${row}-${col}`} transform={`translate(${x},${y})`}>
                    <rect x="0" y="0" width="64" height="64" strokeOpacity="0.14" />
                    <path d="M32 6 L58 32 L32 58 L6 32 Z" fill={((row + col) % 2 === 0) ? 'currentColor' : 'none'} fillOpacity="0.06" />
                    <circle cx="32" cy="32" r="10" strokeOpacity="0.22" />
                  </g>
                );
              }),
            )}
          </g>
        )}

        {motif === 'brass-tumbler' && (
          <g fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5">
            <path d="M158 122 L242 122 L230 198 L170 198 Z" fill="currentColor" fillOpacity="0.06" />
            <path d="M138 192 Q200 226 262 192 L252 214 Q200 242 148 214 Z" fill="currentColor" fillOpacity="0.04" />
            <path d="M180 102 Q172 86 184 72" strokeOpacity="0.32" />
            <path d="M202 100 Q194 82 206 66" strokeOpacity="0.32" />
            <path d="M222 104 Q216 88 226 76" strokeOpacity="0.26" />
            <line x1="120" y1="242" x2="280" y2="242" strokeOpacity="0.18" />
          </g>
        )}
      </svg>

      <div className="relative flex items-center justify-between text-xs font-medium text-[#0e4d45]">
        <span>{district} District</span>
        <span>Field Note</span>
      </div>

      <div className="relative">
        {tamilName && (
          <p className="text-lg font-medium text-[#0e4d45]/85 tracking-wide">
            {tamilName}
          </p>
        )}
        <p className="text-[11px] text-[#45565a] mt-0.5">
          Open to add your own photo
        </p>
      </div>
    </div>
  );
}
