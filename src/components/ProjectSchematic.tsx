import { BLOCK_THEME_STYLES, type BlockTheme } from '../data/portfolioData';

interface ProjectSchematicProps {
  projectId: string;
  theme: BlockTheme;
}

export function ProjectSchematic({ projectId, theme }: ProjectSchematicProps) {
  const palette = BLOCK_THEME_STYLES[theme];

  switch (projectId) {
    case 'unmapped':
      return (
        <svg
          viewBox="0 0 360 190"
          className="h-full w-full"
          aria-hidden="true"
          fill="none"
        >
          {/* Topographic LiDAR concentric rings */}
          <circle
            cx="96"
            cy="98"
            r="64"
            stroke={palette.stroke}
            strokeOpacity="0.25"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <circle
            cx="96"
            cy="98"
            r="40"
            stroke={palette.stroke}
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          <circle
            cx="96"
            cy="98"
            r="16"
            fill={palette.accentFill}
            stroke={palette.stroke}
            strokeWidth="1.5"
          />
          {/* Robot quadruped sensor dot */}
          <circle cx="96" cy="98" r="4" fill={palette.stroke} />

          {/* Barrier node (stairs / hazard) */}
          <rect
            x="170"
            y="42"
            width="34"
            height="34"
            rx="6"
            fill={palette.accentFill}
            stroke={palette.stroke}
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <path
            d="M179 65H186V58H193V51H197"
            stroke={palette.stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Dijkstra accessible reroute path */}
          <path
            d="M96 98L142 132L224 128L282 72"
            stroke={palette.stroke}
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="142" cy="132" r="4.5" fill={palette.bg} stroke={palette.stroke} strokeWidth="2" />
          <circle cx="224" cy="128" r="4.5" fill={palette.bg} stroke={palette.stroke} strokeWidth="2" />
          <circle cx="282" cy="72" r="7" fill={palette.stroke} />

          {/* VLM bounding annotation */}
          <rect
            x="248"
            y="108"
            width="74"
            height="38"
            rx="8"
            fill={palette.accentFill}
            stroke={palette.stroke}
            strokeWidth="1.25"
          />
          <line x1="260" y1="122" x2="310" y2="122" stroke={palette.stroke} strokeWidth="1.5" />
          <line x1="260" y1="133" x2="292" y2="133" stroke={palette.stroke} strokeOpacity="0.65" strokeWidth="1.5" />
        </svg>
      );

    case 'kodacare':
      return (
        <svg
          viewBox="0 0 360 190"
          className="h-full w-full"
          aria-hidden="true"
          fill="none"
        >
          {/* Audio / Voice waveform rail */}
          <rect
            x="38"
            y="40"
            width="86"
            height="46"
            rx="10"
            fill={palette.accentFill}
            stroke={palette.stroke}
            strokeWidth="1.5"
          />
          <path
            d="M54 63V63M63 54V72M72 48V78M81 56V70M90 50V76M99 58V68M108 61V65"
            stroke={palette.stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Symptom photo frame */}
          <rect
            x="38"
            y="104"
            width="86"
            height="46"
            rx="10"
            fill={palette.accentFill}
            stroke={palette.stroke}
            strokeWidth="1.5"
          />
          <circle cx="62" cy="122" r="5" stroke={palette.stroke} strokeWidth="1.5" />
          <path
            d="M52 140L68 126L80 135L94 121L110 140"
            stroke={palette.stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Converging connectors to Gemini schema node */}
          <path
            d="M124 63H152L168 95M124 127H152L168 95"
            stroke={palette.stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Central schema processor */}
          <rect
            x="168"
            y="69"
            width="52"
            height="52"
            rx="12"
            fill={palette.bg}
            stroke={palette.stroke}
            strokeWidth="2"
          />
          <path
            d="M194 82V108M181 95H207"
            stroke={palette.stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Structured clinical timeline output */}
          <path d="M220 95H246" stroke={palette.stroke} strokeWidth="1.5" />
          <rect
            x="246"
            y="48"
            width="76"
            height="94"
            rx="10"
            fill={palette.accentFill}
            stroke={palette.stroke}
            strokeWidth="1.5"
          />
          <line x1="260" y1="68" x2="306" y2="68" stroke={palette.stroke} strokeWidth="1.75" />
          <line x1="260" y1="84" x2="296" y2="84" stroke={palette.stroke} strokeOpacity="0.7" strokeWidth="1.5" />
          <path
            d="M260 124L274 112L288 118L308 98"
            stroke={palette.stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'sports-analytics':
      return (
        <svg
          viewBox="0 0 360 190"
          className="h-full w-full"
          aria-hidden="true"
          fill="none"
        >
          {/* Biometric workload grid */}
          <rect
            x="40"
            y="38"
            width="136"
            height="114"
            rx="12"
            fill={palette.accentFill}
            stroke={palette.stroke}
            strokeWidth="1.5"
          />
          <line x1="56" y1="128" x2="160" y2="128" stroke={palette.stroke} strokeOpacity="0.4" strokeWidth="1.25" />
          <rect x="60" y="96" width="14" height="32" rx="3" fill={palette.stroke} fillOpacity="0.3" stroke={palette.stroke} strokeWidth="1.25" />
          <rect x="82" y="78" width="14" height="50" rx="3" fill={palette.stroke} fillOpacity="0.55" stroke={palette.stroke} strokeWidth="1.25" />
          <rect x="104" y="60" width="14" height="68" rx="3" fill={palette.stroke} stroke={palette.stroke} strokeWidth="1.25" />
          <rect x="126" y="84" width="14" height="44" rx="3" fill={palette.stroke} fillOpacity="0.45" stroke={palette.stroke} strokeWidth="1.25" />

          {/* Acute:Chronic gauge arc */}
          <path
            d="M214 114A48 48 0 0 1 310 114"
            stroke={palette.stroke}
            strokeOpacity="0.25"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M214 114A48 48 0 0 1 286 72"
            stroke={palette.stroke}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="262" cy="114" r="6" fill={palette.stroke} />
          <line x1="262" y1="114" x2="290" y2="82" stroke={palette.stroke} strokeWidth="2.25" strokeLinecap="round" />

          {/* Cited risk brief lines */}
          <rect
            x="208"
            y="132"
            width="108"
            height="20"
            rx="10"
            fill={palette.accentFill}
            stroke={palette.stroke}
            strokeWidth="1.25"
          />
          <line x1="222" y1="142" x2="278" y2="142" stroke={palette.stroke} strokeWidth="1.5" />
          <circle cx="298" cy="142" r="3" fill={palette.stroke} />
        </svg>
      );

    case 'traffic-controller':
      return (
        <svg
          viewBox="0 0 360 190"
          className="h-full w-full"
          aria-hidden="true"
          fill="none"
        >
          {/* 4-way intersection lanes */}
          <line x1="42" y1="74" x2="318" y2="74" stroke={palette.stroke} strokeOpacity="0.35" strokeWidth="1.25" />
          <line x1="42" y1="116" x2="318" y2="116" stroke={palette.stroke} strokeOpacity="0.35" strokeWidth="1.25" />
          <line x1="158" y1="22" x2="158" y2="168" stroke={palette.stroke} strokeOpacity="0.35" strokeWidth="1.25" />
          <line x1="202" y1="22" x2="202" y2="168" stroke={palette.stroke} strokeOpacity="0.35" strokeWidth="1.25" />

          {/* Intersection policy box */}
          <rect
            x="158"
            y="74"
            width="44"
            height="42"
            rx="6"
            fill={palette.accentFill}
            stroke={palette.stroke}
            strokeWidth="1.75"
          />
          <circle cx="171" cy="88" r="4" fill={palette.stroke} />
          <circle cx="189" cy="102" r="4" stroke={palette.stroke} strokeWidth="1.5" />

          {/* Vehicle queue blocks + PPO green wave vectors */}
          <rect x="64" y="82" width="22" height="10" rx="3" fill={palette.stroke} />
          <rect x="94" y="82" width="22" height="10" rx="3" fill={palette.stroke} fillOpacity="0.65" />
          <rect x="124" y="82" width="22" height="10" rx="3" fill={palette.stroke} fillOpacity="0.35" />

          <rect x="216" y="98" width="22" height="10" rx="3" fill={palette.stroke} />
          <rect x="246" y="98" width="22" height="10" rx="3" fill={palette.stroke} fillOpacity="0.5" />

          {/* Directional flow arrows */}
          <path
            d="M180 34V62M174 56L180 62L186 56"
            stroke={palette.stroke}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M278 86H310M304 80L310 86L304 92"
            stroke={palette.stroke}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'video-clipper':
      return (
        <svg
          viewBox="0 0 360 190"
          className="h-full w-full"
          aria-hidden="true"
          fill="none"
        >
          {/* Long-form timeline track */}
          <rect
            x="38"
            y="44"
            width="284"
            height="34"
            rx="8"
            fill={palette.accentFill}
            stroke={palette.stroke}
            strokeWidth="1.5"
          />
          <path
            d="M56 61H66M74 53V69M84 57V65M94 50V72M104 55V67M114 58V64M124 51V71M134 56V66M144 59V63M154 52V70M164 56V66M174 54V68M184 58V64M194 50V72M204 57V65M214 53V69M224 58V64M234 51V71M244 55V67M254 58V64M264 52V70M274 56V66M284 54V68M294 59V63"
            stroke={palette.stroke}
            strokeWidth="1.75"
            strokeLinecap="round"
          />

          {/* Map-Reduce semantic extraction brackets */}
          <path
            d="M94 84V98H144V84M194 84V98H254V84"
            stroke={palette.stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line x1="119" y1="98" x2="119" y2="116" stroke={palette.stroke} strokeWidth="1.5" />
          <line x1="224" y1="98" x2="224" y2="116" stroke={palette.stroke} strokeWidth="1.5" />

          {/* Sliced ffmpeg highlight blocks */}
          <rect
            x="64"
            y="116"
            width="110"
            height="34"
            rx="8"
            fill={palette.bg}
            stroke={palette.stroke}
            strokeWidth="1.75"
          />
          <polygon points="82,126 82,140 94,133" fill={palette.stroke} />
          <line x1="104" y1="133" x2="156" y2="133" stroke={palette.stroke} strokeWidth="1.5" />

          <rect
            x="190"
            y="116"
            width="106"
            height="34"
            rx="8"
            fill={palette.bg}
            stroke={palette.stroke}
            strokeWidth="1.75"
          />
          <polygon points="208,126 208,140 220,133" fill={palette.stroke} />
          <line x1="230" y1="133" x2="278" y2="133" stroke={palette.stroke} strokeWidth="1.5" />
        </svg>
      );

    case 'data-structures-visualizer':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true" fill="none">
          {/* Binary tree hierarchy */}
          <line x1="180" y1="48" x2="114" y2="96" stroke={palette.stroke} strokeWidth="1.75" />
          <line x1="180" y1="48" x2="246" y2="96" stroke={palette.stroke} strokeWidth="1.75" />
          <line x1="114" y1="96" x2="78" y2="144" stroke={palette.stroke} strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="114" y1="96" x2="148" y2="144" stroke={palette.stroke} strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="246" y1="96" x2="212" y2="144" stroke={palette.stroke} strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="246" y1="96" x2="282" y2="144" stroke={palette.stroke} strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="180" cy="48" r="16" fill={palette.bg} stroke={palette.stroke} strokeWidth="2" />
          <circle cx="114" cy="96" r="14" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.75" />
          <circle cx="246" cy="96" r="14" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.75" />
          <circle cx="78" cy="144" r="11" fill={palette.bg} stroke={palette.stroke} strokeWidth="1.5" />
          <circle cx="148" cy="144" r="11" fill={palette.bg} stroke={palette.stroke} strokeWidth="1.5" />
          <circle cx="212" cy="144" r="11" fill={palette.bg} stroke={palette.stroke} strokeWidth="1.5" />
          <circle cx="282" cy="144" r="11" fill={palette.stroke} />
        </svg>
      );

    case 'aistudybuddy':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true" fill="none">
          {/* Stacked adaptive flashcards */}
          <rect x="86" y="42" width="170" height="106" rx="12" fill={palette.accentFill} stroke={palette.stroke} strokeOpacity="0.45" strokeWidth="1.5" transform="rotate(-4 171 95)" />
          <rect x="96" y="42" width="170" height="106" rx="12" fill={palette.bg} stroke={palette.stroke} strokeWidth="1.75" />
          <line x1="120" y1="70" x2="210" y2="70" stroke={palette.stroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="120" y1="90" x2="236" y2="90" stroke={palette.stroke} strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="120" y1="108" x2="196" y2="108" stroke={palette.stroke} strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="234" cy="126" r="10" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.5" />
          <path d="M229 126L233 130L240 122" stroke={palette.stroke} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'calorictracker':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true" fill="none">
          {/* HealthKit ring + 7-day trend */}
          <circle cx="116" cy="95" r="46" stroke={palette.stroke} strokeOpacity="0.22" strokeWidth="10" />
          <path d="M116 49A46 46 0 1 1 76 118" stroke={palette.stroke} strokeWidth="10" strokeLinecap="round" />
          <circle cx="116" cy="95" r="24" stroke={palette.stroke} strokeOpacity="0.25" strokeWidth="7" />
          <path d="M116 71A24 24 0 1 1 97 110" stroke={palette.stroke} strokeWidth="7" strokeLinecap="round" />
          <rect x="192" y="48" width="120" height="94" rx="10" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.5" />
          <rect x="210" y="96" width="12" height="30" rx="3" fill={palette.stroke} fillOpacity="0.45" />
          <rect x="230" y="82" width="12" height="44" rx="3" fill={palette.stroke} fillOpacity="0.7" />
          <rect x="250" y="68" width="12" height="58" rx="3" fill={palette.stroke} />
          <rect x="270" y="86" width="12" height="40" rx="3" fill={palette.stroke} fillOpacity="0.6" />
          <rect x="290" y="74" width="12" height="52" rx="3" fill={palette.stroke} />
        </svg>
      );

    case 'tvguardian':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true" fill="none">
          {/* Smart TV screen + lock shield */}
          <rect x="64" y="38" width="184" height="106" rx="10" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.75" />
          <line x1="126" y1="154" x2="186" y2="154" stroke={palette.stroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="156" y1="144" x2="156" y2="154" stroke={palette.stroke} strokeWidth="2" />
          <path d="M156 64L184 74V94C184 111 171 122 156 127C141 122 128 111 128 94V74L156 64Z" fill={palette.bg} stroke={palette.stroke} strokeWidth="1.75" />
          <rect x="268" y="64" width="38" height="76" rx="8" fill={palette.bg} stroke={palette.stroke} strokeWidth="1.75" />
          <circle cx="287" cy="84" r="6" fill={palette.stroke} />
          <line x1="278" y1="106" x2="296" y2="106" stroke={palette.stroke} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="278" y1="118" x2="296" y2="118" stroke={palette.stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'classcast':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true" fill="none">
          {/* LAN peer-to-peer broadcast mesh */}
          <circle cx="180" cy="95" r="56" stroke={palette.stroke} strokeOpacity="0.25" strokeWidth="1.25" strokeDasharray="4 4" />
          <line x1="180" y1="95" x2="90" y2="54" stroke={palette.stroke} strokeWidth="1.5" />
          <line x1="180" y1="95" x2="270" y2="54" stroke={palette.stroke} strokeWidth="1.5" />
          <line x1="180" y1="95" x2="90" y2="136" stroke={palette.stroke} strokeWidth="1.5" />
          <line x1="180" y1="95" x2="270" y2="136" stroke={palette.stroke} strokeWidth="1.5" />
          <rect x="156" y="75" width="48" height="40" rx="8" fill={palette.bg} stroke={palette.stroke} strokeWidth="2" />
          <circle cx="90" cy="54" r="14" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.5" />
          <circle cx="270" cy="54" r="14" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.5" />
          <circle cx="90" cy="136" r="14" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.5" />
          <circle cx="270" cy="136" r="14" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.5" />
        </svg>
      );

    case 'urlshortner':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true" fill="none">
          {/* Long URL bar compressing to short slug */}
          <rect x="44" y="46" width="272" height="30" rx="15" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.5" />
          <line x1="66" y1="61" x2="288" y2="61" stroke={palette.stroke} strokeOpacity="0.65" strokeWidth="1.75" strokeDasharray="6 6" />
          <path d="M180 84V106M173 99L180 106L187 99" stroke={palette.stroke} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="108" y="114" width="144" height="34" rx="17" fill={palette.bg} stroke={palette.stroke} strokeWidth="2" />
          <line x1="132" y1="131" x2="228" y2="131" stroke={palette.stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'todoapp':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true" fill="none">
          {/* Task list + cloud sync */}
          <rect x="64" y="38" width="232" height="114" rx="12" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.5" />
          <rect x="86" y="58" width="18" height="18" rx="5" fill={palette.bg} stroke={palette.stroke} strokeWidth="1.75" />
          <path d="M90 67L94 71L100 63" stroke={palette.stroke} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="118" y1="67" x2="254" y2="67" stroke={palette.stroke} strokeWidth="1.75" strokeLinecap="round" />
          <rect x="86" y="88" width="18" height="18" rx="5" fill={palette.bg} stroke={palette.stroke} strokeWidth="1.75" />
          <path d="M90 97L94 101L100 93" stroke={palette.stroke} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="118" y1="97" x2="230" y2="97" stroke={palette.stroke} strokeOpacity="0.7" strokeWidth="1.75" strokeLinecap="round" />
          <rect x="86" y="118" width="18" height="18" rx="5" stroke={palette.stroke} strokeWidth="1.5" />
          <line x1="118" y1="127" x2="210" y2="127" stroke={palette.stroke} strokeOpacity="0.5" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );

    case 'webcalendar':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true" fill="none">
          {/* Month grid matrix */}
          <rect x="76" y="38" width="208" height="118" rx="12" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.75" />
          <line x1="76" y1="66" x2="284" y2="66" stroke={palette.stroke} strokeWidth="1.5" />
          <line x1="128" y1="66" x2="128" y2="156" stroke={palette.stroke} strokeOpacity="0.35" strokeWidth="1.25" />
          <line x1="180" y1="66" x2="180" y2="156" stroke={palette.stroke} strokeOpacity="0.35" strokeWidth="1.25" />
          <line x1="232" y1="66" x2="232" y2="156" stroke={palette.stroke} strokeOpacity="0.35" strokeWidth="1.25" />
          <line x1="76" y1="96" x2="284" y2="96" stroke={palette.stroke} strokeOpacity="0.35" strokeWidth="1.25" />
          <line x1="76" y1="126" x2="284" y2="126" stroke={palette.stroke} strokeOpacity="0.35" strokeWidth="1.25" />
          <rect x="136" y="102" width="36" height="18" rx="4" fill={palette.bg} stroke={palette.stroke} strokeWidth="1.5" />
          <rect x="188" y="72" width="36" height="18" rx="4" fill={palette.stroke} />
        </svg>
      );

    case 'portfolio-v1':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true" fill="none">
          {/* Particle canvas field */}
          <rect x="52" y="38" width="256" height="114" rx="12" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.5" />
          <circle cx="96" cy="72" r="5" fill={palette.stroke} />
          <circle cx="142" cy="116" r="6" fill={palette.stroke} />
          <circle cx="186" cy="64" r="4" fill={palette.stroke} />
          <circle cx="222" cy="108" r="7" fill={palette.bg} stroke={palette.stroke} strokeWidth="2" />
          <circle cx="268" cy="78" r="5" fill={palette.stroke} />
          <line x1="96" y1="72" x2="142" y2="116" stroke={palette.stroke} strokeOpacity="0.45" strokeWidth="1.25" />
          <line x1="142" y1="116" x2="186" y2="64" stroke={palette.stroke} strokeOpacity="0.45" strokeWidth="1.25" />
          <line x1="186" y1="64" x2="222" y2="108" stroke={palette.stroke} strokeOpacity="0.45" strokeWidth="1.25" />
          <line x1="222" y1="108" x2="268" y2="78" stroke={palette.stroke} strokeOpacity="0.45" strokeWidth="1.25" />
        </svg>
      );

    case 'flappy-bird':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true" fill="none">
          {/* Pipes + bird trajectory arc */}
          <rect x="148" y="24" width="32" height="52" rx="4" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.75" />
          <rect x="148" y="122" width="32" height="44" rx="4" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.75" />
          <rect x="248" y="24" width="32" height="36" rx="4" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.75" />
          <rect x="248" y="106" width="32" height="60" rx="4" fill={palette.accentFill} stroke={palette.stroke} strokeWidth="1.75" />
          <path d="M74 114Q124 84 164 98T264 82" stroke={palette.stroke} strokeWidth="1.75" strokeDasharray="4 4" />
          <circle cx="96" cy="100" r="12" fill={palette.bg} stroke={palette.stroke} strokeWidth="2" />
          <polygon points="108,97 118,101 108,105" fill={palette.stroke} />
        </svg>
      );

    case 'inventory':
    default:
      return (
        <svg
          viewBox="0 0 360 190"
          className="h-full w-full"
          aria-hidden="true"
          fill="none"
        >
          {/* PostgreSQL ledger rows */}
          <rect
            x="40"
            y="42"
            width="132"
            height="106"
            rx="10"
            fill={palette.accentFill}
            stroke={palette.stroke}
            strokeWidth="1.5"
          />
          <line x1="40" y1="68" x2="172" y2="68" stroke={palette.stroke} strokeOpacity="0.45" strokeWidth="1.25" />
          <line x1="56" y1="88" x2="122" y2="88" stroke={palette.stroke} strokeWidth="1.75" />
          <circle cx="150" cy="88" r="4" fill={palette.stroke} />
          <line x1="56" y1="108" x2="112" y2="108" stroke={palette.stroke} strokeOpacity="0.7" strokeWidth="1.75" />
          <circle cx="150" cy="108" r="4" fill={palette.stroke} />
          <line x1="56" y1="128" x2="132" y2="128" stroke={palette.stroke} strokeOpacity="0.45" strokeWidth="1.75" />
          <circle cx="150" cy="128" r="4" stroke={palette.stroke} strokeWidth="1.5" />

          {/* Demand forecasting curve & reorder threshold */}
          <path d="M172 95H198" stroke={palette.stroke} strokeWidth="1.5" strokeDasharray="3 3" />
          <rect
            x="198"
            y="42"
            width="122"
            height="106"
            rx="10"
            fill={palette.accentFill}
            stroke={palette.stroke}
            strokeWidth="1.5"
          />
          <line
            x1="214"
            y1="104"
            x2="304"
            y2="104"
            stroke={palette.stroke}
            strokeOpacity="0.45"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <path
            d="M214 128L238 112L258 118L282 74L304 64"
            stroke={palette.stroke}
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="282" cy="74" r="4.5" fill={palette.bg} stroke={palette.stroke} strokeWidth="2" />
        </svg>
      );
  }
}
