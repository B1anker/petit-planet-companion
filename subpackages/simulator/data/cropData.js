// 果王模拟器专属作物字典与露卡树农田容量阶梯表（分包数据）
const CROP_OPTIONS = [
  {
    "key": "strawberry",
    "label": "🍓 草莓 · 水果 (耕种Lv.6商店)",
    "name": "草莓",
    "nameEn": "Strawberry",
    "icon": "🍓",
    "cropType": "水果",
    "unlock": "耕种 Lv.6 格伦商店",
    "otherName": "辣椒",
    "otherIcon": "🌶️"
  },
  {
    "key": "cucumber",
    "label": "🥒 黄瓜 · 蔬菜 (耕种Lv.6商店)",
    "name": "黄瓜",
    "nameEn": "Cucumber",
    "icon": "🥒",
    "cropType": "蔬菜",
    "unlock": "耕种 Lv.6 格伦商店",
    "otherName": "草莓",
    "otherIcon": "🍓"
  },
  {
    "key": "tomato",
    "label": "🍅 番茄 · 蔬菜 (耕种Lv.2商店)",
    "name": "番茄",
    "nameEn": "Tomato",
    "icon": "🍅",
    "cropType": "蔬菜",
    "unlock": "耕种 Lv.2 格伦商店",
    "otherName": "小麦",
    "otherIcon": "🌾"
  },
  {
    "key": "wheat",
    "label": "🌾 小麦 · 谷物 (耕种Lv.2商店)",
    "name": "小麦",
    "nameEn": "Wheat",
    "icon": "🌾",
    "cropType": "谷物",
    "unlock": "耕种 Lv.2 格伦商店",
    "otherName": "玉米",
    "otherIcon": "🌽"
  },
  {
    "key": "potato",
    "label": "🥔 土豆 · 蔬菜 (耕种Lv.3商店)",
    "name": "土豆",
    "nameEn": "Potato",
    "icon": "🥔",
    "cropType": "蔬菜",
    "unlock": "耕种 Lv.3 格伦商店",
    "otherName": "胡萝卜",
    "otherIcon": "🥕"
  },
  {
    "key": "carrot",
    "label": "🥕 胡萝卜 · 蔬菜 (耕种Lv.3商店)",
    "name": "胡萝卜",
    "nameEn": "Carrot",
    "icon": "🥕",
    "cropType": "蔬菜",
    "unlock": "耕种 Lv.3 格伦商店",
    "otherName": "土豆",
    "otherIcon": "🥔"
  },
  {
    "key": "pineapple",
    "label": "🍍 菠萝 · 水果 (耕种Lv.3商店)",
    "name": "菠萝",
    "nameEn": "Pineapple",
    "icon": "🍍",
    "cropType": "水果",
    "unlock": "耕种 Lv.3 格伦商店",
    "otherName": "甜瓜",
    "otherIcon": "🍈"
  },
  {
    "key": "melon",
    "label": "🍈 甜瓜 · 水果 (耕种Lv.4商店)",
    "name": "甜瓜",
    "nameEn": "Melon",
    "icon": "🍈",
    "cropType": "水果",
    "unlock": "耕种 Lv.4 格伦商店",
    "otherName": "玉米",
    "otherIcon": "🌽"
  },
  {
    "key": "corn",
    "label": "🌽 玉米 · 谷物 (耕种Lv.4商店)",
    "name": "玉米",
    "nameEn": "Corn",
    "icon": "🌽",
    "cropType": "谷物",
    "unlock": "耕种 Lv.4 格伦商店",
    "otherName": "小麦",
    "otherIcon": "🌾"
  },
  {
    "key": "cabbage",
    "label": "🥬 卷心菜 · 蔬菜 (耕种Lv.5商店)",
    "name": "卷心菜",
    "nameEn": "Cabbage",
    "icon": "🥬",
    "cropType": "蔬菜",
    "unlock": "耕种 Lv.5 格伦商店",
    "otherName": "茄子",
    "otherIcon": "🍆"
  },
  {
    "key": "eggplant",
    "label": "🍆 茄子 · 蔬菜 (耕种Lv.5商店)",
    "name": "茄子",
    "nameEn": "Eggplant",
    "icon": "🍆",
    "cropType": "蔬菜",
    "unlock": "耕种 Lv.5 格伦商店",
    "otherName": "卷心菜",
    "otherIcon": "🥬"
  },
  {
    "key": "pepper",
    "label": "🌶️ 辣椒 · 蔬菜 (星屿/商店)",
    "name": "辣椒",
    "nameEn": "Pepper",
    "icon": "🌶️",
    "cropType": "蔬菜",
    "unlock": "星屿探索 / 商店刷新",
    "otherName": "番茄",
    "otherIcon": "🍅"
  },
  {
    "key": "garlic",
    "label": "🧄 大蒜 · 蔬菜 (星屿/商店)",
    "name": "大蒜",
    "nameEn": "Garlic",
    "icon": "🧄",
    "cropType": "蔬菜",
    "unlock": "星屿探索 / 商店刷新",
    "otherName": "土豆",
    "otherIcon": "🥔"
  },
  {
    "key": "rice",
    "label": "🌾 水稻 · 谷物 (星屿/商店)",
    "name": "水稻",
    "nameEn": "Rice",
    "icon": "🌾",
    "cropType": "谷物",
    "unlock": "星屿探索 / 商店刷新",
    "otherName": "小麦",
    "otherIcon": "🌾"
  },
  {
    "key": "blueberry",
    "label": "🫐 蓝莓 · 水果 (星屿/商店)",
    "name": "蓝莓",
    "nameEn": "Blueberry",
    "icon": "🫐",
    "cropType": "水果",
    "unlock": "星屿探索 / 商店刷新",
    "otherName": "草莓",
    "otherIcon": "🍓"
  },
  {
    "key": "dragon_fruit",
    "label": "🐉 火龙果 · 水果 (星屿/商店)",
    "name": "火龙果",
    "nameEn": "Dragon Fruit",
    "icon": "🐉",
    "cropType": "水果",
    "unlock": "星屿探索 / 商店刷新",
    "otherName": "百香果",
    "otherIcon": "🟣"
  },
  {
    "key": "passion_fruit",
    "label": "🟣 百香果 · 水果 (星屿/商店)",
    "name": "百香果",
    "nameEn": "Passion Fruit",
    "icon": "🟣",
    "cropType": "水果",
    "unlock": "星屿探索 / 商店刷新",
    "otherName": "火龙果",
    "otherIcon": "🐉"
  }
];

const LUCA_PLOT_STEPS = [
  {
    "lv": 31,
    "plots": 90
  },
  {
    "lv": 29,
    "plots": 85
  },
  {
    "lv": 27,
    "plots": 80
  },
  {
    "lv": 26,
    "plots": 75
  },
  {
    "lv": 22,
    "plots": 70
  },
  {
    "lv": 21,
    "plots": 65
  },
  {
    "lv": 18,
    "plots": 60
  },
  {
    "lv": 16,
    "plots": 55
  },
  {
    "lv": 11,
    "plots": 50
  },
  {
    "lv": 8,
    "plots": 45
  },
  {
    "lv": 6,
    "plots": 40
  },
  {
    "lv": 3,
    "plots": 35
  },
  {
    "lv": 2,
    "plots": 30
  }
];

module.exports = {
  CROP_OPTIONS,
  LUCA_PLOT_STEPS
};
