/* Souk Auto Maroc — توسعة كتالوج الماركات والموديلات
   يحافظ على قاعدة البيانات الحالية: يخزن اسم الجيل/النسخة داخل عمود model الموجود.
   طريقة التركيب موضحة في README_AR.txt داخل ZIP.
*/
(function () {
  'use strict';
  const brandSelect = document.getElementById('brand');
  const modelSelect = document.getElementById('model');
  const brandOther = document.getElementById('brandOther');
  const modelOther = document.getElementById('modelOther');
  if (!brandSelect || !modelSelect) return;

  const catalog = {
  "Dacia": [
    "Logan (I)",
    "Logan (II)",
    "Logan (III)",
    "Logan MCV",
    "Sandero (I)",
    "Sandero (II)",
    "Sandero (III)",
    "Sandero Stepway",
    "Duster (I)",
    "Duster (II)",
    "Duster (III)",
    "Dokker",
    "Lodgy",
    "Spring",
    "Jogger",
    "Bigster"
  ],
  "Renault": [
    "Clio 1",
    "Clio 2",
    "Clio 3",
    "Clio Campus",
    "Clio 4",
    "Clio 5",
    "Clio 6",
    "Mégane 1",
    "Mégane 2",
    "Mégane 3",
    "Mégane 4",
    "Mégane 5",
    "Symbol",
    "Fluence",
    "Laguna",
    "Twingo",
    "Kangoo",
    "Captur",
    "Kadjar",
    "Koleos",
    "Talisman",
    "Scénic",
    "Grand Scénic",
    "Austral",
    "Arkana",
    "Rafale",
    "Express",
    "Master",
    "Trafic"
  ],
  "Peugeot": [
    "106",
    "205",
    "206",
    "206+",
    "207",
    "208 I",
    "208 II",
    "301",
    "306",
    "307",
    "308 I",
    "308 II",
    "308 III",
    "406",
    "407",
    "508",
    "2008 I",
    "2008 II",
    "3008 I",
    "3008 II",
    "3008 III",
    "5008",
    "Partner",
    "Rifter",
    "Expert",
    "Boxer"
  ],
  "Citroën": [
    "AX",
    "Saxo",
    "C1",
    "C2",
    "C3 I",
    "C3 II",
    "C3 III",
    "C3 IV",
    "C3 Aircross",
    "C4 I",
    "C4 II",
    "C4 III",
    "C4 Cactus",
    "C5",
    "C5 Aircross",
    "C-Elysée",
    "Berlingo",
    "Jumpy",
    "Jumper"
  ],
  "Volkswagen": [
    "Lupo",
    "Up!",
    "Polo 3",
    "Polo 4",
    "Polo 5",
    "Polo 6",
    "Golf 2",
    "Golf 3",
    "Golf 4",
    "Golf 5",
    "Golf 6",
    "Golf 7",
    "Golf 8",
    "Jetta",
    "Passat",
    "Arteon",
    "Tiguan",
    "Touareg",
    "T-Roc",
    "T-Cross",
    "Taigo",
    "ID.3",
    "ID.4",
    "Caddy",
    "Touran",
    "Sharan",
    "Transporter",
    "Crafter"
  ],
  "Mercedes-Benz": [
    "Classe A",
    "Classe B",
    "Classe C",
    "Classe E",
    "Classe S",
    "CLA",
    "CLS",
    "GLA",
    "GLB",
    "GLC",
    "GLE",
    "GLS",
    "G-Class",
    "ML",
    "Vito",
    "Viano",
    "Sprinter"
  ],
  "BMW": [
    "Série 1",
    "Série 2",
    "Série 3",
    "Série 4",
    "Série 5",
    "Série 6",
    "Série 7",
    "Série 8",
    "X1",
    "X2",
    "X3",
    "X4",
    "X5",
    "X6",
    "X7",
    "Z3",
    "Z4"
  ],
  "Audi": [
    "A1",
    "A3",
    "A4",
    "A5",
    "A6",
    "A7",
    "A8",
    "Q2",
    "Q3",
    "Q4 e-tron",
    "Q5",
    "Q7",
    "Q8",
    "TT",
    "e-tron"
  ],
  "Toyota": [
    "Aygo",
    "Yaris",
    "Yaris Cross",
    "Corolla",
    "Auris",
    "Avensis",
    "Camry",
    "C-HR",
    "RAV4",
    "Land Cruiser",
    "Prado",
    "Hilux",
    "Proace",
    "Verso"
  ],
  "Hyundai": [
    "Atos",
    "i10",
    "i20",
    "i30",
    "Accent",
    "Elantra",
    "Sonata",
    "Tucson",
    "Santa Fe",
    "Kona",
    "Bayon",
    "Palisade",
    "Staria"
  ],
  "Kia": [
    "Picanto",
    "Rio",
    "Ceed",
    "Cerato",
    "K5",
    "Sportage",
    "Sorento",
    "Stonic",
    "Niro",
    "Seltos",
    "EV3",
    "EV6",
    "Carnival"
  ],
  "Ford": [
    "Ka",
    "Fiesta",
    "Focus",
    "Mondeo",
    "Fusion",
    "Puma",
    "Kuga",
    "EcoSport",
    "Escape",
    "Ranger",
    "Everest",
    "Transit",
    "Tourneo"
  ],
  "Fiat": [
    "Panda",
    "Punto",
    "Grande Punto",
    "Tipo",
    "500",
    "500X",
    "500L",
    "Doblo",
    "Ducato",
    "Fiorino"
  ],
  "Opel": [
    "Corsa",
    "Astra",
    "Insignia",
    "Mokka",
    "Crossland",
    "Grandland",
    "Meriva",
    "Zafira",
    "Combo",
    "Vivaro"
  ],
  "Nissan": [
    "Micra",
    "Sunny",
    "Almera",
    "Qashqai",
    "Juke",
    "X-Trail",
    "Pathfinder",
    "Navara",
    "Patrol",
    "Leaf",
    "Note"
  ],
  "Honda": [
    "Civic",
    "Accord",
    "Jazz",
    "CR-V",
    "HR-V",
    "ZR-V",
    "CR-Z"
  ],
  "SEAT": [
    "Ibiza",
    "Leon",
    "Toledo",
    "Cordoba",
    "Arona",
    "Ateca",
    "Tarraco"
  ],
  "Škoda": [
    "Fabia",
    "Octavia",
    "Superb",
    "Scala",
    "Kamiq",
    "Karoq",
    "Kodiaq",
    "Enyaq"
  ],
  "Volvo": [
    "S40",
    "S60",
    "S90",
    "V40",
    "V60",
    "V90",
    "XC40",
    "XC60",
    "XC90"
  ],
  "Jeep": [
    "Renegade",
    "Compass",
    "Cherokee",
    "Grand Cherokee",
    "Wrangler",
    "Gladiator",
    "Avenger"
  ],
  "Mitsubishi": [
    "Space Star",
    "Lancer",
    "ASX",
    "Outlander",
    "L200",
    "Pajero",
    "Eclipse Cross"
  ],
  "Land Rover": [
    "Defender",
    "Discovery",
    "Discovery Sport",
    "Freelander",
    "Range Rover Evoque",
    "Range Rover Velar",
    "Range Rover Sport",
    "Range Rover"
  ],
  "Porsche": [
    "Cayenne",
    "Macan",
    "Panamera",
    "911",
    "Taycan",
    "718 Cayman",
    "718 Boxster"
  ],
  "MINI": [
    "Cooper",
    "One",
    "Countryman",
    "Clubman",
    "Paceman"
  ],
  "Chevrolet": [
    "Spark",
    "Aveo",
    "Cruze",
    "Captiva",
    "Trax",
    "Orlando",
    "Colorado"
  ],
  "Suzuki": [
    "Alto",
    "Swift",
    "Baleno",
    "Celerio",
    "Ignis",
    "Vitara",
    "Grand Vitara",
    "Jimny",
    "S-Cross"
  ],
  "Chery": [
    "QQ",
    "Tiggo 2",
    "Tiggo 4",
    "Tiggo 7",
    "Tiggo 8",
    "Arrizo 5",
    "Arrizo 6"
  ],
  "BYD": [
    "F3",
    "Dolphin",
    "Atto 3",
    "Seal",
    "Seal U",
    "Song Plus",
    "Tang",
    "Han"
  ],
  "MG": [
    "MG3",
    "MG4",
    "MG5",
    "MG ZS",
    "MG HS",
    "Marvel R"
  ],
  "Geely": [
    "Coolray",
    "Emgrand",
    "Geometry C",
    "Starray",
    "Tugella"
  ],
  "Changan": [
    "Alsvin",
    "Eado",
    "CS35 Plus",
    "CS55 Plus",
    "CS75 Plus",
    "UNI-T",
    "UNI-K",
    "Hunter"
  ],
  "Haval": [
    "Jolion",
    "H6",
    "H9",
    "Dargo"
  ],
  "Great Wall": [
    "Wingle",
    "Poer",
    "Steed"
  ],
  "DFSK": [
    "Glory 500",
    "Glory 580",
    "Glory 600",
    "C31",
    "C35"
  ],
  "Dongfeng": [
    "Rich",
    "AX7",
    "Shine",
    "Mage",
    "Huge"
  ],
  "JAC": [
    "S2",
    "S3",
    "S4",
    "JS4",
    "JS6",
    "T8"
  ],
  "Jetour": [
    "X70",
    "X70 Plus",
    "X90 Plus",
    "Dashing",
    "T2"
  ],
  "GAC": [
    "GS3",
    "GS4",
    "GS8",
    "Empow",
    "Aion Y"
  ],
  "Chrysler": [
    "300C",
    "Voyager",
    "PT Cruiser"
  ],
  "Dodge": [
    "Challenger",
    "Charger",
    "Durango",
    "Journey",
    "RAM"
  ],
  "Jaguar": [
    "XE",
    "XF",
    "XJ",
    "E-Pace",
    "F-Pace",
    "I-Pace",
    "F-Type"
  ],
  "Lexus": [
    "CT",
    "IS",
    "ES",
    "GS",
    "LS",
    "UX",
    "NX",
    "RX",
    "GX",
    "LX"
  ],
  "Subaru": [
    "Impreza",
    "Legacy",
    "Forester",
    "Outback",
    "XV",
    "Crosstrek"
  ],
  "Isuzu": [
    "D-Max",
    "MU-X",
    "Trooper"
  ],
  "Mahindra": [
    "Scorpio",
    "XUV300",
    "XUV500",
    "Thar",
    "Pik Up"
  ],
  "Tata": [
    "Indica",
    "Indigo",
    "Safari",
    "Nexon",
    "Harrier",
    "Tiago"
  ],
  "Tesla": [
    "Model 3",
    "Model S",
    "Model X",
    "Model Y"
  ],
  "CUPRA": [
    "Leon",
    "Formentor",
    "Ateca",
    "Born",
    "Terramar"
  ],
  "Alfa Romeo": [
    "MiTo",
    "Giulietta",
    "Giulia",
    "Stelvio",
    "Tonale"
  ],
  "Maserati": [
    "Ghibli",
    "Quattroporte",
    "Levante",
    "Grecale",
    "GranTurismo"
  ],
  "Smart": [
    "Fortwo",
    "Forfour",
    "#1",
    "#3"
  ],
  "KGM / SsangYong": [
    "Tivoli",
    "Korando",
    "Rexton",
    "Musso",
    "Torres"
  ],
  "Daewoo": [
    "Matiz",
    "Lanos",
    "Nubira",
    "Leganza"
  ],
  "Autre": []
};

  // مشاركة نفس الكتالوج مع قوائم البحث واستمارة إضافة السيارة.
  window.SAM_CAR_CATALOG = catalog;

  // اقتراحات مباشرة في خانة البحث عن الماركة والموديل.
  const searchInput = document.getElementById('searchText');
  const searchSuggestions = document.getElementById('carSearchSuggestions');
  if (searchInput && searchSuggestions) {
    const suggestions = new Set();
    Object.keys(catalog).forEach(function (brand) {
      if (brand === 'Autre') return;
      suggestions.add(brand);
      (catalog[brand] || []).forEach(function (model) {
        suggestions.add(model);
        suggestions.add(brand + ' ' + model);
      });
    });
    searchSuggestions.replaceChildren();
    suggestions.forEach(function (value) {
      const option = document.createElement('option');
      option.value = value;
      searchSuggestions.appendChild(option);
    });
  }

  // أسماء بديلة مطابقة للاختيارات الموجودة مسبقاً في index.html.
  catalog['Skoda'] = catalog['Škoda'];
  catalog['Seat'] = catalog['SEAT'];
  catalog['Mini'] = catalog['MINI'];
  catalog['Range Rover'] = catalog['Land Rover'].filter(function (model) {
    return model.startsWith('Range Rover');
  });

  // أضف الماركات الناقصة دون تكرار الاختيارات الموجودة.
  Object.keys(catalog).forEach(function (brand) {
    if (brand === 'Autre') return;
    const exists = Array.from(brandSelect.options).some(o => o.value === brand || o.textContent === brand);
    if (!exists) {
      const option = document.createElement('option');
      option.value = brand;
      option.textContent = brand;
      brandSelect.appendChild(option);
    }
  });

  // وحّد الكتابة باش ما تبانش نفس الماركة أكثر من مرة (Seat/SEAT مثلاً).
  const seenBrands = new Set();
  Array.from(brandSelect.options).forEach(function (option) {
    const normalized = option.textContent.trim().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').toLowerCase();
    if (seenBrands.has(normalized)) option.remove();
    else seenBrands.add(normalized);
  });

  function fillModels() {
    const brand = brandSelect.value;
    if (!brand || brand === 'Autre') return; // خليه يستعمل خانات "أخرى" الأصلية.
    const models = catalog[brand];
    if (!models) return;
    modelSelect.innerHTML = '<option value="">اختار الموديل والجيل</option>';
    models.forEach(function (name) {
      const option = document.createElement('option');
      option.value = name;
      option.textContent = name;
      modelSelect.appendChild(option);
    });
    const other = document.createElement('option');
    other.value = 'Autre';
    other.textContent = 'موديل آخر';
    modelSelect.appendChild(other);
    modelSelect.disabled = false;
    if (brandOther) brandOther.classList.add('hidden');
    if (modelOther) modelOther.classList.add('hidden');
  }

  // هذا الملف يُحمّل بعد كود الصفحة، لذلك يعمل بعد المستمع القديم ويستبدل قائمته.
  brandSelect.addEventListener('change', fillModels);
})();
