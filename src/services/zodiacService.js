const heavenlyStems = [
  'Giáp (Mộc)',
  'Ất (Mộc)',
  'Bính (Hỏa)',
  'Đinh (Hỏa)',
  'Mậu (Thổ)',
  'Kỷ (Thổ)',
  'Canh (Kim)',
  'Tân (Kim)',
  'Nhâm (Thủy)',
  'Quý (Thủy)',
];

const earthlyBranches = [
  'Tý (Chuột)',
  'Sửu (Trâu)',
  'Dần (Hổ)',
  'Mão (Mèo)',
  'Thìn (Rồng)',
  'Tỵ (Rắn)',
  'Ngọ (Ngựa)',
  'Mùi (Dê)',
  'Thân (Khỉ)',
  'Dậu (Gà)',
  'Tuất (Chó)',
  'Hợi (Heo)',
];

const chineseZodiacs = [
  { name: 'Chuột', symbol: '🐀' },
  { name: 'Trâu', symbol: '🐂' },
  { name: 'Hổ', symbol: '🐅' },
  { name: 'Mèo', symbol: '🐇' },
  { name: 'Rồng', symbol: '🐉' },
  { name: 'Rắn', symbol: '🐍' },
  { name: 'Ngựa', symbol: '🐎' },
  { name: 'Dê', symbol: '🐐' },
  { name: 'Khỉ', symbol: '🐒' },
  { name: 'Gà', symbol: '🐓' },
  { name: 'Chó', symbol: '🐕' },
  { name: 'Heo', symbol: '🐖' },
];

const westernZodiacs = [
  { name: 'Ma Kết', symbol: '♑', start: [12, 22], end: [1, 19] },
  { name: 'Bảo Bình', symbol: '♒', start: [1, 20], end: [2, 18] },
  { name: 'Song Ngư', symbol: '♓', start: [2, 19], end: [3, 20] },
  { name: 'Bạch Dương', symbol: '♈', start: [3, 21], end: [4, 19] },
  { name: 'Kim Ngưu', symbol: '♉', start: [4, 20], end: [5, 20] },
  { name: 'Song Tử', symbol: '♊', start: [5, 21], end: [6, 20] },
  { name: 'Cự Giải', symbol: '♋', start: [6, 21], end: [7, 22] },
  { name: 'Sư Tử', symbol: '♌', start: [7, 23], end: [8, 22] },
  { name: 'Xử Nữ', symbol: '♍', start: [8, 23], end: [9, 22] },
  { name: 'Thiên Bình', symbol: '♎', start: [9, 23], end: [10, 22] },
  { name: 'Bọ Cạp', symbol: '♏', start: [10, 23], end: [11, 21] },
  { name: 'Nhân Mã', symbol: '♐', start: [11, 22], end: [12, 21] },
];

const elementIcons = {
  'Mộc': { symbol: '🌳', color: '#10B981' }, 
  'Hỏa': { symbol: '🔥', color: '#EF4444' }, 
  'Thổ': { symbol: '⛰️', color: '#B45309' }, 
  'Kim': { symbol: '🪙', color: '#F59E0B' }, 
  'Thủy': { symbol: '💧', color: '#3B82F6' }, 
};

function positiveModulo(number, divisor) {
  return ((number % divisor) + divisor) % divisor;
}

function isValidDate(day, month, year) {
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function isWithinRange(day, month, start, end) {
  const [startMonth, startDay] = start;
  const [endMonth, endDay] = end;

  if (startMonth > endMonth) {
    return (
      (month === startMonth && day >= startDay) ||
      (month === endMonth && day <= endDay)
    );
  }

  return (
    (month === startMonth && day >= startDay) ||
    (month === endMonth && day <= endDay) ||
    (month > startMonth && month < endMonth)
  );
}

function createZodiacImage(symbol, label, accent = '#2563EB') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220">` +
    `<rect width="320" height="220" rx="32" fill="#EFF6FF"/>` +
    `<circle cx="260" cy="40" r="72" fill="${accent}" opacity="0.16"/>` +
    `<circle cx="54" cy="178" r="64" fill="${accent}" opacity="0.10"/>` +
    `<text x="160" y="108" text-anchor="middle" dominant-baseline="middle" font-size="82">${symbol}</text>` +
    `<text x="160" y="165" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" font-weight="700" fill="#1F2937">${label}</text>` +
    `</svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function getWesternZodiac(day, month) {
  return westernZodiacs.find((zodiac) =>
    isWithinRange(day, month, zodiac.start, zodiac.end)
  );
}

// Hàm bổ trợ tách chữ để lấy thông tin Ngũ Hành từ Thiên Can (ví dụ: "Ất (Mộc)" -> "Mộc")
function extractElement(stemString) {
  const match = stemString.match(/\((.+)\)/);
  return match ? match[1] : '';
}

export function calculateZodiac({ day, month, year }) {
  const numericDay = Number(day);
  const numericMonth = Number(month);
  const numericYear = Number(year);

  if (!numericDay || !numericMonth || !numericYear) {
    throw new Error('Vui lòng nhập đầy đủ ngày, tháng và năm sinh.');
  }

  if (numericYear < 1900 || numericYear > 2100) {
    throw new Error('Vui lòng nhập năm trong khoảng từ 1900 đến 2100.');
  }

  if (!isValidDate(numericDay, numericMonth, numericYear)) {
    throw new Error('Ngày sinh không hợp lệ.');
  }

  const stemIndex = positiveModulo(numericYear - 4, 10);
  const branchIndex = positiveModulo(numericYear - 4, 12);

  const chinese = chineseZodiacs[branchIndex];
  const western = getWesternZodiac(numericDay, numericMonth);
  
  const stemName = heavenlyStems[stemIndex];
  const elementName = extractElement(stemName); // Tách lấy chữ "Mộc", "Thủy"...
  const elementConfig = elementIcons[elementName] || { symbol: '✨', color: '#10B981' };

  return {
    chineseZodiacName: chinese.name,
    heavenlyStem: stemName,
    earthlyBranch: earthlyBranches[branchIndex],
    stemBranch: `${stemName} - ${earthlyBranches[branchIndex]}`,
    westernZodiacName: western.name,
    chineseImage: createZodiacImage(chinese.symbol, chinese.name),
    westernImage: createZodiacImage(
      western.symbol,
      western.name,
      '#60A5FA'
    ),
    elementImage: createZodiacImage(
      elementConfig.symbol, 
      stemName, 
      elementConfig.color
    )
  };
}