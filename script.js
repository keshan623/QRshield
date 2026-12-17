// QRShield - checks a QR code link before the user opens it
//
// How it works:
// 1. Get the text from the QR code (camera, uploaded picture, or typed link)
// 2. checkLink() looks for warning signs and gives points for each one
// 3. More points = more risk. We show the level and explain the reasons.
// Everything runs on the phone. Nothing is sent to a server.


// ---------- 1. All the text the user can see (3 languages) ----------

const messages = {
  en: {
    tagline: "Check a QR code before you open it",
    tabScan: "📷 Scan",
    tabUpload: "🖼️ Upload",
    tabPaste: "🔗 Paste link",
    hintCamera: "Point the camera at the QR code. The camera only works on https or localhost.",
    hintUpload: "Choose a photo or screenshot that has a QR code.",
    hintPaste: "No QR code? Paste a link to test it.",
    startCamera: "Start camera",
    stopCamera: "Stop camera",
    checkButton: "Check link",
    privacy: "Everything is checked on your phone. Nothing is sent anywhere.",
    destination: "This QR code goes to:",
    whyTitle: "Why?",
    noReasons: "No warning signs found in the link.",
    adviceTitle: "What should I do?",
    goBack: "Go back (safe)",
    openAnyway: "Open anyway",
    confirmOpen: "Are you sure you want to open this link?",
    notLink: "This QR code is not a website link. It contains:",
    noQR: "No QR code found in this picture. Try a clearer photo.",
    empty: "Please scan or type something first.",
    cameraError: "Could not open the camera. Use upload or paste instead.",
    level: { low: "Low risk", mid: "Be careful", high: "Dangerous" },
    headline: {
      low: "Nothing suspicious found, but no check is perfect.",
      mid: "This link has warning signs. Think before opening it.",
      high: "Do not open this link. It looks like a scam."
    },
    advice: {
      low: "Never type passwords or card details on a website you do not trust.",
      mid: "Do not enter passwords, OTP codes or card details.",
      high: "Do not open or share this link. Ignore it or report it."
    },
    reasons: {
      scheme: "This is not a normal website link. It could run code on your phone.",
      nohttps: "The link is not secure (http, not https).",
      ip: "It uses a number address instead of a website name.",
      short: "It is a short link, so you cannot see where it really goes.",
      puny: "The website name has look-alike letters. It may copy another website.",
      at: "The link has an @ sign, which can hide the real website.",
      tld: "This website ending is often used by scam websites:",
      brand: "It looks like this brand, but it is NOT the real website:",
      words: "It has words that scammers use:",
      download: "This link may download a file or app that could have a virus."
    }
  },

  si: {
    tagline: "QR code එක open කරන්න කලින් check කරන්න",
    tabScan: "📷 Scan",
    tabUpload: "🖼️ Upload",
    tabPaste: "🔗 Link paste",
    hintCamera: "QR code එකට camera එක යොමු කරන්න. Camera වැඩ කරන්නේ https හෝ localhost වල විතරයි.",
    hintUpload: "QR code එකක් තියෙන photo එකක් හෝ screenshot එකක් තෝරන්න.",
    hintPaste: "QR code එකක් නැද්ද? Link එකක් paste කරලා බලන්න.",
    startCamera: "Camera එක පටන් ගන්න",
    stopCamera: "Camera එක නවත්වන්න",
    checkButton: "Link එක check කරන්න",
    privacy: "හැමදෙයක්ම check කරන්නේ ඔයාගේ phone එකේමයි. කිසිම දෙයක් වෙන තැනකට යවන්නේ නැහැ.",
    destination: "මේ QR code එකෙන් යන්නේ:",
    whyTitle: "ඇයි?",
    noReasons: "Link එකේ අවවාද කරන්න දෙයක් හම්බවුනේ නැහැ.",
    adviceTitle: "මම මොකද කරන්නේ?",
    goBack: "ආපහු යන්න (ආරක්ෂිතයි)",
    openAnyway: "ඒත් open කරන්න",
    confirmOpen: "ඇත්තටම මේ link එක open කරන්න ඕනේද?",
    notLink: "මේ QR code එක website link එකක් නෙවෙයි. ඒකේ තියෙන්නේ:",
    noQR: "මේ picture එකේ QR code එකක් හම්බවුනේ නැහැ. පැහැදිලි photo එකක් try කරන්න.",
    empty: "කරුණාකර මුලින් scan කරන්න හෝ type කරන්න.",
    cameraError: "Camera එක open කරන්න බැරි වුනා. Upload හෝ paste පාවිච්චි කරන්න.",
    level: { low: "අඩු අවදානම", mid: "පරිස්සම් වෙන්න", high: "භයානකයි" },
    headline: {
      low: "සැක කරන්න දෙයක් හම්බවුනේ නැහැ. ඒත් කිසිම check එකක් 100% නෙවෙයි.",
      mid: "මේ link එකේ අවවාද සලකුණු තියෙනවා. open කරන්න කලින් හිතන්න.",
      high: "මේ link එක open කරන්න එපා. මේක scam එකක් වගේ."
    },
    advice: {
      low: "විශ්වාස නැති website එකක password හෝ card විස්තර කවදාවත් දාන්න එපා.",
      mid: "Password, OTP code හෝ card විස්තර දාන්න එපා.",
      high: "මේ link එක open කරන්නත් share කරන්නත් එපා. Ignore කරන්න හෝ report කරන්න."
    },
    reasons: {
      scheme: "මේක සාමාන්‍ය website link එකක් නෙවෙයි. ඔයාගේ phone එකේ code run කරන්න පුළුවන්.",
      nohttps: "Link එක ආරක්ෂිත නැහැ (https නෙවෙයි, http).",
      ip: "Website නමක් වෙනුවට number address එකක් පාවිච්චි කරලා.",
      short: "මේක කෙටි link එකක්. ඇත්තටම යන්නේ කොහාටද කියලා පේන්නේ නැහැ.",
      puny: "Website නමේ සාමාන්‍ය අකුරු වගේ පෙනෙන වෙනස් අකුරු තියෙනවා. වෙන website එකක් copy කරන්න පුළුවන්.",
      at: "Link එකේ @ සලකුණක් තියෙනවා. ඒකෙන් ඇත්ත website එක සඟවන්න පුළුවන්.",
      tld: "මේ website ending එක scam websites වල නිතර පාවිච්චි වෙනවා:",
      brand: "මේක මේ brand එක වගේ පෙනුනට, ඇත්ත website එක නෙවෙයි:",
      words: "Scam කාරයෝ පාවිච්චි කරන වචන තියෙනවා:",
      download: "මේ link එකෙන් virus තියෙන්න පුළුවන් file එකක් හෝ app එකක් download වෙන්න පුළුවන්."
    }
  },

  ta: {
    tagline: "திறப்பதற்கு முன் QR குறியீட்டைச் சரிபார்க்கவும்",
    tabScan: "📷 ஸ்கேன்",
    tabUpload: "🖼️ பதிவேற்று",
    tabPaste: "🔗 இணைப்பை ஒட்டு",
    hintCamera: "QR குறியீட்டை நோக்கி கேமராவைக் காட்டவும். கேமரா https அல்லது localhost-இல் மட்டுமே வேலை செய்யும்.",
    hintUpload: "QR குறியீடு உள்ள புகைப்படம் அல்லது screenshot-ஐத் தேர்ந்தெடுக்கவும்.",
    hintPaste: "QR குறியீடு இல்லையா? இணைப்பை ஒட்டிச் சோதிக்கவும்.",
    startCamera: "கேமராவைத் தொடங்கு",
    stopCamera: "கேமராவை நிறுத்து",
    checkButton: "இணைப்பைச் சரிபார்",
    privacy: "அனைத்தும் உங்கள் தொலைபேசியிலேயே சரிபார்க்கப்படும். எதுவும் வேறு எங்கும் அனுப்பப்படாது.",
    destination: "இந்த QR குறியீடு செல்லும் இடம்:",
    whyTitle: "ஏன்?",
    noReasons: "இணைப்பில் எச்சரிக்கை அறிகுறிகள் எதுவும் இல்லை.",
    adviceTitle: "நான் என்ன செய்ய வேண்டும்?",
    goBack: "பின்செல் (பாதுகாப்பானது)",
    openAnyway: "இருந்தாலும் திற",
    confirmOpen: "இந்த இணைப்பைத் திறக்க உறுதியா?",
    notLink: "இந்த QR குறியீடு இணையதள இணைப்பு அல்ல. இதில் உள்ளது:",
    noQR: "இந்தப் படத்தில் QR குறியீடு கிடைக்கவில்லை. தெளிவான புகைப்படத்தை முயற்சிக்கவும்.",
    empty: "முதலில் ஸ்கேன் செய்யவும் அல்லது ஏதாவது உள்ளிடவும்.",
    cameraError: "கேமராவைத் திறக்க முடியவில்லை. பதிவேற்றம் அல்லது ஒட்டுதலைப் பயன்படுத்தவும்.",
    level: { low: "குறைந்த ஆபத்து", mid: "கவனமாக இருங்கள்", high: "ஆபத்தானது" },
    headline: {
      low: "சந்தேகத்துக்குரியது எதுவும் இல்லை, ஆனால் எந்தச் சோதனையும் 100% உறுதி அல்ல.",
      mid: "இந்த இணைப்பில் எச்சரிக்கை அறிகுறிகள் உள்ளன. திறப்பதற்கு முன் யோசியுங்கள்.",
      high: "இந்த இணைப்பைத் திறக்காதீர்கள். இது மோசடி போலத் தெரிகிறது."
    },
    advice: {
      low: "நம்பிக்கை இல்லாத இணையதளத்தில் கடவுச்சொல் அல்லது அட்டை விவரங்களை உள்ளிடாதீர்கள்.",
      mid: "கடவுச்சொல், OTP குறியீடு அல்லது அட்டை விவரங்களை உள்ளிடாதீர்கள்.",
      high: "இந்த இணைப்பைத் திறக்காதீர்கள், பகிராதீர்கள். புறக்கணிக்கவும் அல்லது புகாரளிக்கவும்."
    },
    reasons: {
      scheme: "இது சாதாரண இணையதள இணைப்பு அல்ல. உங்கள் தொலைபேசியில் குறியீட்டை இயக்கக்கூடும்.",
      nohttps: "இணைப்பு பாதுகாப்பானது அல்ல (https அல்ல, http).",
      ip: "இணையதளப் பெயருக்குப் பதிலாக எண் முகவரியைப் பயன்படுத்துகிறது.",
      short: "இது சுருக்கப்பட்ட இணைப்பு, உண்மையில் எங்கே செல்கிறது என்பது தெரியாது.",
      puny: "இணையதளப் பெயரில் ஒரே மாதிரித் தோன்றும் வேறு எழுத்துகள் உள்ளன. வேறொரு இணையதளத்தைப் போலி செய்யக்கூடும்.",
      at: "இணைப்பில் @ குறி உள்ளது, அது உண்மையான இணையதளத்தை மறைக்கக்கூடும்.",
      tld: "இந்த இணையதள முடிவு மோசடித் தளங்களில் அடிக்கடி பயன்படுத்தப்படுகிறது:",
      brand: "இது இந்த நிறுவனம் போலத் தெரிகிறது, ஆனால் உண்மையான இணையதளம் அல்ல:",
      words: "மோசடிக்காரர்கள் பயன்படுத்தும் சொற்கள் உள்ளன:",
      download: "இந்த இணைப்பு வைரஸ் உள்ள கோப்பு அல்லது செயலியைப் பதிவிறக்கக்கூடும்."
    }
  }
};

