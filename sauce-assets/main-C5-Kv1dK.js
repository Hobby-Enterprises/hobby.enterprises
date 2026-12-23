import{a as e,c as t,o as n,r,s as i}from"./shop-ByXXGjeN.js";var a=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" role="group" aria-labelledby="scene-title" aria-describedby="scene-desc" class="room">
  <title id="scene-title">Hobby Hot Sauce: the office</title>
  <desc id="scene-desc">A cluttered home office with wood-paneled walls and green shag carpet. A window behind the desk shows a red wacky waving inflatable tube man flailing in the yard. A standing desk holds a monitor split between a Hobbypedia page about the Hobby 2026 sauces and a Hobby Games screen. Under the desk: a beige computer tower, Dirt the dog, and an open mini fridge packed with hot sauce, next to a sparking wall outlet.</desc>

  <defs>
    <linearGradient id="wall-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="0.18"/>
      <stop offset="0.45" stop-color="#000" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.5"/>
    </linearGradient>
    <linearGradient id="room-vignette" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity="0.45"/>
      <stop offset="0.3" stop-color="#000" stop-opacity="0"/>
      <stop offset="0.7" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.45"/>
    </linearGradient>
    <radialGradient id="lamp-glow">
      <stop offset="0" stop-color="#ffd27a" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#ffd27a" stop-opacity="0"/>
    </radialGradient>
    <!-- Both windows share this sky; src/scene/daynight.ts recolors its stops through the day. -->
    <linearGradient id="day-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6fa3dd"/>
      <stop offset="0.6" stop-color="#a9cbea"/>
      <stop offset="1" stop-color="#cfe3f3"/>
    </linearGradient>
    <radialGradient id="fire-glow">
      <stop offset="0" stop-color="#ffb43a" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/>
    </radialGradient>
    <path id="flame-shape" d="M0 2 C-13 2 -15 -12 -9 -21 C-8 -14 -4 -13 -3 -18 C-4 -28 2 -36 4 -44 C6 -34 14 -28 13 -16 C16 -20 17 -12 14 -6 C12 0 7 2 0 2Z"/>
    <radialGradient id="ig-grad" cx="0.3" cy="1.07" r="1.3">
      <stop offset="0" stop-color="#fdf497"/>
      <stop offset="0.05" stop-color="#fdf497"/>
      <stop offset="0.45" stop-color="#fd5949"/>
      <stop offset="0.6" stop-color="#d6249f"/>
      <stop offset="0.9" stop-color="#285aeb"/>
    </radialGradient>
    <linearGradient id="ig-shine" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0.22"/>
      <stop offset="0.4" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <filter id="hint-glow-blur" x="-20%" y="-40%" width="140%" height="180%">
      <feGaussianBlur stdDeviation="5"/>
    </filter>
    <clipPath id="back-window-clip"><rect x="255" y="26" width="128" height="100"/></clipPath>
    <filter id="back-window-shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <linearGradient id="window-trim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#e9e2d0"/>
      <stop offset="0.5" stop-color="#f7f3e8"/>
      <stop offset="1" stop-color="#e2dac6"/>
    </linearGradient>
    <clipPath id="window-clip"><rect x="1124" y="164" width="192" height="292"/></clipPath>
  </defs>

  <!-- 1. Wall. Desktop: the full wall photo (the armchair in it sits below y 788). Portrait
       screens: the close-up crop from the mock-up, tiled with mirrored edges. See scene.css. -->
  <g id="wall">
    <image id="wall-desktop" href="./sauce-assets/wall-paneling-full.webp" x="0" y="0" width="1440" height="788" preserveAspectRatio="xMidYMin slice"/>
    <g id="wall-mobile">
      <image href="./sauce-assets/wall-paneling.webp" x="120" y="0" width="400" height="788" preserveAspectRatio="none" transform="matrix(-1 0 0 1 640 0)"/>
      <image href="./sauce-assets/wall-paneling.webp" x="520" y="0" width="400" height="788" preserveAspectRatio="none"/>
      <image href="./sauce-assets/wall-paneling.webp" x="920" y="0" width="400" height="788" preserveAspectRatio="none" transform="matrix(-1 0 0 1 2240 0)"/>
    </g>
    <rect x="0" y="0" width="1440" height="788" fill="url(#wall-shade)"/>
  </g>

  <!-- 2a. Room decor on the wall (outside the safe column, set dressing only) -->
  <g id="room-decor-wall" aria-hidden="true">
    <g id="frame-deer" transform="translate(-30 0)">
      <rect x="300" y="190" width="160" height="124" rx="3" fill="#3b2410"/>
      <rect x="310" y="200" width="140" height="104" fill="#efe3c4"/>
      <!-- The owner's photo: a buck in the snow outside the cabin (art/buck-frame.jpg). -->
      <image href="./sauce-assets/buck-frame.webp" x="320" y="210" width="120" height="84" preserveAspectRatio="xMidYMid slice"/>
      <rect x="320" y="210" width="120" height="84" fill="none" stroke="#000" stroke-opacity="0.25"/>
      <line x1="380" y1="170" x2="306" y2="192" stroke="#222" stroke-width="1"/>
      <line x1="380" y1="170" x2="454" y2="192" stroke="#222" stroke-width="1"/>
      <circle cx="380" cy="170" r="3" fill="#888"/>
    </g>

    <g id="window" transform="translate(1158 0) scale(0.9 1) translate(-1110 0)">
      <rect x="1110" y="150" width="220" height="320" fill="#f4f1e8"/>
      <rect x="1124" y="164" width="192" height="292" fill="url(#day-sky)"/>
      <g clip-path="url(#window-clip)">
        <g id="sky-stars" fill="#fff" opacity="0">
          <circle cx="1140" cy="180" r="1.3"/><circle cx="1166" cy="230" r="1"/><circle cx="1196" cy="190" r="1.5"/>
          <circle cx="1236" cy="248" r="1"/><circle cx="1252" cy="178" r="1.2"/><circle cx="1300" cy="200" r="1.4"/>
          <circle cx="1150" cy="290" r="1"/><circle cx="1290" cy="270" r="1"/><circle cx="1208" cy="320" r="1.1"/>
          <circle cx="1176" cy="350" r="0.9"/><circle cx="1262" cy="336" r="1.2"/><circle cx="1306" cy="320" r="0.9"/>
        </g>
        <circle id="sky-sun" cx="1270" cy="210" r="14" fill="#ffe07a"/>
        <circle id="sky-moon" cx="1270" cy="210" r="11" fill="#fff6d8"/>
        <path id="sky-hills" fill="#1d2433" d="M1124 456 V410 L1140 380 L1150 405 L1165 360 L1182 402 L1198 390 L1214 420 L1232 370 L1250 408 L1268 386 L1288 412 L1316 376 V456Z"/>
      </g>
      <rect x="1216" y="164" width="8" height="292" fill="#f4f1e8"/>
      <rect x="1124" y="306" width="192" height="8" fill="#f4f1e8"/>
      <rect x="1100" y="466" width="240" height="14" fill="#e8e3d4"/>
    </g>

    <g id="frame-fish" transform="translate(1056 284) scale(0.78) translate(-1017 -296)">
      <!-- Portrait frame for the owner's photo: a big fish on the beach (art/fish-frame.jpg). -->
      <rect x="970" y="244" width="94" height="120" rx="3" fill="#3b2410"/>
      <rect x="975" y="249" width="84" height="110" fill="#efe3c4"/>
      <image href="./sauce-assets/fish-frame.webp" x="980" y="254" width="74" height="98.7" preserveAspectRatio="xMidYMid slice"/>
      <rect x="980" y="254" width="74" height="98.7" fill="none" stroke="#000" stroke-opacity="0.25"/>
      <line x1="1017" y1="232" x2="975" y2="246" stroke="#222" stroke-width="1"/>
      <line x1="1017" y1="232" x2="1059" y2="246" stroke="#222" stroke-width="1"/>
      <circle cx="1017" cy="232" r="3" fill="#888"/>
    </g>
  </g>

  <!-- Safe column, back layers. The phone mock-up (380x700) is placed here at 1.0526x so its
       400-unit width fills x 520-920 and its carpet line lands on y 788. -->
  <g id="column-back" transform="translate(520 163) scale(1.0526316)">
    <g id="sign">
      <rect x="55" y="-68" width="270" height="70" rx="8" fill="#24160b" stroke="#ff8a1f" stroke-width="2"/>
      <circle cx="66" cy="-57" r="2.5" fill="#bbb"/><circle cx="314" cy="-57" r="2.5" fill="#bbb"/>
      <text x="190" y="-28" text-anchor="middle" class="sign-title">Hobby Hot Sauce</text>
      <text x="190" y="-9" text-anchor="middle" class="sign-tagline">Small batch, big mess.</text>
    </g>

    <!-- Shop placeholder: a framed "Buy Sauce" poster with a cart, on the left wall (shop.ts). -->
    <g id="shop-frame">
      <line x1="73" y1="9" x2="20" y2="20" stroke="#222" stroke-width="1"/>
      <line x1="73" y1="9" x2="126" y2="20" stroke="#222" stroke-width="1"/>
      <circle cx="73" cy="9" r="2.5" fill="#888"/>
      <rect x="16" y="21" width="118" height="82" rx="3" fill="#000" opacity="0.3" filter="url(#back-window-shadow)"/>
      <rect x="14" y="18" width="118" height="82" rx="3" fill="#3b2410"/>
      <rect x="20" y="24" width="106" height="70" fill="#efe3c4"/>
      <rect x="25" y="29" width="96" height="60" fill="#24160b"/>
      <rect x="27" y="31" width="92" height="56" fill="none" stroke="#ff8a1f" stroke-width="1"/>
      <g transform="translate(59.5 36)">
        <rect x="12" y="-4" width="5" height="12" rx="1" fill="#d4220f"/>
        <rect x="13" y="-7" width="3" height="3" fill="#1f8f3a"/>
        <rect x="18.5" y="-1" width="4.5" height="9" rx="1" fill="#6a8f2a"/>
        <g stroke="#ff8a1f" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M0 0 H4 L7 14 H24 L27 4 H5.5"/>
        </g>
        <circle cx="9" cy="18.5" r="1.9" fill="#ff8a1f"/>
        <circle cx="22" cy="18.5" r="1.9" fill="#ff8a1f"/>
      </g>
      <text x="73" y="72" text-anchor="middle" class="shop-title">BUY SAUCE</text>
      <text x="73" y="83" text-anchor="middle" class="shop-sub">tap to shop</text>
    </g>

    <!-- Small Venmo frame on the wall, left of the sign. A real link (like the phone) so phones
         open the Venmo app when it is installed. -->
    <a id="venmo" class="hotspot" href="https://venmo.com/u/hobbyHotSauce" target="_blank" rel="noopener" aria-label="Venmo @hobbyHotSauce: pay Hobby Hot Sauce">
      <line x1="17" y1="-75" x2="-7" y2="-62" stroke="#222" stroke-width="0.9"/>
      <line x1="17" y1="-75" x2="41" y2="-62" stroke="#222" stroke-width="0.9"/>
      <circle cx="17" cy="-75" r="2.2" fill="#888"/>
      <rect x="-9" y="-60" width="54" height="64" rx="2.5" fill="#000" opacity="0.3" filter="url(#back-window-shadow)"/>
      <rect x="-11" y="-63" width="56" height="64" rx="2.5" fill="#3b2410"/>
      <rect x="-6.5" y="-58.5" width="47" height="55" fill="#f4f8fc"/>
      <rect x="5" y="-53" width="24" height="24" rx="6" fill="#008cff"/>
      <path d="M22.6 -48.6c.6 1 .9 2 .9 3.3 0 4.1-3.5 9.4-6.3 13.1h-6.4l-2.6-15.4 5.6-.5 1.4 11c1.3-2.1 2.9-5.4 2.9-7.7 0-1.2-.2-2.1-.6-2.8z" fill="#fff"/>
      <text x="17" y="-17.5" text-anchor="middle" class="venmo-title">Venmo</text>
      <text x="17" y="-9" text-anchor="middle" class="venmo-sub">@hobbyHotSauce</text>
      <rect class="hit" x="-14" y="-78" width="62" height="82" rx="6"/>
    </a>

    <g id="outlet">
      <ellipse cx="340" cy="398" rx="12" ry="7" fill="#3b2412" opacity="0.6"/>
      <rect x="318" y="400" width="22" height="34" rx="3" fill="#efe6cf" stroke="#a89c80"/>
      <rect x="324" y="420" width="2" height="6" fill="#555"/><rect x="332" y="420" width="2" height="6" fill="#555"/>
      <rect x="321" y="405" width="16" height="10" rx="2" fill="#222"/>
      <path id="outlet-scorch" d="M336 404 q6 -6 12 -2 q4 6 -2 10 q-6 4 -10 -2z" fill="#1a1208" opacity="0.55"/>
    </g>

    <g id="cables-back" fill="none" stroke-linecap="round">
      <path d="M130 327 C 110 380, 160 400, 120 466" stroke="#222" stroke-width="3"/>
      <path d="M200 327 C 210 380, 150 360, 160 420 C 170 470, 120 440, 140 470" stroke="#111" stroke-width="3"/>
      <path d="M260 327 C 330 340, 250 380, 300 400 S 340 380, 329 410" stroke="#333" stroke-width="3"/>
      <path d="M290 327 C 380 360, 280 420, 340 450 C 390 480, 300 520, 330 560 C 345 580, 320 590, 318 590" stroke="#e5e5e5" stroke-width="2.5"/>
    </g>

    <!-- Window behind the desk, at the right edge of most phone screens (slightly off it on narrow ones). The monitor hides its lower
         half and the base of the Wacky Wavy Man (an animated GIF cut out of the owner's video). -->
    <g id="back-window" aria-hidden="true" transform="translate(32 0)">
      <!-- shadow on the wall -->
      <rect x="246" y="12" width="154" height="134" fill="#000" opacity="0.35" filter="url(#back-window-shadow)"/>
      <!-- casing (outer trim) -->
      <rect x="243" y="14" width="152" height="128" fill="url(#window-trim)"/>
      <rect x="243.5" y="14.5" width="151" height="127" fill="none" stroke="#c9c0a8" stroke-width="1"/>
      <!-- sash frame, set back from the casing -->
      <rect x="249" y="20" width="140" height="116" fill="#d6cdb7"/>
      <rect x="251.5" y="22.5" width="135" height="111" fill="#fbf8f0"/>
      <g clip-path="url(#back-window-clip)">
        <rect x="255" y="26" width="128" height="100" fill="url(#day-sky)"/>
        <path d="M255 92 Q264 78 275 86 Q285 72 298 82 Q309 70 322 80 Q335 68 348 79 Q360 71 371 82 Q378 76 383 80 V126 H255Z" fill="#3f6b35"/>
        <rect x="255" y="98" width="128" height="28" fill="#6c9a45"/>
        <image id="wacky-wavy" href="./sauce-assets/wacky-wavy.gif" x="262.5" y="28" width="113" height="86"/>
        <!-- night falls on the yard (daynight.ts sets the opacity) -->
        <rect id="yard-night" x="255" y="26" width="128" height="100" fill="#0b1230" opacity="0"/>
        <!-- glass: a soft glint and a shadow from the frame along the top and left -->
        <polygon points="255,26 285,26 255,62" fill="#fff" opacity="0.18"/>
        <polygon points="300,26 312,26 262,126 255,126 255,116" fill="#fff" opacity="0.1"/>
        <rect x="255" y="26" width="128" height="3" fill="#000" opacity="0.18"/>
        <rect x="255" y="26" width="3" height="100" fill="#000" opacity="0.12"/>
      </g>
      <rect x="255" y="26" width="128" height="100" fill="none" stroke="#bfb59c" stroke-width="1"/>
      <!-- sill and apron (only seen beside the monitor) -->
      <rect x="238" y="136" width="162" height="7" rx="1" fill="#f4efe2"/>
      <rect x="238" y="136" width="162" height="1.5" fill="#fffdf7"/>
      <rect x="246" y="143" width="146" height="6" fill="#e2dac6"/>
      <rect x="238" y="143" width="162" height="1.2" fill="#000" opacity="0.2"/>
      <!-- header board with a small ledge -->
      <rect x="237" y="6" width="164" height="10" rx="1" fill="#f8f4ea"/>
      <rect x="237" y="6" width="164" height="2" rx="1" fill="#fffdf7"/>
      <rect x="240" y="16" width="158" height="3" fill="#cfc6af"/>
    </g>

    <g id="desk-frame">
      <rect x="26" y="327" width="14" height="262" fill="#161616"/><rect x="340" y="327" width="14" height="262" fill="#161616"/>
      <rect x="16" y="584" width="34" height="9" rx="3" fill="#101010"/><rect x="330" y="584" width="34" height="9" rx="3" fill="#101010"/>
      <rect x="18" y="320" width="344" height="8" fill="#161616"/>
    </g>

    <g id="desk-top">
      <polygon points="14,300 366,300 376,310 4,310" fill="#dcbd90"/>
      <g stroke="#c9a676" stroke-width="0.8" fill="none"><path d="M30 303 Q120 301 200 304 T 360 303"/><path d="M60 307 Q150 305 240 307 T 368 306"/></g>
      <rect x="4" y="310" width="372" height="10" fill="#c9a574"/>
      <g stroke="#9e7b4d" stroke-width="0.8"><line x1="4" y1="313" x2="376" y2="313"/><line x1="4" y1="316.5" x2="376" y2="316.5"/></g>
    </g>

    <g id="monitor">
      <image href="./sauce-assets/monitor-cutout.webp" x="6.2" y="105.2" width="367.5" height="195.8" preserveAspectRatio="none"/>
      <g id="monitor-wiki">
        <image href="./sauce-assets/hobbypedia-2026-sauces-small.webp" x="20.4" y="116.5" width="170" height="128.2" preserveAspectRatio="xMidYMid slice"/>
      </g>
      <g id="monitor-games">
        <g transform="translate(190.4,116.5) scale(1.328,0.971) translate(-190,-118)">
          <rect x="190" y="118" width="128" height="132" fill="#20123f"/>
          <text x="254" y="136" text-anchor="middle" class="games-title">Hobby Games</text>
          <g id="games-chili">
            <g fill="#e53935"><rect x="243" y="164" width="6" height="6"/><rect x="249" y="164" width="6" height="6"/><rect x="237" y="170" width="6" height="6"/><rect x="243" y="170" width="6" height="6"/><rect x="249" y="170" width="6" height="6"/><rect x="255" y="170" width="6" height="6"/><rect x="243" y="176" width="6" height="6"/><rect x="249" y="176" width="6" height="6"/><rect x="255" y="176" width="6" height="6"/><rect x="249" y="182" width="6" height="6"/><rect x="255" y="182" width="6" height="6"/><rect x="261" y="188" width="6" height="6"/></g>
            <g fill="#43c45a"><rect x="249" y="158" width="6" height="6"/><rect x="255" y="152" width="6" height="6"/></g>
            <rect x="243" y="170" width="3" height="3" fill="#fff"/>
          </g>
          <rect x="196" y="214" width="116" height="6" fill="#43c45a"/>
          <text id="games-press-start" x="254" y="240" text-anchor="middle" class="games-start">press start</text>
        </g>
      </g>
      <rect x="189.9" y="116.5" width="1" height="128.2" fill="#000"/>
    </g>

    <g id="desk-items">
      <!-- Phone on a charging stand, its whole screen the Instagram logo. A real link (not a JS
           hotspot) so phones hand it to the Instagram app when it is installed. -->
      <a id="phone" class="hotspot" href="https://www.instagram.com/hobbyhotsauce/" target="_blank" rel="noopener" aria-label="Hobby Hot Sauce on Instagram">
        <ellipse cx="42" cy="302" rx="19" ry="2.2" fill="#000" opacity="0.35"/>
        <path d="M26 301 Q16 303 15 311" fill="none" stroke="#e9e9e9" stroke-width="1.6" stroke-linecap="round"/>
        <polygon points="34,262 50,262 55,301 29,301" fill="#3a3a3a"/>
        <rect x="29.5" y="247" width="25" height="51" rx="4.5" fill="#121212"/>
        <rect x="31" y="248.5" width="22" height="48" rx="3.4" fill="url(#ig-grad)"/>
        <rect x="39" y="250.4" width="6" height="1.8" rx="0.9" fill="#121212"/>
        <g fill="none" stroke="#fff" stroke-width="1.7">
          <rect x="35.5" y="266" width="13" height="13" rx="3.8"/>
          <circle cx="42" cy="272.5" r="3.1"/>
        </g>
        <circle cx="45.6" cy="268.9" r="0.95" fill="#fff"/>
        <rect x="31" y="248.5" width="22" height="48" rx="3.4" fill="url(#ig-shine)"/>
        <rect x="26" y="293" width="32" height="8.5" rx="2" fill="#2b2b2b"/>
        <rect x="26" y="293" width="32" height="1.6" rx="0.8" fill="#4a4a4a"/>
        <circle cx="42" cy="297.5" r="0.9" fill="#5fd35f"/>
        <rect class="hit" x="13" y="244" width="58" height="60" rx="6"/>
      </a>
      <g id="keyboard">
        <ellipse cx="168" cy="311" rx="97" ry="2.5" fill="#000" opacity="0.35"/>
        <image href="./sauce-assets/keyboard-cutout.webp" x="72" y="288" width="192" height="24"/>
      </g>
      <g id="mouse">
        <ellipse cx="298" cy="311.5" rx="15" ry="2" fill="#000" opacity="0.35"/>
        <image href="./sauce-assets/mouse-cutout.webp" x="282" y="288" width="32.4" height="26"/>
      </g>
      <g id="headphones">
        <path d="M286 336 Q298 304 312 336" fill="none" stroke="#1b1b1b" stroke-width="3.5"/>
        <ellipse cx="286" cy="340" rx="7" ry="9" fill="#1b1b1b"/><ellipse cx="312" cy="340" rx="7" ry="9" fill="#1b1b1b"/>
      </g>
    </g>
  </g>

  <!-- 10. Carpet: the shag photo tiled at the mock-up's scale, mirrored so the seams match -->
  <g id="carpet">
    <image href="./sauce-assets/carpet-shag.webp" x="-280" y="788" width="400" height="158" preserveAspectRatio="none"/>
    <image href="./sauce-assets/carpet-shag.webp" x="120" y="788" width="400" height="158" preserveAspectRatio="none" transform="matrix(-1 0 0 1 640 0)"/>
    <image href="./sauce-assets/carpet-shag.webp" x="520" y="788" width="400" height="158" preserveAspectRatio="none"/>
    <image href="./sauce-assets/carpet-shag.webp" x="920" y="788" width="400" height="158" preserveAspectRatio="none" transform="matrix(-1 0 0 1 2240 0)"/>
    <image href="./sauce-assets/carpet-shag.webp" x="1320" y="788" width="400" height="158" preserveAspectRatio="none"/>
    <rect x="0" y="788" width="1440" height="8.4" fill="#000" opacity="0.35"/>
    <rect x="0" y="788" width="1440" height="3.2" fill="#000" opacity="0.35"/>
  </g>

  <!-- 2b. Room decor on the floor -->
  <g id="room-decor-floor" aria-hidden="true">
    <g id="bed" transform="translate(24 0) scale(0.94 1) translate(-24 0)">
      <rect x="24" y="560" width="22" height="236" rx="3" fill="#4a2c12"/>
      <rect x="30" y="580" width="10" height="150" fill="#5e3a17"/>
      <rect x="440" y="680" width="18" height="116" rx="3" fill="#4a2c12"/>
      <rect x="46" y="736" width="394" height="26" fill="#5e3a17"/>
      <rect x="60" y="762" width="14" height="32" fill="#3b2410"/><rect x="410" y="762" width="14" height="32" fill="#3b2410"/>
      <rect x="46" y="700" width="394" height="38" rx="6" fill="#f1ece0"/>
      <path d="M56 690 Q70 668 110 672 Q150 668 156 690 Q150 704 108 704 Q66 706 56 690Z" fill="#fbf8f0" stroke="#d8d0bd"/>
      <path d="M130 700 C 160 672, 200 690, 230 676 C 270 660, 300 690, 340 674 C 380 662, 420 680, 446 690 L 452 772 C 420 786, 400 770, 380 782 C 350 792, 330 772, 300 784 C 270 792, 250 776, 220 782 L 150 770 C 140 740, 120 726, 130 700Z" fill="#a33a2c"/>
      <g stroke="#7a2a20" stroke-width="3" fill="none" opacity="0.8">
        <path d="M170 690 L 200 778"/><path d="M250 676 L 262 786"/><path d="M330 678 L 336 786"/><path d="M410 676 L 414 778"/>
        <path d="M140 724 C 220 712, 330 726, 448 716"/><path d="M146 752 C 230 744, 330 760, 450 748"/>
      </g>
      <path d="M236 712 C 260 700, 290 716, 270 730" stroke="#7a2a20" stroke-width="2" fill="none"/>
    </g>
    <g id="sock">
      <path d="M180 808 l 26 -4 l 4 10 l -14 6 c -8 3 -16 0 -16 -6z" fill="#e9e4d8" stroke="#bfb7a6"/>
    </g>

    <g id="trash-can" transform="translate(46 0)">
      <ellipse cx="1012" cy="792" rx="44" ry="5" fill="#000" opacity="0.4"/>
      <path d="M972 712 H1052 L1044 792 H980Z" fill="#6b7178"/>
      <g stroke="#555b61" stroke-width="2"><line x1="990" y1="718" x2="994" y2="788"/><line x1="1012" y1="718" x2="1012" y2="788"/><line x1="1034" y1="718" x2="1030" y2="788"/></g>
      <rect x="968" y="706" width="88" height="8" rx="3" fill="#7d848b"/>
      <g fill="#f2efe6" stroke="#cfc9b8">
        <circle cx="990" cy="702" r="12"/><circle cx="1014" cy="696" r="14"/><circle cx="1038" cy="702" r="11"/>
        <circle cx="1002" cy="684" r="10"/><circle cx="1026" cy="682" r="9"/>
        <circle cx="1084" cy="796" r="10"/><circle cx="944" cy="800" r="8"/>
      </g>
      <path d="M1006 690 l6 -4 l5 5 M1024 699 l5 3" stroke="#cfc9b8" fill="none"/>
    </g>

    <g id="floor-lamp" transform="translate(4 0)">
      <circle id="lamp-light" cx="1380" cy="380" r="160" fill="url(#lamp-glow)"/>
      <ellipse cx="1380" cy="792" rx="34" ry="6" fill="#000" opacity="0.45"/>
      <ellipse cx="1380" cy="786" rx="30" ry="6" fill="#2a2a2a"/>
      <rect x="1377" y="400" width="6" height="386" fill="#3a3a3a"/>
      <path d="M1346 336 H1414 L1432 404 H1328Z" fill="#e9d8a6"/>
      <path d="M1328 404 H1432" stroke="#c9b680" stroke-width="3"/>
    </g>

    <g id="cables-room" fill="none" stroke-linecap="round">
      <path d="M868 784 C 920 790, 960 800, 1000 806 S 1120 800, 1180 806 S 1320 812, 1376 788" stroke="#1d1d1d" stroke-width="3"/>
    </g>
  </g>

  <!-- Safe column, front layers (same placement as column-back) -->
  <g id="column-front" transform="translate(520 163) scale(1.0526316)">
    <g id="pc">
      <ellipse cx="71" cy="612" rx="44" ry="4" fill="#000" opacity="0.45"/>
      <image href="./sauce-assets/pc-cutout.webp" x="31.4" y="460" width="79.3" height="152"/>
      <circle id="pc-led" cx="55" cy="534.2" r="1.1" fill="#57e36b"/>
    </g>
    <g id="pc-floppies"></g>

    <g id="cables-front" fill="none" stroke-linecap="round">
      <path d="M330 345 C 300 380, 370 420, 320 470 C 280 510, 370 540, 350 588" stroke="#c0392b" stroke-width="2.5"/>
      <path d="M290 440 C 310 420, 360 500, 324 520 C 296 534, 304 482, 332 492 C 360 502, 360 570, 340 588" stroke="#555" stroke-width="3"/>
      <path d="M150 598 C 200 610, 240 590, 300 596" stroke="#111" stroke-width="2.5"/>
    </g>

    <g id="fridge">
      <ellipse cx="236" cy="619" rx="60" ry="4" fill="#000" opacity="0.5"/>
      <image href="./sauce-assets/fridge-cutout.webp" x="185" y="432.7" width="210" height="225.4"/>
    </g>

    <!-- Dirt the dog: a calm photo and a smiling/panting photo of the same pose, swapped by
         dog.ts. Both sit 3 units lower than the paw line so the paws sink into the shag. -->
    <g id="dog">
      <defs>
        <radialGradient id="dog-shadow-soft">
          <stop offset="0" stop-color="#000" stop-opacity="0.6"/>
          <stop offset="0.6" stop-color="#000" stop-opacity="0.3"/>
          <stop offset="1" stop-color="#000" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="dog-tail-fill" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stop-color="#7a5232"/>
          <stop offset="1" stop-color="#a8723f"/>
        </linearGradient>
      </defs>
      <!-- Where he sits: a soft pool under his rear plus a tighter contact shadow. -->
      <ellipse cx="158" cy="621" rx="50" ry="12" fill="url(#dog-shadow-soft)"/>
      <ellipse cx="156" cy="629" rx="38" ry="4" fill="#000" opacity="0.35"/>
      <g id="dog-body">
        <g id="dog-tail" opacity="0">
          <path transform="translate(4 -7)" d="M186 612 C 197 612, 210 611, 220 605 C 224 603, 227 605, 224 608 C 215 615, 201 620, 187 621 Z" fill="url(#dog-tail-fill)"/>
        </g>
        <g id="dog-calm">
          <ellipse cx="146" cy="621" rx="8" ry="2.2" fill="#000" opacity="0.55"/>
          <ellipse cx="177" cy="630" rx="9" ry="2.4" fill="#000" opacity="0.55"/>
          <image href="./sauce-assets/dog-cutout.webp" x="112.4" y="439" width="85.1" height="192"/>
        </g>
        <!-- 10% bigger than the calm photo, scaled from the paws (bottom centre 155, 631). -->
        <g id="dog-happy" opacity="0">
          <ellipse cx="116.5" cy="619" rx="9" ry="2.4" fill="#000" opacity="0.55"/>
          <ellipse cx="178" cy="630" rx="11" ry="2.6" fill="#000" opacity="0.55"/>
          <ellipse cx="197" cy="618" rx="10" ry="3.3" fill="#000" opacity="0.35"/>
          <image href="./sauce-assets/dirt-smile.webp" x="106.5" y="449.5" width="97" height="181.5"/>
        </g>
      </g>
      <g id="dog-hearts"></g>
    </g>

    <g id="puddles"></g>
    <g id="floor-bottles"></g>

    <!-- 11. Effects -->
    <g id="fx">
      <!-- Outlet fire: lit by tapping the outlet, put out by tapping it three times (outlet.ts).
           Drawn flames: three nested layers, each flickering at its own speed (scene.css). -->
      <g id="outlet-fire" opacity="0">
        <g transform="translate(345 404)">
          <g class="fire-grow">
            <ellipse class="fire-glow" cx="0" cy="-16" rx="30" ry="28" fill="url(#fire-glow)"/>
            <g transform="translate(-10 2) scale(0.55)"><use href="#flame-shape" class="flame flame-b" fill="#d9381e"/></g>
            <g transform="translate(10 2) scale(0.5) scale(-1 1)"><use href="#flame-shape" class="flame flame-c" fill="#d9381e"/></g>
            <use href="#flame-shape" class="flame flame-a" fill="#e2380b"/>
            <g transform="scale(0.72)"><use href="#flame-shape" class="flame flame-b" fill="#ff8a1f"/></g>
            <g transform="translate(0 1) scale(0.44)"><use href="#flame-shape" class="flame flame-c" fill="#ffe14d"/></g>
          </g>
        </g>
      </g>
      <g id="fire-smoke"></g>
      <g id="outlet-spark">
        <polygon points="346,396 349,402 356,401 350,406 353,413 346,408 340,413 342,406 336,401 343,402" fill="#ffe14d"/>
        <line x1="356" y1="392" x2="364" y2="386" stroke="#fff6a0" stroke-width="2"/>
        <line x1="352" y1="414" x2="360" y2="420" stroke="#fff6a0" stroke-width="2"/>
        <circle cx="362" cy="404" r="1.8" fill="#ffb300"/>
      </g>
    </g>

    <!-- The doormat hint. Grows left and up (spilled bottles land just to its right). It glows,
         and bounces a few times on first load (scene.css, .is-intro). -->
    <g id="hint">
      <rect class="hint-glow" x="-11" y="621" width="204" height="66" rx="10" fill="#ff9a2e" filter="url(#hint-glow-blur)"/>
      <rect x="-6" y="626" width="194" height="56" rx="6" fill="#2a1a0e"/>
      <rect x="-2" y="630" width="186" height="48" rx="3" fill="none" stroke="#5a3d24" stroke-dasharray="2 2"/>
      <text id="hint-text" x="91" y="650" text-anchor="middle" class="hint-text hint-title">Tap around the room!</text>
      <text id="hint-sub" x="91" y="668" text-anchor="middle" class="hint-text hint-sub">The fridge, the dog, the outlet…</text>
    </g>
  </g>

  <rect id="lights-flicker" x="0" y="0" width="1440" height="900" fill="#000" opacity="0" pointer-events="none"/>
  <rect id="room-vignette-overlay" x="0" y="0" width="1440" height="900" fill="url(#room-vignette)" pointer-events="none"/>
</svg>
`,o={wallMobile:`wall-mobile`,wallDesktop:`wall-desktop`,sign:`sign`,outlet:`outlet`,outletSpark:`outlet-spark`,outletScorch:`outlet-scorch`,outletFire:`outlet-fire`,fireSmoke:`fire-smoke`,monitor:`monitor`,monitorWiki:`monitor-wiki`,monitorGames:`monitor-games`,gamesChili:`games-chili`,gamesPressStart:`games-press-start`,keyboard:`keyboard`,mouse:`mouse`,headphones:`headphones`,pc:`pc`,pcLed:`pc-led`,pcFloppies:`pc-floppies`,dog:`dog`,dogBody:`dog-body`,dogCalm:`dog-calm`,dogHappy:`dog-happy`,dogTail:`dog-tail`,dogHearts:`dog-hearts`,puddles:`puddles`,floorBottles:`floor-bottles`,fridge:`fridge`,fx:`fx`,hint:`hint`,hintText:`hint-text`,hintSub:`hint-sub`,shopFrame:`shop-frame`,phone:`phone`,venmo:`venmo`,lightsFlicker:`lights-flicker`,daySky:`day-sky`,skySun:`sky-sun`,skyMoon:`sky-moon`,skyStars:`sky-stars`,skyHills:`sky-hills`,yardNight:`yard-night`,lampLight:`lamp-light`};function s(e){let t=document.getElementById(e);if(!t)throw Error(`room.svg is missing #${e}`);return t}function c(e,t){return e+Math.random()*(t-e)}function l(e){return e[Math.floor(Math.random()*e.length)]}function u(e,t,n){let r=0,i=()=>{r=window.setTimeout(()=>{!document.hidden&&!f()&&n(),i()},c(e,t))};return i(),()=>window.clearTimeout(r)}var d=!1;window.matchMedia(`(prefers-reduced-motion: reduce)`);function f(){return d}function p(e,t,n){let r={fill:`forwards`,...n};return f()&&(r.duration=0,r.delay=0),e.animate(t,r)}function m(e){let t=()=>e.classList.toggle(`is-paused`,document.hidden);document.addEventListener(`visibilitychange`,t),t()}var h=`http://www.w3.org/2000/svg`,g=44,_=!1,v=[];function y(e){v.push(e)}function b(e,t,n,r={}){e.setAttribute(`role`,`button`),e.setAttribute(`tabindex`,`0`),e.setAttribute(`aria-label`,t),r.opensDialog&&e.setAttribute(`aria-haspopup`,`dialog`),e.classList.add(`hotspot`);let i=e.getBBox(),a=g/x(e),o=Math.max(4,(a-i.width)/2),s=Math.max(4,(a-i.height)/2),c=document.createElementNS(h,`rect`);c.setAttribute(`class`,`hit`),c.setAttribute(`x`,String(i.x-o)),c.setAttribute(`y`,String(i.y-s)),c.setAttribute(`width`,String(i.width+o*2)),c.setAttribute(`height`,String(i.height+s*2)),c.setAttribute(`rx`,`6`),e.append(c);let l=()=>{e.getAttribute(`aria-disabled`)!==`true`&&(_||(_=!0,v.forEach(e=>e())),n())};e.addEventListener(`click`,l),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())})}function x(e){let t=e.getScreenCTM();return t?Math.hypot(t.a,t.b):1}function S(e,t){e.classList.toggle(`is-gone`,t),e.setAttribute(`tabindex`,t?`-1`:`0`),e.setAttribute(`aria-hidden`,String(t)),e.setAttribute(`aria-disabled`,String(t))}var C=`http://www.w3.org/2000/svg`,w=4,T={x:66,y:530};function ee(){let e=s(o.pc),t=s(o.pcFloppies);b(e,`Beige computer tower: eject a floppy`,()=>{t.childElementCount>=w?E(e,2):ne(t)}),b(s(o.keyboard),`Keyboard: type something`,()=>{p(s(o.keyboard).querySelector(`image`),[0,1.2,0,.8,0,1.4,0].map(e=>({transform:`translateY(${e}px)`})),{duration:450,fill:`none`})}),b(s(o.mouse),`Mouse: jiggle it`,()=>{E(s(o.mouse).querySelector(`image`),3)})}function te(){s(o.pcFloppies).replaceChildren()}function ne(e){let t=e.childElementCount,n=document.createElementNS(C,`g`);n.setAttribute(`transform`,`translate(${T.x} ${T.y})`),n.setAttribute(`class`,`floppy`);let r=[`#1f3b73`,`#222`,`#b0302a`,`#2f6d3a`];n.innerHTML=`
    <g>
      <rect x="-20" y="-20" width="40" height="40" rx="2.5" fill="${r[t%r.length]}"/>
      <rect x="-10" y="-20" width="20" height="14" fill="#c9ccd1"/>
      <rect x="-4" y="-19" width="5" height="11" fill="#6b6f75"/>
      <rect x="-14" y="1" width="28" height="17" fill="#f3f0e6"/>
      <rect x="-11.5" y="5" width="23" height="1.2" fill="#9aa3b5"/>
      <rect x="-11.5" y="10" width="16" height="1.2" fill="#9aa3b5"/>
    </g>`,e.append(n);let i=c(-22,30),a=612-T.y+c(0,18),o=c(-200,200);p(n.firstElementChild,[{transform:`translate(0px, 0px) scale(0.2, 0.05) rotate(0deg)`,opacity:0},{transform:`translate(0px, 4px) scale(0.9, 0.9) rotate(0deg)`,opacity:1,offset:.25},{transform:`translate(${i*.5}px, -6px) scale(1, 1) rotate(${o*.5}deg)`,offset:.5,easing:`ease-in`},{transform:`translate(${i}px, ${a}px) scale(1, 0.55) rotate(${o}deg)`}],{duration:850,easing:`linear`})}function E(e,t){p(e,[0,-t,t,-t*.6,t*.6,0].map(e=>({transform:`translateX(${e}px)`})),{duration:360,fill:`none`})}var re=`http://www.w3.org/2000/svg`,ie=[[{transform:`rotate(0deg)`},{transform:`rotate(-3deg)`,offset:.3},{transform:`rotate(-3deg)`,offset:.7},{transform:`rotate(0deg)`}],[{transform:`translateX(0px)`},{transform:`translateX(1.5px)`,offset:.25},{transform:`translateX(-1px)`,offset:.5},{transform:`translateX(0px)`}],[{transform:`translateY(0px) scaleY(1)`},{transform:`translateY(-3px) scaleY(1.02)`,offset:.35},{transform:`translateY(0px) scaleY(1)`}]],D=[{transform:`rotate(0deg)`},{transform:`rotate(3deg)`,offset:.15},{transform:`rotate(-3deg)`,offset:.35},{transform:`rotate(2.5deg)`,offset:.55},{transform:`rotate(-2deg)`,offset:.75},{transform:`rotate(0deg)`}],ae=[{transform:`translateY(0px) rotate(0deg)`},{transform:`translateY(-14px) rotate(-4deg)`,offset:.3,easing:`ease-in`},{transform:`translateY(0px) rotate(2deg)`,offset:.55},{transform:`translateY(-5px) rotate(0deg)`,offset:.75,easing:`ease-in`},{transform:`translateY(0px) rotate(0deg)`}],oe=[{transform:`rotate(4deg)`},{transform:`rotate(-22deg)`},{transform:`rotate(4deg)`}];function se(){let e=s(o.dog),t=s(o.dogBody),n=s(o.dogCalm),r=s(o.dogHappy),i=s(o.dogTail),a=s(o.dogHearts),c=0,d=0,m=null,h=e=>{let a=f()?0:120;for(let[t,o]of[[r,e],[n,!e],[i,e]])t.animate([{opacity:+!!o}],{duration:a,fill:`forwards`});t.classList.toggle(`is-panting`,e),m?.cancel(),m=null,e&&!f()&&(m=i.animate(oe,{duration:260,iterations:1/0,easing:`ease-in-out`}))},g=e=>{c=Math.max(c,performance.now()+e),d||h(!0),window.clearTimeout(d),d=window.setTimeout(()=>{d=0,h(!1)},c-performance.now())};u(3e3,8e3,()=>{d||(Math.random()<.3?(g(3500+Math.random()*2500),t.animate(D,{duration:900,easing:`ease-in-out`})):t.animate(l(ie),{duration:1400,easing:`ease-in-out`}))}),b(e,`Dirt the dog: pet`,()=>{g(4500),p(t,ae,{duration:700,fill:`none`}).finished.then(()=>{f()||t.animate(D,{duration:900,easing:`ease-in-out`})}),ce(a)})}function ce(e){let t=document.createElementNS(re,`path`),n=150+Math.random()*16;t.setAttribute(`d`,`M${n} 470 c -2 -3 -7 -2 -7 2 c 0 3 4 5 7 8 c 3 -3 7 -5 7 -8 c 0 -4 -5 -5 -7 -2z`),t.setAttribute(`fill`,`#e53935`),e.append(t),p(t,[{transform:`translateY(0px)`,opacity:0},{transform:`translateY(-8px)`,opacity:1,offset:.2},{transform:`translateY(-34px)`,opacity:0}],{duration:1100,easing:`ease-out`}).finished.then(()=>t.remove())}var O=`http://www.w3.org/2000/svg`,k={x:240,y:545},A=1.4,le=[{x:262,y:642,angle:96},{x:222,y:660,angle:84},{x:318,y:655,angle:88},{x:352,y:633,angle:-97},{x:268,y:672,angle:92}],j=[],M=!1;function ue(e){let n=s(o.fridge);b(n,`Mini fridge full of hot sauce: knock a Hobby bottle out`,()=>{M||(j.length>=t.length?pe(n):de(t[j.length],le[j.length],e))})}function de(t,r,i){M=!0;let a=s(o.floorBottles),c=s(o.puddles),l=Math.sign(r.angle),u=r.angle*Math.PI/180,d=22*A,f={x:r.x+d*Math.sin(u),y:r.y-d*Math.cos(u)},m=document.createElementNS(O,`ellipse`);m.setAttribute(`cx`,String(f.x+l*12)),m.setAttribute(`cy`,String(r.y+6.5*A)),m.setAttribute(`rx`,String(17*A)),m.setAttribute(`ry`,String(4.2*A)),m.setAttribute(`fill`,t.color),m.setAttribute(`class`,`puddle`),m.style.opacity=`0`,c.append(m);let h=document.createElementNS(O,`g`);h.setAttribute(`transform`,`translate(${r.x} ${r.y})`),h.setAttribute(`class`,`fallen-bottle`),h.dataset.slug=t.slug;let g=document.createElementNS(O,`g`);g.innerHTML=`<g transform="scale(${A})">${e(t)}</g>`,h.append(g),a.append(h);let _=k.x-r.x,v=k.y-r.y,y=r.angle,x=p(g,[{transform:`translate(${_}px, ${v}px) rotate(0deg) scale(0.55)`,opacity:0},{transform:`translate(${_}px, ${v}px) rotate(0deg) scale(0.7)`,opacity:1,offset:.08},{transform:`translate(${_*.45}px, ${v-46}px) rotate(${y*.55}deg) scale(1)`,offset:.5,easing:`cubic-bezier(.5,0,.9,.6)`},{transform:`translate(0px, 0px) rotate(${y+l*14}deg) scale(1)`,offset:.78},{transform:`translate(0px, -5px) rotate(${y-l*6}deg) scale(1)`,offset:.9},{transform:`translate(0px, 0px) rotate(${y}deg) scale(1)`,opacity:1}],{duration:900,easing:`linear`}),S=g.querySelector(`.bottle-cap`),C={x:Math.sin(u),y:Math.cos(u)};p(S,[{transform:`translate(0px, 0px) rotate(0deg)`},{transform:`translate(${C.x*-6}px, -12px) rotate(${l*120}deg)`,offset:.45},{transform:`translate(${C.x*5}px, -7px) rotate(${l*200}deg)`}],{duration:500,delay:760,easing:`ease-out`}),p(m,[{transform:`scale(0, 0)`,opacity:.9},{transform:`scale(1, 1)`,opacity:.9}],{duration:1100,delay:820,easing:`cubic-bezier(.2,.8,.3,1)`});let w={sauce:t,group:h,bottle:g,puddle:m};j.push(w),x.finished.then(()=>{b(h,`${t.name}, spilled on the carpet: open its card`,()=>n(t),{opensDialog:!0}),M=!1,i()})}async function fe(){M=!0;let e=j.splice(0);await Promise.all(e.map(async({group:e,bottle:t,puddle:n})=>{let r=e.transform.baseVal.consolidate()?.matrix,i=k.x-(r?.e??0),a=k.y-(r?.f??0),o=p(n,[{transform:`scale(0, 0)`,opacity:0}],{duration:500,easing:`ease-in`}),s=p(t,[{transform:`translate(${i}px, ${a}px) rotate(0deg) scale(0.55)`,opacity:0}],{duration:650,easing:`cubic-bezier(.5,0,.5,1)`});await Promise.all([o.finished,s.finished]),e.remove(),n.remove()})),M=!1}function pe(e){p(e,[{transform:`translateX(0px)`},{transform:`translateX(-3px)`},{transform:`translateX(3px)`},{transform:`translateX(-2px)`},{transform:`translateX(0px)`}],{duration:320,fill:`none`})}var N=null,me=[{title:`Toad's Whack-A-Vole`,blurb:`Voles are raiding the pepper patch. Whack them before they get away.`,url:`https://www.hobby.enterprises/games/whackavole/`,image:`./sauce-assets/games/whackavole.webp`,width:640,height:400},{title:`Pepper Patrol`,blurb:`You are a wacky waving inflatable tube man guarding the pepper patch. Flail to scare off the deer, voles and raccoons.`,note:`Multiplayer. Best on a computer: uses the keyboard.`,url:`https://www.hobby.enterprises/games/pepperpatrol/`,image:`./sauce-assets/games/pepperpatrol.webp`,width:640,height:336}];function he(){N??=ge(),N.open()}function ge(){let e=i({id:`games`,title:`Hobby Games`,className:`games`});return e.body.innerHTML=`
    <div class="arcade">
      <p class="arcade-blink">SELECT GAME</p>
      <ul class="game-list">
        ${me.map(e=>`
          <li class="game-card">
            <a href="${e.url}" target="_blank" rel="noopener">
              <img src="${e.image}" alt="" width="${e.width}" height="${e.height}" loading="lazy" />
              <span class="game-title">${e.title}</span>
            </a>
            <p class="game-blurb">${e.blurb}</p>
            ${e.note?`<p class="game-note">${e.note}</p>`:``}
            <a class="game-play" href="${e.url}" target="_blank" rel="noopener"
              >PLAY<span class="sr-only"> ${e.title} (opens in a new tab)</span> ▶</a
            >
          </li>`).join(``)}
      </ul>
      <p class="arcade-small">
        © HOBBY ENTERTAINMENT STUDIOS ·
        <a href="https://www.hobby.enterprises/games/" target="_blank" rel="noopener">ALL GAMES</a>
      </p>
    </div>`,e}var P={name:`Hobby Party 2026`,date:`Saturday, December 12, 2026`,time:`Potluck at 1 PM`,place:`Hobby HQ, Glen Arm, Maryland`,bring:`A hot or cold dish, savory or sweet. Come early, come hungry.`,newSauce:`Tube Man`,signUpUrl:`https://docs.google.com/spreadsheets/d/1OkOa4McbhzU7HtlQ-TmiqsbcxQg1mX9Vfeqpq3e3Skg/edit?gid=0#gid=0`},F=null;function _e(){F??=xe(),F.open()}var I=[`tube-man`,`vole`,`toad`,`oops`,`j5`],ve={vole:`Tacos, burritos, eggs, soups, chili`,oops:`Steak, tacos, chicken, rice bowls`,toad:`Anything`,j5:`Drinking, probably`,"tube-man":`Breakfast, lunch, dinner, Asian food`},L=e=>Number(e.heat?.match(/\d/)?.[0]??0),R=e=>`<span class="heat" role="img" aria-label="Heat ${L(e)} out of 5">${`🌶️`.repeat(L(e))}</span>`,z=e=>`<a href="#wiki-${e.slug}">${e.name}</a>`,B=(e,t)=>`<img src="./sauce-assets/bottles/${e.slug}.webp" alt="${t}" width="282" height="1060" loading="lazy" />`,V=e=>r.find(t=>t.sauce===e.slug);function ye(e){let t=V(e);return t?t.sizes.map(e=>`${e.size}${e.bottle?` ${e.bottle}`:``}${e.soldOut?` <span class="wp-soldout">(sold out)</span>`:``}`).join(` · `):e.sizes.join(`, `)}var be=e=>V(e)?.sizes.every(e=>e.soldOut)??!1;function xe(){let e=I.map(e=>t.find(t=>t.slug===e)).filter(e=>!!e),n=[...e].sort((e,t)=>L(t)-L(e)),r=n[0],a=e.find(e=>e.slug===`tube-man`)??e[0],o=e.filter(be),s=e.map(z),c=i({id:`wiki`,title:`Hobbypedia: Hobby 2026 Sauces`,className:`wiki`});return c.body.innerHTML=`
    <article class="wp">
      <p class="wp-brand" aria-hidden="true">Hobbypedia<small>The Free Sauce-cyclopedia</small></p>
      <h3 class="wp-title">Hobby 2026 Sauces</h3>
      <p class="wp-from">From Hobbypedia, the free sauce-cyclopedia</p>
      <p class="wp-hatnote">"2026 lineup" redirects here. For the release party, see <a href="#wiki-release">Hobby Party</a>.</p>

      <aside class="wp-infobox" aria-label="Summary">
        <div class="wp-cap">Hobby 2026 Sauces</div>
        <div class="wp-shelf">${e.map(e=>B(e,``)).join(``)}</div>
        <div class="wp-shelf-cap">The 2026 lineup, left to right</div>
        <table>
          <tr><th scope="row">Maker</th><td>Hobby Hot Sauce</td></tr>
          <tr><th scope="row">Made at</th><td>Hobby HQ, Glen Arm, Maryland</td></tr>
          <tr><th scope="row">Sauces</th><td>${e.length}</td></tr>
          <tr><th scope="row">New this year</th><td>${z(a)}</td></tr>
          <tr><th scope="row">Hottest</th><td>${z(r)} ${R(r)}</td></tr>
          <tr><th scope="row">Released</th><td>December 12, 2026, at the <a href="#wiki-release">Hobby Party</a></td></tr>
          <tr><th scope="row">Preceded by</th><td>Hobby 2025 Sauces</td></tr>
        </table>
      </aside>

      <p><b>Hobby 2026 Sauces</b> is the 2026 lineup of ${[`no`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`][e.length]??e.length} hot sauces by Hobby Hot Sauce: the new ${s.slice(0,-1).join(`, `)} and ${s.at(-1)}. Each one is the result of a year's worth of tears, beers, and sweat spent to sprout, garden, pick, chop, ferment, and blend.</p>
      <p>Critics<sup class="wp-cite">[who?]</sup> agree that the 2026 batch runs hot. Vole is way spicier than its 2023 and 2024 versions, and Toad is much hotter than in previous years. The lineup was released at the 2026 <a href="#wiki-release">Hobby Party</a> in Glen Arm, Maryland, the eighth year of the tradition.</p>

      <a class="cta" href="./shop.html">Buy sauce in the Hobby shop</a>

      <h4 class="wp-h2" id="wiki-lineup">The lineup</h4>
      ${e.map(e=>`
      <section class="wp-sauce" aria-labelledby="wiki-${e.slug}">
        <h5 class="wp-h3" id="wiki-${e.slug}">${e.name} ${R(e)}</h5>
        ${B(e,`${e.name} bottle`)}
        <p>${e.description}</p>
        <p class="wp-meta">Heat: ${e.heat??`?`} · ${ye(e)}</p>
      </section>`).join(``)}

      <h4 class="wp-h2" id="wiki-heat">Heat chart</h4>
      <table class="wp-table">
        <tr><th scope="col">Sauce</th><th scope="col">Heat</th><th scope="col">Goes with</th></tr>
        ${n.map(e=>`<tr><td>${z(e)}</td><td>${R(e)}</td><td>${ve[e.slug]??``}</td></tr>`).join(``)}
      </table>

      <h4 class="wp-h2" id="wiki-release">Release</h4>
      <p>The 2026 sauces debuted at the <b>Hobby Party</b>, the annual Hobby Hot Sauce release party, held as a potluck at ${P.place} on ${P.date.replace(/^\w+, /,``)}. Guests arrived at 1 PM with a hot or cold dish, savory or sweet, to enjoy with the new batch.</p>
      <figure class="wiki-shot">
        <img src="./sauce-assets/hobbypedia-screen.webp" width="1714" height="1288" loading="lazy"
          alt="The Hobbypedia article for the 2026 Hobby Party: December 12, 2026 at Hobby HQ, Glen Arm, Maryland, a potluck at 1 PM. The new sauce was Tube Man." />
        <figcaption>The Hobby Party 2026 page, from before the party.</figcaption>
      </figure>

      <h4 class="wp-h2" id="wiki-buy">Getting a bottle</h4>
      <p>Bottles are sold through the <a href="./shop.html">Hobby shop</a>. Orders go through Instagram (<a href="https://www.instagram.com/hobbyhotsauce/">@hobbyhotsauce</a>) and are paid with Venmo (<a href="https://venmo.com/u/hobbyHotSauce">@hobbyHotSauce</a>). ${o.length===e.length?`The 2026 sauces are all sold out`:`Quantities are limited`}${o.length&&o.length<e.length?`, and ${o.map(e=>e.name).join(` and `)} ${o.length>1?`are`:`is`} already gone`:``}.</p>

      <h4 class="wp-h2" id="wiki-see-also">See also</h4>
      <ul>
        <li><a href="#wiki-release">Hobby Party</a></li>
        <li><a href="./shop.html">The Hobby shop</a></li>
        <li><a href="https://www.hobby.enterprises/games/whackavole/" target="_blank" rel="noopener">Whack-A-Vole</a></li>
      </ul>

      <p class="wp-cats">Categories: Hobby Hot Sauce · 2026 in sauce · Sauces of Glen Arm, Maryland · Things that are too spicy</p>
    </article>`,c.body.addEventListener(`click`,e=>{let t=e.target.closest(`a[href^="#wiki-"]`);t&&(e.preventDefault(),c.body.querySelector(t.getAttribute(`href`))?.scrollIntoView({behavior:`smooth`}))}),c}function Se(){b(s(o.monitorWiki),`Hobbypedia: Hobby 2026 Sauces`,_e,{opensDialog:!0}),b(s(o.monitorGames),`Hobby Games: press start`,he,{opensDialog:!0})}function Ce(){b(s(o.shopFrame),`Buy Sauce, tap to shop`,()=>{window.location.href=`./shop.html`})}var we=600,H=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),U=(e,t,n)=>`rgb(${e.map((e,r)=>Math.round(e+(t[r]-e)*n)).join(`,`)})`,W=[{h:0,sky:[`#070b1e`,`#111a3a`,`#1c2850`],hills:`#0c1020`,night:1},{h:5,sky:[`#0d1432`,`#1f2650`,`#3a3466`],hills:`#0e1226`,night:.9},{h:6.5,sky:[`#3d5c96`,`#c98a8a`,`#f6a35c`],hills:`#1d2433`,night:.4},{h:8,sky:[`#6fa3dd`,`#a9cbea`,`#cfe3f3`],hills:`#3d5a52`,night:0},{h:17,sky:[`#5f95d4`,`#a6c6e6`,`#dcd9c8`],hills:`#3d5a52`,night:0},{h:18.5,sky:[`#27325e`,`#7a4f7a`,`#f08a4b`],hills:`#1d2433`,night:.45},{h:20,sky:[`#0b1128`,`#18214a`,`#2a2f5a`],hills:`#0c1020`,night:.95},{h:24,sky:[`#070b1e`,`#111a3a`,`#1c2850`],hills:`#0c1020`,night:1}],G=6,Te=19;function K(e,t){let n=t>0&&t<1;e.style.display=n?``:`none`,n&&(e.setAttribute(`cx`,(1130+t*180).toFixed(1)),e.setAttribute(`cy`,(430-Math.sin(Math.PI*t)*250).toFixed(1)))}function Ee(e){let t=W.findIndex(t=>t.h>e),n=W[t-1],r=W[t],i=(e-n.h)/(r.h-n.h);s(o.daySky).querySelectorAll(`stop`).forEach((e,t)=>e.setAttribute(`stop-color`,U(H(n.sky[t]),H(r.sky[t]),i))),s(o.skyHills).setAttribute(`fill`,U(H(n.hills),H(r.hills),i));let a=n.night+(r.night-n.night)*i;s(o.skyStars).setAttribute(`opacity`,Math.max(0,a*1.4-.4).toFixed(2)),s(o.yardNight).setAttribute(`opacity`,(a*.6).toFixed(2)),s(o.lampLight).setAttribute(`opacity`,(.6+a*.4).toFixed(2)),K(s(o.skySun),(e-G)/13);let c=e<G?e+24:e;K(s(o.skyMoon),(c-Te)/11)}function De(){let e=new URLSearchParams(location.search).get(`hour`),t=e===null?NaN:Number(e),n=new Date,r=t>=0&&t<24?t:n.getHours()+n.getMinutes()/60,i=performance.now(),a=()=>{let e=(performance.now()-i)/1e3;Ee((r+e/we*24)%24)};a(),setInterval(a,250)}var Oe=`http://www.w3.org/2000/svg`,q=[{opacity:0,transform:`scale(0.6)`},{opacity:1,transform:`scale(1.1)`,offset:.15},{opacity:.2,transform:`scale(0.8)`,offset:.35},{opacity:1,transform:`scale(1)`,offset:.5},{opacity:0,transform:`scale(0.7)`}],ke=3,Ae=1.2,J=2.4,je=.2,Y=2500,X={x:345,y:385};function Me(){let e=s(o.outlet),t=s(o.outletSpark),n=s(o.lightsFlicker),r=s(o.outletFire),i=r.querySelector(`.fire-grow`),a=s(o.fireSmoke),c=s(o.outletScorch),l=-1/0,d=!1,m=0,h=0,g=0,_=(e,t)=>{i.animate([{transform:`scale(${e})`}],{duration:t,easing:`cubic-bezier(.2,.8,.3,1)`,fill:`forwards`}),h=e},v=()=>{d||(d=!0,m=ke,r.classList.add(`is-burning`),i.animate([{transform:`scale(0.15)`}],{duration:0,fill:`forwards`}),r.animate([{opacity:1}],{duration:150,fill:`forwards`}),_(Ae,700),S(r,!1),g=window.setInterval(()=>{h<J&&_(Math.min(J,h+je),900)},Y))};b(r,`Fire! Tap to put it out`,()=>{d&&(--m,Z(a,3),m>0?_(Math.max(.45,h*.6),250):(d=!1,window.clearInterval(g),S(r,!0),_(0,300),r.animate([{opacity:0}],{duration:300,delay:150,fill:`forwards`}),window.setTimeout(()=>r.classList.remove(`is-burning`),500),Z(a,7),c.style.display=`inline`))}),S(r,!0),u(4e3,12e3,()=>{t.animate(q,{duration:380,easing:`linear`})}),b(e,`Sketchy wall outlet: poke it`,()=>{let e=performance.now();e-l<900||(l=e,f()?(p(t,[{opacity:1,transform:`scale(1.6)`}],{duration:0,fill:`forwards`}),setTimeout(()=>p(t,[{opacity:0}],{duration:0}),700)):(t.animate(q.map(e=>({...e,transform:String(e.transform).replace(/scale\(([\d.]+)\)/,(e,t)=>`scale(${t*2})`)})),{duration:520,easing:`linear`}),n.animate([{opacity:0},{opacity:.55,offset:.1},{opacity:.1,offset:.25},{opacity:.45,offset:.4},{opacity:0,offset:.55},{opacity:.3,offset:.7},{opacity:0}],{duration:600,easing:`steps(1, end)`}),window.setTimeout(v,300)))})}function Z(e,t){for(let n=0;n<t;n++){let t=document.createElementNS(Oe,`circle`);t.setAttribute(`cx`,String(X.x+c(-10,10))),t.setAttribute(`cy`,String(X.y+c(-14,4))),t.setAttribute(`r`,String(c(4,7))),t.setAttribute(`fill`,n%2?`#8a8580`:`#b5b0aa`),t.setAttribute(`class`,`smoke-puff`),e.append(t),p(t,[{transform:`translate(0px, 0px) scale(0.6)`,opacity:.8},{transform:`translate(${c(-12,12)}px, ${c(-46,-28)}px) scale(${c(2,3)})`,opacity:0}],{duration:c(800,1300),delay:n*60,easing:`ease-out`}).finished.then(()=>t.remove())}}var Q=document.querySelector(`#stage`);if(Q){Q.innerHTML=a,m(Q.querySelector(`svg`)),Se(),ee(),Ce(),De(),Me(),se(),ue(Ne);let e=s(o.hint);e.setAttribute(`aria-hidden`,`true`),e.classList.add(`is-intro`),y(()=>e.classList.add(`is-gone`))}var $=!1;function Ne(){let e=s(o.hint),t=s(o.hintText);t.textContent=`Clean up this mess.`,t.setAttribute(`y`,`659`),s(o.hintSub).textContent=``,$||($=!0,b(e,`Clean up this mess`,async()=>{S(e,!0),te(),await fe()})),S(e,!1)}