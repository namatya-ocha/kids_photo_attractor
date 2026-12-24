// イベントごとのプリセット定義
// 新しいイベントやイラストを追加したい場合は、このファイルを編集するだけで反映されます。

const faceEyes = `
  <circle cx="76" cy="96" r="10" fill="#1e293b"/>
  <circle cx="73" cy="92" r="3.5" fill="#fff"/>
  <circle cx="124" cy="96" r="10" fill="#1e293b"/>
  <circle cx="121" cy="92" r="3.5" fill="#fff"/>
`;

export const PRESETS = {
  default: {
    id: "default",
    label: "通常（どうぶつ＆のりもの）",
    bg: ["#FF9F1C", "#FFBF69"],
    effect: "confetti",
    keywords: ["チーズ", "ライオン", "パンダ", "うさぎ", "かえる", "きょうりゅう", "ロケット"],
    characters: [
      {
        id: "lion",
        name: "ライオン",
        keywords: ["ライオン", "がおー"],
        svg: `<svg viewBox="0 0 200 200">
          <g fill="#D97706" stroke="#78350F" stroke-width="5">
            <circle cx="100" cy="40" r="24"/><circle cx="142" cy="58" r="24"/><circle cx="160" cy="100" r="24"/>
            <circle cx="142" cy="142" r="24"/><circle cx="100" cy="160" r="24"/><circle cx="58" cy="142" r="24"/>
            <circle cx="40" cy="100" r="24"/><circle cx="58" cy="58" r="24"/>
          </g>
          <circle cx="100" cy="100" r="56" fill="#FCD34D" stroke="#78350F" stroke-width="5"/>
          <circle cx="62" cy="62" r="16" fill="#FCD34D" stroke="#78350F" stroke-width="5"/>
          <circle cx="138" cy="62" r="16" fill="#FCD34D" stroke="#78350F" stroke-width="5"/>
          ${faceEyes}
          <ellipse cx="100" cy="116" rx="18" ry="13" fill="#FFFBEB"/>
          <polygon points="92,108 108,108 100,118" fill="#78350F"/>
          <path d="M88 124 Q100 136 112 124" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
        </svg>`
      },
      {
        id: "panda",
        name: "パンダ",
        keywords: ["パンダ"],
        svg: `<svg viewBox="0 0 200 200">
          <circle cx="56" cy="56" r="24" fill="#1e293b"/>
          <circle cx="144" cy="56" r="24" fill="#1e293b"/>
          <circle cx="100" cy="106" r="64" fill="#ffffff" stroke="#1e293b" stroke-width="6"/>
          <ellipse cx="74" cy="98" rx="18" ry="22" transform="rotate(-18 74 98)" fill="#1e293b"/>
          <ellipse cx="126" cy="98" rx="18" ry="22" transform="rotate(18 126 98)" fill="#1e293b"/>
          <circle cx="76" cy="96" r="7" fill="#fff"/><circle cx="76" cy="96" r="3.5" fill="#1e293b"/>
          <circle cx="124" cy="96" r="7" fill="#fff"/><circle cx="124" cy="96" r="3.5" fill="#1e293b"/>
          <circle cx="58" cy="122" r="10" fill="#FDA4AF" opacity="0.7"/>
          <circle cx="142" cy="122" r="10" fill="#FDA4AF" opacity="0.7"/>
          <ellipse cx="100" cy="116" rx="10" ry="7" fill="#1e293b"/>
          <path d="M88 130 Q100 142 112 130" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
        </svg>`
      },
      {
        id: "rabbit",
        name: "うさぎ",
        keywords: ["うさぎ", "ぴょん"],
        svg: `<svg viewBox="0 0 200 200">
          <ellipse cx="74" cy="54" rx="18" ry="44" fill="#fff" stroke="#EC4899" stroke-width="6"/>
          <ellipse cx="74" cy="56" rx="9" ry="28" fill="#FBCFE8"/>
          <ellipse cx="126" cy="54" rx="18" ry="44" fill="#fff" stroke="#EC4899" stroke-width="6"/>
          <ellipse cx="126" cy="56" rx="9" ry="28" fill="#FBCFE8"/>
          <circle cx="100" cy="120" r="58" fill="#fff" stroke="#EC4899" stroke-width="6"/>
          <circle cx="78" cy="114" r="9" fill="#1e293b"/><circle cx="75" cy="110" r="3" fill="#fff"/>
          <circle cx="122" cy="114" r="9" fill="#1e293b"/><circle cx="119" cy="110" r="3" fill="#fff"/>
          <circle cx="62" cy="130" r="10" fill="#F9A8D4"/>
          <circle cx="138" cy="130" r="10" fill="#F9A8D4"/>
          <polygon points="94,124 106,124 100,132" fill="#EC4899"/>
          <path d="M90 138 Q100 148 110 138" fill="none" stroke="#EC4899" stroke-width="5" stroke-linecap="round"/>
        </svg>`
      },
      {
        id: "dino",
        name: "きょうりゅう",
        keywords: ["きょうりゅう", "ガオー"],
        svg: `<svg viewBox="0 0 200 200">
          <polygon points="44,72 68,54 64,84" fill="#F59E0B" stroke="#14532D" stroke-width="4"/>
          <polygon points="74,44 100,32 98,60" fill="#F59E0B" stroke="#14532D" stroke-width="4"/>
          <polygon points="116,44 142,58 122,74" fill="#F59E0B" stroke="#14532D" stroke-width="4"/>
          <rect x="44" y="56" width="112" height="104" rx="44" fill="#22C55E" stroke="#14532D" stroke-width="6"/>
          <ellipse cx="100" cy="138" rx="44" ry="20" fill="#BBF7D0"/>
          ${faceEyes}
          <path d="M74 126 Q100 148 126 126" fill="none" stroke="#14532D" stroke-width="6" stroke-linecap="round"/>
        </svg>`
      }
    ]
  },

  christmas: {
    id: "christmas",
    label: "🎄 クリスマス会",
    bg: ["#B91C1C", "#15803D"],
    effect: "snow",
    keywords: ["メリークリスマス", "サンタ", "トナカイ", "ゆきだるま", "プレゼント"],
    characters: [
      {
        id: "santa",
        name: "サンタさん",
        keywords: ["サンタ", "クリスマス"],
        svg: `<svg viewBox="0 0 200 200">
          <path d="M46 84 Q100 12 154 84 Z" fill="#DC2626" stroke="#7F1D1D" stroke-width="5"/>
          <circle cx="100" cy="26" r="14" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>
          <circle cx="100" cy="112" r="54" fill="#FED7AA" stroke="#9A3412" stroke-width="5"/>
          <path d="M44 114 Q100 192 156 114 Q130 132 100 126 Q70 132 44 114 Z" fill="#fff" stroke="#cbd5e1" stroke-width="4"/>
          <rect x="42" y="72" width="116" height="20" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>
          <circle cx="80" cy="104" r="8" fill="#1e293b"/><circle cx="120" cy="104" r="8" fill="#1e293b"/>
          <circle cx="100" cy="116" r="10" fill="#EF4444"/>
          <path d="M88 134 Q100 144 112 134" fill="none" stroke="#DC2626" stroke-width="5" stroke-linecap="round"/>
        </svg>`
      },
      {
        id: "reindeer",
        name: "トナカイ",
        keywords: ["トナカイ"],
        svg: `<svg viewBox="0 0 200 200">
          <path d="M68 62 L52 24 M60 44 L42 40 M132 62 L148 24 M140 44 L158 40" stroke="#78350F" stroke-width="10" stroke-linecap="round"/>
          <circle cx="100" cy="116" r="56" fill="#B45309" stroke="#451A03" stroke-width="5"/>
          <ellipse cx="100" cy="132" rx="34" ry="26" fill="#FDE68A"/>
          <circle cx="78" cy="102" r="9" fill="#1e293b"/><circle cx="75" cy="99" r="3" fill="#fff"/>
          <circle cx="122" cy="102" r="9" fill="#1e293b"/><circle cx="119" cy="99" r="3" fill="#fff"/>
          <circle cx="100" cy="122" r="15" fill="#EF4444" stroke="#991B1B" stroke-width="4"/>
          <path d="M84 144 Q100 154 116 144" fill="none" stroke="#451A03" stroke-width="5" stroke-linecap="round"/>
        </svg>`
      },
      {
        id: "snowman",
        name: "ゆきだるま",
        keywords: ["ゆきだるま", "ゆき"],
        svg: `<svg viewBox="0 0 200 200">
          <circle cx="100" cy="138" r="48" fill="#fff" stroke="#0284C7" stroke-width="5"/>
          <circle cx="100" cy="76" r="38" fill="#fff" stroke="#0284C7" stroke-width="5"/>
          <rect x="68" y="24" width="64" height="24" rx="6" fill="#DC2626" stroke="#7F1D1D" stroke-width="4"/>
          <rect x="58" y="44" width="84" height="10" rx="5" fill="#16A34A"/>
          <rect x="66" y="102" width="68" height="16" rx="8" fill="#EF4444"/>
          <circle cx="86" cy="74" r="6" fill="#1e293b"/><circle cx="114" cy="74" r="6" fill="#1e293b"/>
          <polygon points="100,80 124,86 100,92" fill="#F97316"/>
          <circle cx="100" cy="134" r="6" fill="#16A34A"/><circle cx="100" cy="154" r="6" fill="#DC2626"/>
        </svg>`
      }
    ]
  },

  mochi: {
    id: "mochi",
    label: "🎍 お餅つき・お正月",
    bg: ["#DC2626", "#F59E0B"],
    effect: "confetti",
    keywords: ["よいしょ", "ぺったん", "おもち", "だるま", "あけおめ"],
    characters: [
      {
        id: "kagamimochi",
        name: "かがみもち",
        keywords: ["おもち", "よいしょ", "ぺったん"],
        svg: `<svg viewBox="0 0 200 200">
          <rect x="34" y="152" width="132" height="26" rx="8" fill="#D97706" stroke="#78350F" stroke-width="5"/>
          <ellipse cx="100" cy="130" rx="62" ry="30" fill="#fff" stroke="#cbd5e1" stroke-width="5"/>
          <ellipse cx="100" cy="92" rx="46" ry="26" fill="#fff" stroke="#cbd5e1" stroke-width="5"/>
          <circle cx="100" cy="54" r="20" fill="#F97316" stroke="#9A3412" stroke-width="4"/>
          <ellipse cx="114" cy="36" rx="12" ry="6" transform="rotate(-25 114 36)" fill="#16A34A"/>
          <circle cx="84" cy="92" r="6" fill="#1e293b"/><circle cx="116" cy="92" r="6" fill="#1e293b"/>
          <path d="M90 102 Q100 112 110 102" fill="none" stroke="#EF4444" stroke-width="4" stroke-linecap="round"/>
        </svg>`
      },
      {
        id: "daruma",
        name: "だるまさん",
        keywords: ["だるま"],
        svg: `<svg viewBox="0 0 200 200">
          <ellipse cx="100" cy="108" rx="68" ry="72" fill="#DC2626" stroke="#7F1D1D" stroke-width="6"/>
          <ellipse cx="100" cy="92" rx="46" ry="36" fill="#FEF3C7" stroke="#F59E0B" stroke-width="4"/>
          <path d="M66 76 Q80 66 92 78" fill="none" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
          <path d="M134 76 Q120 66 108 78" fill="none" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
          <circle cx="80" cy="94" r="10" fill="#1e293b"/><circle cx="77" cy="90" r="3.5" fill="#fff"/>
          <circle cx="120" cy="94" r="10" fill="#1e293b"/><circle cx="117" cy="90" r="3.5" fill="#fff"/>
          <path d="M84 114 Q100 124 116 114" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
          <path d="M74 152 L126 152" stroke="#FCD34D" stroke-width="8" stroke-linecap="round"/>
        </svg>`
      }
    ]
  },

  recital: {
    id: "recital",
    label: "🎵 発表会・おゆうぎ会",
    bg: ["#7C3AED", "#EC4899"],
    effect: "stars",
    keywords: ["じょうず", "きらきら", "スマイル", "はっぴょうかい"],
    characters: [
      {
        id: "crownstar",
        name: "キラキラスター",
        keywords: ["きらきら", "スター"],
        svg: `<svg viewBox="0 0 200 200">
          <polygon points="100,18 124,72 182,78 138,116 152,174 100,144 48,174 62,116 18,78 76,72" fill="#FACC15" stroke="#B45309" stroke-width="6" stroke-linejoin="round"/>
          <circle cx="80" cy="100" r="8" fill="#1e293b"/><circle cx="77" cy="97" r="3" fill="#fff"/>
          <circle cx="120" cy="100" r="8" fill="#1e293b"/><circle cx="117" cy="97" r="3" fill="#fff"/>
          <circle cx="64" cy="114" r="8" fill="#FB7185" opacity="0.7"/>
          <circle cx="136" cy="114" r="8" fill="#FB7185" opacity="0.7"/>
          <path d="M86 116 Q100 132 114 116" fill="none" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>
        </svg>`
      },
      {
        id: "musicnote",
        name: "おんぷちゃん",
        keywords: ["おんぷ", "うた"],
        svg: `<svg viewBox="0 0 200 200">
          <path d="M126 36 L126 130" stroke="#1e293b" stroke-width="14" stroke-linecap="round"/>
          <path d="M126 36 Q164 46 164 78" fill="none" stroke="#1e293b" stroke-width="14" stroke-linecap="round"/>
          <ellipse cx="92" cy="136" rx="44" ry="34" fill="#38BDF8" stroke="#0369A1" stroke-width="6"/>
          <circle cx="78" cy="130" r="7" fill="#1e293b"/><circle cx="106" cy="130" r="7" fill="#1e293b"/>
          <path d="M82 146 Q92 156 102 146" fill="none" stroke="#0369A1" stroke-width="4" stroke-linecap="round"/>
        </svg>`
      }
    ]
  },

  setsubun: {
    id: "setsubun",
    label: "👹 豆まき・節分",
    bg: ["#EA580C", "#FACC15"],
    effect: "stars",
    keywords: ["おにはそと", "ふくはうち", "おに", "まめ"],
    characters: [
      {
        id: "redoni",
        name: "あかおに",
        keywords: ["おに", "おにはそと"],
        svg: `<svg viewBox="0 0 200 200">
          <polygon points="74,56 64,20 92,46" fill="#FACC15" stroke="#854D0E" stroke-width="4"/>
          <polygon points="126,56 136,20 108,46" fill="#FACC15" stroke="#854D0E" stroke-width="4"/>
          <circle cx="100" cy="112" r="58" fill="#EF4444" stroke="#7F1D1D" stroke-width="6"/>
          <path d="M52 78 Q68 54 84 70 Q100 48 116 70 Q132 54 148 78" fill="#FDE047" stroke="#854D0E" stroke-width="4"/>
          ${faceEyes}
          <path d="M76 134 Q100 150 124 134" fill="#fff" stroke="#7F1D1D" stroke-width="5"/>
        </svg>`
      },
      {
        id: "blueoni",
        name: "あおおに",
        keywords: ["あおおに"],
        svg: `<svg viewBox="0 0 200 200">
          <polygon points="100,18 84,56 116,56" fill="#FACC15" stroke="#854D0E" stroke-width="4"/>
          <circle cx="100" cy="114" r="58" fill="#3B82F6" stroke="#1E3A8A" stroke-width="6"/>
          <path d="M52 80 Q68 58 84 72 Q100 54 116 72 Q132 58 148 80" fill="#1E293B"/>
          ${faceEyes}
          <path d="M80 134 Q100 148 120 134" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
        </svg>`
      }
    ]
  },

  hinamatsuri: {
    id: "hinamatsuri",
    label: "🎎 ひな祭り",
    bg: ["#F472B6", "#FBCFE8"],
    effect: "sakura",
    keywords: ["ひなまつり", "おひなさま", "うれしい", "さくら"],
    characters: [
      {
        id: "ohina",
        name: "おひなさま",
        keywords: ["おひなさま", "ひなまつり"],
        svg: `<svg viewBox="0 0 200 200">
          <path d="M40 176 Q100 116 160 176 Z" fill="#EC4899" stroke="#9D174D" stroke-width="5"/>
          <circle cx="100" cy="88" r="46" fill="#1e293b"/>
          <circle cx="100" cy="96" r="36" fill="#FEF3C7" stroke="#D97706" stroke-width="3"/>
          <polygon points="84,48 100,26 116,48" fill="#FACC15" stroke="#B45309" stroke-width="4"/>
          <circle cx="86" cy="94" r="5" fill="#1e293b"/><circle cx="114" cy="94" r="5" fill="#1e293b"/>
          <circle cx="76" cy="106" r="6" fill="#FDA4AF"/><circle cx="124" cy="106" r="6" fill="#FDA4AF"/>
          <path d="M92 110 Q100 118 108 110" fill="none" stroke="#EC4899" stroke-width="4" stroke-linecap="round"/>
        </svg>`
      },
      {
        id: "odairi",
        name: "おだいりさま",
        keywords: ["おだいりさま"],
        svg: `<svg viewBox="0 0 200 200">
          <path d="M40 176 Q100 116 160 176 Z" fill="#2563EB" stroke="#1E3A8A" stroke-width="5"/>
          <rect x="86" y="24" width="28" height="36" rx="6" fill="#1e293b"/>
          <circle cx="100" cy="94" r="38" fill="#FEF3C7" stroke="#D97706" stroke-width="3"/>
          <circle cx="86" cy="92" r="5" fill="#1e293b"/><circle cx="114" cy="92" r="5" fill="#1e293b"/>
          <path d="M90 108 Q100 116 110 108" fill="none" stroke="#1E3A8A" stroke-width="4" stroke-linecap="round"/>
        </svg>`
      }
    ]
  },

  sports: {
    id: "sports",
    label: "🏃 運動会",
    bg: ["#0284C7", "#38BDF8"],
    effect: "confetti",
    keywords: ["がんばれ", "いちばん", "やったー", "メダル"],
    characters: [
      {
        id: "medal",
        name: "きんメダル",
        keywords: ["メダル", "いちばん"],
        svg: `<svg viewBox="0 0 200 200">
          <polygon points="64,20 96,20 108,86 76,86" fill="#EF4444"/>
          <polygon points="104,20 136,20 124,86 92,86" fill="#2563EB"/>
          <circle cx="100" cy="122" r="56" fill="#FACC15" stroke="#B45309" stroke-width="6"/>
          <circle cx="100" cy="122" r="44" fill="#FEF08A" stroke="#D97706" stroke-width="3"/>
          <circle cx="84" cy="116" r="7" fill="#1e293b"/><circle cx="116" cy="116" r="7" fill="#1e293b"/>
          <path d="M84 134 Q100 148 116 134" fill="none" stroke="#B45309" stroke-width="5" stroke-linecap="round"/>
        </svg>`
      },
      {
        id: "sun",
        name: "げんき太陽",
        keywords: ["がんばれ", "やったー"],
        svg: `<svg viewBox="0 0 200 200">
          <g stroke="#F97316" stroke-width="12" stroke-linecap="round">
            <line x1="100" y1="16" x2="100" y2="38"/><line x1="100" y1="162" x2="100" y2="184"/>
            <line x1="16" y1="100" x2="38" y2="100"/><line x1="162" y1="100" x2="184" y2="100"/>
            <line x1="40" y1="40" x2="56" y2="56"/><line x1="144" y1="144" x2="160" y2="160"/>
            <line x1="160" y1="40" x2="144" y2="56"/><line x1="56" y1="144" x2="40" y2="160"/>
          </g>
          <circle cx="100" cy="100" r="52" fill="#FDE047" stroke="#EA580C" stroke-width="6"/>
          ${faceEyes}
          <path d="M82 118 Q100 136 118 118" fill="none" stroke="#EA580C" stroke-width="6" stroke-linecap="round"/>
        </svg>`
      }
    ]
  },

  harvest: {
    id: "harvest",
    label: "🍠 芋掘り・遠足",
    bg: ["#D97706", "#65A30D"],
    effect: "stars",
    keywords: ["うんとこしょ", "おいも", "どんぐり", "えんそく"],
    characters: [
      {
        id: "sweetpotato",
        name: "さつまいも",
        keywords: ["おいも", "うんとこしょ"],
        svg: `<svg viewBox="0 0 200 200">
          <ellipse cx="100" cy="104" rx="76" ry="44" transform="rotate(-18 100 104)" fill="#9333EA" stroke="#581C87" stroke-width="6"/>
          <circle cx="82" cy="96" r="8" fill="#fff"/><circle cx="82" cy="96" r="4" fill="#1e293b"/>
          <circle cx="118" cy="92" r="8" fill="#fff"/><circle cx="118" cy="92" r="4" fill="#1e293b"/>
          <path d="M88 114 Q102 126 116 110" fill="none" stroke="#FDE047" stroke-width="5" stroke-linecap="round"/>
        </svg>`
      },
      {
        id: "acorn",
        name: "どんぐり",
        keywords: ["どんぐり", "えんそく"],
        svg: `<svg viewBox="0 0 200 200">
          <line x1="100" y1="22" x2="100" y2="48" stroke="#78350F" stroke-width="10" stroke-linecap="round"/>
          <ellipse cx="100" cy="118" rx="50" ry="56" fill="#D97706" stroke="#78350F" stroke-width="6"/>
          <path d="M44 82 Q100 32 156 82 Z" fill="#92400E" stroke="#451A03" stroke-width="6"/>
          <circle cx="82" cy="114" r="8" fill="#1e293b"/><circle cx="118" cy="114" r="8" fill="#1e293b"/>
          <path d="M86 134 Q100 146 114 134" fill="none" stroke="#451A03" stroke-width="5" stroke-linecap="round"/>
        </svg>`
      }
    ]
  }
};