let language = "en";   // the language the user picked

const levelIcons = { low: "✅", mid: "⚠️", high: "⛔" };


// ---------- 2. Lists used by the checker ----------

// Link shortener websites (we cannot see where they really go)
const shortLinkSites = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "cutt.ly", "rb.gy"];

// Website endings that scam websites use a lot
const riskyEndings = ["xyz", "top", "click", "tk", "ml", "ga", "cf", "gq", "zip", "work", "support"];

// Words that scammers like to put in links
const scamWords = ["login", "verify", "secure", "update", "account", "password", "otp", "prize", "gift", "free", "claim"];

// File types that should not be downloaded from a QR code
const dangerousFiles = [".apk", ".exe", ".msi", ".bat", ".scr"];

// Famous brands and their real websites (used to find fake copies)
const brands = {
  paypal: ["paypal.com"],
  google: ["google.com", "google.lk"],
  facebook: ["facebook.com", "fb.com"],
  microsoft: ["microsoft.com", "live.com"],
  apple: ["apple.com", "icloud.com"],
  amazon: ["amazon.com"],
  sampath: ["sampath.lk"],
  combank: ["combank.lk"],
  peoplesbank: ["peoplesbank.lk"],
  dialog: ["dialog.lk"],
  payhere: ["payhere.lk"]
};


