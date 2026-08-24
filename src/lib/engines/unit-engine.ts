export interface UnitDefinition {
  id: string;
  name: string;
  symbol: string;
  ratioToBase: number; // multiplier to base unit
  offset?: number; // for temperature
}

export interface UnitCategory {
  id: string;
  name: string;
  baseUnit: string;
  units: UnitDefinition[];
}

export const UNIT_CATEGORIES: Record<string, UnitCategory> = {
  calclength: {
    id: 'calclength',
    name: '长度单位换算',
    baseUnit: 'm',
    units: [
      { id: 'm', name: '米', symbol: 'm', ratioToBase: 1 },
      { id: 'km', name: '千米 (公里)', symbol: 'km', ratioToBase: 1000 },
      { id: 'dm', name: '分米', symbol: 'dm', ratioToBase: 0.1 },
      { id: 'cm', name: '厘米', symbol: 'cm', ratioToBase: 0.01 },
      { id: 'mm', name: '毫米', symbol: 'mm', ratioToBase: 0.001 },
      { id: 'um', name: '微米', symbol: 'μm', ratioToBase: 1e-6 },
      { id: 'nm', name: '纳米', symbol: 'nm', ratioToBase: 1e-9 },
      { id: 'in', name: '英寸', symbol: 'in', ratioToBase: 0.0254 },
      { id: 'ft', name: '英尺', symbol: 'ft', ratioToBase: 0.3048 },
      { id: 'yd', name: '码', symbol: 'yd', ratioToBase: 0.9144 },
      { id: 'mi', name: '英里', symbol: 'mi', ratioToBase: 1609.344 },
      { id: 'nmi', name: '海里', symbol: 'nmi', ratioToBase: 1852 },
      { id: 'chi', name: '市尺', symbol: '尺', ratioToBase: 1 / 3 },
      { id: 'zhang', name: '市丈', symbol: '丈', ratioToBase: 10 / 3 },
      { id: 'ly', name: '光年', symbol: 'ly', ratioToBase: 9.4607e15 },
    ],
  },
  calcarea: {
    id: 'calcarea',
    name: '面积单位换算',
    baseUnit: 'm2',
    units: [
      { id: 'm2', name: '平方米', symbol: 'm²', ratioToBase: 1 },
      { id: 'km2', name: '平方千米', symbol: 'km²', ratioToBase: 1e6 },
      { id: 'dm2', name: '平方分米', symbol: 'dm²', ratioToBase: 0.01 },
      { id: 'cm2', name: '平方厘米', symbol: 'cm²', ratioToBase: 1e-4 },
      { id: 'mm2', name: '平方毫米', symbol: 'mm²', ratioToBase: 1e-6 },
      { id: 'ha', name: '公顷', symbol: 'ha', ratioToBase: 10000 },
      { id: 'are', name: '公亩', symbol: 'a', ratioToBase: 100 },
      { id: 'mu', name: '市亩', symbol: '亩', ratioToBase: 666.6667 },
      { id: 'sq_ft', name: '平方英尺', symbol: 'sq ft', ratioToBase: 0.092903 },
      { id: 'sq_in', name: '平方英寸', symbol: 'sq in', ratioToBase: 0.00064516 },
      { id: 'sq_mi', name: '平方英里', symbol: 'sq mi', ratioToBase: 2.589988e6 },
      { id: 'acre', name: '英亩', symbol: 'acre', ratioToBase: 4046.856 },
    ],
  },
  calcvolume: {
    id: 'calcvolume',
    name: '体积与容积换算',
    baseUnit: 'm3',
    units: [
      { id: 'm3', name: '立方米', symbol: 'm³', ratioToBase: 1 },
      { id: 'dm3', name: '立方分米', symbol: 'dm³', ratioToBase: 0.001 },
      { id: 'cm3', name: '立方厘米', symbol: 'cm³', ratioToBase: 1e-6 },
      { id: 'mm3', name: '立方毫米', symbol: 'mm³', ratioToBase: 1e-9 },
      { id: 'l', name: '升', symbol: 'L', ratioToBase: 0.001 },
      { id: 'ml', name: '毫升', symbol: 'mL', ratioToBase: 1e-6 },
      { id: 'gal_us', name: '美制加仑', symbol: 'gal (US)', ratioToBase: 0.00378541 },
      { id: 'gal_uk', name: '英制加仑', symbol: 'gal (UK)', ratioToBase: 0.00454609 },
      { id: 'cu_ft', name: '立方英尺', symbol: 'cu ft', ratioToBase: 0.0283168 },
      { id: 'cu_in', name: '立方英寸', symbol: 'cu in', ratioToBase: 1.6387e-5 },
      { id: 'bbl', name: '桶 (石油)', symbol: 'bbl', ratioToBase: 0.158987 },
    ],
  },
  calctemperature: {
    id: 'calctemperature',
    name: '温度单位换算',
    baseUnit: 'C',
    units: [
      { id: 'C', name: '摄氏度', symbol: '°C', ratioToBase: 1, offset: 0 },
      { id: 'F', name: '华氏度', symbol: '°F', ratioToBase: 5 / 9, offset: -32 },
      { id: 'K', name: '开尔文', symbol: 'K', ratioToBase: 1, offset: -273.15 },
      { id: 'R', name: '兰氏度', symbol: '°R', ratioToBase: 5 / 9, offset: -491.67 },
      { id: 'Re', name: '列氏度', symbol: '°Re', ratioToBase: 1.25, offset: 0 },
    ],
  },
  calctime: {
    id: 'calctime',
    name: '时间单位换算',
    baseUnit: 's',
    units: [
      { id: 's', name: '秒', symbol: 's', ratioToBase: 1 },
      { id: 'ms', name: '毫秒', symbol: 'ms', ratioToBase: 0.001 },
      { id: 'us', name: '微秒', symbol: 'μs', ratioToBase: 1e-6 },
      { id: 'ns', name: '纳秒', symbol: 'ns', ratioToBase: 1e-9 },
      { id: 'min', name: '分钟', symbol: 'min', ratioToBase: 60 },
      { id: 'h', name: '小时', symbol: 'h', ratioToBase: 3600 },
      { id: 'd', name: '天', symbol: 'd', ratioToBase: 86400 },
      { id: 'wk', name: '周', symbol: 'wk', ratioToBase: 604800 },
      { id: 'mo', name: '月 (30天)', symbol: 'mo', ratioToBase: 2592000 },
      { id: 'yr', name: '年 (365天)', symbol: 'yr', ratioToBase: 31536000 },
    ],
  },
  calcspeed: {
    id: 'calcspeed',
    name: '速度单位换算',
    baseUnit: 'mps',
    units: [
      { id: 'mps', name: '米/秒', symbol: 'm/s', ratioToBase: 1 },
      { id: 'kmph', name: '千米/小时 (公里/时)', symbol: 'km/h', ratioToBase: 1 / 3.6 },
      { id: 'mph', name: '英里/小时', symbol: 'mph', ratioToBase: 0.44704 },
      { id: 'knot', name: '节 (海里/时)', symbol: 'kn', ratioToBase: 0.514444 },
      { id: 'mach', name: '马赫 (音速)', symbol: 'Ma', ratioToBase: 340.3 },
      { id: 'c', name: '光速', symbol: 'c', ratioToBase: 299792458 },
    ],
  },
  calcdata: {
    id: 'calcdata',
    name: '计算机数据大小换算',
    baseUnit: 'B',
    units: [
      { id: 'B', name: '字节 (Byte)', symbol: 'B', ratioToBase: 1 },
      { id: 'bit', name: '比特 (Bit)', symbol: 'bit', ratioToBase: 0.125 },
      { id: 'KB', name: '千字节 (KB)', symbol: 'KB', ratioToBase: 1024 },
      { id: 'MB', name: '兆字节 (MB)', symbol: 'MB', ratioToBase: 1024 * 1024 },
      { id: 'GB', name: '吉字节 (GB)', symbol: 'GB', ratioToBase: 1024 * 1024 * 1024 },
      { id: 'TB', name: '太字节 (TB)', symbol: 'TB', ratioToBase: Math.pow(1024, 4) },
      { id: 'PB', name: '拍字节 (PB)', symbol: 'PB', ratioToBase: Math.pow(1024, 5) },
      { id: 'EB', name: '艾字节 (EB)', symbol: 'EB', ratioToBase: Math.pow(1024, 6) },
    ],
  },
  calcheat: {
    id: 'calcheat',
    name: '热量与能量换算',
    baseUnit: 'J',
    units: [
      { id: 'J', name: '焦耳', symbol: 'J', ratioToBase: 1 },
      { id: 'kJ', name: '千焦', symbol: 'kJ', ratioToBase: 1000 },
      { id: 'cal', name: '卡路里', symbol: 'cal', ratioToBase: 4.184 },
      { id: 'kcal', name: '千卡 (大卡)', symbol: 'kcal', ratioToBase: 4184 },
      { id: 'kWh', name: '千瓦时 (度)', symbol: 'kW·h', ratioToBase: 3.6e6 },
      { id: 'btu', name: '英热单位', symbol: 'BTU', ratioToBase: 1055.06 },
      { id: 'eV', name: '电子伏特', symbol: 'eV', ratioToBase: 1.60218e-19 },
    ],
  },
  calcpressure: {
    id: 'calcpressure',
    name: '压力与压强换算',
    baseUnit: 'Pa',
    units: [
      { id: 'Pa', name: '帕斯卡', symbol: 'Pa', ratioToBase: 1 },
      { id: 'kPa', name: '千帕', symbol: 'kPa', ratioToBase: 1000 },
      { id: 'MPa', name: '兆帕', symbol: 'MPa', ratioToBase: 1e6 },
      { id: 'bar', name: '巴', symbol: 'bar', ratioToBase: 100000 },
      { id: 'mbar', name: '毫巴', symbol: 'mbar', ratioToBase: 100 },
      { id: 'atm', name: '标准大气压', symbol: 'atm', ratioToBase: 101325 },
      { id: 'mmHg', name: '毫米汞柱', symbol: 'mmHg', ratioToBase: 133.322 },
      { id: 'psi', name: '磅/平方英寸', symbol: 'psi', ratioToBase: 6894.76 },
    ],
  },
  calcpower: {
    id: 'calcpower',
    name: '功率单位换算',
    baseUnit: 'W',
    units: [
      { id: 'W', name: '瓦特', symbol: 'W', ratioToBase: 1 },
      { id: 'kW', name: '千瓦', symbol: 'kW', ratioToBase: 1000 },
      { id: 'MW', name: '兆瓦', symbol: 'MW', ratioToBase: 1e6 },
      { id: 'ps', name: '公制马力 (米制马力)', symbol: 'PS', ratioToBase: 735.49875 },
      { id: 'hp', name: '英制马力', symbol: 'HP', ratioToBase: 745.69987 },
      { id: 'kcals', name: '千卡/秒', symbol: 'kcal/s', ratioToBase: 4184 },
      { id: 'btus', name: '英热/秒', symbol: 'BTU/s', ratioToBase: 1055.06 },
    ],
  },
  calcangle: {
    id: 'calcangle',
    name: '角度与弧度换算',
    baseUnit: 'deg',
    units: [
      { id: 'deg', name: '度', symbol: '°', ratioToBase: 1 },
      { id: 'rad', name: '弧度', symbol: 'rad', ratioToBase: 180 / Math.PI },
      { id: 'grad', name: '百分度', symbol: 'grad', ratioToBase: 0.9 },
      { id: 'arcmin', name: '分', symbol: '′', ratioToBase: 1 / 60 },
      { id: 'arcsec', name: '秒', symbol: '″', ratioToBase: 1 / 3600 },
      { id: 'circle', name: '圆周 (周角)', symbol: 'cir', ratioToBase: 360 },
    ],
  },
  calcthickness: {
    id: 'calcthickness',
    name: '密度单位换算',
    baseUnit: 'kg_m3',
    units: [
      { id: 'kg_m3', name: '千克/立方米', symbol: 'kg/m³', ratioToBase: 1 },
      { id: 'g_cm3', name: '克/立方厘米', symbol: 'g/cm³', ratioToBase: 1000 },
      { id: 'g_m3', name: '克/立方米', symbol: 'g/m³', ratioToBase: 0.001 },
      { id: 'lb_cu_ft', name: '磅/立方英尺', symbol: 'lb/ft³', ratioToBase: 16.0185 },
      { id: 'lb_cu_in', name: '磅/立方英寸', symbol: 'lb/in³', ratioToBase: 27679.9 },
    ],
  },
  calcforce: {
    id: 'calcforce',
    name: '力单位换算',
    baseUnit: 'N',
    units: [
      { id: 'N', name: '牛顿', symbol: 'N', ratioToBase: 1 },
      { id: 'kN', name: '千牛', symbol: 'kN', ratioToBase: 1000 },
      { id: 'kgf', name: '千克力 (公斤力)', symbol: 'kgf', ratioToBase: 9.80665 },
      { id: 'gf', name: '克力', symbol: 'gf', ratioToBase: 0.00980665 },
      { id: 'tf', name: '吨力', symbol: 'tf', ratioToBase: 9806.65 },
      { id: 'dyn', name: '达因', symbol: 'dyn', ratioToBase: 1e-5 },
      { id: 'lbf', name: '磅力', symbol: 'lbf', ratioToBase: 4.44822 },
    ],
  },
};

