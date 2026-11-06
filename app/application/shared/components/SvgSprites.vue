<template>
  <!-- Símbolos SVG compartilhados pela landing (palmeira, nuvem, gaivota, barco, azulejo,
       agave, prédios, praia). Renderizado uma vez no layout; qualquer componente os
       referencia com <use href="#id">. -->
  <svg width="0" height="0" style="position: absolute" aria-hidden="true" focusable="false">
    <defs>
      <symbol id="palm" viewBox="-130 -110 260 440"><path d="M3 28C8 120 8 230 2 332L24 332C22 230 22 120 17 28Z" fill="currentColor"/><g fill="currentColor" transform="translate(-151.1 -102.3) scale(.238)"><path d="M610 325C590 270 570 250 570 235L600 228L555 210C535 185 530 175 530 150L568 158L520 145L482 105L518 97C480 80 450 60 425 45C520 30 640 40 690 120C730 190 725 260 705 318Z"/><path d="M540 402C450 380 400 375 348 373L383 331L328 366L224 367L250 330L122 380C160 290 260 195 380 185C480 182 570 245 612 325Z"/><path d="M705 318C760 230 850 180 940 180C1030 180 1085 235 1100 275C1060 265 1030 262 995 268L1020 287L960 310L928 303L945 318C900 350 840 365 790 392Z"/><path d="M790 392C900 360 1020 380 1090 470C1150 540 1175 610 1142 668C1115 625 1100 600 1080 580L1078 603L1033 568L1015 527L1014 566L962 545L938 505L937 538C890 520 840 500 790 488Z"/><path d="M580 488C520 515 460 560 405 608L398 560L375 631L315 680L311 625L287 697L206 768L204 713C170 780 150 810 123 840C95 740 130 620 200 530C270 450 390 385 540 402Z"/><path d="M580 488C500 540 410 650 410 770C410 830 430 880 458 910C475 850 487 830 487 790L503 820C560 730 610 660 643 568Z"/><path d="M710 557C740 620 760 650 775 678L798 653L790 696L812 740L836 710L824 752L848 806L865 778L857 819C865 850 872 870 880 888L906 835L910 910C970 870 990 800 978 740C960 640 880 550 790 488Z"/><circle cx="660" cy="430" r="80"/></g></symbol>
      <symbol id="cloud" viewBox="0 0 120 60"><g fill="currentColor"><circle cx="34" cy="38" r="16"/><circle cx="58" cy="28" r="22"/><circle cx="88" cy="38" r="17"/><rect x="26" y="38" width="70" height="17" rx="8"/></g></symbol>
      <symbol id="bird" viewBox="0 0 34 14"><path d="M0 7 Q8 -4 17 6 Q26 -4 34 7 Q26 3 17 10 Q8 3 0 7Z" fill="currentColor"/></symbol>
      <symbol id="boat" viewBox="0 0 120 100"><path d="M60 8V72" stroke="#0B2D52" stroke-width="3"/><path d="M56 12V66H18Z" fill="#FFFFFF"/><path d="M64 24V66H98Z" fill="#F5B826"/><path d="M60 8l12 4-12 4z" fill="#F5B826"/><path d="M8 72H112L98 90H24Z" fill="#0B2D52"/><path d="M14 78H106" stroke="#8DD0F3" stroke-width="3"/></symbol>
      <pattern id="tile" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="#FFFFFF"/><rect x="1" y="1" width="34" height="34" fill="none" stroke="#1E8EDB" stroke-width="1.5"/><g fill="#1E8EDB"><circle cx="18" cy="9.5" r="4.6"/><circle cx="18" cy="26.5" r="4.6"/><circle cx="9.5" cy="18" r="4.6"/><circle cx="26.5" cy="18" r="4.6"/></g><circle cx="18" cy="18" r="4.4" fill="#F5B826"/><g fill="#0B2D52"><circle cx="2.5" cy="2.5" r="2.8"/><circle cx="33.5" cy="2.5" r="2.8"/><circle cx="2.5" cy="33.5" r="2.8"/><circle cx="33.5" cy="33.5" r="2.8"/></g></pattern>
      <path id="lf" d="M0 0 C-12 -34 -8 -90 0 -124 C8 -90 12 -34 0 0Z"/>
      <pattern id="win" width="7" height="9" patternUnits="userSpaceOnUse"><rect x="2" y="2" width="3" height="4" fill="#8DD0F3" opacity=".7"/></pattern>
      <g id="sklr"><rect x="0" y="40" width="22" height="60"/><rect x="24" y="22" width="18" height="78"/><rect x="44" y="50" width="26" height="50"/><rect x="72" y="10" width="20" height="90"/><rect x="94" y="36" width="24" height="64"/><rect x="120" y="56" width="18" height="44"/><rect x="140" y="28" width="22" height="72"/><rect x="164" y="46" width="28" height="54"/><rect x="194" y="16" width="18" height="84"/><rect x="214" y="42" width="24" height="58"/><rect x="240" y="60" width="20" height="40"/><rect x="262" y="30" width="24" height="70"/><rect x="288" y="48" width="20" height="52"/><rect x="310" y="20" width="18" height="80"/><rect x="330" y="44" width="26" height="56"/><rect x="358" y="34" width="20" height="66"/><rect x="380" y="54" width="20" height="46"/></g>
      <symbol id="skyline" viewBox="0 0 400 100"><g fill="currentColor"><use href="#sklr"/></g><g fill="url(#win)"><use href="#sklr"/></g></symbol>
      <symbol id="agave" viewBox="-80 -130 160 130"><g fill="currentColor"><use href="#lf" transform="rotate(-66)"/><use href="#lf" transform="rotate(-42)"/><use href="#lf" transform="rotate(-18)"/><use href="#lf" transform="rotate(6)"/><use href="#lf" transform="rotate(30)"/><use href="#lf" transform="rotate(54)"/></g></symbol>
      <symbol id="beach" viewBox="0 0 400 360" preserveAspectRatio="xMidYMid slice">
<rect width="400" height="360" fill="#CFEAFB"/>
<use href="#cloud" x="24" y="24" width="110" height="55" style="color:#FFFFFF"/><use href="#cloud" x="250" y="52" width="90" height="45" style="color:#FFFFFF"/>
<use href="#skyline" x="-10" y="150" width="420" height="105" style="color:#A9D8F5"/>
<use href="#skyline" x="30" y="170" width="380" height="95" style="color:#FFFFFF"/>
<rect x="0" y="262" width="400" height="60" fill="#1E8EDB"/>
<path d="M0 262H400" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="3"/>
<path d="M20 282q16 -7 32 0t32 0M180 290q16 -7 32 0t32 0M300 276q16 -7 32 0t32 0" fill="none" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="2"/>
<path d="M0 306 C90 286 210 306 400 276 V360 H0Z" fill="#F6E2B3"/>
<path d="M0 306 C90 286 210 306 400 276" fill="none" stroke="#FFFFFF" stroke-width="4"/>
<use href="#palm" x="286" y="150" width="100" height="170" style="color:#0B2D52"/>
<use href="#palm" x="14" y="196" width="66" height="112" style="color:#0F5FA8"/>
</symbol>
    </defs>
  </svg>
</template>