// ---------- 3. The checker ----------

// Scammers replace letters with numbers (paypa1 instead of paypal).
// This turns the numbers back into letters so we can compare.
function fixLetters(word) {
  return word.replace(/0/g, "o").replace(/1/g, "l").replace(/3/g, "e").replace(/5/g, "s");
}

// Is this website really the official website of the brand?
function isOfficial(host, officialSites) {
  for (let i = 0; i < officialSites.length; i++) {
    let site = officialSites[i];
    if (host === site || host.endsWith("." + site)) {
      return true;
    }
  }
  return false;
}

// Takes the text from the QR code and returns the result.
// result.type is "empty", "text" or "link"
function checkLink(text) {
  text = text.trim();

  if (text === "") {
    return { type: "empty" };
  }

  // Try to turn the text into a web address
  let url = null;
  try {
    url = new URL(text);
  } catch (error) {
    // maybe the user typed "example.com" without https://
    if (text.includes(".") && !text.includes(" ")) {
      try {
        url = new URL("https://" + text);
      } catch (error2) {
        url = null;
      }
    }
  }

  // Not a link at all (for example a WiFi code or plain text)
  if (url === null) {
    return { type: "text", text: text };
  }

  // Special links like javascript: can run code, so they are very dangerous
  if (url.protocol === "javascript:" || url.protocol === "data:") {
    return makeResult(text, "", [{ name: "scheme", points: 90 }]);
  }

  // Other kinds (wifi:, tel:, mailto:) are not websites
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return { type: "text", text: text };
  }

  let host = url.hostname.toLowerCase();
  let reasons = [];   // every warning sign we find goes in here

  // Rule 1: http instead of https
  if (url.protocol === "http:") {
    reasons.push({ name: "nohttps", points: 15 });
  }

  // Rule 2: numbers instead of a website name, like 192.168.1.5
  if (/^[0-9.]+$/.test(host)) {
    reasons.push({ name: "ip", points: 50 });
  }

  // Rule 3: short link
  if (shortLinkSites.includes(host)) {
    reasons.push({ name: "short", points: 25 });
  }

  // Rule 4: look-alike letters (the browser writes them as xn--)
  if (host.includes("xn--")) {
    reasons.push({ name: "puny", points: 50 });
  }

  // Rule 5: @ sign in the link
  if (url.username !== "") {
    reasons.push({ name: "at", points: 50 });
  }

  // Rule 6: risky website ending, like .xyz
  let ending = host.split(".").pop();
  if (riskyEndings.includes(ending)) {
    reasons.push({ name: "tld", points: 20, extra: "." + ending });
  }

  // Rule 7: fake copy of a famous brand
  let parts = host.split(/[.-]/);   // split the name at dots and dashes
  for (let brand in brands) {
    for (let i = 0; i < parts.length; i++) {
      let looksLikeBrand = fixLetters(parts[i]) === brand;
      if (looksLikeBrand && !isOfficial(host, brands[brand])) {
        reasons.push({ name: "brand", points: 60, extra: brand + " (" + brands[brand][0] + ")" });
        break;
      }
    }
  }

  // Rule 8: scam words in the link (10 points each, maximum 20)
  let foundWords = [];
  let lowerText = (host + url.pathname).toLowerCase();
  for (let i = 0; i < scamWords.length; i++) {
    if (lowerText.includes(scamWords[i])) {
      foundWords.push(scamWords[i]);
    }
  }
  if (foundWords.length > 0) {
    reasons.push({ name: "words", points: Math.min(20, foundWords.length * 10), extra: foundWords.join(", ") });
  }

  // Rule 9: link downloads a dangerous file
  for (let i = 0; i < dangerousFiles.length; i++) {
    if (url.pathname.toLowerCase().endsWith(dangerousFiles[i])) {
      reasons.push({ name: "download", points: 60 });
    }
  }

  return makeResult(text, host, reasons);
}

