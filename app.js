(function () {
  const ONES = [
    "",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "ten",
    "eleven",
    "twelve",
    "thirteen",
    "fourteen",
    "fifteen",
    "sixteen",
    "seventeen",
    "eighteen",
    "nineteen",
  ];
  const DIGIT_WORDS = [
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
  ];
  const TENS = [
    "",
    "",
    "twenty",
    "thirty",
    "forty",
    "fifty",
    "sixty",
    "seventy",
    "eighty",
    "ninety",
  ];
  const SMALL_SCALES = [
    "",
    "thousand",
    "million",
    "billion",
    "trillion",
    "quadrillion",
    "quintillion",
    "sextillion",
    "septillion",
    "octillion",
    "nonillion",
  ];
  const CW_UNITS = [
    "",
    "un",
    "duo",
    "tre",
    "quattuor",
    "quin",
    "sex",
    "septen",
    "octo",
    "novem",
  ];
  const CW_TENS = [
    "",
    "deci",
    "viginti",
    "triginta",
    "quadraginta",
    "quinquaginta",
    "sexaginta",
    "septuaginta",
    "octoginta",
    "nonaginta",
  ];
  const CW_HUNDREDS = [
    "",
    "centi",
    "ducenti",
    "trecenti",
    "quadringenti",
    "quingenti",
    "sescenti",
    "septingenti",
    "octingenti",
    "nongenti",
  ];
  const SMALL_MILLI_PREFIX = [
    "",
    "milli",
    "dumilli",
    "trimilli",
    "quadrimilli",
    "quinmilli",
    "sexmilli",
    "septimilli",
    "octimilli",
    "nonimilli",
  ];

  const PI_STR = "3.141592653589793238462643383279";
  const E_STR = "2.718281828459045235360287471352";

  function normalizeNumberToken(raw) {
    let s = raw.replace(/\s+/g, "").replace(/^[−–—]/, "-");
    let sign = "";
    if (s.startsWith("-") || s.startsWith("+")) {
      sign = s[0] === "-" ? "-" : "";
      s = s.slice(1);
    }
    if (!s || !/^[\d.,]+$/.test(s)) return null;

    const hasDot = s.includes(".");
    const hasComma = s.includes(",");

    if (hasDot && hasComma) {
      const lastDot = s.lastIndexOf(".");
      const lastComma = s.lastIndexOf(",");
      if (lastComma > lastDot) {
        s = s.replace(/\./g, "").replace(",", ".");
      } else {
        s = s.replace(/,/g, "");
      }
    } else if (hasComma) {
      const parts = s.split(",");
      if (parts.length > 2) {
        s = parts.join("");
      } else {
        const [left, right] = parts;
        if (
          right.length === 3 &&
          left.length >= 1 &&
          left.length <= 3 &&
          left !== "0"
        ) {
          s = left + right;
        } else {
          s = (left || "0") + "." + right;
        }
      }
    } else if (hasDot) {
      const parts = s.split(".");
      if (parts.length > 2) {
        s = parts.join("");
      } else if (parts[0] === "") {
        s = "0." + parts[1];
      }
    }

    if (!/^\d+(?:\.\d+)?$/.test(s)) return null;
    return sign + s;
  }

  function threeDigitsToWords(n) {
    const h = Math.floor(n / 100);
    const rem = n % 100;
    const t = Math.floor(rem / 10);
    const u = rem % 10;
    const hPart = h > 0 ? ONES[h] + " hundred" : "";
    let rPart = "";
    if (rem > 0) {
      if (rem < 20) {
        rPart = ONES[rem];
      } else {
        rPart = TENS[t] + (u > 0 ? " " + ONES[u] : "");
      }
    }
    if (hPart && rPart) return hPart + " and " + rPart;
    return hPart || rPart;
  }

  function fracDigitsToWords(fracStr) {
    return Array.from(fracStr, (ch) => DIGIT_WORDS[ch.charCodeAt(0) - 48]).join(
      " ",
    );
  }

  function cwStemUnder1000(m) {
    if (m === 0) return "n";
    if (m < 10) {
      const base = [
        "",
        "mi",
        "bi",
        "tri",
        "quadri",
        "quinti",
        "sexti",
        "septi",
        "octi",
        "noni",
      ];
      return base[m];
    }
    const u = m % 10;
    const t = Math.floor((m % 100) / 10);
    const h = Math.floor(m / 100);

    let uStr = CW_UNITS[u];
    const tStr = CW_TENS[t];
    const hStr = CW_HUNDREDS[h];

    const hasSX =
      t === 2 ||
      t === 3 ||
      t === 4 ||
      t === 5 ||
      t === 8 ||
      (t === 0 && (h === 1 || h === 3 || h === 4 || h === 5 || h === 8));
    if (u === 3 && hasSX) {
      uStr = "tres";
    }
    let stem = uStr + tStr + hStr;
    if (/[aeiou]$/.test(stem)) {
      stem = stem.slice(0, -1);
    }
    return stem;
  }

  function scaleNameBigInt(sc) {
    if (sc <= 0n) return "";
    if (sc === 1n) return "thousand";
    const n = sc - 1n;
    if (n < 10n) return SMALL_SCALES[Number(n) + 1];

    const str = n.toString();
    const groups = [];
    let remLen = str.length % 3;
    let idx = 0;
    if (remLen > 0) {
      groups.push(parseInt(str.slice(0, remLen), 10));
      idx = remLen;
    }
    while (idx < str.length) {
      groups.push(parseInt(str.slice(idx, idx + 3), 10));
      idx += 3;
    }

    if (groups.length === 2 && groups[0] < 10) {
      const pref = SMALL_MILLI_PREFIX[groups[0]];
      const tail =
        groups[1] === 0
          ? "nillion"
          : groups[1] < 10
            ? SMALL_SCALES[groups[1] + 1]
            : cwStemUnder1000(groups[1]) + "illion";
      return pref + tail;
    }

    let out = "";
    for (let i = 0; i < groups.length; i++) {
      const g = groups[i];
      const isLast = i === groups.length - 1;
      if (g === 0) {
        out += isLast ? "nillion" : "nilli";
      } else if (i === 0 && g === 1 && groups.length > 1) {
        out += "milli";
      } else if (g < 10 && !isLast) {
        const shortStems = [
          "",
          "mi",
          "bi",
          "tri",
          "quadri",
          "quinti",
          "sexti",
          "septi",
          "octi",
          "noni",
        ];
        out += shortStems[g] + "lli";
      } else if (g < 10 && isLast) {
        out += SMALL_SCALES[g + 1];
      } else {
        out += cwStemUnder1000(g) + (isLast ? "illion" : "illi");
      }
    }
    return out;
  }

  function capitalize(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
  }

  function convertRawDecimal(normStr) {
    const negative = normStr.startsWith("-");
    const unsigned = negative ? normStr.slice(1) : normStr;
    const [intRaw, fracRaw = ""] = unsigned.split(".");
    const intPart = intRaw.replace(/^0+(?=\d)/, "") || "0";
    const fracPart = fracRaw;

    const isZero = intPart === "0" && (!fracPart || /^0+$/.test(fracPart));
    if (isZero) {
      return {
        mode: fracPart ? "Decimal" : "Raw Integer",
        digits: fracPart ? "1 + " + fracPart.length + " dec" : "1",
        scale: "Zero",
        approx: "0",
        words: "zero",
        grouped: "0",
      };
    }

    let intWords = "zero";
    let intGrouped = "0";
    let topScaleName = "Ones (< 1,000)";

    if (intPart !== "0") {
      const len = intPart.length;
      const ng = Math.ceil(len / 3);
      const padded = intPart.padStart(ng * 3, "0");

      const wordParts = [];
      const groupedParts = [];

      for (let i = 0; i < ng; i++) {
        const chunk = padded.slice(i * 3, i * 3 + 3);
        const v = parseInt(chunk, 10);
        if (v === 0) continue;
        const sc = BigInt(ng - 1 - i);
        const scName = scaleNameBigInt(sc);
        if (wordParts.length === 0 && scName) {
          topScaleName = capitalize(scName);
        }
        const w = threeDigitsToWords(v);
        wordParts.push(scName ? w + " " + scName : w);
        const dispNum = groupedParts.length === 0 ? String(v) : chunk;
        groupedParts.push(scName ? dispNum + " " + scName : dispNum);
      }

      intWords = wordParts.join(" ");
      intGrouped = groupedParts.join(" ");
    } else if (fracPart) {
      topScaleName = "Decimal (< 1)";
    }

    const signWord = negative ? "negative " : "";
    const signSym = negative ? "-" : "";

    const words = fracPart
      ? signWord + intWords + " point " + fracDigitsToWords(fracPart)
      : signWord + intWords;

    const grouped = fracPart
      ? signSym + intGrouped + " point " + fracPart
      : signSym + intGrouped;

    let approx;
    if (intPart !== "0") {
      const len = intPart.length;
      if (len <= 6) {
        approx =
          signSym +
          Number(intPart).toLocaleString("en-US") +
          (fracPart ? "." + fracPart.slice(0, 6) : "");
      } else {
        approx =
          signSym +
          intPart[0] +
          "." +
          intPart.slice(1, 4).padEnd(3, "0") +
          " × 10^" +
          (len - 1).toLocaleString("en-US");
      }
    } else {
      const firstNz = fracPart.search(/[1-9]/);
      const sig = fracPart.slice(firstNz, firstNz + 4);
      approx =
        signSym +
        sig[0] +
        (sig.length > 1 ? "." + sig.slice(1) : "") +
        " × 10^-" +
        (firstNz + 1);
    }

    const digitsLabel = fracPart
      ? intPart.length.toLocaleString("en-US") +
        " + " +
        fracPart.length.toLocaleString("en-US") +
        " dec"
      : intPart.length.toLocaleString("en-US");

    return {
      mode: fracPart ? "Decimal" : "Raw Integer",
      digits: digitsLabel,
      scale: topScaleName,
      approx: approx,
      words: words,
      grouped: grouped,
    };
  }

  function convertExponent(coeffNorm, expBigInt) {
    const negative = coeffNorm.startsWith("-");
    const unsigned = negative ? coeffNorm.slice(1) : coeffNorm;
    const [intRaw, fracRaw = ""] = unsigned.split(".");
    let digits = (intRaw + fracRaw).replace(/^0+(?=\d)/, "");
    if (digits === "0" || /^0+$/.test(digits)) {
      return convertRawDecimal("0");
    }
    expBigInt -= BigInt(fracRaw.length);

    const trailing = digits.match(/0+$/);
    if (trailing) {
      expBigInt += BigInt(trailing[0].length);
      digits = digits.slice(0, -trailing[0].length);
    }

    const signWord = negative ? "negative " : "";
    const signSym = negative ? "-" : "";

    if (expBigInt < 0n) {
      const negShift = -expBigInt;
      if (negShift <= 1000n) {
        const shiftNum = Number(negShift);
        let decStr;
        if (digits.length > shiftNum) {
          decStr =
            digits.slice(0, digits.length - shiftNum) +
            "." +
            digits.slice(digits.length - shiftNum);
        } else {
          decStr = "0." + "0".repeat(shiftNum - digits.length) + digits;
        }
        return convertRawDecimal(signSym + decStr);
      }
      const leadExp = BigInt(digits.length - 1) + expBigInt;
      const leadMant =
        digits.length === 1 ? digits : digits[0] + "." + digits.slice(1, 4);
      return {
        mode: "Scientific (Tiny Decimal)",
        digits: "10^" + leadExp.toString(),
        scale: "Fractional (< 1)",
        approx: signSym + leadMant + " × 10^" + leadExp.toString(),
        words:
          signWord +
          digits +
          " times ten to the power of negative " +
          (-expBigInt).toString(),
        grouped: signSym + digits + " × 10^-" + (-expBigInt).toString(),
      };
    }

    const totalDigits = BigInt(digits.length) + expBigInt;
    if (totalDigits <= 18n && expBigInt <= 18n) {
      return convertRawDecimal(
        signSym + digits + "0".repeat(Number(expBigInt)),
      );
    }

    const isExactGoogol = digits === "1" && expBigInt === 100n;

    const shift = Number(expBigInt % 3n);
    const baseScale = expBigInt / 3n;
    const shiftedCoeff = digits + "0".repeat(shift);

    const len = shiftedCoeff.length;
    const ng = Math.ceil(len / 3);
    const padded = shiftedCoeff.padStart(ng * 3, "0");

    const wordParts = [];
    const groupedParts = [];
    let topScaleName = "Ones";

    for (let i = 0; i < ng; i++) {
      const chunk = padded.slice(i * 3, i * 3 + 3);
      const v = parseInt(chunk, 10);
      if (v === 0) continue;
      const sc = baseScale + BigInt(ng - 1 - i);
      const scName = scaleNameBigInt(sc);
      if (wordParts.length === 0 && scName) {
        topScaleName = capitalize(scName);
      }
      const w = threeDigitsToWords(v);
      wordParts.push(scName ? w + " " + scName : w);
      const dispNum = groupedParts.length === 0 ? String(v) : chunk;
      groupedParts.push(scName ? dispNum + " " + scName : dispNum);
    }

    const leadingExp = totalDigits - 1n;
    const leadMantissa =
      digits.length === 1 ? digits : digits[0] + "." + digits.slice(1, 4);

    let words = signWord + wordParts.join(" ");
    let grouped = signSym + groupedParts.join(" ");
    if (isExactGoogol) {
      words = signWord + "one googol (" + words + ")";
      grouped = signSym + "1 googol (" + grouped + ")";
      topScaleName = "Googol / Duotrigintillion";
    }

    return {
      mode: "Scientific / Exponent",
      digits: totalDigits.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      scale: topScaleName,
      approx:
        signSym +
        leadMantissa +
        " × 10^" +
        leadingExp.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      words: words,
      grouped: grouped,
    };
  }

  function convertPowerTower(parts, negative) {
    const nums = parts.map((p) => BigInt(p));
    const allTenBases = nums.slice(0, -1).every((b) => b === 10n);
    const top = nums[nums.length - 1];
    const signWord = negative ? "negative " : "";
    const signSym = negative ? "-" : "";

    if (allTenBases && nums.length === 2) {
      return convertExponent(signSym + "1", top);
    }

    if (allTenBases && nums.length === 3 && top <= 6n && top >= 0n) {
      const exp = 10n ** top;
      return convertExponent(signSym + "1", exp);
    }

    if (allTenBases && top === 100n && nums.length >= 3) {
      const plexCount = nums.length - 2;
      let familyName;
      if (plexCount === 1) familyName = "googolplex";
      else if (plexCount === 2) familyName = "googolplexplex (googolduplex)";
      else if (plexCount === 3) familyName = "googoltriplex";
      else familyName = "googol-" + plexCount + "-plex";

      const towerStr = signSym + parts.join("^");
      const prevTower = parts.slice(1).join("^");
      return {
        mode: "Power Tower (Symbolic)",
        digits: prevTower + " + 1",
        scale: capitalize(familyName),
        approx: towerStr,
        words:
          signWord +
          "one " +
          familyName +
          " (" +
          signSym +
          "10 to the power of " +
          prevTower +
          ")",
        grouped:
          signSym +
          "1 " +
          familyName +
          " (" +
          signSym +
          "1 followed by " +
          prevTower +
          " zeros)",
      };
    }

    const towerStr = signSym + parts.join("^");
    const expTower = parts.slice(1).join("^");
    return {
      mode: "Power Tower (Symbolic)",
      digits: allTenBases ? expTower + " + 1" : "Symbolic (" + towerStr + ")",
      scale: "Beyond direct expansion",
      approx: towerStr,
      words: signWord + parts[0] + " to the power of (" + expTower + ")",
      grouped: towerStr,
    };
  }

  function parseAndConvert(input) {
    const trimmed = input.trim().replace(/[−–—]/g, "-");
    if (!trimmed) return null;

    const compact = trimmed.replace(/\s+/g, "");

    const lower = compact.toLowerCase();
    const negNamed = lower.startsWith("-");
    const bareNamed = negNamed ? lower.slice(1) : lower;
    if (bareNamed === "googol")
      return convertExponent(negNamed ? "-1" : "1", 100n);
    if (bareNamed === "googolplex")
      return convertPowerTower(["10", "10", "100"], negNamed);
    if (bareNamed === "googolplexplex" || bareNamed === "googolduplex") {
      return convertPowerTower(["10", "10", "10", "100"], negNamed);
    }

    let m = compact.match(/^([+-]?[\d.,]+)(?:(?:\*|x|×)10\^|e)([+-]?\d+)$/i);
    if (m) {
      const coeffNorm = normalizeNumberToken(m[1]);
      if (!coeffNorm)
        throw new Error("Invalid coefficient in scientific notation.");
      const exp = BigInt(m[2]);
      return convertExponent(coeffNorm, exp);
    }

    m = compact.match(/^(-)?(\d+(?:\^\d+)*(?:\^-?\d+))$/);
    if (m) {
      const isNeg = Boolean(m[1]);
      const parts = m[2].split("^");
      if (parts.length === 2 && parts[0] === "10") {
        return convertExponent(isNeg ? "-1" : "1", BigInt(parts[1]));
      }
      return convertPowerTower(parts, isNeg);
    }

    const norm = normalizeNumberToken(compact);
    if (norm) {
      return convertRawDecimal(norm);
    }

    try {
      const evalRes = evaluateExpression(trimmed);
      if (evalRes) {
        return {
          ...evalRes.named,
          mode:
            "Expression (" +
            evalRes.exact.slice(0, 18) +
            (evalRes.exact.length > 18 ? "…" : "") +
            ")",
        };
      }
    } catch (e) {
      if (e && e.message) throw e;
    }

    throw new Error(
      "Enter a number (e.g. -100,1 or 250305509039), expression (e.g. √144 or 100 - 50), scientific form (e.g. 2.5 * 10^9), or a power tower (e.g. -10^10^100).",
    );
  }

  const DIV_PRECISION = 30;

  function bdNormalize(n, s) {
    if (n === 0n) return { n: 0n, s: 0 };
    while (s > 0 && n % 10n === 0n) {
      n /= 10n;
      s--;
    }
    return { n, s };
  }

  function bdFromNormalized(normStr) {
    const neg = normStr.startsWith("-");
    const u = neg ? normStr.slice(1) : normStr;
    const [intP, fracP = ""] = u.split(".");
    const raw = BigInt(intP + fracP);
    return bdNormalize(neg ? -raw : raw, fracP.length);
  }

  function bdToString(d) {
    const { n, s } = bdNormalize(d.n, d.s);
    if (s === 0) return n.toString();
    const neg = n < 0n;
    const absStr = (neg ? -n : n).toString();
    let out;
    if (absStr.length > s) {
      out =
        absStr.slice(0, absStr.length - s) +
        "." +
        absStr.slice(absStr.length - s);
    } else {
      out = "0." + "0".repeat(s - absStr.length) + absStr;
    }
    return (neg ? "-" : "") + out;
  }

  function bdAdd(a, b) {
    if (a.s === b.s) return bdNormalize(a.n + b.n, a.s);
    if (a.s > b.s) {
      return bdNormalize(a.n + b.n * 10n ** BigInt(a.s - b.s), a.s);
    }
    return bdNormalize(a.n * 10n ** BigInt(b.s - a.s) + b.n, b.s);
  }

  function bdSub(a, b) {
    return bdAdd(a, { n: -b.n, s: b.s });
  }

  function bdMul(a, b) {
    return bdNormalize(a.n * b.n, a.s + b.s);
  }

  function bdDiv(a, b) {
    if (b.n === 0n) throw new Error("Cannot divide by zero.");
    const extra = b.s - a.s + DIV_PRECISION;
    let num, den;
    if (extra >= 0) {
      num = a.n * 10n ** BigInt(extra);
      den = b.n;
    } else {
      num = a.n;
      den = b.n * 10n ** BigInt(-extra);
    }
    return bdNormalize(num / den, DIV_PRECISION);
  }

  function bdMod(a, b) {
    if (b.n === 0n) throw new Error("Cannot take modulo by zero.");
    const s = Math.max(a.s, b.s);
    const an = a.n * 10n ** BigInt(s - a.s);
    const bn = b.n * 10n ** BigInt(s - b.s);
    return bdNormalize(an % bn, s);
  }

  function bdPow(base, expDec) {
    const expNorm = bdNormalize(expDec.n, expDec.s);
    if (expNorm.s !== 0) {
      throw new Error("Fractional exponents are not supported in exact mode.");
    }
    const exp = expNorm.n;
    if (exp === 0n) return { n: 1n, s: 0 };
    if (exp < 0n) {
      const pos = bdPow(base, { n: -exp, s: 0 });
      return bdDiv({ n: 1n, s: 0 }, pos);
    }
    const bNorm = bdNormalize(base.n, base.s);
    if (bNorm.n === 0n) return { n: 0n, s: 0 };
    if (bNorm.n === 1n && bNorm.s === 0) return { n: 1n, s: 0 };
    if (bNorm.n === -1n && bNorm.s === 0)
      return { n: exp % 2n === 0n ? 1n : -1n, s: 0 };
    const absBaseStr = (bNorm.n < 0n ? -bNorm.n : bNorm.n).toString();
    const estDigits = Number(exp) * Math.max(absBaseStr.length, 1);
    if (exp > 200000n || estDigits > 200000) {
      throw new Error("Power result would exceed 200,000 digits.");
    }
    const newScale = bNorm.s * Number(exp);
    if (newScale > 200000) {
      throw new Error("Decimal precision would exceed 200,000 digits.");
    }
    return bdNormalize(bNorm.n ** exp, newScale);
  }

  function bigIntSqrt(val) {
    if (val < 2n) return val;
    const bitLen = val.toString(2).length;
    let x0 = 1n << BigInt((bitLen + 1) >> 1);
    while (true) {
      const x1 = (x0 + val / x0) >> 1n;
      if (x1 >= x0) return x0;
      x0 = x1;
    }
  }

  function bdSqrt(d) {
    const norm = bdNormalize(d.n, d.s);
    if (norm.n < 0n)
      throw new Error("Square root of a negative number is not a real number.");
    if (norm.n === 0n) return { n: 0n, s: 0 };
    const prec = Math.max(DIV_PRECISION, Math.ceil(norm.s / 2));
    const scaleShift = 2 * prec - norm.s;
    const scaled = norm.n * 10n ** BigInt(scaleShift);
    const root = bigIntSqrt(scaled);
    return bdNormalize(root, prec);
  }

  function bigIntCbrt(val) {
    if (val < 2n) return val;
    const bitLen = val.toString(2).length;
    let x0 = 1n << BigInt(Math.ceil(bitLen / 3));
    while (true) {
      const x1 = (2n * x0 + val / (x0 * x0)) / 3n;
      if (x1 >= x0) return x0;
      x0 = x1;
    }
  }

  function bdCbrt(d) {
    const norm = bdNormalize(d.n, d.s);
    if (norm.n === 0n) return { n: 0n, s: 0 };
    const neg = norm.n < 0n;
    const absN = neg ? -norm.n : norm.n;
    const prec = Math.max(DIV_PRECISION, Math.ceil(norm.s / 3));
    const scaleShift = 3 * prec - norm.s;
    const scaled = absN * 10n ** BigInt(scaleShift);
    const root = bigIntCbrt(scaled);
    return bdNormalize(neg ? -root : root, prec);
  }

  function bdFactorial(d) {
    const norm = bdNormalize(d.n, d.s);
    if (norm.s !== 0 || norm.n < 0n) {
      throw new Error("Factorial is only defined for non-negative integers.");
    }
    if (norm.n > 20000n) {
      throw new Error(
        "Factorial capped at 20,000! to keep the browser responsive.",
      );
    }
    let res = 1n;
    for (let i = 2n; i <= norm.n; i++) res *= i;
    return { n: res, s: 0 };
  }

  function tokenizeExpr(expr) {
    const tokens = [];
    let i = 0;
    while (i < expr.length) {
      const ch = expr[i];
      if (/\s/.test(ch)) {
        i++;
        continue;
      }
      if (
        /[\d.]/.test(ch) ||
        (ch === "," && i + 1 < expr.length && /\d/.test(expr[i + 1]))
      ) {
        let j = i;
        while (j < expr.length && /[\d.,]/.test(expr[j])) j++;
        const rawNum = expr.slice(i, j);
        const norm = normalizeNumberToken(rawNum);
        if (!norm) throw new Error('Invalid number: "' + rawNum + '".');
        let val = bdFromNormalized(norm);

        if (j < expr.length && (expr[j] === "e" || expr[j] === "E")) {
          let k = j + 1;
          let expSign = 1n;
          if (k < expr.length && (expr[k] === "+" || expr[k] === "-")) {
            if (expr[k] === "-") expSign = -1n;
            k++;
          }
          const expStart = k;
          while (k < expr.length && /\d/.test(expr[k])) k++;
          if (k > expStart) {
            const exp = expSign * BigInt(expr.slice(expStart, k));
            const pow10 = bdPow({ n: 10n, s: 0 }, { n: exp, s: 0 });
            val = bdMul(val, pow10);
            j = k;
          }
        }
        tokens.push({ type: "num", value: val });
        i = j;
        continue;
      }
      if (ch === "π") {
        tokens.push({ type: "num", value: bdFromNormalized(PI_STR) });
        i++;
        continue;
      }
      if (ch === "√" || ch === "∛") {
        tokens.push({ type: "prefix", value: ch });
        i++;
        continue;
      }
      if (ch === "²" || ch === "³") {
        tokens.push({ type: "postfix", value: ch });
        i++;
        continue;
      }
      if (/[a-zA-Z]/.test(ch)) {
        let j = i;
        while (j < expr.length && /[a-zA-Z]/.test(expr[j])) j++;
        const word = expr.slice(i, j).toLowerCase();
        if (word === "googol") {
          tokens.push({ type: "num", value: { n: 10n ** 100n, s: 0 } });
        } else if (word === "pi") {
          tokens.push({ type: "num", value: bdFromNormalized(PI_STR) });
        } else if (word === "e") {
          tokens.push({ type: "num", value: bdFromNormalized(E_STR) });
        } else if (word === "sqrt") {
          tokens.push({ type: "prefix", value: "√" });
        } else if (word === "cbrt") {
          tokens.push({ type: "prefix", value: "∛" });
        } else if (word === "x") {
          tokens.push({ type: "op", value: "*" });
        } else {
          throw new Error('Unknown token: "' + expr.slice(i, j) + '".');
        }
        i = j;
        continue;
      }
      if (ch === "×") {
        tokens.push({ type: "op", value: "*" });
        i++;
        continue;
      }
      if (ch === "÷") {
        tokens.push({ type: "op", value: "/" });
        i++;
        continue;
      }
      if (ch === "−" || ch === "–" || ch === "—") {
        tokens.push({ type: "op", value: "-" });
        i++;
        continue;
      }
      if ("+-*/%^!()".includes(ch)) {
        if (ch === "!") {
          tokens.push({ type: "postfix", value: "!" });
        } else {
          tokens.push({
            type: ch === "(" || ch === ")" ? ch : "op",
            value: ch,
          });
        }
        i++;
        continue;
      }
      throw new Error('Unexpected character: "' + ch + '".');
    }
    return tokens;
  }

  function evaluateExpression(expr) {
    const trimmed = expr.trim();
    if (!trimmed) return null;
    const tokens = tokenizeExpr(trimmed);
    if (tokens.length === 0) return null;
    let pos = 0;

    function peek() {
      return tokens[pos] || null;
    }
    function consume() {
      return tokens[pos++];
    }

    function parseAddSub() {
      let left = parseMulDiv();
      while (
        peek() &&
        peek().type === "op" &&
        (peek().value === "+" || peek().value === "-")
      ) {
        const op = consume().value;
        const right = parseMulDiv();
        left = op === "+" ? bdAdd(left, right) : bdSub(left, right);
      }
      return left;
    }

    function parseMulDiv() {
      let left = parseUnary();
      while (
        peek() &&
        peek().type === "op" &&
        (peek().value === "*" || peek().value === "/" || peek().value === "%")
      ) {
        const op = consume().value;
        const right = parseUnary();
        if (op === "*") left = bdMul(left, right);
        else if (op === "/") left = bdDiv(left, right);
        else left = bdMod(left, right);
      }
      return left;
    }

    function parseUnary() {
      const tok = peek();
      if (
        tok &&
        tok.type === "op" &&
        (tok.value === "+" || tok.value === "-")
      ) {
        consume();
        const val = parseUnary();
        return tok.value === "-" ? { n: -val.n, s: val.s } : val;
      }
      if (tok && tok.type === "prefix") {
        consume();
        const val = parseUnary();
        return tok.value === "√" ? bdSqrt(val) : bdCbrt(val);
      }
      return parsePower();
    }

    function parsePower() {
      let base = parsePostfix();
      if (peek() && peek().type === "op" && peek().value === "^") {
        consume();
        const exp = parseUnary();
        return bdPow(base, exp);
      }
      return base;
    }

    function parsePostfix() {
      let val = parsePrimary();
      while (peek() && peek().type === "postfix") {
        const op = consume().value;
        if (op === "!") val = bdFactorial(val);
        else if (op === "²") val = bdPow(val, { n: 2n, s: 0 });
        else if (op === "³") val = bdPow(val, { n: 3n, s: 0 });
      }
      return val;
    }

    function parsePrimary() {
      const tok = peek();
      if (!tok) throw new Error("Unexpected end of expression.");
      if (tok.type === "num") {
        consume();
        return tok.value;
      }
      if (tok.type === "(") {
        consume();
        const val = parseAddSub();
        if (!peek() || peek().type !== ")") {
          throw new Error('Missing closing parenthesis ")".');
        }
        consume();
        return val;
      }
      throw new Error('Unexpected token: "' + tok.value + '".');
    }

    const result = parseAddSub();
    if (pos < tokens.length) {
      throw new Error('Unexpected token: "' + tokens[pos].value + '".');
    }

    const exact = bdToString(result);
    return {
      exact: exact,
      named: convertRawDecimal(exact),
    };
  }

  const pageTitle = document.getElementById("pageTitle");
  const swapModeBtn = document.getElementById("swapModeBtn");
  const namerView = document.getElementById("namerView");
  const calcView = document.getElementById("calcView");
  const statusMsg = document.getElementById("statusMsg");

  const numInput = document.getElementById("numInput");
  const wordsOut = document.getElementById("wordsOut");
  const groupedOut = document.getElementById("groupedOut");
  const metaMode = document.getElementById("metaMode");
  const metaDigits = document.getElementById("metaDigits");
  const metaScale = document.getElementById("metaScale");
  const metaApprox = document.getElementById("metaApprox");

  const calcInput = document.getElementById("calcInput");
  const calcDigits = document.getElementById("calcDigits");
  const calcScale = document.getElementById("calcScale");
  const calcApprox = document.getElementById("calcApprox");
  const calcResultOut = document.getElementById("calcResultOut");
  const calcWordsOut = document.getElementById("calcWordsOut");
  const calcGroupedOut = document.getElementById("calcGroupedOut");

  let currentMode = "namer";

  function setStatus(text, isError) {
    statusMsg.textContent = text;
    statusMsg.className = isError
      ? "small text-danger mt-2"
      : "small text-muted mt-2";
  }

  function setMode(mode) {
    currentMode = mode;
    setStatus("", false);
    if (mode === "namer") {
      namerView.classList.remove("d-none");
      calcView.classList.add("d-none");
      pageTitle.textContent = "REALLY Large Number Namer";
      swapModeBtn.textContent = "Switch to Calculator";
      updateNamer();
    } else {
      namerView.classList.add("d-none");
      calcView.classList.remove("d-none");
      pageTitle.textContent = "REALLY Large Number Calculator";
      swapModeBtn.textContent = "Switch to Namer";
      updateCalc();
    }
  }

  function updateNamer() {
    setStatus("", false);
    try {
      const res = parseAndConvert(numInput.value);
      if (!res) {
        metaMode.textContent = "—";
        metaDigits.textContent = "—";
        metaScale.textContent = "—";
        metaApprox.textContent = "—";
        wordsOut.textContent = "";
        groupedOut.textContent = "";
        return;
      }
      metaMode.textContent = res.mode;
      metaDigits.textContent = res.digits;
      metaScale.textContent = res.scale;
      metaApprox.textContent = res.approx;
      wordsOut.textContent = res.words;
      groupedOut.textContent = res.grouped;
    } catch (err) {
      metaMode.textContent = "—";
      metaDigits.textContent = "—";
      metaScale.textContent = "—";
      metaApprox.textContent = "—";
      wordsOut.textContent = "";
      groupedOut.textContent = "";
      setStatus(err.message, true);
    }
  }

  function updateCalc() {
    setStatus("", false);
    try {
      const out = evaluateExpression(calcInput.value);
      if (!out) {
        calcDigits.textContent = "—";
        calcScale.textContent = "—";
        calcApprox.textContent = "—";
        calcResultOut.textContent = "";
        calcWordsOut.textContent = "";
        calcGroupedOut.textContent = "";
        return;
      }
      calcDigits.textContent = out.named.digits;
      calcScale.textContent = out.named.scale;
      calcApprox.textContent = out.named.approx;
      calcResultOut.textContent = out.exact;
      calcWordsOut.textContent = out.named.words;
      calcGroupedOut.textContent = out.named.grouped;
    } catch (err) {
      calcDigits.textContent = "—";
      calcScale.textContent = "—";
      calcApprox.textContent = "—";
      calcResultOut.textContent = "";
      calcWordsOut.textContent = "";
      calcGroupedOut.textContent = "";
      setStatus(err.message, true);
    }
  }

  function copyText(text, label) {
    if (!text) return;
    const done = () => setStatus("Copied " + label + ".", false);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(done)
        .catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch (e) {
      setStatus("Could not copy automatically.", true);
    }
    document.body.removeChild(ta);
  }

  function insertSymbolAtCursor(sym) {
    const target = currentMode === "namer" ? numInput : calcInput;
    const start =
      target.selectionStart != null
        ? target.selectionStart
        : target.value.length;
    const end =
      target.selectionEnd != null ? target.selectionEnd : target.value.length;
    target.value = target.value.slice(0, start) + sym + target.value.slice(end);
    target.selectionStart = target.selectionEnd = start + sym.length;
    target.focus();
    if (currentMode === "namer") updateNamer();
    else updateCalc();
    copyText(sym, 'symbol "' + sym + '" (inserted)');
  }

  swapModeBtn.addEventListener("click", () => {
    setMode(currentMode === "namer" ? "calc" : "namer");
  });

  numInput.addEventListener("input", updateNamer);

  document
    .querySelectorAll("#namerView .examples button[data-val]")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        numInput.value = btn.getAttribute("data-val");
        updateNamer();
      });
    });

  document.getElementById("clearBtn").addEventListener("click", () => {
    numInput.value = "";
    updateNamer();
    numInput.focus();
  });

  document.getElementById("copyWordsBtn").addEventListener("click", () => {
    copyText(wordsOut.textContent, "full written name");
  });

  document.getElementById("copyGroupedBtn").addEventListener("click", () => {
    copyText(groupedOut.textContent, "grouped format");
  });

  calcInput.addEventListener("input", updateCalc);

  document.querySelectorAll(".calc-ex").forEach((btn) => {
    btn.addEventListener("click", () => {
      calcInput.value = btn.getAttribute("data-expr");
      updateCalc();
    });
  });

  document.getElementById("calcClearBtn").addEventListener("click", () => {
    calcInput.value = "";
    updateCalc();
    calcInput.focus();
  });

  document.getElementById("sendToNamerBtn").addEventListener("click", () => {
    if (!calcResultOut.textContent) return;
    numInput.value = calcResultOut.textContent;
    setMode("namer");
  });

  document.getElementById("copyCalcResultBtn").addEventListener("click", () => {
    copyText(calcResultOut.textContent, "exact result");
  });

  document.getElementById("copyCalcWordsBtn").addEventListener("click", () => {
    copyText(calcWordsOut.textContent, "full written name");
  });

  document
    .getElementById("copyCalcGroupedBtn")
    .addEventListener("click", () => {
      copyText(calcGroupedOut.textContent, "grouped format");
    });

  document.querySelectorAll(".sym-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      insertSymbolAtCursor(btn.getAttribute("data-sym"));
    });
  });

  updateNamer();
})();
