"use client";

/** 아케미 호무라 — 왼쪽 마스코트 */
export default function MascotLeft() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 select-none">
      <svg viewBox="0 0 280 460" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[220px] drop-shadow-lg mascot-float">

        {/* 배경 */}
        <rect x="10" y="10" width="260" height="440" rx="28" fill="#F5F0FF" />

        {/* 바닥 그림자 */}
        <ellipse cx="140" cy="448" rx="75" ry="9" fill="#DDD6FE" opacity="0.5" />

        {/* 다리 */}
        <rect x="106" y="360" width="16" height="60" rx="8" fill="#1a1a2e" />
        <rect x="158" y="360" width="16" height="60" rx="8" fill="#1a1a2e" />
        {/* 신발 */}
        <rect x="94" y="408" width="36" height="14" rx="7" fill="#0f0f23" />
        <rect x="150" y="408" width="36" height="14" rx="7" fill="#0f0f23" />

        {/* 치마/스커트 */}
        <path d="M90 290 Q100 380 140 385 Q180 380 190 290 Z" fill="#1a1a2e" />
        <path d="M92 292 Q102 372 140 377 Q178 372 188 292 Z" fill="#252545" />

        {/* 방패 (타임실드) — 왼쪽 팔 */}
        <circle cx="68" cy="268" r="30" fill="#4C1D95" stroke="#6D28D9" strokeWidth="3" />
        <circle cx="68" cy="268" r="22" fill="#7C3AED" />
        <circle cx="68" cy="268" r="14" fill="#5B21B6" />
        <circle cx="68" cy="268" r="6" fill="#DDD6FE" />
        {/* 방패 장식 선 */}
        <line x1="68" y1="246" x2="68" y2="290" stroke="#A78BFA" strokeWidth="1.5" opacity="0.7" />
        <line x1="46" y1="268" x2="90" y2="268" stroke="#A78BFA" strokeWidth="1.5" opacity="0.7" />

        {/* 몸통 */}
        <rect x="98" y="200" width="84" height="100" rx="16" fill="#252545" />
        {/* 흰 셔츠 칼라 */}
        <path d="M120 200 L140 225 L160 200 Z" fill="white" />
        <rect x="130" y="200" width="20" height="30" fill="white" />
        {/* 리본/넥타이 */}
        <path d="M133 226 L140 238 L147 226 L140 230 Z" fill="#6D28D9" />

        {/* 팔 오른쪽 */}
        <rect x="182" y="205" width="20" height="70" rx="10" fill="#252545" />
        {/* 손 오른쪽 */}
        <ellipse cx="192" cy="278" rx="10" ry="12" fill="#fde8d0" />

        {/* 팔 왼쪽 */}
        <rect x="78" y="205" width="20" height="70" rx="10" fill="#252545" />

        {/* 목 */}
        <rect x="128" y="182" width="24" height="22" rx="10" fill="#fde8d0" />

        {/* 머리 */}
        <ellipse cx="140" cy="148" rx="58" ry="62" fill="#fde8d0" />

        {/* 긴 검은 머리카락 — 뒤 */}
        <path d="M82 120 Q60 200 70 340 Q80 360 90 355 Q95 280 100 200 Q95 160 82 120Z" fill="#0f0f1a" />
        <path d="M198 120 Q220 200 210 340 Q200 360 190 355 Q185 280 180 200 Q185 160 198 120Z" fill="#0f0f1a" />
        {/* 앞머리 */}
        <path d="M84 125 Q90 80 140 72 Q190 80 196 125 Q180 108 140 105 Q100 108 84 125Z" fill="#0f0f1a" />
        {/* 앞머리 갈라짐 */}
        <path d="M115 95 Q125 115 130 130" stroke="#1a1a2e" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M165 95 Q155 115 150 130" stroke="#1a1a2e" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M140 88 Q140 110 140 130" stroke="#1a1a2e" strokeWidth="6" strokeLinecap="round" fill="none" />

        {/* 눈 — 보라색 */}
        <ellipse cx="118" cy="155" rx="16" ry="17" fill="white" />
        <ellipse cx="162" cy="155" rx="16" ry="17" fill="white" />
        <ellipse cx="118" cy="157" rx="10" ry="11" fill="#6D28D9" />
        <ellipse cx="162" cy="157" rx="10" ry="11" fill="#6D28D9" />
        <ellipse cx="118" cy="157" rx="6" ry="7" fill="#4C1D95" />
        <ellipse cx="162" cy="157" rx="6" ry="7" fill="#4C1D95" />
        {/* 눈 하이라이트 */}
        <circle cx="122" cy="153" r="4" fill="white" />
        <circle cx="166" cy="153" r="4" fill="white" />
        <circle cx="113" cy="161" r="2" fill="white" opacity="0.6" />
        <circle cx="157" cy="161" r="2" fill="white" opacity="0.6" />

        {/* 눈썹 — 차갑고 날카롭게 */}
        <path d="M103 138 Q118 133 130 137" stroke="#0f0f1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M150 137 Q162 133 177 138" stroke="#0f0f1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />

        {/* 코 */}
        <path d="M137 170 Q140 175 143 170" stroke="#e8c5a0" strokeWidth="1.5" strokeLinecap="round" fill="none" />

        {/* 입 — 살짝 닫힌 표정 */}
        <path d="M130 184 Q140 190 150 184" stroke="#d4956a" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* 볼터치 */}
        <ellipse cx="100" cy="172" rx="12" ry="8" fill="#fca5a5" opacity="0.3" />
        <ellipse cx="180" cy="172" rx="12" ry="8" fill="#fca5a5" opacity="0.3" />

        {/* 머리 핀/장식 */}
        <rect x="154" y="118" width="18" height="8" rx="4" fill="#7C3AED" />
        <rect x="156" y="116" width="14" height="4" rx="2" fill="#A78BFA" />

        {/* 말풍선 */}
        <rect x="8" y="32" width="130" height="58" rx="12" fill="white" stroke="#DDD6FE" strokeWidth="2.5" />
        <polygon points="36,90 56,90 46,106" fill="white" stroke="#DDD6FE" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="38,91 54,91 46,104" fill="white" />
        <text x="20" y="56" fontSize="11" fill="#5B21B6" fontWeight="bold">같이 공부해</text>
        <text x="20" y="72" fontSize="11" fill="#5B21B6" fontWeight="bold">보자, 민지. 📚</text>

        {/* 장식 별 */}
        <text x="220" y="70" fontSize="16" opacity="0.35">✦</text>
        <text x="18" y="155" fontSize="13" opacity="0.3">✦</text>
        <text x="228" y="180" fontSize="12" opacity="0.25">◆</text>
      </svg>

      <div className="text-center">
        <p className="text-violet-600 font-bold text-base">아케미 호무라</p>
        <p className="text-gray-400 text-xs mt-0.5">시간을 멈춰서라도 공부해!</p>
      </div>
    </div>
  );
}