// Adds up the points and decides the risk level
function makeResult(text, host, reasons) {
  let total = 0;
  for (let i = 0; i < reasons.length; i++) {
    total = total + reasons[i].points;
  }

  let level = "low";
  if (total >= 50) {
    level = "high";
  } else if (total >= 20) {
    level = "mid";
  }

  return { type: "link", link: text, host: host, reasons: reasons, level: level };
}


// ---------- 4. Showing things on the screen ----------

function showNotice(message) {
  document.getElementById("result").hidden = true;
  document.getElementById("notice").hidden = false;
  document.getElementById("notice").textContent = message;
}

function showResult(result) {
  let words = messages[language];
  document.getElementById("notice").hidden = true;

  if (result.type === "empty") {
    showNotice(words.empty);
    return;
  }
  if (result.type === "text") {
    showNotice(words.notLink + " " + result.text.slice(0, 200));
    return;
  }

  // (we use textContent, never innerHTML, because QR codes can contain anything)
  let box = document.getElementById("result");
  box.hidden = false;
  box.className = "card " + result.level;

  document.getElementById("levelName").textContent = levelIcons[result.level] + " " + words.level[result.level];
  document.getElementById("headline").textContent = words.headline[result.level];
  document.getElementById("destinationLabel").textContent = words.destination;
  document.getElementById("destination").textContent = result.link;
  document.getElementById("whyTitle").textContent = words.whyTitle;
  document.getElementById("adviceTitle").textContent = words.adviceTitle;
  document.getElementById("adviceText").textContent = words.advice[result.level];
  document.getElementById("backButton").textContent = words.goBack;
  document.getElementById("openButton").textContent = words.openAnyway;

  // list of reasons
  let list = document.getElementById("reasonList");
  list.innerHTML = "";
  if (result.reasons.length === 0) {
    let item = document.createElement("li");
    item.textContent = words.noReasons;
    list.appendChild(item);
  }
  for (let i = 0; i < result.reasons.length; i++) {
    let reason = result.reasons[i];
    let item = document.createElement("li");
    item.textContent = words.reasons[reason.name];
    if (reason.extra) {
      item.textContent = item.textContent + " " + reason.extra;
    }
    list.appendChild(item);
  }

  lastResult = result;
  box.scrollIntoView();
}

