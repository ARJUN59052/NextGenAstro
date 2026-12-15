/* ==========================================================================
   Vedic Marriage Compatibility Engine
   True Sidereal (Nirayana) via Astronomy Engine + Lahiri (Chitrapaksha) Ayanamsa
   Implements:
     - Birth Chart: Rashi (1-12), Nakshatra (1-27), Pada (1-4), Lagna, Mars, Venus
     - South Indian 10 Porutham (Thirumana Porutham)
     - North Indian Ashta Koota (36-Point Guna Milan)
     - Sevvai / Manglik Dosham (from Lagna, Moon & Venus + Cancellation Rules)
   ========================================================================== */

(function (root) {
  "use strict";

  function getAstronomy() {
    if (root.Astronomy) return root.Astronomy;
    if (typeof require === "function") {
      return require("./vendor/astronomy.browser.min.js");
    }
    throw new Error("Astronomy Engine is not loaded.");
  }

  const RASHIS = [
    null,
    { id: 1, name: "Aries", vedic: "Mesha", tamil: "Mesham", lord: "Mars", varna: 3, varnaName: "Kshatriya" },
    { id: 2, name: "Taurus", vedic: "Vrishabha", tamil: "Rishabam", lord: "Venus", varna: 2, varnaName: "Vaishya" },
    { id: 3, name: "Gemini", vedic: "Mithuna", tamil: "Mithunam", lord: "Mercury", varna: 1, varnaName: "Shudra" },
    { id: 4, name: "Cancer", vedic: "Kataka", tamil: "Kadagam", lord: "Moon", varna: 4, varnaName: "Brahmin" },
    { id: 5, name: "Leo", vedic: "Simha", tamil: "Simmam", lord: "Sun", varna: 3, varnaName: "Kshatriya" },
    { id: 6, name: "Virgo", vedic: "Kanya", tamil: "Kanni", lord: "Mercury", varna: 1, varnaName: "Shudra" },
    { id: 7, name: "Libra", vedic: "Tula", tamil: "Thulam", lord: "Venus", varna: 1, varnaName: "Shudra" },
    { id: 8, name: "Scorpio", vedic: "Vrishchika", tamil: "Viruchigam", lord: "Mars", varna: 4, varnaName: "Brahmin" },
    { id: 9, name: "Sagittarius", vedic: "Dhanu", tamil: "Dhanusu", lord: "Jupiter", varna: 3, varnaName: "Kshatriya" },
    { id: 10, name: "Capricorn", vedic: "Makara", tamil: "Makaram", lord: "Saturn", varna: 2, varnaName: "Vaishya" },
    { id: 11, name: "Aquarius", vedic: "Kumbha", tamil: "Kumbam", lord: "Saturn", varna: 1, varnaName: "Shudra" },
    { id: 12, name: "Pisces", vedic: "Meena", tamil: "Meenam", lord: "Jupiter", varna: 4, varnaName: "Brahmin" }
  ];

  // 1-indexed 27 Nakshatras
  const NAKSHATRAS = [
    null,
    { id: 1, name: "Ashwini", tamil: "Aswini", lord: "Ketu", gana: "Deva", yoni: "Horse", yoniGender: "M", nadi: "Adi", rajju: "Pada" },
    { id: 2, name: "Bharani", tamil: "Bharani", lord: "Venus", gana: "Manushya", yoni: "Elephant", yoniGender: "M", nadi: "Madhya", rajju: "Kati" },
    { id: 3, name: "Krittika", tamil: "Karthigai", lord: "Sun", gana: "Rakshasa", yoni: "Sheep", yoniGender: "F", nadi: "Antya", rajju: "Nabhi" },
    { id: 4, name: "Rohini", tamil: "Rohini", lord: "Moon", gana: "Manushya", yoni: "Serpent", yoniGender: "M", nadi: "Antya", rajju: "Kantha" },
    { id: 5, name: "Mrigashira", tamil: "Mrigasheerisham", lord: "Mars", gana: "Deva", yoni: "Serpent", yoniGender: "F", nadi: "Madhya", rajju: "Siro" },
    { id: 6, name: "Ardra", tamil: "Thiruvathirai", lord: "Rahu", gana: "Manushya", yoni: "Dog", yoniGender: "F", nadi: "Adi", rajju: "Kantha" },
    { id: 7, name: "Punarvasu", tamil: "Punarpoosam", lord: "Jupiter", gana: "Deva", yoni: "Cat", yoniGender: "F", nadi: "Adi", rajju: "Nabhi" },
    { id: 8, name: "Pushya", tamil: "Poosam", lord: "Saturn", gana: "Deva", yoni: "Sheep", yoniGender: "M", nadi: "Madhya", rajju: "Kati" },
    { id: 9, name: "Ashlesha", tamil: "Ayilyam", lord: "Mercury", gana: "Rakshasa", yoni: "Cat", yoniGender: "M", nadi: "Antya", rajju: "Pada" },
    { id: 10, name: "Magha", tamil: "Magam", lord: "Ketu", gana: "Rakshasa", yoni: "Rat", yoniGender: "M", nadi: "Antya", rajju: "Pada" },
    { id: 11, name: "Purva Phalguni", tamil: "Pooram", lord: "Venus", gana: "Manushya", yoni: "Rat", yoniGender: "F", nadi: "Madhya", rajju: "Kati" },
    { id: 12, name: "Uttara Phalguni", tamil: "Uthiram", lord: "Sun", gana: "Manushya", yoni: "Cow", yoniGender: "M", nadi: "Adi", rajju: "Nabhi" },
    { id: 13, name: "Hasta", tamil: "Hastham", lord: "Moon", gana: "Deva", yoni: "Buffalo", yoniGender: "F", nadi: "Adi", rajju: "Kantha" },
    { id: 14, name: "Chitra", tamil: "Chithirai", lord: "Mars", gana: "Rakshasa", yoni: "Tiger", yoniGender: "F", nadi: "Madhya", rajju: "Siro" },
    { id: 15, name: "Swati", tamil: "Swathi", lord: "Rahu", gana: "Deva", yoni: "Buffalo", yoniGender: "M", nadi: "Antya", rajju: "Kantha" },
    { id: 16, name: "Vishakha", tamil: "Visagam", lord: "Jupiter", gana: "Rakshasa", yoni: "Tiger", yoniGender: "M", nadi: "Antya", rajju: "Nabhi" },
    { id: 17, name: "Anuradha", tamil: "Anusham", lord: "Saturn", gana: "Deva", yoni: "Deer", yoniGender: "F", nadi: "Madhya", rajju: "Kati" },
    { id: 18, name: "Jyeshtha", tamil: "Kettai", lord: "Mercury", gana: "Rakshasa", yoni: "Deer", yoniGender: "M", nadi: "Adi", rajju: "Pada" },
    { id: 19, name: "Moola", tamil: "Moolam", lord: "Ketu", gana: "Rakshasa", yoni: "Dog", yoniGender: "M", nadi: "Adi", rajju: "Pada" },
    { id: 20, name: "Purva Ashadha", tamil: "Pooradam", lord: "Venus", gana: "Manushya", yoni: "Monkey", yoniGender: "M", nadi: "Madhya", rajju: "Kati" },
    { id: 21, name: "Uttara Ashadha", tamil: "Uthiradam", lord: "Sun", gana: "Manushya", yoni: "Mongoose", yoniGender: "M", nadi: "Antya", rajju: "Nabhi" },
    { id: 22, name: "Shravana", tamil: "Thiruvonam", lord: "Moon", gana: "Deva", yoni: "Monkey", yoniGender: "F", nadi: "Antya", rajju: "Kantha" },
    { id: 23, name: "Dhanishta", tamil: "Avittam", lord: "Mars", gana: "Rakshasa", yoni: "Lion", yoniGender: "F", nadi: "Madhya", rajju: "Siro" },
    { id: 24, name: "Shatabhisha", tamil: "Sathayam", lord: "Rahu", gana: "Rakshasa", yoni: "Horse", yoniGender: "F", nadi: "Adi", rajju: "Kantha" },
    { id: 25, name: "Purva Bhadrapada", tamil: "Poorattathi", lord: "Jupiter", gana: "Manushya", yoni: "Lion", yoniGender: "M", nadi: "Adi", rajju: "Nabhi" },
    { id: 26, name: "Uttara Bhadrapada", tamil: "Uthirattathi", lord: "Saturn", gana: "Manushya", yoni: "Cow", yoniGender: "F", nadi: "Madhya", rajju: "Kati" },
    { id: 27, name: "Revati", tamil: "Revathi", lord: "Mercury", gana: "Deva", yoni: "Elephant", yoniGender: "F", nadi: "Antya", rajju: "Pada" }
  ];

  // Natural Planetary Friendship (Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn)
  // 'F' = Friend, 'N' = Neutral, 'E' = Enemy
  const PLANET_REL = {
    Sun:     { Sun: "F", Moon: "F", Mars: "F", Mercury: "N", Jupiter: "F", Venus: "E", Saturn: "E" },
    Moon:    { Sun: "F", Moon: "F", Mars: "N", Mercury: "F", Jupiter: "N", Venus: "N", Saturn: "N" },
    Mars:    { Sun: "F", Moon: "F", Mars: "F", Mercury: "E", Jupiter: "F", Venus: "N", Saturn: "N" },
    Mercury: { Sun: "F", Moon: "E", Mars: "N", Mercury: "F", Jupiter: "N", Venus: "F", Saturn: "N" },
    Jupiter: { Sun: "F", Moon: "F", Mars: "F", Mercury: "E", Jupiter: "F", Venus: "E", Saturn: "N" },
    Venus:   { Sun: "E", Moon: "E", Mars: "N", Mercury: "F", Jupiter: "N", Venus: "F", Saturn: "F" },
    Saturn:  { Sun: "E", Moon: "E", Mars: "E", Mercury: "F", Jupiter: "N", Venus: "F", Saturn: "F" }
  };

  // Canonical 14-Animal Yoni Compatibility Table (4 = Same, 3 = Friendly, 2 = Neutral, 1 = Unfriendly, 0 = Hostile/Enemy)
  const YONI_LIST = [
    "Horse", "Elephant", "Sheep", "Serpent", "Dog", "Cat", "Rat",
    "Cow", "Buffalo", "Tiger", "Deer", "Monkey", "Mongoose", "Lion"
  ];
  const YONI_MATRIX = [
    // Ho El Sh Se Do Ca Ra Co Bu Ti De Mo Mg Li
    [4, 2, 2, 3, 2, 2, 2, 1, 0, 1, 3, 3, 2, 1], // Horse
    [2, 4, 3, 3, 2, 2, 2, 2, 3, 1, 2, 3, 2, 0], // Elephant
    [2, 3, 4, 2, 1, 2, 1, 3, 3, 1, 2, 0, 3, 1], // Sheep
    [3, 3, 2, 4, 2, 1, 1, 1, 1, 2, 2, 2, 0, 2], // Serpent
    [2, 2, 1, 2, 4, 2, 1, 2, 2, 1, 0, 2, 1, 1], // Dog
    [2, 2, 2, 1, 2, 4, 0, 2, 2, 1, 3, 3, 2, 1], // Cat
    [2, 2, 1, 1, 1, 0, 4, 2, 2, 2, 2, 2, 1, 2], // Rat
    [1, 2, 3, 1, 2, 2, 2, 4, 3, 0, 3, 2, 2, 1], // Cow
    [0, 3, 3, 1, 2, 2, 2, 3, 4, 1, 2, 2, 2, 1], // Buffalo
    [1, 1, 1, 2, 1, 1, 2, 0, 1, 4, 1, 1, 2, 1], // Tiger
    [3, 2, 2, 2, 0, 3, 2, 3, 2, 1, 4, 2, 2, 1], // Deer
    [3, 3, 0, 2, 2, 3, 2, 2, 2, 1, 2, 4, 3, 2], // Monkey
    [2, 2, 3, 0, 1, 2, 1, 2, 2, 2, 2, 3, 4, 2], // Mongoose
    [1, 0, 1, 2, 1, 1, 2, 1, 1, 1, 1, 2, 2, 4]  // Lion
  ];

  // Exact Vedha (Hostile) Nakshatra Pairs (1-indexed)
  const VEDHA_PAIRS = [
    [1, 18], [2, 17], [3, 16], [4, 15],
    [6, 22], [7, 21], [8, 20], [9, 19],
    [10, 27], [11, 26], [12, 25], [13, 24]
  ];
  const VEDHA_TRIAD = [5, 14, 23]; // Mrigashira, Chitra, Dhanishta

  // South Indian Vasya Rashi map (Bride Rashi -> Groom compatible Rashis)
  const SOUTH_VASYA = {
    1: [5, 8],
    2: [4, 7],
    3: [6],
    4: [8, 9],
    5: [7],
    6: [3, 12],
    7: [6, 10],
    8: [4],
    9: [12],
    10: [1, 11],
    11: [1],
    12: [10]
  };

  // North Indian Vashya 5-Category Matrix (Chatushpada, Manava, Jalachara, Vanachara, Keeta)
  const VASHYA_SCORES = {
    Chatushpada: { Chatushpada: 2, Manava: 1,   Jalachara: 1,   Vanachara: 0,   Keeta: 1 },
    Manava:      { Chatushpada: 1, Manava: 2,   Jalachara: 0.5, Vanachara: 0,   Keeta: 1 },
    Jalachara:   { Chatushpada: 1, Manava: 0.5, Jalachara: 2,   Vanachara: 1,   Keeta: 1 },
    Vanachara:   { Chatushpada: 0, Manava: 0,   Jalachara: 1,   Vanachara: 2,   Keeta: 0 },
    Keeta:       { Chatushpada: 1, Manava: 1,   Jalachara: 1,   Vanachara: 0,   Keeta: 2 }
  };

  function normDeg(deg) {
    const n = ((deg % 360) + 360) % 360;
    return n >= 360 ? 0 : n;
  }

  function formatDms(deg) {
    const d = Math.floor(deg);
    const mFloat = (deg - d) * 60;
    const m = Math.floor(mFloat);
    const s = Math.round((mFloat - m) * 60);
    return `${d}°${String(m).padStart(2, "0")}'${String(s === 60 ? 59 : s).padStart(2, "0")}"`;
  }

  /**
   * Strictly parse YYYY-MM-DD or mm/dd/yyyy without swapping month & day when day <= 12.
   */
  function parseBirthDate(dateStr) {
    const s = String(dateStr || "").trim();
    let y, m, d;
    if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(s)) {
      [y, m, d] = s.split("-").map(Number);
    } else if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(s)) {
      [m, d, y] = s.split("/").map(Number);
    } else {
      throw new Error(`Invalid birth date format: "${dateStr}". Expected YYYY-MM-DD or MM/DD/YYYY.`);
    }
    if (!Number.isFinite(y) || m < 1 || m > 12 || d < 1 || d > 31) {
      throw new Error(`Out-of-range birth date values: "${dateStr}".`);
    }
    return { y, m, d };
  }

  function parseBirthTime(timeStr) {
    const s = String(timeStr || "12:00").trim().toUpperCase();
    const ampm = s.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/);
    if (ampm) {
      let hh = parseInt(ampm[1], 10);
      const mm = parseInt(ampm[2], 10);
      if (ampm[3] === "AM" && hh === 12) hh = 0;
      else if (ampm[3] === "PM" && hh !== 12) hh += 12;
      return { hh, mm };
    }
    const [hh, mm] = s.split(":").map(Number);
    return {
      hh: Number.isFinite(hh) ? hh : 12,
      mm: Number.isFinite(mm) ? mm : 0
    };
  }

  /**
   * Build exact UTC Date from local birth date, time, and UTC offset in minutes.
   */
  function toUtcDate(dateStr, timeStr, offsetMinutes) {
    const { y, m, d } = parseBirthDate(dateStr);
    const { hh, mm } = parseBirthTime(timeStr);
    const utcMs = Date.UTC(y, m - 1, d, hh, mm, 0) - (offsetMinutes || 0) * 60000;
    return new Date(utcMs);
  }

  /**
   * Exact True Lahiri (Chitrapaksha) Ayanamsa in degrees for any Date.
   */
  function getTrueLahiriAyanamsa(date) {
    const Astronomy = getAstronomy();
    const t = Astronomy.MakeTime(date);
    const tilt = Astronomy.e_tilt(t);
    const T = t.tt / 36525.0; // Julian centuries from J2000.0
    const meanLahiri = 23.85709233 + (5028.796195 * T + 1.1054348 * T * T) / 3600;
    return meanLahiri + tilt.dpsi / 3600;
  }

  /**
   * Compute Tropical & Sidereal Ascendant (Lagna) in degrees (0-360).
   */
  function getSiderealAscendant(date, latDeg, lonDeg, ayanamsa) {
    const Astronomy = getAstronomy();
    const t = Astronomy.MakeTime(date);
    const tilt = Astronomy.e_tilt(t);
    const gmstHours = Astronomy.SiderealTime(date);
    const lstDeg = normDeg(gmstHours * 15 + lonDeg);
    const ramc = (lstDeg * Math.PI) / 180;
    const eps = (tilt.tobl * Math.PI) / 180;
    const phi = (latDeg * Math.PI) / 180;

    const y = Math.cos(ramc);
    const x = -(Math.sin(eps) * Math.tan(phi) + Math.cos(eps) * Math.sin(ramc));
    const ascTrop = normDeg((Math.atan2(y, x) * 180) / Math.PI);
    return normDeg(ascTrop - ayanamsa);
  }

  /**
   * Compute full Sidereal Birth Chart for one partner.
   */
  function computeBirthChart({ name, date, time, lat, lon, offsetMinutes, placeLabel }) {
    const Astronomy = getAstronomy();
    const utcDate = toUtcDate(date, time, offsetMinutes);
    const ayanamsa = getTrueLahiriAyanamsa(utcDate);

    // Moon Sidereal
    const moonTrop = Astronomy.EclipticGeoMoon(utcDate).lon;
    const moonSid = normDeg(moonTrop - ayanamsa);

    // Mars & Venus Sidereal
    const marsTrop = Astronomy.Ecliptic(Astronomy.GeoVector(Astronomy.Body.Mars, utcDate, true)).elon;
    const marsSid = normDeg(marsTrop - ayanamsa);

    const venusTrop = Astronomy.Ecliptic(Astronomy.GeoVector(Astronomy.Body.Venus, utcDate, true)).elon;
    const venusSid = normDeg(venusTrop - ayanamsa);

    // Ascendant (Lagna) Sidereal
    const lagnaSid = getSiderealAscendant(utcDate, lat, lon, ayanamsa);

    const rashiId = Math.min(12, Math.floor(moonSid / 30) + 1);
    const nakSpan = 360 / 27; // 13.3333333333°
    const padaSpan = nakSpan / 4; // 3.3333333333°
    const nakId = Math.min(27, Math.floor(moonSid / nakSpan) + 1);
    const nakOffsetDeg = moonSid - (nakId - 1) * nakSpan;
    const pada = Math.min(4, Math.floor(nakOffsetDeg / padaSpan) + 1);

    const lagnaRashiId = Math.min(12, Math.floor(lagnaSid / 30) + 1);
    const marsRashiId = Math.min(12, Math.floor(marsSid / 30) + 1);
    const venusRashiId = Math.min(12, Math.floor(venusSid / 30) + 1);

    return {
      name,
      placeLabel,
      utcIso: utcDate.toISOString(),
      ayanamsa,
      moonSid,
      moonDegInRashi: moonSid % 30,
      rashi: RASHIS[rashiId],
      nakshatra: NAKSHATRAS[nakId],
      pada,
      lagnaSid,
      lagnaRashi: RASHIS[lagnaRashiId],
      marsSid,
      marsRashi: RASHIS[marsRashiId],
      venusSid,
      venusRashi: RASHIS[venusRashiId]
    };
  }

  function getVashyaGroup(rashiId, degInRashi) {
    if (rashiId === 1 || rashiId === 2) return "Chatushpada";
    if (rashiId === 3 || rashiId === 6 || rashiId === 7 || rashiId === 11) return "Manava";
    if (rashiId === 4 || rashiId === 12) return "Jalachara";
    if (rashiId === 5) return "Vanachara";
    if (rashiId === 8) return "Keeta";
    if (rashiId === 9) return degInRashi < 15 ? "Manava" : "Chatushpada";
    if (rashiId === 10) return degInRashi < 15 ? "Chatushpada" : "Jalachara";
    return "Manava";
  }

  function getYoniScore(yoniA, yoniB) {
    const i = YONI_LIST.indexOf(yoniA);
    const j = YONI_LIST.indexOf(yoniB);
    if (i === -1 || j === -1) return 2;
    return YONI_MATRIX[i][j];
  }

  function getGrahaMaitriPoints(lordA, lordB) {
    if (lordA === lordB) return { pts: 5, status: "Match", desc: `Same planetary lord (${lordA}) creates natural mental harmony.` };
    const r1 = PLANET_REL[lordA]?.[lordB] || "N";
    const r2 = PLANET_REL[lordB]?.[lordA] || "N";
    if (r1 === "F" && r2 === "F") return { pts: 5, status: "Match", desc: `${lordA} and ${lordB} are mutual friends.` };
    if ((r1 === "F" && r2 === "N") || (r1 === "N" && r2 === "F")) return { pts: 4, status: "Match", desc: `${lordA} and ${lordB} share a friendly-neutral bond.` };
    if (r1 === "N" && r2 === "N") return { pts: 3, status: "Partial", desc: `${lordA} and ${lordB} are mutually neutral.` };
    if ((r1 === "F" && r2 === "E") || (r1 === "E" && r2 === "F")) return { pts: 1, status: "Partial", desc: `Mixed relationship between ${lordA} and ${lordB}.` };
    if ((r1 === "N" && r2 === "E") || (r1 === "E" && r2 === "N")) return { pts: 0.5, status: "Partial", desc: `Neutral-inimical relationship between ${lordA} and ${lordB}.` };
    return { pts: 0, status: "Mismatch", desc: `${lordA} and ${lordB} are natural enemies.` };
  }

  /* ==========================================================================
     A. South Indian 10 Porutham (Tamil / Kerala System)
     ========================================================================== */
  function evaluateTenPorutham(groom, bride) {
    const G = groom.nakshatra.id;
    const B = bride.nakshatra.id;
    const count = ((G - B + 27) % 27) + 1; // Bride -> Groom star count (1..27)

    // 1. Dina Porutham
    let dinaStatus = "Mismatch";
    let dinaNote = "";
    const rem = count % 9 === 0 ? 9 : count % 9;
    const sameStarBest = [4, 6, 10, 13, 16, 22, 26, 27];
    const sameStarMid = [1, 3, 5, 7, 8, 11, 12, 14, 17, 20, 21];
    if (count === 1) {
      if (sameStarBest.includes(B)) {
        dinaStatus = "Match";
        dinaNote = "Eka Nakshatra (same star) is auspicious for this Nakshatra.";
      } else if (sameStarMid.includes(B) && bride.pada < groom.pada) {
        dinaStatus = "Partial";
        dinaNote = "Same Nakshatra with Bride in an earlier Pada (Madhyama match).";
      } else {
        dinaStatus = "Mismatch";
        dinaNote = "Same Nakshatra falls in an unfavorable Dina configuration.";
      }
    } else if (count === 27) {
      if (bride.rashi.id !== groom.rashi.id) {
        dinaStatus = "Match";
        dinaNote = "27th star in different Rashi grants Adhi-Mitra (Match).";
      } else {
        dinaStatus = "Partial";
        dinaNote = "27th star within the same Rashi; acceptable if Rashi Adhipathi is strong.";
      }
    } else if ([2, 4, 6, 8, 9].includes(rem)) {
      dinaStatus = "Match";
      dinaNote = `Bride-to-Groom count is ${count} (remainder ${rem}), an auspicious Dina Tara.`;
    } else {
      dinaStatus = "Mismatch";
      dinaNote = `Bride-to-Groom count is ${count} (remainder ${rem}), falling in an unfavorable Tara (${rem === 3 ? "Vipat" : rem === 5 ? "Pratyak" : rem === 7 ? "Naidhana" : "Janma"}).`;
    }

    // 2. Gana Porutham
    const gG = groom.nakshatra.gana;
    const bG = bride.nakshatra.gana;
    let ganaStatus = "Mismatch";
    let ganaNote = "";
    if (gG === bG) {
      ganaStatus = "Match";
      ganaNote = `Both belong to ${bG} Gana—strong temperamental harmony.`;
    } else if ((bG === "Deva" && gG === "Manushya") || (bG === "Manushya" && gG === "Deva")) {
      ganaStatus = "Match";
      ganaNote = `Deva–Manushya pairing (${bG} Bride, ${gG} Groom) is auspicious.`;
    } else if (count > 14 && ((bG === "Deva" && gG === "Rakshasa") || (bG === "Manushya" && gG === "Rakshasa"))) {
      ganaStatus = "Partial";
      ganaNote = `Contrasting Gana (${bG} / ${gG}), mitigated because Bride-to-Groom distance is ${count} (>14).`;
    } else {
      ganaStatus = "Mismatch";
      ganaNote = `Contrasting Gana (${bG} Bride / ${gG} Groom) indicates differing temperaments.`;
    }

    // 3. Mahendra Porutham
    const mahendraCounts = [4, 7, 10, 13, 16, 19, 22, 25];
    const mahendraOk = mahendraCounts.includes(count);

    // 4. Stree Deergha Porutham
    const streeStatus = count > 13 ? "Match" : count >= 8 ? "Partial" : "Mismatch";
    const streeNote =
      count > 13
        ? `Distance is ${count} stars (>13), ensuring longevity and family prosperity.`
        : `Distance is ${count} stars (recommended >13 from Bride to Groom).`;

    // 5. Yoni Porutham
    const yoniPts = getYoniScore(bride.nakshatra.yoni, groom.nakshatra.yoni);
    const yoniStatus = yoniPts >= 3 ? "Match" : yoniPts === 2 ? "Partial" : "Mismatch";
    const yoniNote = `${bride.nakshatra.yoni} (${bride.nakshatra.yoniGender}) & ${groom.nakshatra.yoni} (${groom.nakshatra.yoniGender}) — ${
      yoniPts === 4 ? "Same animal (Utthama)." : yoniPts === 3 ? "Friendly pair." : yoniPts === 2 ? "Neutral pair." : "Inimical/hostile animal pair."
    }`;

    // 6. Rashi Porutham (strict 6/8 & 2/12 checks unless friendly Rashi Adhipathi cancels)
    const rashiCount = ((groom.rashi.id - bride.rashi.id + 12) % 12) + 1;
    let rashiStatus = "Mismatch";
    let rashiNote = "";
    const grahaRel = getGrahaMaitriPoints(bride.rashi.lord, groom.rashi.lord);
    if (rashiCount === 1) {
      if (B !== G || bride.pada < groom.pada) {
        rashiStatus = "Match";
        rashiNote = "Same Rashi with harmonious star progression.";
      } else {
        rashiStatus = "Partial";
        rashiNote = "Same Rashi & same star—check Pada precedence.";
      }
    } else if ([7, 9, 10, 11].includes(rashiCount)) {
      rashiStatus = "Match";
      rashiNote = `Groom Rashi is ${rashiCount}th from Bride's (${bride.rashi.vedic} → ${groom.rashi.vedic}), auspicious.`;
    } else if ([3, 4].includes(rashiCount)) {
      rashiStatus = grahaRel.pts >= 4 ? "Match" : "Partial";
      rashiNote = `Rashi count is ${rashiCount} (${rashiStatus === "Match" ? "supported by friendly Rashi lords" : "moderate distance"}).`;
    } else {
      // 2/12 (2, 12), 5/9 (5, 9), or 6/8 (6, 8)
      const axisLabel =
        rashiCount === 6 || rashiCount === 8
          ? "6/8 Shashtashtaka"
          : rashiCount === 2 || rashiCount === 12
          ? "2/12 Dwirdwadasha"
          : "5/9 Navapanchama";
      if (grahaRel.pts >= 4) {
        rashiStatus = "Partial";
        rashiNote = `Challenging ${axisLabel} axis, partially cancelled by friendly lords (${bride.rashi.lord} & ${groom.rashi.lord}).`;
      } else {
        rashiStatus = "Mismatch";
        rashiNote = `Inauspicious ${axisLabel} Moon sign axis without Rashi lord friendship cancellation.`;
      }
    }

    // 7. Rashi Adhipathi Porutham
    const adhipathiStatus = grahaRel.status;
    const adhipathiNote = `${bride.rashi.lord} & ${groom.rashi.lord}: ${grahaRel.desc}`;

    // 8. Vasya Porutham
    const vasyaOk =
      groom.rashi.id === bride.rashi.id ||
      (SOUTH_VASYA[bride.rashi.id] && SOUTH_VASYA[bride.rashi.id].includes(groom.rashi.id)) ||
      (SOUTH_VASYA[groom.rashi.id] && SOUTH_VASYA[groom.rashi.id].includes(bride.rashi.id));

    // 9. Rajju Porutham (CRITICAL)
    const rajjuSame = bride.nakshatra.rajju === groom.nakshatra.rajju;
    const rajjuHighRisk = rajjuSame && (bride.nakshatra.rajju === "Kantha" || bride.nakshatra.rajju === "Siro");
    // Classical exception: non-Kantha/Siro Rajju when Dina is Match, Rashi Adhipathi is full 5/5, and Rashis differ
    const rajjuCancelled =
      rajjuSame &&
      !rajjuHighRisk &&
      dinaStatus === "Match" &&
      grahaRel.pts === 5 &&
      bride.rashi.id !== groom.rashi.id;
    const rajjuEffective = rajjuSame && !rajjuCancelled;
    const rajjuStatus = !rajjuSame ? "Match" : rajjuCancelled ? "Partial" : "Mismatch";
    const rajjuNote = !rajjuSame
      ? `Different Rajju groups (${bride.nakshatra.rajju} & ${groom.nakshatra.rajju})—auspicious and free of Rajju Dosha.`
      : rajjuCancelled
      ? `Both share ${bride.nakshatra.rajju} Rajju, but full Rashi lord friendship (5/5) & Dina alignment reduce severity.`
      : `CRITICAL DOSHA: Both fall in ${bride.nakshatra.rajju} Rajju${rajjuHighRisk ? " (Siro/Kantha high-priority Rajju)" : ""}—remedies & review advised.`;

    // 10. Vedha Porutham (CRITICAL)
    const isDirectVedha = VEDHA_PAIRS.some(
      ([a, b]) => (a === B && b === G) || (a === G && b === B)
    );
    const isTriadVedha = VEDHA_TRIAD.includes(B) && VEDHA_TRIAD.includes(G) && B !== G;
    const hasVedha = isDirectVedha || isTriadVedha;
    const vedhaStatus = hasVedha ? "Mismatch" : "Match";
    const vedhaNote = hasVedha
      ? `CRITICAL DOSHA: ${bride.nakshatra.name} and ${groom.nakshatra.name} form a mutually hostile Vedha pair.`
      : "No hostile Vedha affliction between birth stars.";

    const items = [
      { key: "Dina", name: "Dina Porutham", critical: false, status: dinaStatus, note: dinaNote },
      { key: "Gana", name: "Gana Porutham", critical: false, status: ganaStatus, note: ganaNote },
      {
        key: "Mahendra",
        name: "Mahendra Porutham",
        critical: false,
        status: mahendraOk ? "Match" : "Mismatch",
        note: mahendraOk
          ? `Count ${count} falls in the auspicious Mahendra positions (4,7,10,13,16,19,22,25).`
          : `Count ${count} is outside the Mahendra positions (progeny & sustenance check).`
      },
      { key: "StreeDeergha", name: "Stree Deergha", critical: false, status: streeStatus, note: streeNote },
      { key: "Yoni", name: "Yoni Porutham", critical: false, status: yoniStatus, note: yoniNote },
      { key: "Rashi", name: "Rashi Porutham", critical: false, status: rashiStatus, note: rashiNote },
      { key: "RashiAdhipathi", name: "Rashi Adhipathi", critical: false, status: adhipathiStatus, note: adhipathiNote },
      {
        key: "Vasya",
        name: "Vasya Porutham",
        critical: false,
        status: vasyaOk ? "Match" : "Mismatch",
        note: vasyaOk
          ? `${bride.rashi.vedic} and ${groom.rashi.vedic} share natural magnetic attraction.`
          : `${bride.rashi.vedic} and ${groom.rashi.vedic} do not fall under Vasya attraction pairs.`
      },
      { key: "Rajju", name: "Rajju Porutham", critical: true, status: rajjuStatus, note: rajjuNote },
      { key: "Vedha", name: "Vedha Porutham", critical: true, status: vedhaStatus, note: vedhaNote }
    ];

    const score = items.reduce((sum, item) => {
      if (item.status === "Match") return sum + 1;
      if (item.status === "Partial") return sum + 0.5;
      return sum;
    }, 0);

    return {
      score,
      max: 10,
      rajjuDosha: rajjuSame,
      rajjuCancelled,
      rajjuEffective,
      rajjuHighRisk,
      vedhaDosha: hasVedha,
      items
    };
  }

  /* ==========================================================================
     B. North Indian Ashta Koota (36-Point Guna Milan)
     ========================================================================== */
  function evaluateAshtaKoota(groom, bride) {
    // 1. Varna (1 pt)
    const varnaPts = groom.rashi.varna >= bride.rashi.varna ? 1 : 0;

    // 2. Vashya (2 pts)
    const gVashya = getVashyaGroup(groom.rashi.id, groom.moonDegInRashi);
    const bVashya = getVashyaGroup(bride.rashi.id, bride.moonDegInRashi);
    const vashyaPts = VASHYA_SCORES[gVashya]?.[bVashya] ?? 1;

    // 3. Tara (3 pts)
    const bToG = ((groom.nakshatra.id - bride.nakshatra.id + 27) % 27) + 1;
    const gToB = ((bride.nakshatra.id - groom.nakshatra.id + 27) % 27) + 1;
    const rem1 = bToG % 9 === 0 ? 9 : bToG % 9;
    const rem2 = gToB % 9 === 0 ? 9 : gToB % 9;
    const badTara = [3, 5, 7];
    const ok1 = !badTara.includes(rem1);
    const ok2 = !badTara.includes(rem2);
    const taraPts = ok1 && ok2 ? 3 : ok1 || ok2 ? 1.5 : 0;

    // 4. Yoni (4 pts)
    const yoniPts = getYoniScore(groom.nakshatra.yoni, bride.nakshatra.yoni);

    // 5. Graha Maitri (5 pts)
    const gm = getGrahaMaitriPoints(groom.rashi.lord, bride.rashi.lord);

    // 6. Gana (6 pts)
    const gG = groom.nakshatra.gana;
    const bG = bride.nakshatra.gana;
    let ganaPts = 0;
    if (gG === bG) ganaPts = 6;
    else if (gG === "Deva" && bG === "Manushya") ganaPts = 6;
    else if (gG === "Manushya" && bG === "Deva") ganaPts = 5;
    else if (gG === "Rakshasa" && bG === "Deva") ganaPts = 1;
    else ganaPts = 0;

    // 7. Bhakoot (7 pts)
    const rc = ((groom.rashi.id - bride.rashi.id + 12) % 12) + 1;
    const badBhakoot = [2, 5, 6, 8, 9, 12];
    const isBhakootDosha = badBhakoot.includes(rc);
    const bhakootCancelled = isBhakootDosha && gm.pts >= 4;
    const bhakootPts = isBhakootDosha ? 0 : 7;

    // 8. Nadi (8 pts) + Cancellation rules
    const sameNadi = groom.nakshatra.nadi === bride.nakshatra.nadi;
    let nadiCancelled = false;
    let nadiNote = "";
    if (!sameNadi) {
      nadiNote = `Different Nadis (${groom.nakshatra.nadi} & ${bride.nakshatra.nadi}) — optimal health & progeny harmony.`;
    } else {
      if (groom.rashi.id === bride.rashi.id && groom.nakshatra.id !== bride.nakshatra.id) {
        nadiCancelled = true;
        nadiNote = `Same ${groom.nakshatra.nadi} Nadi, but Same Rashi (${groom.rashi.vedic}) with different Nakshatras triggers Nadi Dosha cancellation.`;
      } else if (groom.nakshatra.id === bride.nakshatra.id && groom.pada !== bride.pada) {
        nadiCancelled = true;
        nadiNote = `Same ${groom.nakshatra.nadi} Nadi & Star (${groom.nakshatra.name}), but different Padas (${groom.pada} vs ${bride.pada}) triggers Nadi Dosha cancellation.`;
      } else {
        nadiNote = `CRITICAL DOSHA: Both share ${groom.nakshatra.nadi} Nadi without standard cancellation.`;
      }
    }
    const nadiPts = sameNadi ? 0 : 8;

    const items = [
      {
        name: "Varna",
        pts: varnaPts,
        max: 1,
        status: varnaPts === 1 ? "Match" : "Mismatch",
        note: `${groom.rashi.varnaName} (Groom) & ${bride.rashi.varnaName} (Bride).`
      },
      {
        name: "Vashya",
        pts: vashyaPts,
        max: 2,
        status: vashyaPts === 2 ? "Match" : vashyaPts > 0 ? "Partial" : "Mismatch",
        note: `${gVashya} (Groom) & ${bVashya} (Bride) mutual influence.`
      },
      {
        name: "Tara",
        pts: taraPts,
        max: 3,
        status: taraPts === 3 ? "Match" : taraPts > 0 ? "Partial" : "Mismatch",
        note: `Star cycles: ${rem1} (Bride→Groom), ${rem2} (Groom→Bride).`
      },
      {
        name: "Yoni",
        pts: yoniPts,
        max: 4,
        status: yoniPts >= 3 ? "Match" : yoniPts === 2 ? "Partial" : "Mismatch",
        note: `${groom.nakshatra.yoni} & ${bride.nakshatra.yoni} instinctual compatibility.`
      },
      {
        name: "Graha Maitri",
        pts: gm.pts,
        max: 5,
        status: gm.status,
        note: `${groom.rashi.lord} & ${bride.rashi.lord} — ${gm.desc}`
      },
      {
        name: "Gana",
        pts: ganaPts,
        max: 6,
        status: ganaPts >= 5 ? "Match" : ganaPts > 0 ? "Partial" : "Mismatch",
        note: `${gG} (Groom) & ${bG} (Bride) temperament compatibility.`
      },
      {
        name: "Bhakoot",
        pts: bhakootPts,
        max: 7,
        status: !isBhakootDosha ? "Match" : bhakootCancelled ? "Partial" : "Mismatch",
        note: !isBhakootDosha
          ? `Rashi relationship (${rc}/${14 - rc}) is auspicious.`
          : bhakootCancelled
          ? `Bhakoot (${rc}/${14 - rc}) has 0 pts, softened by strong Graha Maitri (${gm.pts}/5).`
          : `Challenging Rashi axis (${rc}/${14 - rc}) — Bhakoot Dosha.`
      },
      {
        name: "Nadi",
        pts: nadiPts,
        max: 8,
        critical: sameNadi && !nadiCancelled,
        status: !sameNadi ? "Match" : nadiCancelled ? "Partial" : "Mismatch",
        note: nadiNote
      }
    ];

    const total = items.reduce((s, x) => s + x.pts, 0);
    return {
      total,
      max: 36,
      nadiDosha: sameNadi,
      nadiCancelled,
      nadiEffective: sameNadi && !nadiCancelled,
      bhakootDosha: isBhakootDosha,
      bhakootCancelled,
      items
    };
  }

  /* ==========================================================================
     C. Sevvai / Manglik Dosham Check (Lagna, Moon & Venus + Cancellations)
     ========================================================================== */
  function evaluateSingleDosha(chart) {
    const doshaHouses = [1, 2, 4, 7, 8, 12];
    const marsId = chart.marsRashi.id;

    const fromLagna = ((marsId - chart.lagnaRashi.id + 12) % 12) + 1;
    const fromMoon = ((marsId - chart.moonRashiIdOrRashi + 12) % 12) + 1;
    const fromVenus = ((marsId - chart.venusRashi.id + 12) % 12) + 1;

    const hitLagna = doshaHouses.includes(fromLagna);
    const hitMoon = doshaHouses.includes(fromMoon);
    const hitVenus = doshaHouses.includes(fromVenus);
    const hasRawDosha = hitLagna || hitMoon || hitVenus;

    const cancellations = [];
    if (hasRawDosha) {
      if (marsId === 1 || marsId === 8) {
        cancellations.push(`Mars is in own sign (${chart.marsRashi.vedic})`);
      }
      if (marsId === 10) {
        cancellations.push("Mars is exalted in Makara (Capricorn)");
      }
      if (hitLagna && fromLagna === 2 && (marsId === 3 || marsId === 6)) {
        cancellations.push(`2nd-house Mars in Mercury's sign (${chart.marsRashi.vedic})`);
      }
      if (hitLagna && fromLagna === 12 && [2, 7, 9, 12].includes(marsId)) {
        cancellations.push(`12th-house Mars exception in ${chart.marsRashi.vedic}`);
      }
      if (hitLagna && fromLagna === 4 && (marsId === 1 || marsId === 8)) {
        cancellations.push(`4th-house Mars exception in ${chart.marsRashi.vedic}`);
      }
    }

    const effective = hasRawDosha && cancellations.length === 0;
    return {
      marsRashi: chart.marsRashi,
      lagnaRashi: chart.lagnaRashi,
      fromLagna,
      fromMoon,
      fromVenus,
      hitLagna,
      hitMoon,
      hitVenus,
      hasRawDosha,
      cancellations,
      effective
    };
  }

  function evaluateSevvaiDosham(groom, bride) {
    groom.moonRashiIdOrRashi = groom.rashi.id;
    bride.moonRashiIdOrRashi = bride.rashi.id;

    const gDosha = evaluateSingleDosha(groom);
    const bDosha = evaluateSingleDosha(bride);

    let status = "Match";
    let summary = "Neither chart carries active Sevvai / Manglik Dosham.";

    if (gDosha.effective && bDosha.effective) {
      status = "Match";
      summary = "Mutual Sevvai Dosham in both charts cancels out according to classical rules.";
      gDosha.cancellations.push("Mutual Sevvai Dosham cancellation with partner");
      bDosha.cancellations.push("Mutual Sevvai Dosham cancellation with partner");
    } else if (gDosha.effective || bDosha.effective) {
      status = "Mismatch";
      const affected = gDosha.effective ? groom.name : bride.name;
      summary = `${affected} has active Sevvai / Manglik Dosham without partner mutual cancellation.`;
    } else if (gDosha.hasRawDosha || bDosha.hasRawDosha) {
      status = "Partial";
      summary = "Mars occupies a Dosha house in one/both charts, but sign-based cancellation applies.";
    }

    return {
      status,
      summary,
      groom: gDosha,
      bride: bDosha
    };
  }

  /**
   * Run complete Vedic Compatibility analysis for Groom + Bride.
   */
  function analyzeCompatibility(groomInput, brideInput) {
    const groom = computeBirthChart(groomInput);
    const bride = computeBirthChart(brideInput);

    const porutham = evaluateTenPorutham(groom, bride);
    const ashtaKoota = evaluateAshtaKoota(groom, bride);
    const sevvai = evaluateSevvaiDosham(groom, bride);

    // Priority Uncancelled Critical Doshas
    const sevvaiEffective = sevvai.status === "Mismatch";
    const nadiEffective = Boolean(ashtaKoota.nadiEffective);
    const rajjuEffective = Boolean(porutham.rajjuEffective);
    const vedhaEffective = Boolean(porutham.vedhaDosha);

    const hasCritical = sevvaiEffective || nadiEffective || rajjuEffective || vedhaEffective;
    const anyCancelledDosha =
      (sevvai.status === "Match" && sevvai.groom.effective && sevvai.bride.effective) ||
      sevvai.status === "Partial" ||
      ashtaKoota.nadiCancelled ||
      porutham.rajjuCancelled ||
      ashtaKoota.bhakootCancelled;

    const doshaStatus = hasCritical ? "Active Alert" : anyCancelledDosha ? "Cancelled" : "Clear";

    // Transparent Harmony % Score with Dosha Penalties (Clamped 15%..98%)
    const ashtaKootaPct = (ashtaKoota.total / 36) * 100;
    const poruthamPct = (porutham.score / 10) * 100;
    const baseScore = Math.round(ashtaKootaPct * 0.5 + poruthamPct * 0.5);

    let penalty = 0;
    if (sevvaiEffective) penalty += 15;
    if (nadiEffective || rajjuEffective) penalty += 15;

    const harmonyPct = Math.max(15, Math.min(98, baseScore - penalty));

    // Synchronized Verdict & Status Pill Tone
    let verdict = "";
    let verdictTone = "partial";
    if (hasCritical) {
      verdict = "CHALLENGING — REMEDIES / REVIEW NEEDED";
      verdictTone = "mismatch";
    } else if (harmonyPct >= 75) {
      verdict = "EXCELLENT MATCH";
      verdictTone = "match";
    } else if (harmonyPct >= 60) {
      verdict = "GOOD MATCH";
      verdictTone = "match";
    } else {
      verdict = "MODERATE — ASTROLOGER REVIEW ADVISED";
      verdictTone = "partial";
    }

    // Comprehensive Dosha Summary Sentence for Result Card
    const activeWarnings = [];
    if (sevvaiEffective) activeWarnings.push(sevvai.summary.replace(/\.$/, ""));
    if (rajjuEffective) {
      activeWarnings.push(
        `Same-Rajju Dosha (${groom.nakshatra.rajju}${porutham.rajjuHighRisk ? " — high priority" : ""})`
      );
    }
    if (nadiEffective) activeWarnings.push(`Nadi Dosha (${groom.nakshatra.nadi} Nadi, 0/8 Gunas)`);
    if (vedhaEffective) {
      activeWarnings.push(`Vedha Dosha (${groom.nakshatra.name} & ${bride.nakshatra.name})`);
    }

    const summary = activeWarnings.length
      ? `${activeWarnings.join("; ")}. Remedies & astrologer review advised.`
      : anyCancelledDosha
      ? "Dosha factors checked with classical cancellation rules applied cleanly."
      : sevvai.summary;

    return {
      groom,
      bride,
      porutham,
      ashtaKoota,
      sevvai,
      baseScore,
      penalty,
      harmonyPct,
      doshaStatus,
      verdict,
      verdictTone,
      hasCritical,
      summary,
      formatDms
    };
  }

  const api = {
    RASHIS,
    NAKSHATRAS,
    parseBirthDate,
    parseBirthTime,
    computeBirthChart,
    analyzeCompatibility,
    formatDms
  };
  root.VEDIC_ENGINE = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