export function convertUnit(
  categoryId: string,
  fromUnitId: string,
  value: number
): Record<string, number> {
  const category = UNIT_CATEGORIES[categoryId];
  if (!category) return {};

  const fromUnit = category.units.find((u) => u.id === fromUnitId);
  if (!fromUnit) return {};

  // Convert fromUnit value to Base value
  let baseValue: number;
  if (categoryId === 'calctemperature') {
    // Special temperature formula
    if (fromUnit.id === 'C') baseValue = value;
    else if (fromUnit.id === 'F') baseValue = ((value - 32) * 5) / 9;
    else if (fromUnit.id === 'K') baseValue = value - 273.15;
    else if (fromUnit.id === 'R') baseValue = ((value - 491.67) * 5) / 9;
    else if (fromUnit.id === 'Re') baseValue = value * 1.25;
    else baseValue = value;
  } else {
    baseValue = value * fromUnit.ratioToBase;
  }

  // Convert Base value to all other units
  const result: Record<string, number> = {};
  for (const unit of category.units) {
    if (categoryId === 'calctemperature') {
      if (unit.id === 'C') result[unit.id] = baseValue;
      else if (unit.id === 'F') result[unit.id] = (baseValue * 9) / 5 + 32;
      else if (unit.id === 'K') result[unit.id] = baseValue + 273.15;
      else if (unit.id === 'R') result[unit.id] = ((baseValue + 273.15) * 9) / 5;
      else if (unit.id === 'Re') result[unit.id] = baseValue * 0.8;
    } else {
      result[unit.id] = baseValue / unit.ratioToBase;
    }
  }

  return result;
}