let lastResult = null;   // remember the last result so we can redraw it when the language changes

// Changes every fixed text on the page to the chosen language
function setLanguage(newLanguage) {
  language = newLanguage;
  let words = messages[language];

  document.documentElement.lang = language;
  document.getElementById("tagline").textContent = words.tagline;
  document.getElementById("tabScan").textContent = words.tabScan;
  document.getElementById("tabUpload").textContent = words.tabUpload;
  document.getElementById("tabPaste").textContent = words.tabPaste;
  document.getElementById("hintCamera").textContent = words.hintCamera;
  document.getElementById("hintUpload").textContent = words.hintUpload;
  document.getElementById("hintPaste").textContent = words.hintPaste;
  document.getElementById("cameraButton").textContent = cameraStream ? words.stopCamera : words.startCamera;
  document.getElementById("checkButton").textContent = words.checkButton;
  document.getElementById("privacy").textContent = words.privacy;

  // highlight the chosen language button
  ["en", "si", "ta"].forEach(function (code) {
    document.getElementById("lang-" + code).className = (code === language) ? "chosen" : "";
  });

  if (lastResult !== null) {
    showResult(lastResult);
  }
}


// ---------- 5. Three ways to get the QR text ----------

// Way 1: typed or pasted link
document.getElementById("checkButton").onclick = function () {
  showResult(checkLink(document.getElementById("linkInput").value));
};

// Way 2: uploaded picture
document.getElementById("fileInput").onchange = function (event) {
  let file = event.target.files[0];
  if (!file) {
    return;
  }

  let picture = new Image();
  picture.onload = function () {
    let code = readPicture(picture);
    URL.revokeObjectURL(picture.src);

    if (code) {
      showResult(checkLink(code.data));
    } else {
      showNotice(messages[language].noQR);
    }
  };
  picture.onerror = function () {
    showNotice(messages[language].noQR);
  };
  picture.src = URL.createObjectURL(file);
  event.target.value = "";   // so the same photo can be chosen again
};

// Phone photos are very big, so we shrink them before reading.
// We try a few sizes because one size can work when another fails.
function readPicture(picture) {
  let canvas = document.getElementById("canvas");
  let ctx = canvas.getContext("2d");
  let sizes = [1000, 1600, 600];

  for (let i = 0; i < sizes.length; i++) {
    let scale = Math.min(1, sizes[i] / Math.max(picture.width, picture.height));
    canvas.width = Math.round(picture.width * scale);
    canvas.height = Math.round(picture.height * scale);
    ctx.drawImage(picture, 0, 0, canvas.width, canvas.height);

    let pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let code = jsQR(pixels.data, canvas.width, canvas.height);
    if (code) {
      return code;
    }
  }
  return null;
}

// Way 3: camera
let cameraStream = null;

function stopCamera() {
  if (cameraStream) {
    cameraStream.getTracks().forEach(function (track) { track.stop(); });
    cameraStream = null;
  }
  document.getElementById("video").hidden = true;
  document.getElementById("cameraButton").textContent = messages[language].startCamera;
}

// Looks at the camera picture again and again until a QR code is found
function scanFrame() {
  if (cameraStream === null) {
    return;
  }
  let video = document.getElementById("video");
  let canvas = document.getElementById("canvas");
  let ctx = canvas.getContext("2d");

  if (video.readyState === video.HAVE_ENOUGH_DATA) {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);
    let pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let code = jsQR(pixels.data, canvas.width, canvas.height);

    if (code) {
      stopCamera();
      showResult(checkLink(code.data));
      return;
    }
  }
  requestAnimationFrame(scanFrame);
}

document.getElementById("cameraButton").onclick = async function () {
  if (cameraStream) {
    stopCamera();
    return;
  }
  try {
    // "environment" = the back camera
    cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
    let video = document.getElementById("video");
    video.srcObject = cameraStream;
    video.hidden = false;
    await video.play();
    document.getElementById("cameraButton").textContent = messages[language].stopCamera;
    scanFrame();
  } catch (error) {
    cameraStream = null;
    showNotice(messages[language].cameraError);
  }
};

// "Go back" button hides the result
document.getElementById("backButton").onclick = function () {
  document.getElementById("result").hidden = true;
  lastResult = null;
};

// "Open anyway" button (asks the user to confirm first)
document.getElementById("openButton").onclick = function () {
  if (lastResult && confirm(messages[language].confirmOpen)) {
    window.open(lastResult.link, "_blank", "noopener");
  }
};

// Language buttons
["en", "si", "ta"].forEach(function (code) {
  document.getElementById("lang-" + code).onclick = function () {
    setLanguage(code);
  };
});

// Tabs: show one panel, hide the others
function showTab(name) {
  let names = ["Scan", "Upload", "Paste"];
  for (let i = 0; i < names.length; i++) {
    let isChosen = (names[i] === name);
    document.getElementById("pane" + names[i]).hidden = !isChosen;
    document.getElementById("tab" + names[i]).className = isChosen ? "chosen" : "";
  }
  if (name !== "Scan") {
    stopCamera();   // switch the camera off when leaving the Scan tab
  }
}

document.getElementById("tabScan").onclick = function () { showTab("Scan"); };
document.getElementById("tabUpload").onclick = function () { showTab("Upload"); };
document.getElementById("tabPaste").onclick = function () { showTab("Paste"); };


// Example links the user can tap to try the checker
const examples = [
  ["OU website", "https://www.ou.ac.lk"],
  ["Fake PayPal", "https://www.paypal.com.secure-login.xyz/verify"],
  ["Number link", "http://192.168.1.5/login"],
  ["Short link", "https://bit.ly/3abcXYZ"],
  ["Fake bank", "https://combank-lk.com"]
];

examples.forEach(function (example) {
  let button = document.createElement("button");
  button.textContent = example[0];
  button.onclick = function () {
    document.getElementById("linkInput").value = example[1];
    showResult(checkLink(example[1]));
  };
  document.getElementById("examples").appendChild(button);
});

// Start the page in English
setLanguage("en");
