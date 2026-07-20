// АВТО-СГЕНЕРИРОВАНО скриптом scripts/build-data — вручную не редактировать.
// Правки: parsed-JSON (parser-wiki) или Google Sheets overlay, затем `npm run build:data`.
import type { Weapon } from '../types';

export const weapons = [
  {
    "key": "empp",
    "name": "Эмпп",
    "model": "Эмпп",
    "category": "empp",
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 19
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "stats": {
      "damageMin": 201,
      "damageMax": 218,
      "range": 1000,
      "energyConsumption": 231,
      "rateOfFire": 23.72,
      "durability": 700,
      "weight": 38
    },
    "iconPath": "weapons/empp.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_100bm1",
    "name": "Эмпп 100бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 32816
    },
    "transformsFrom": {
      "fromKey": "empp_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1296,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1728,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 63,
          "catalog": "loot"
        }
      ],
      "bondsCost": 5161707,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 2966,
      "damageMax": 3214,
      "range": 1620,
      "energyConsumption": 1570,
      "rateOfFire": 17.83,
      "durability": 1050,
      "weight": 187
    },
    "iconPath": "weapons/empp_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_100bm2",
    "name": "Эмпп 100бм2",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 632812
    },
    "transformsFrom": {
      "fromKey": "empp_95bm2",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2484,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 63,
          "catalog": "loot"
        }
      ],
      "bondsCost": 5161707,
      "reglsCost": 90
    },
    "stats": {
      "damageMin": 4745,
      "damageMax": 5038,
      "range": 1620,
      "energyConsumption": 3561,
      "rateOfFire": 9.83,
      "durability": 1050,
      "weight": 187
    },
    "iconPath": "weapons/empp_100bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_10b",
    "name": "Эмпп 10б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 10,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 734
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_7b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 12,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 12,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 6,
          "catalog": "ore"
        }
      ],
      "bondsCost": 8811
    },
    "stats": {
      "damageMin": 327,
      "damageMax": 355,
      "range": 1100,
      "energyConsumption": 305,
      "rateOfFire": 23.21,
      "durability": 700,
      "weight": 43
    },
    "iconPath": "weapons/empp_10b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_13b",
    "name": "Эмпп 13б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 13,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 1067
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_10b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 15,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 15,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 7,
          "catalog": "ore"
        }
      ],
      "bondsCost": 12804
    },
    "stats": {
      "damageMin": 371,
      "damageMax": 402,
      "range": 1300,
      "energyConsumption": 330,
      "rateOfFire": 23.04,
      "durability": 700,
      "weight": 45
    },
    "iconPath": "weapons/empp_13b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_16b",
    "name": "Эмпп 16б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 16,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 1268
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_13b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 19,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 19,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 9,
          "catalog": "ore"
        }
      ],
      "bondsCost": 15216
    },
    "stats": {
      "damageMin": 415,
      "damageMax": 449,
      "range": 1100,
      "energyConsumption": 356,
      "rateOfFire": 22.87,
      "durability": 700,
      "weight": 46
    },
    "iconPath": "weapons/empp_16b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_18b",
    "name": "Эмпп 18б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 18,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 1854
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_16b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 21,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 21,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 10,
          "catalog": "ore"
        }
      ],
      "bondsCost": 22257
    },
    "stats": {
      "damageMin": 444,
      "damageMax": 481,
      "range": 1300,
      "energyConsumption": 373,
      "rateOfFire": 22.75,
      "durability": 700,
      "weight": 48
    },
    "iconPath": "weapons/empp_18b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_18bm1",
    "name": "Эмпп 18бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 18,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 1963
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "stats": {
      "damageMin": 483,
      "damageMax": 523,
      "range": 1750,
      "energyConsumption": 343,
      "rateOfFire": 24.73,
      "durability": 700,
      "weight": 38
    },
    "iconPath": "weapons/empp_18bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_2",
    "name": "Эмпп 2",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 2,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 63
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 2,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 2,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        }
      ],
      "bondsCost": 756
    },
    "stats": {
      "damageMin": 215,
      "damageMax": 233,
      "range": 1000,
      "energyConsumption": 239,
      "rateOfFire": 23.67,
      "durability": 700,
      "weight": 39
    },
    "iconPath": "weapons/empp_2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_21b",
    "name": "Эмпп 21б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 21,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 2333
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_18b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 25,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 25,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 12,
          "catalog": "ore"
        }
      ],
      "bondsCost": 28005
    },
    "stats": {
      "damageMin": 489,
      "damageMax": 530,
      "range": 1000,
      "energyConsumption": 399,
      "rateOfFire": 22.58,
      "durability": 700,
      "weight": 50
    },
    "iconPath": "weapons/empp_21b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_21bm1",
    "name": "Эмпп 21бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 21,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 2111
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "transformsFrom": {
      "fromKey": "empp_18bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 75,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 75,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 36,
          "catalog": "ore"
        }
      ],
      "bondsCost": 30408
    },
    "stats": {
      "damageMin": 532,
      "damageMax": 576,
      "range": 1450,
      "energyConsumption": 367,
      "rateOfFire": 24.54,
      "durability": 1050,
      "weight": 40
    },
    "iconPath": "weapons/empp_21bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_25b",
    "name": "Эмпп 25б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 25,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 3057
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_21b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 30,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 30,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 15,
          "catalog": "ore"
        }
      ],
      "bondsCost": 36693
    },
    "stats": {
      "damageMin": 550,
      "damageMax": 596,
      "range": 1000,
      "energyConsumption": 435,
      "rateOfFire": 22.35,
      "durability": 700,
      "weight": 52
    },
    "iconPath": "weapons/empp_25b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_25bm1",
    "name": "Эмпп 25бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 25,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 2857
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "transformsFrom": {
      "fromKey": "empp_21bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 90,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 90,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 45,
          "catalog": "ore"
        }
      ],
      "bondsCost": 41142
    },
    "stats": {
      "damageMin": 598,
      "damageMax": 648,
      "range": 1350,
      "energyConsumption": 400,
      "rateOfFire": 24.29,
      "durability": 1050,
      "weight": 41
    },
    "iconPath": "weapons/empp_25bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_29b",
    "name": "Эмпп 29б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 29,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 3342
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_25b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 34,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 34,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 17,
          "catalog": "ore"
        }
      ],
      "bondsCost": 40110
    },
    "stats": {
      "damageMin": 613,
      "damageMax": 664,
      "range": 1000,
      "energyConsumption": 471,
      "rateOfFire": 22.12,
      "durability": 700,
      "weight": 55
    },
    "iconPath": "weapons/empp_29b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_29bm1",
    "name": "Эмпп 29бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 29,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 3464
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "transformsFrom": {
      "fromKey": "empp_25bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 102,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 102,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 51,
          "catalog": "ore"
        }
      ],
      "bondsCost": 49890,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 666,
      "damageMax": 722,
      "range": 1420,
      "energyConsumption": 434,
      "rateOfFire": 24.05,
      "durability": 1050,
      "weight": 44
    },
    "iconPath": "weapons/empp_29bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_33b",
    "name": "Эмпп 33б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 33,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 4534
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_29b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 39,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 39,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 19,
          "catalog": "ore"
        }
      ],
      "bondsCost": 54408
    },
    "stats": {
      "damageMin": 677,
      "damageMax": 733,
      "range": 1000,
      "energyConsumption": 509,
      "rateOfFire": 21.89,
      "durability": 700,
      "weight": 57
    },
    "iconPath": "weapons/empp_33b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_33bm1",
    "name": "Эмпп 33бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 33,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 4099
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "transformsFrom": {
      "fromKey": "empp_29bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 117,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 117,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 57,
          "catalog": "ore"
        }
      ],
      "bondsCost": 59031
    },
    "stats": {
      "damageMin": 735,
      "damageMax": 797,
      "range": 1450,
      "energyConsumption": 468,
      "rateOfFire": 23.79,
      "durability": 1050,
      "weight": 45
    },
    "iconPath": "weapons/empp_33bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_37b",
    "name": "Эмпп 37б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 37,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 4673
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_33b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 44,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 44,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 22,
          "catalog": "ore"
        }
      ],
      "bondsCost": 56079
    },
    "stats": {
      "damageMin": 742,
      "damageMax": 803,
      "range": 1140,
      "energyConsumption": 547,
      "rateOfFire": 21.66,
      "durability": 700,
      "weight": 62
    },
    "iconPath": "weapons/empp_37b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_37bm1",
    "name": "Эмпп 37бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 37,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 5070
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "transformsFrom": {
      "fromKey": "empp_33bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 132,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 132,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 66,
          "catalog": "ore"
        }
      ],
      "bondsCost": 73011,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 806,
      "damageMax": 873,
      "range": 1620,
      "energyConsumption": 503,
      "rateOfFire": 23.55,
      "durability": 1050,
      "weight": 49
    },
    "iconPath": "weapons/empp_37bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_41b",
    "name": "Эмпп 41б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 41,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "buyPrice": {
      "bonds": 26360
    },
    "sellPrice": {
      "bonds": 6590
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_37b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 49,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 49,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 24,
          "catalog": "ore"
        }
      ],
      "bondsCost": 79080
    },
    "stats": {
      "damageMin": 808,
      "damageMax": 875,
      "range": 1140,
      "energyConsumption": 585,
      "rateOfFire": 21.43,
      "durability": 700,
      "weight": 71
    },
    "iconPath": "weapons/empp_41b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_41bm1",
    "name": "Эмпп 41бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 41,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "buyPrice": {
      "bonds": 24141,
      "regls": 42
    },
    "sellPrice": {
      "bonds": 6035
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "transformsFrom": {
      "fromKey": "empp_37bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 147,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 147,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 72,
          "catalog": "ore"
        }
      ],
      "bondsCost": 86907
    },
    "stats": {
      "damageMin": 878,
      "damageMax": 952,
      "range": 1620,
      "energyConsumption": 538,
      "rateOfFire": 23.29,
      "durability": 1050,
      "weight": 57
    },
    "iconPath": "weapons/empp_41bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_45b",
    "name": "Эмпп 45б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 45,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 6194
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_41b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 54,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 54,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 27,
          "catalog": "ore"
        }
      ],
      "bondsCost": 74328
    },
    "stats": {
      "damageMin": 876,
      "damageMax": 949,
      "range": 1140,
      "energyConsumption": 625,
      "rateOfFire": 21.2,
      "durability": 700,
      "weight": 79
    },
    "iconPath": "weapons/empp_45b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_45bm1",
    "name": "Эмпп 45бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 45,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 6194
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "transformsFrom": {
      "fromKey": "empp_41bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 162,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 162,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 81,
          "catalog": "ore"
        }
      ],
      "bondsCost": 89193
    },
    "stats": {
      "damageMin": 952,
      "damageMax": 1032,
      "range": 1620,
      "energyConsumption": 575,
      "rateOfFire": 21.2,
      "durability": 1050,
      "weight": 63
    },
    "iconPath": "weapons/empp_45bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_5",
    "name": "Эмпп 5",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 5,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 238
    },
    "craftFromBlueprints": [],
    "description": "Энергетическое орудие, большой уронДля ближнего бояЭффиктивно против существ/роботовЧасть урона поглощают поля",
    "transformsFrom": {
      "fromKey": "empp_2",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 6,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 6,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3,
          "catalog": "ore"
        }
      ],
      "bondsCost": 2859
    },
    "stats": {
      "damageMin": 257,
      "damageMax": 278,
      "range": 1100,
      "energyConsumption": 263,
      "rateOfFire": 23.5,
      "durability": 700,
      "weight": 40
    },
    "iconPath": "weapons/empp_5.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_60b",
    "name": "Эмпп 60б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 12188
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_45b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 36,
          "catalog": "ore"
        }
      ],
      "bondsCost": 146262
    },
    "stats": {
      "damageMin": 1144,
      "damageMax": 1240,
      "range": 1140,
      "energyConsumption": 782,
      "rateOfFire": 20.34,
      "durability": 700,
      "weight": 115
    },
    "iconPath": "weapons/empp_60b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_60bm1",
    "name": "Эмпп 60бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 12188
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "transformsFrom": {
      "fromKey": "empp_45bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 108,
          "catalog": "ore"
        }
      ],
      "bondsCost": 175512,
      "reglsCost": 9
    },
    "stats": {
      "damageMin": 1244,
      "damageMax": 1347,
      "range": 1620,
      "energyConsumption": 719,
      "rateOfFire": 22.11,
      "durability": 1050,
      "weight": 92
    },
    "iconPath": "weapons/empp_60bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_70b",
    "name": "Эмпп 70б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "buyPrice": {
      "bonds": 64185
    },
    "sellPrice": {
      "bonds": 16046
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_60b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 42,
          "catalog": "ore"
        }
      ],
      "bondsCost": 192555
    },
    "stats": {
      "damageMin": 1336,
      "damageMax": 1447,
      "range": 1140,
      "energyConsumption": 894,
      "rateOfFire": 19.76,
      "durability": 700,
      "weight": 126
    },
    "iconPath": "weapons/empp_70b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_70bm1",
    "name": "Эмпп 70бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "buyPrice": {
      "bonds": 68472,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 17118
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "transformsFrom": {
      "fromKey": "empp_60bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 126,
          "catalog": "ore"
        }
      ],
      "bondsCost": 246498,
      "reglsCost": 24
    },
    "stats": {
      "damageMin": 1452,
      "damageMax": 1573,
      "range": 1620,
      "energyConsumption": 822,
      "rateOfFire": 21.48,
      "durability": 1050,
      "weight": 100
    },
    "iconPath": "weapons/empp_70bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_7b",
    "name": "Эмпп 7б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 7,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 453
    },
    "craftFromBlueprints": [],
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_5",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 8,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 8,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 4,
          "catalog": "ore"
        }
      ],
      "bondsCost": 5439
    },
    "stats": {
      "damageMin": 285,
      "damageMax": 309,
      "range": 1300,
      "energyConsumption": 280,
      "rateOfFire": 23.38,
      "durability": 700,
      "weight": 42
    },
    "iconPath": "weapons/empp_7b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_80b",
    "name": "Эмпп 80б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 18277
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "stats": {
      "damageMin": 1539,
      "damageMax": 1668,
      "range": 1140,
      "energyConsumption": 1012,
      "rateOfFire": 19.19,
      "durability": 700,
      "weight": 138
    },
    "iconPath": "weapons/empp_80b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_80bm1",
    "name": "Эмпп 80бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 20743
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "transformsFrom": {
      "fromKey": "empp_70bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 144,
          "catalog": "ore"
        }
      ],
      "bondsCost": 298710,
      "reglsCost": 72
    },
    "stats": {
      "damageMin": 1673,
      "damageMax": 1813,
      "range": 1620,
      "energyConsumption": 931,
      "rateOfFire": 20.86,
      "durability": 1050,
      "weight": 110
    },
    "iconPath": "weapons/empp_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_90b",
    "name": "Эмпп 90б",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 22847
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях",
    "transformsFrom": {
      "fromKey": "empp_80b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 57,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 29,
          "catalog": "loot"
        }
      ],
      "bondsCost": 263199
    },
    "stats": {
      "damageMin": 1755,
      "damageMax": 1901,
      "range": 1140,
      "energyConsumption": 1138,
      "rateOfFire": 18.62,
      "durability": 700,
      "weight": 179
    },
    "iconPath": "weapons/empp_90b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_90bm1",
    "name": "Эмпп 90бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 25929
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "transformsFrom": {
      "fromKey": "empp_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 621,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 621,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 306,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 81,
          "catalog": "loot"
        }
      ],
      "bondsCost": 645210,
      "reglsCost": 36
    },
    "stats": {
      "damageMin": 1908,
      "damageMax": 2067,
      "range": 1620,
      "energyConsumption": 1047,
      "rateOfFire": 20.24,
      "durability": 1050,
      "weight": 142
    },
    "iconPath": "weapons/empp_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_90bm2",
    "name": "Эмпп 90бм2",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "buyPrice": {
      "bonds": 2000000,
      "regls": 70
    },
    "sellPrice": {
      "bonds": 500000
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "stats": {
      "damageMin": 3051,
      "damageMax": 3240,
      "range": 1620,
      "energyConsumption": 2375,
      "rateOfFire": 11.15,
      "durability": 1050,
      "weight": 142
    },
    "iconPath": "weapons/empp_90bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_95bm1",
    "name": "Эмпп 95бм1",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 29170
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "transformsFrom": {
      "fromKey": "empp_90b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1080,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1440,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 54,
          "catalog": "loot"
        }
      ],
      "bondsCost": 4301424,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 2543,
      "damageMax": 2755,
      "range": 1620,
      "energyConsumption": 1361,
      "rateOfFire": 18.72,
      "durability": 1050,
      "weight": 163
    },
    "iconPath": "weapons/empp_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "empp_95bm2",
    "name": "Эмпп 95бм2",
    "model": "Эмпп",
    "category": "empp",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 562500
    },
    "description": "Оружие ближнего боя средней скорострельности, без мертвой зоны, большой урон на малых и средних дистанциях, усиленное",
    "transformsFrom": {
      "fromKey": "empp_90bm2",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2070,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 54,
          "catalog": "loot"
        }
      ],
      "bondsCost": 4301424,
      "reglsCost": 60
    },
    "stats": {
      "damageMin": 4067,
      "damageMax": 4318,
      "range": 1620,
      "energyConsumption": 3087,
      "rateOfFire": 10.32,
      "durability": 1050,
      "weight": 163
    },
    "iconPath": "weapons/empp_95bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3355"
  },
  {
    "key": "fazer_100bm1",
    "name": "Фазер 100бм1",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 28953
    },
    "transformsFrom": {
      "fromKey": "fazer_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1296,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1080,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 90,
          "catalog": "loot"
        }
      ],
      "bondsCost": 4553970,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 2136,
      "damageMax": 2223,
      "range": 2200,
      "energyConsumption": 766,
      "rateOfFire": 26.09,
      "ammo": 1200,
      "durability": 1500,
      "weight": 158
    },
    "iconPath": "weapons/fazer_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "fazer_40b",
    "name": "Фазер 40б",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "buyPrice": {
      "bonds": 25326
    },
    "sellPrice": {
      "bonds": 6331
    },
    "description": "Дальнобойное оружие большой скорострельности, урон средний, мертвой зоны нет",
    "stats": {
      "damageMin": 548,
      "damageMax": 570,
      "range": 1300,
      "energyConsumption": 281,
      "rateOfFire": 31.45,
      "ammo": 1000,
      "durability": 1000,
      "weight": 71
    },
    "iconPath": "weapons/fazer_40b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "fazer_40bm1",
    "name": "Фазер 40бм1",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "buyPrice": {
      "bonds": 27494,
      "regls": 42
    },
    "sellPrice": {
      "bonds": 6873
    },
    "description": "Дальнобойное оружие большой скорострельности, урон средний, мертвой зоны нет, усиленное",
    "stats": {
      "damageMin": 619,
      "damageMax": 644,
      "range": 1755,
      "energyConsumption": 258,
      "rateOfFire": 34.19,
      "ammo": 1200,
      "durability": 1500,
      "weight": 60
    },
    "iconPath": "weapons/fazer_40bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "fazer_50b",
    "name": "Фазер 50б",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 8975
    },
    "description": "Дальнобойное оружие большой скорострельности, урон средний, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "fazer_40b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 30,
          "catalog": "ore"
        }
      ],
      "bondsCost": 107706
    },
    "stats": {
      "damageMin": 666,
      "damageMax": 694,
      "range": 1300,
      "energyConsumption": 330,
      "rateOfFire": 30.61,
      "ammo": 1000,
      "durability": 1000,
      "weight": 79
    },
    "iconPath": "weapons/fazer_50b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "fazer_50bm1",
    "name": "Фазер 50бм1",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 8654
    },
    "description": "Дальнобойное оружие большой скорострельности, урон средний, мертвой зоны нет, усиленное",
    "transformsFrom": {
      "fromKey": "fazer_40bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 90,
          "catalog": "ore"
        }
      ],
      "bondsCost": 124626,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 753,
      "damageMax": 784,
      "range": 1755,
      "energyConsumption": 303,
      "rateOfFire": 33.28,
      "ammo": 1200,
      "durability": 1500,
      "weight": 67
    },
    "iconPath": "weapons/fazer_50bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "fazer_60b",
    "name": "Фазер 60б",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 11599
    },
    "description": "Дальнобойное оружие большой скорострельности, урон средний, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "fazer_50b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 36,
          "catalog": "ore"
        }
      ],
      "bondsCost": 139191
    },
    "stats": {
      "damageMin": 792,
      "damageMax": 824,
      "range": 1300,
      "energyConsumption": 381,
      "rateOfFire": 29.76,
      "ammo": 1000,
      "durability": 1000,
      "weight": 88
    },
    "iconPath": "weapons/fazer_60b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "fazer_60bm1",
    "name": "Фазер 60бм1",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 12420
    },
    "description": "Дальнобойное оружие большой скорострельности, урон средний, мертвой зоны нет, усиленное",
    "transformsFrom": {
      "fromKey": "fazer_50bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 108,
          "catalog": "ore"
        }
      ],
      "bondsCost": 178848,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 895,
      "damageMax": 932,
      "range": 1755,
      "energyConsumption": 351,
      "rateOfFire": 32.36,
      "ammo": 1200,
      "durability": 1500,
      "weight": 74
    },
    "iconPath": "weapons/fazer_60bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "fazer_70b",
    "name": "Фазер 70б",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "buyPrice": {
      "bonds": 59663
    },
    "sellPrice": {
      "bonds": 14915
    },
    "description": "Дальнобойное оружие большой скорострельности, урон средний, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "fazer_60b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 42,
          "catalog": "ore"
        }
      ],
      "bondsCost": 178989
    },
    "stats": {
      "damageMin": 925,
      "damageMax": 963,
      "range": 1540,
      "energyConsumption": 436,
      "rateOfFire": 28.93,
      "ammo": 1000,
      "durability": 1000,
      "weight": 98
    },
    "iconPath": "weapons/fazer_70b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "fazer_70bm1",
    "name": "Фазер 70бм1",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "buyPrice": {
      "bonds": 54574,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 13643
    },
    "description": "Дальнобойное оружие большой скорострельности, урон средний, мертвой зоны нет, усиленное",
    "transformsFrom": {
      "fromKey": "fazer_70b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 126,
          "catalog": "ore"
        }
      ],
      "bondsCost": 196464,
      "reglsCost": 24
    },
    "stats": {
      "damageMin": 1045,
      "damageMax": 1088,
      "range": 2200,
      "energyConsumption": 401,
      "rateOfFire": 31.45,
      "ammo": 1200,
      "durability": 1500,
      "weight": 83
    },
    "iconPath": "weapons/fazer_70bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "fazer_80b",
    "name": "Фазер 80б",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 18295
    },
    "description": "Дальнобойное оружие большой скорострельности, урон средний, мертвой зоны нет",
    "stats": {
      "damageMin": 1066,
      "damageMax": 1109,
      "range": 1540,
      "energyConsumption": 494,
      "rateOfFire": 28.09,
      "ammo": 1000,
      "durability": 1000,
      "weight": 110
    },
    "iconPath": "weapons/fazer_80b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "fazer_80bm1",
    "name": "Фазер 80бм1",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 18301
    },
    "description": "Дальнобойное оружие большой скорострельности, урон средний, мертвой зоны нет, усиленное",
    "transformsFrom": {
      "fromKey": "fazer_70bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 144,
          "catalog": "ore"
        }
      ],
      "bondsCost": 263541,
      "reglsCost": 72
    },
    "stats": {
      "damageMin": 1205,
      "damageMax": 1254,
      "range": 2200,
      "energyConsumption": 454,
      "rateOfFire": 30.53,
      "ammo": 1200,
      "durability": 1500,
      "weight": 93
    },
    "iconPath": "weapons/fazer_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "fazer_90b",
    "name": "Фазер 90б",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 22869
    },
    "description": "Дальнобойное оружие большой скорострельности, урон средний, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "fazer_80b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 57,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 17,
          "catalog": "loot"
        }
      ],
      "bondsCost": 263458
    },
    "stats": {
      "damageMin": 1215,
      "damageMax": 1265,
      "range": 1540,
      "energyConsumption": 555,
      "rateOfFire": 27.25,
      "ammo": 1000,
      "durability": 1000,
      "weight": 142
    },
    "iconPath": "weapons/fazer_90b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "fazer_90bm1",
    "name": "Фазер 90бм1",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 22876
    },
    "description": "Дальнобойное оружие большой скорострельности, урон средний, мертвой зоны нет, усиленное",
    "transformsFrom": {
      "fromKey": "fazer_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 345,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 345,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 171,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 63,
          "catalog": "loot"
        }
      ],
      "bondsCost": 316248,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 1373,
      "damageMax": 1430,
      "range": 2200,
      "energyConsumption": 511,
      "rateOfFire": 29.62,
      "ammo": 1200,
      "durability": 1500,
      "weight": 120
    },
    "iconPath": "weapons/fazer_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "fazer_95bm1",
    "name": "Фазер 95бм1",
    "model": "Фазер",
    "category": "faser",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Фазер, Эмпп",
    "sellPrice": {
      "bonds": 25736
    },
    "description": "Дальнобойное оружие большой скорострельности, урон средний, мертвой зоны нет, усиленное",
    "transformsFrom": {
      "fromKey": "fazer_90b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1080,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 75,
          "catalog": "loot"
        }
      ],
      "bondsCost": 3794976,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 1831,
      "damageMax": 1905,
      "range": 2200,
      "energyConsumption": 664,
      "rateOfFire": 27.4,
      "ammo": 1200,
      "durability": 1500,
      "weight": 138
    },
    "iconPath": "weapons/fazer_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3368"
  },
  {
    "key": "gaubitsa_100bm1",
    "name": "Гаубица 100бм1",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 33794
    },
    "transformsFrom": {
      "fromKey": "gaubitsa_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 531,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 5334,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1080,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 99,
          "catalog": "loot"
        },
        {
          "key": "gafniy",
          "count": 45,
          "catalog": "ore"
        },
        {
          "key": "kogot_medvedya",
          "count": 801,
          "catalog": "loot"
        }
      ],
      "bondsCost": 3234951,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 3697,
      "damageMax": 4519,
      "range": 3900,
      "minRange": 2600,
      "energyConsumption": 17500,
      "rateOfFire": 4,
      "ammo": 50,
      "durability": 1275,
      "weight": 971
    },
    "iconPath": "weapons/gaubitsa_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_40b",
    "name": "Гаубица 40б",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "buyPrice": {
      "bonds": 35000
    },
    "sellPrice": {
      "bonds": 8750
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади",
    "stats": {
      "damageMin": 913,
      "damageMax": 1116,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 6418,
      "rateOfFire": 4.82,
      "ammo": 50,
      "durability": 850,
      "weight": 250
    },
    "iconPath": "weapons/gaubitsa_40b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_40bm1",
    "name": "Гаубица 40бм1",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "buyPrice": {
      "bonds": 35000,
      "regls": 42
    },
    "sellPrice": {
      "bonds": 8750
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади, усиленное",
    "stats": {
      "damageMin": 1072,
      "damageMax": 1310,
      "range": 3900,
      "minRange": 2600,
      "energyConsumption": 5904,
      "rateOfFire": 5.24,
      "ammo": 50,
      "durability": 1275,
      "weight": 200
    },
    "iconPath": "weapons/gaubitsa_40bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_50b",
    "name": "Гаубица 50б",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 10937
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади",
    "transformsFrom": {
      "fromKey": "gaubitsa_40b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "gafniy",
          "count": 6,
          "catalog": "ore"
        },
        {
          "key": "kogot_medvedya",
          "count": 90,
          "catalog": "loot"
        }
      ],
      "bondsCost": 120000
    },
    "stats": {
      "damageMin": 1111,
      "damageMax": 1358,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 7534,
      "rateOfFire": 4.69,
      "ammo": 50,
      "durability": 850,
      "weight": 324
    },
    "iconPath": "weapons/gaubitsa_50b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_50bm1",
    "name": "Гаубица 50бм1",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 10937
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади, усиленное",
    "transformsFrom": {
      "fromKey": "gaubitsa_40bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 36,
          "catalog": "loot"
        },
        {
          "key": "gafniy",
          "count": 18,
          "catalog": "ore"
        },
        {
          "key": "kogot_medvedya",
          "count": 270,
          "catalog": "loot"
        }
      ],
      "bondsCost": 360000,
      "reglsCost": 45
    },
    "stats": {
      "damageMin": 1305,
      "damageMax": 1595,
      "range": 3900,
      "minRange": 2600,
      "energyConsumption": 6931,
      "rateOfFire": 5.1,
      "ammo": 50,
      "durability": 1275,
      "weight": 259
    },
    "iconPath": "weapons/gaubitsa_50bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_60b",
    "name": "Гаубица 60б",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 13671
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади",
    "transformsFrom": {
      "fromKey": "gaubitsa_50b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 14,
          "catalog": "loot"
        },
        {
          "key": "gafniy",
          "count": 7,
          "catalog": "ore"
        },
        {
          "key": "kogot_medvedya",
          "count": 108,
          "catalog": "loot"
        }
      ],
      "bondsCost": 144000
    },
    "stats": {
      "damageMin": 1320,
      "damageMax": 1614,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 8713,
      "rateOfFire": 4.56,
      "ammo": 50,
      "durability": 850,
      "weight": 421
    },
    "iconPath": "weapons/gaubitsa_60b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_60bm1",
    "name": "Гаубица 60бм1",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 13671
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади, усиленное",
    "transformsFrom": {
      "fromKey": "gaubitsa_50bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 42,
          "catalog": "loot"
        },
        {
          "key": "gafniy",
          "count": 21,
          "catalog": "ore"
        },
        {
          "key": "kogot_medvedya",
          "count": 324,
          "catalog": "loot"
        }
      ],
      "bondsCost": 432000,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 1550,
      "damageMax": 1895,
      "range": 3900,
      "minRange": 2600,
      "energyConsumption": 8016,
      "rateOfFire": 4.96,
      "ammo": 50,
      "durability": 1275,
      "weight": 336
    },
    "iconPath": "weapons/gaubitsa_60bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_70b",
    "name": "Гаубица 70б",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "buyPrice": {
      "bonds": 68358
    },
    "sellPrice": {
      "bonds": 17089
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади",
    "transformsFrom": {
      "fromKey": "gaubitsa_60b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 86,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 86,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 86,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 16,
          "catalog": "loot"
        },
        {
          "key": "gafniy",
          "count": 8,
          "catalog": "ore"
        },
        {
          "key": "kogot_medvedya",
          "count": 129,
          "catalog": "loot"
        }
      ],
      "bondsCost": 172800
    },
    "stats": {
      "damageMin": 1542,
      "damageMax": 1884,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 9960,
      "rateOfFire": 4.43,
      "ammo": 50,
      "durability": 850,
      "weight": 547
    },
    "iconPath": "weapons/gaubitsa_70b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_70bm1",
    "name": "Гаубица 70бм1",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "buyPrice": {
      "bonds": 68358,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 17089
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади, усиленное",
    "transformsFrom": {
      "fromKey": "gaubitsa_60bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 48,
          "catalog": "loot"
        },
        {
          "key": "gafniy",
          "count": 24,
          "catalog": "ore"
        },
        {
          "key": "kogot_medvedya",
          "count": 387,
          "catalog": "loot"
        }
      ],
      "bondsCost": 518400,
      "reglsCost": 24
    },
    "stats": {
      "damageMin": 1810,
      "damageMax": 2212,
      "range": 3900,
      "minRange": 2600,
      "energyConsumption": 9163,
      "rateOfFire": 4.82,
      "ammo": 50,
      "durability": 1275,
      "weight": 436
    },
    "iconPath": "weapons/gaubitsa_70bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_80b",
    "name": "Гаубица 80б",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 21361
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади",
    "stats": {
      "damageMin": 1776,
      "damageMax": 2171,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 11282,
      "rateOfFire": 4.31,
      "ammo": 50,
      "durability": 850,
      "weight": 711
    },
    "iconPath": "weapons/gaubitsa_80b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_80bm1",
    "name": "Гаубица 80бм1",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 21361
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади, усиленное",
    "transformsFrom": {
      "fromKey": "gaubitsa_70bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 309,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 309,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 309,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 57,
          "catalog": "loot"
        },
        {
          "key": "gafniy",
          "count": 27,
          "catalog": "ore"
        },
        {
          "key": "kogot_medvedya",
          "count": 465,
          "catalog": "loot"
        }
      ],
      "bondsCost": 622080,
      "reglsCost": 72
    },
    "stats": {
      "damageMin": 2085,
      "damageMax": 2549,
      "range": 3900,
      "minRange": 2600,
      "energyConsumption": 10380,
      "rateOfFire": 4.68,
      "ammo": 50,
      "durability": 1275,
      "weight": 566
    },
    "iconPath": "weapons/gaubitsa_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_90b",
    "name": "Гаубица 90б",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 26702
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади",
    "transformsFrom": {
      "fromKey": "gaubitsa_80b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 123,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 123,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 123,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 23,
          "catalog": "loot"
        },
        {
          "key": "gafniy",
          "count": 11,
          "catalog": "ore"
        },
        {
          "key": "kogot_medvedya",
          "count": 186,
          "catalog": "loot"
        }
      ],
      "bondsCost": 248832
    },
    "stats": {
      "damageMin": 2025,
      "damageMax": 2476,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 12686,
      "rateOfFire": 4.18,
      "ammo": 50,
      "durability": 850,
      "weight": 924
    },
    "iconPath": "weapons/gaubitsa_90b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_90bm1",
    "name": "Гаубица 90бм1",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 26702
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади, усиленное",
    "transformsFrom": {
      "fromKey": "gaubitsa_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 369,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 369,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 369,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 69,
          "catalog": "loot"
        },
        {
          "key": "gafniy",
          "count": 33,
          "catalog": "ore"
        },
        {
          "key": "kogot_medvedya",
          "count": 558,
          "catalog": "loot"
        }
      ],
      "bondsCost": 746496,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 2378,
      "damageMax": 2906,
      "range": 3900,
      "minRange": 2600,
      "energyConsumption": 11671,
      "rateOfFire": 4.54,
      "ammo": 50,
      "durability": 1275,
      "weight": 735
    },
    "iconPath": "weapons/gaubitsa_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_95bm1",
    "name": "Гаубица 95бм1",
    "model": "Гаубица",
    "category": "howitzer",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 30039
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади, усиленное",
    "transformsFrom": {
      "fromKey": "gaubitsa_90b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 444,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4446,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 81,
          "catalog": "loot"
        },
        {
          "key": "gafniy",
          "count": 39,
          "catalog": "ore"
        },
        {
          "key": "kogot_medvedya",
          "count": 669,
          "catalog": "loot"
        }
      ],
      "bondsCost": 2695794,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 3169,
      "damageMax": 3873,
      "range": 3900,
      "minRange": 2600,
      "energyConsumption": 15166,
      "rateOfFire": 4.2,
      "ammo": 50,
      "durability": 1275,
      "weight": 845
    },
    "iconPath": "weapons/gaubitsa_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3375"
  },
  {
    "key": "gaubitsa_enrg_100bm1",
    "name": "Гаубица Энрг 100бм1",
    "model": "Гаубица Энрг",
    "category": "howitzer-eng",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "sellPrice": {
      "bonds": 316406
    },
    "transformsFrom": {
      "fromKey": "gaubitsa_enrg_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "zaslon",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "verkhniy_rider",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3888,
          "catalog": "ore"
        }
      ],
      "bondsCost": 5184000,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 3554,
      "damageMax": 4172,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 19444,
      "rateOfFire": 3.6,
      "ammo": 50,
      "durability": 1000,
      "weight": 1058
    },
    "iconPath": "weapons/gaubitsa_enrg_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3379"
  },
  {
    "key": "gaubitsa_enrg_40",
    "name": "Гаубица Энрг 40",
    "model": "Гаубица Энрг",
    "category": "howitzer-eng",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "buyPrice": {
      "bonds": 150000
    },
    "sellPrice": {
      "bonds": 37500
    },
    "description": "Только данная Гаубица энрг 40 устанавливается на любой тип робота.Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади",
    "stats": {
      "damageMin": 1031,
      "damageMax": 1210,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 6560,
      "rateOfFire": 4.72,
      "ammo": 50,
      "durability": 1000,
      "weight": 214
    },
    "iconPath": "weapons/gaubitsa_enrg_40.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3379"
  },
  {
    "key": "gaubitsa_enrg_50b",
    "name": "Гаубица Энрг 50б",
    "model": "Гаубица Энрг",
    "category": "howitzer-eng",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "sellPrice": {
      "bonds": 75000
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади",
    "transformsFrom": {
      "fromKey": "gaubitsa_enrg_40",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 38,
          "catalog": "loot"
        },
        {
          "key": "zhalo_skorpiona",
          "count": 30,
          "catalog": "loot"
        },
        {
          "key": "kleshnya_skorpiona",
          "count": 30,
          "catalog": "loot"
        },
        {
          "key": "lapa_bogomola",
          "count": 15,
          "catalog": "loot"
        },
        {
          "key": "usy_bogomola",
          "count": 15,
          "catalog": "loot"
        }
      ],
      "bondsCost": 10404
    },
    "stats": {
      "damageMin": 1254,
      "damageMax": 1472,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 7701,
      "rateOfFire": 4.59,
      "ammo": 50,
      "durability": 1000,
      "weight": 279
    },
    "iconPath": "weapons/gaubitsa_enrg_50b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3379"
  },
  {
    "key": "gaubitsa_enrg_60b",
    "name": "Гаубица Энрг 60б",
    "model": "Гаубица Энрг",
    "category": "howitzer-eng",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "sellPrice": {
      "bonds": 128000
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади",
    "transformsFrom": {
      "fromKey": "gaubitsa_enrg_50b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "usy_bogomola",
          "count": 39,
          "catalog": "loot"
        },
        {
          "key": "lapa_bogomola",
          "count": 39,
          "catalog": "loot"
        },
        {
          "key": "parapodii_chervya",
          "count": 19,
          "catalog": "loot"
        },
        {
          "key": "segment_chervya",
          "count": 19,
          "catalog": "loot"
        }
      ],
      "bondsCost": 15903
    },
    "stats": {
      "damageMin": 1490,
      "damageMax": 1749,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 8906,
      "rateOfFire": 4.46,
      "ammo": 50,
      "durability": 1000,
      "weight": 363
    },
    "iconPath": "weapons/gaubitsa_enrg_60b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3379"
  },
  {
    "key": "gaubitsa_enrg_70bm1",
    "name": "Гаубица Энрг 70бм1",
    "model": "Гаубица Энрг",
    "category": "howitzer-eng",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "buyPrice": {
      "bonds": 640000,
      "regls": 70
    },
    "sellPrice": {
      "bonds": 160000
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади, усиленное",
    "transformsFrom": {
      "fromKey": "gaubitsa_enrg_60b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 54,
          "catalog": "ore"
        },
        {
          "key": "klyki_medvedya",
          "count": 90,
          "catalog": "loot"
        }
      ],
      "bondsCost": 2304000,
      "reglsCost": 6
    },
    "stats": {
      "damageMin": 1740,
      "damageMax": 2043,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 10182,
      "rateOfFire": 4.34,
      "ammo": 50,
      "durability": 1000,
      "weight": 473
    },
    "iconPath": "weapons/gaubitsa_enrg_70bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3379"
  },
  {
    "key": "gaubitsa_enrg_80bm1",
    "name": "Гаубица Энрг 80бм1",
    "model": "Гаубица Энрг",
    "category": "howitzer-eng",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "buyPrice": {
      "bonds": 800000,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 200000
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади, усиленное",
    "transformsFrom": {
      "fromKey": "gaubitsa_enrg_70bm1",
      "ingredients": [
        {
          "key": "kristall_krasnyy",
          "count": 1800,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 108,
          "catalog": "ore"
        },
        {
          "key": "krotoskop",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1800,
          "catalog": "ore"
        },
        {
          "key": "kristall_siniy",
          "count": 1800,
          "catalog": "ore"
        }
      ],
      "bondsCost": 2880000,
      "reglsCost": 45
    },
    "stats": {
      "damageMin": 2005,
      "damageMax": 2353,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 11533,
      "rateOfFire": 4.21,
      "ammo": 50,
      "durability": 1000,
      "weight": 615
    },
    "iconPath": "weapons/gaubitsa_enrg_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3379"
  },
  {
    "key": "gaubitsa_enrg_90bm1",
    "name": "Гаубица Энрг 90бм1",
    "model": "Гаубица Энрг",
    "category": "howitzer-eng",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "buyPrice": {
      "bonds": 1000000,
      "regls": 350
    },
    "sellPrice": {
      "bonds": 250000
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади, усиленное",
    "transformsFrom": {
      "fromKey": "gaubitsa_enrg_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 2700,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "zaslon",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "verkhniy_rider",
          "count": 18,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 18,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2700,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 2700,
          "catalog": "ore"
        }
      ],
      "bondsCost": 3600000,
      "reglsCost": 60
    },
    "stats": {
      "damageMin": 2286,
      "damageMax": 2683,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 12968,
      "rateOfFire": 4.09,
      "ammo": 50,
      "durability": 1000,
      "weight": 800
    },
    "iconPath": "weapons/gaubitsa_enrg_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3379"
  },
  {
    "key": "gaubitsa_enrg_95bm1",
    "name": "Гаубица Энрг 95бм1",
    "model": "Гаубица Энрг",
    "category": "howitzer-eng",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "sellPrice": {
      "bonds": 281250
    },
    "description": "Дальнобойное оружие очень низкой скорострельности, большая мертвая зона, стреляет навесом, наносит урон по площади, усиленное",
    "transformsFrom": {
      "fromKey": "gaubitsa_enrg_90bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "zaslon",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "verkhniy_rider",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3240,
          "catalog": "ore"
        }
      ],
      "bondsCost": 4320000,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 3046,
      "damageMax": 3576,
      "range": 3600,
      "minRange": 2600,
      "energyConsumption": 16851,
      "rateOfFire": 3.78,
      "ammo": 50,
      "durability": 1000,
      "weight": 920
    },
    "iconPath": "weapons/gaubitsa_enrg_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3379"
  },
  {
    "key": "granatomet_100bm1",
    "name": "Гранатомет 100бм1",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 28001
    },
    "transformsFrom": {
      "fromKey": "granatomet_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1728,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 531,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1728,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 99,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 45,
          "catalog": "ore"
        }
      ],
      "bondsCost": 3234951,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 2112,
      "damageMax": 2335,
      "range": 2900,
      "energyConsumption": 1586,
      "rateOfFire": 25.22,
      "durability": 1425,
      "weight": 971
    },
    "iconPath": "weapons/granatomet_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_40b",
    "name": "Гранатомет 40б",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "buyPrice": {
      "bonds": 29000
    },
    "sellPrice": {
      "bonds": 7250
    },
    "description": "Дальнобойное оружие с мертвой зоной вблизи и низкой скорострельностью",
    "stats": {
      "damageMin": 522,
      "damageMax": 576,
      "range": 2800,
      "energyConsumption": 581,
      "rateOfFire": 30.4,
      "durability": 950,
      "weight": 250
    },
    "iconPath": "weapons/granatomet_40b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_40bm1",
    "name": "Гранатомет 40бм1",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "buyPrice": {
      "bonds": 29000,
      "regls": 42
    },
    "sellPrice": {
      "bonds": 7250
    },
    "description": "Дальнобойное оружие с мертвой зоной вблизи и низкой скорострельностью, усиленное",
    "stats": {
      "damageMin": 612,
      "damageMax": 677,
      "range": 2900,
      "energyConsumption": 535,
      "rateOfFire": 33.04,
      "durability": 1425,
      "weight": 200
    },
    "iconPath": "weapons/granatomet_40bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_50b",
    "name": "Гранатомет 50б",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 9062
    },
    "description": "Дальнобойное оружие с мертвой зоной вблизи и низкой скорострельностью",
    "transformsFrom": {
      "fromKey": "granatomet_40b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 12,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 6,
          "catalog": "ore"
        }
      ],
      "bondsCost": 120000
    },
    "stats": {
      "damageMin": 635,
      "damageMax": 702,
      "range": 2800,
      "energyConsumption": 682,
      "rateOfFire": 29.59,
      "durability": 950,
      "weight": 324
    },
    "iconPath": "weapons/granatomet_50b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_50bm1",
    "name": "Гранатомет 50бм1",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 9062
    },
    "description": "Дальнобойное оружие с мертвой зоной вблизи и низкой скорострельностью, усиленное",
    "transformsFrom": {
      "fromKey": "granatomet_40bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 36,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 18,
          "catalog": "ore"
        }
      ],
      "bondsCost": 360000,
      "reglsCost": 45
    },
    "stats": {
      "damageMin": 745,
      "damageMax": 824,
      "range": 2900,
      "energyConsumption": 628,
      "rateOfFire": 32.15,
      "durability": 1425,
      "weight": 259
    },
    "iconPath": "weapons/granatomet_50bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_60b",
    "name": "Гранатомет 60б",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 11328
    },
    "description": "Дальнобойное оружие с мертвой зоной вблизи и низкой скорострельностью",
    "transformsFrom": {
      "fromKey": "granatomet_50b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 14,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 7,
          "catalog": "ore"
        }
      ],
      "bondsCost": 144000
    },
    "stats": {
      "damageMin": 754,
      "damageMax": 834,
      "range": 2800,
      "energyConsumption": 789,
      "rateOfFire": 28.78,
      "durability": 950,
      "weight": 421
    },
    "iconPath": "weapons/granatomet_60b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_60bm1",
    "name": "Гранатомет 60бм1",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 11328
    },
    "description": "Дальнобойное оружие с мертвой зоной вблизи и низкой скорострельностью, усиленное",
    "transformsFrom": {
      "fromKey": "granatomet_50bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 42,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 21,
          "catalog": "ore"
        }
      ],
      "bondsCost": 432000,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 885,
      "damageMax": 979,
      "range": 2900,
      "energyConsumption": 726,
      "rateOfFire": 31.28,
      "durability": 1425,
      "weight": 336
    },
    "iconPath": "weapons/granatomet_60bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_70b",
    "name": "Гранатомет 70б",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "buyPrice": {
      "bonds": 56640
    },
    "sellPrice": {
      "bonds": 14160
    },
    "description": "Дальнобойное оружие с мертвой зоной вблизи и низкой скорострельностью",
    "transformsFrom": {
      "fromKey": "granatomet_60b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 86,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 86,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 86,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 16,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 8,
          "catalog": "ore"
        }
      ],
      "bondsCost": 172800
    },
    "stats": {
      "damageMin": 881,
      "damageMax": 973,
      "range": 2800,
      "energyConsumption": 902,
      "rateOfFire": 27.96,
      "durability": 950,
      "weight": 547
    },
    "iconPath": "weapons/granatomet_70b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_70bm1",
    "name": "Гранатомет 70бм1",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "buyPrice": {
      "bonds": 56640,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 14160
    },
    "description": "Дальнобойное оружие с мертвой зоной вблизи и низкой скорострельностью, усиленное",
    "transformsFrom": {
      "fromKey": "granatomet_60bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 48,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 24,
          "catalog": "ore"
        }
      ],
      "bondsCost": 518400,
      "reglsCost": 24
    },
    "stats": {
      "damageMin": 1034,
      "damageMax": 1143,
      "range": 2900,
      "energyConsumption": 830,
      "rateOfFire": 30.4,
      "durability": 1425,
      "weight": 436
    },
    "iconPath": "weapons/granatomet_70bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_80b",
    "name": "Гранатомет 80б",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 17700
    },
    "description": "Дальнобойное оружие с мертвой зоной вблизи и низкой скорострельностью",
    "stats": {
      "damageMin": 1015,
      "damageMax": 1122,
      "range": 2800,
      "energyConsumption": 1022,
      "rateOfFire": 27.15,
      "durability": 950,
      "weight": 711
    },
    "iconPath": "weapons/granatomet_80b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_80bm1",
    "name": "Гранатомет 80бм1",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 17700
    },
    "description": "Дальнобойное оружие с мертвой зоной вблизи и низкой скорострельностью, усиленное",
    "transformsFrom": {
      "fromKey": "granatomet_70bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 309,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 309,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 309,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 57,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 27,
          "catalog": "ore"
        }
      ],
      "bondsCost": 622080,
      "reglsCost": 72
    },
    "stats": {
      "damageMin": 1191,
      "damageMax": 1317,
      "range": 2900,
      "energyConsumption": 940,
      "rateOfFire": 29.51,
      "durability": 1425,
      "weight": 566
    },
    "iconPath": "weapons/granatomet_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_90b",
    "name": "Гранатомет 90б",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 22125
    },
    "description": "Дальнобойное оружие с мертвой зоной вблизи и низкой скорострельностью",
    "transformsFrom": {
      "fromKey": "granatomet_80b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 123,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 123,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 123,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 23,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 11,
          "catalog": "ore"
        }
      ],
      "bondsCost": 248832
    },
    "stats": {
      "damageMin": 1157,
      "damageMax": 1279,
      "range": 2800,
      "energyConsumption": 1149,
      "rateOfFire": 26.34,
      "durability": 950,
      "weight": 924
    },
    "iconPath": "weapons/granatomet_90b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_90bm1",
    "name": "Гранатомет 90бм1",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 22125
    },
    "description": "Дальнобойное оружие с мертвой зоной вблизи и низкой скорострельностью, усиленное",
    "transformsFrom": {
      "fromKey": "granatomet_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 369,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 369,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 369,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 69,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 33,
          "catalog": "ore"
        }
      ],
      "bondsCost": 746496,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 1358,
      "damageMax": 1501,
      "range": 2900,
      "energyConsumption": 1057,
      "rateOfFire": 28.63,
      "durability": 1425,
      "weight": 735
    },
    "iconPath": "weapons/granatomet_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_95bm1",
    "name": "Гранатомет 95бм1",
    "model": "Гранатомет",
    "category": "launcher",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Гаубица, Гранатомет",
    "sellPrice": {
      "bonds": 24890
    },
    "description": "Дальнобойное оружие с мертвой зоной вблизи и низкой скорострельностью, усиленное",
    "transformsFrom": {
      "fromKey": "granatomet_90b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1440,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 444,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1440,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 81,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 39,
          "catalog": "ore"
        }
      ],
      "bondsCost": 2695794,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 1810,
      "damageMax": 2001,
      "range": 2900,
      "energyConsumption": 1374,
      "rateOfFire": 26.48,
      "durability": 1425,
      "weight": 845
    },
    "iconPath": "weapons/granatomet_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3377"
  },
  {
    "key": "granatomet_enrg",
    "name": "Гранатомет Энрг",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "buyPrice": {
      "bonds": 80
    },
    "sellPrice": {
      "bonds": 20
    },
    "description": "Дальнобойное оружие средней скорострельности без мертвой зоны вблизи",
    "stats": {
      "damageMin": 138,
      "damageMax": 156,
      "range": 800,
      "energyConsumption": 230,
      "rateOfFire": 34.15,
      "durability": 1500,
      "weight": 11
    },
    "iconPath": "weapons/granatomet_enrg.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "granatomet_enrg_10",
    "name": "Гранатомет Энрг 10",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "requiredLevel": 10,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "sellPrice": {
      "bonds": 400
    },
    "description": "Дальнобойное оружие средней скорострельности без мертвой зоны вблизи",
    "transformsFrom": {
      "fromKey": "granatomet_enrg_5",
      "ingredients": [
        {
          "key": "elitra_tuka",
          "count": 1,
          "catalog": "loot"
        },
        {
          "key": "dvoynaya_elitra_tuka",
          "count": 1,
          "catalog": "loot"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 1,
          "catalog": "loot"
        }
      ],
      "bondsCost": 432
    },
    "stats": {
      "damageMin": 225,
      "damageMax": 253,
      "range": 1000,
      "energyConsumption": 303,
      "rateOfFire": 33.41,
      "durability": 900,
      "weight": 44
    },
    "iconPath": "weapons/granatomet_enrg_10.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "granatomet_enrg_100bm1",
    "name": "Гранатомет Энрг 100бм1",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "sellPrice": {
      "bonds": 316406
    },
    "transformsFrom": {
      "fromKey": "granatomet_enrg_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3888,
          "catalog": "ore"
        }
      ],
      "bondsCost": 5184000,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 1874,
      "damageMax": 2114,
      "range": 2900,
      "energyConsumption": 1694,
      "rateOfFire": 23.6,
      "durability": 1500,
      "weight": 1110
    },
    "iconPath": "weapons/granatomet_enrg_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "granatomet_enrg_15",
    "name": "Гранатомет Энрг 15",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "requiredLevel": 15,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "buyPrice": {
      "bonds": 5000
    },
    "sellPrice": {
      "bonds": 1250
    },
    "description": "Дальнобойное оружие средней скорострельности без мертвой зоны вблизи",
    "transformsFrom": {
      "fromKey": "granatomet_enrg_10",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 6,
          "catalog": "loot"
        },
        {
          "key": "shchit_zhuka_glavnogo",
          "count": 5,
          "catalog": "loot"
        },
        {
          "key": "shchit_senokosetsa",
          "count": 5,
          "catalog": "loot"
        },
        {
          "key": "zhalo_zhuka_glavnogo",
          "count": 5,
          "catalog": "loot"
        },
        {
          "key": "dvoynoy_shchit_senokosetsa",
          "count": 5,
          "catalog": "loot"
        }
      ],
      "bondsCost": 972
    },
    "stats": {
      "damageMin": 274,
      "damageMax": 310,
      "range": 1200,
      "energyConsumption": 345,
      "rateOfFire": 32.99,
      "durability": 900,
      "weight": 46
    },
    "iconPath": "weapons/granatomet_enrg_15.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "granatomet_enrg_20",
    "name": "Гранатомет Энрг 20",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "requiredLevel": 20,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "sellPrice": {
      "bonds": 2500
    },
    "description": "Дальнобойное оружие средней скорострельности без мертвой зоны вблизи",
    "transformsFrom": {
      "fromKey": "granatomet_enrg_15",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 10,
          "catalog": "loot"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 21,
          "catalog": "loot"
        }
      ],
      "bondsCost": 2592
    },
    "stats": {
      "damageMin": 326,
      "damageMax": 367,
      "range": 1300,
      "energyConsumption": 388,
      "rateOfFire": 32.57,
      "durability": 1000,
      "weight": 80
    },
    "iconPath": "weapons/granatomet_enrg_20.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "granatomet_enrg_30",
    "name": "Гранатомет Энрг 30",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "requiredLevel": 30,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "sellPrice": {
      "bonds": 7500
    },
    "description": "Дальнобойное оружие средней скорострельности без мертвой зоны вблизи",
    "transformsFrom": {
      "fromKey": "granatomet_enrg_20",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 32,
          "catalog": "loot"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "shchit_senokosetsa",
          "count": 43,
          "catalog": "loot"
        },
        {
          "key": "zhalo_zhuka_glavnogo",
          "count": 43,
          "catalog": "loot"
        }
      ],
      "bondsCost": 5659
    },
    "stats": {
      "damageMin": 432,
      "damageMax": 487,
      "range": 1400,
      "energyConsumption": 477,
      "rateOfFire": 31.75,
      "durability": 1000,
      "weight": 150
    },
    "iconPath": "weapons/granatomet_enrg_30.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "granatomet_enrg_40",
    "name": "Гранатомет Энрг 40",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "buyPrice": {
      "bonds": 120000
    },
    "sellPrice": {
      "bonds": 30000
    },
    "description": "Дальнобойное оружие средней скорострельности без мертвой зоны вблизи",
    "transformsFrom": {
      "fromKey": "granatomet_enrg_30",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3,
          "catalog": "ore"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 86,
          "catalog": "loot"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 64,
          "catalog": "loot"
        },
        {
          "key": "zhalo_skorpiona",
          "count": 43,
          "catalog": "loot"
        },
        {
          "key": "kleshnya_skorpiona",
          "count": 43,
          "catalog": "loot"
        }
      ],
      "bondsCost": 15530
    },
    "stats": {
      "damageMin": 543,
      "damageMax": 613,
      "range": 2900,
      "energyConsumption": 571,
      "rateOfFire": 30.93,
      "durability": 1000,
      "weight": 220
    },
    "iconPath": "weapons/granatomet_enrg_40.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "granatomet_enrg_5",
    "name": "Гранатомет Энрг 5",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "requiredLevel": 5,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "sellPrice": {
      "bonds": 225
    },
    "description": "Дальнобойное оружие средней скорострельности без мертвой зоны вблизи",
    "transformsFrom": {
      "fromKey": "granatomet_enrg",
      "ingredients": [
        {
          "key": "elitra_tuka",
          "count": 4,
          "catalog": "loot"
        },
        {
          "key": "dvoynaya_elitra_tuka",
          "count": 1,
          "catalog": "loot"
        }
      ],
      "bondsCost": 108
    },
    "stats": {
      "damageMin": 176,
      "damageMax": 199,
      "range": 1000,
      "energyConsumption": 262,
      "rateOfFire": 33.82,
      "durability": 900,
      "weight": 38
    },
    "iconPath": "weapons/granatomet_enrg_5.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "granatomet_enrg_50",
    "name": "Гранатомет Энрг 50",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "sellPrice": {
      "bonds": 75000
    },
    "description": "Дальнобойное оружие средней скорострельности без мертвой зоны вблизи",
    "transformsFrom": {
      "fromKey": "granatomet_enrg_40",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 38,
          "catalog": "loot"
        },
        {
          "key": "zhalo_skorpiona",
          "count": 30,
          "catalog": "loot"
        },
        {
          "key": "kleshnya_skorpiona",
          "count": 30,
          "catalog": "loot"
        },
        {
          "key": "lapa_bogomola",
          "count": 15,
          "catalog": "loot"
        },
        {
          "key": "usy_bogomola",
          "count": 15,
          "catalog": "loot"
        }
      ],
      "bondsCost": 10404
    },
    "stats": {
      "damageMin": 661,
      "damageMax": 746,
      "range": 2900,
      "energyConsumption": 671,
      "rateOfFire": 30.09,
      "durability": 1500,
      "weight": 280
    },
    "iconPath": "weapons/granatomet_enrg_50.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "granatomet_enrg_60",
    "name": "Гранатомет Энрг 60",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "sellPrice": {
      "bonds": 128000
    },
    "description": "Дальнобойное оружие средней скорострельности без мертвой зоны вблизи",
    "transformsFrom": {
      "fromKey": "granatomet_enrg_50",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "usy_bogomola",
          "count": 39,
          "catalog": "loot"
        },
        {
          "key": "lapa_bogomola",
          "count": 39,
          "catalog": "loot"
        },
        {
          "key": "parapodii_chervya",
          "count": 19,
          "catalog": "loot"
        },
        {
          "key": "segment_chervya",
          "count": 19,
          "catalog": "loot"
        }
      ],
      "bondsCost": 15903
    },
    "stats": {
      "damageMin": 786,
      "damageMax": 886,
      "range": 2900,
      "energyConsumption": 776,
      "rateOfFire": 29.27,
      "durability": 1500,
      "weight": 380
    },
    "iconPath": "weapons/granatomet_enrg_60.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "granatomet_enrg_70m1",
    "name": "Гранатомет Энрг 70м1",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "buyPrice": {
      "bonds": 640000,
      "regls": 70
    },
    "sellPrice": {
      "bonds": 160000
    },
    "description": "Дальнобойное оружие средней скорострельности без мертвой зоны вблизи, усиленное",
    "transformsFrom": {
      "fromKey": "granatomet_enrg_60",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 54,
          "catalog": "ore"
        },
        {
          "key": "polikozha_krota",
          "count": 18,
          "catalog": "loot"
        },
        {
          "key": "kapyushon_varana",
          "count": 180,
          "catalog": "loot"
        }
      ],
      "bondsCost": 2304000,
      "reglsCost": 6
    },
    "stats": {
      "damageMin": 917,
      "damageMax": 1035,
      "range": 2900,
      "energyConsumption": 887,
      "rateOfFire": 28.45,
      "durability": 1500,
      "weight": 500
    },
    "iconPath": "weapons/granatomet_enrg_70m1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "granatomet_enrg_80bm1",
    "name": "Гранатомет Энрг 80бм1",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "buyPrice": {
      "bonds": 800000,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 200000
    },
    "description": "Дальнобойное оружие средней скорострельности без мертвой зоны вблизи, усиленное",
    "transformsFrom": {
      "fromKey": "granatomet_enrg_70m1",
      "ingredients": [
        {
          "key": "kristall_krasnyy",
          "count": 1800,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 108,
          "catalog": "ore"
        },
        {
          "key": "zatvor_modifitsirovannyy",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "kristall_siniy",
          "count": 1800,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1800,
          "catalog": "ore"
        }
      ],
      "bondsCost": 2880000,
      "reglsCost": 45
    },
    "stats": {
      "damageMin": 1057,
      "damageMax": 1192,
      "range": 2900,
      "energyConsumption": 1005,
      "rateOfFire": 27.62,
      "durability": 1500,
      "weight": 640
    },
    "iconPath": "weapons/granatomet_enrg_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "granatomet_enrg_90bm1",
    "name": "Гранатомет Энрг 90бм1",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "buyPrice": {
      "bonds": 1000000,
      "regls": 350
    },
    "sellPrice": {
      "bonds": 250000
    },
    "description": "Дальнобойное оружие средней скорострельности без мертвой зоны вблизи, усиленное",
    "transformsFrom": {
      "fromKey": "granatomet_enrg_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 2700,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 18,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 18,
          "catalog": "loot"
        },
        {
          "key": "kristall_zelenyy",
          "count": 2700,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2700,
          "catalog": "ore"
        }
      ],
      "bondsCost": 3600000,
      "reglsCost": 60
    },
    "stats": {
      "damageMin": 1205,
      "damageMax": 1359,
      "range": 2900,
      "energyConsumption": 1130,
      "rateOfFire": 26.8,
      "durability": 1500,
      "weight": 840
    },
    "iconPath": "weapons/granatomet_enrg_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "granatomet_enrg_95bm1",
    "name": "Гранатомет Энрг 95бм1",
    "model": "Гранатомет Энрг",
    "category": "launcher-eng",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Гаубица энрг, Гранатомет энрг",
    "sellPrice": {
      "bonds": 281250
    },
    "description": "Дальнобойное оружие средней скорострельности без мертвой зоны вблизи, усиленное",
    "transformsFrom": {
      "fromKey": "granatomet_enrg_90bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3240,
          "catalog": "ore"
        }
      ],
      "bondsCost": 4320000,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 1606,
      "damageMax": 1812,
      "range": 2900,
      "energyConsumption": 1468,
      "rateOfFire": 24.78,
      "durability": 1500,
      "weight": 966
    },
    "iconPath": "weapons/granatomet_enrg_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3381"
  },
  {
    "key": "lazer",
    "name": "Лазер",
    "model": "Лазер",
    "category": "laser",
    "slot": "Орудие",
    "group": "Лазер",
    "buyPrice": {
      "bonds": 95
    },
    "sellPrice": {
      "bonds": 23
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "stats": {
      "damageMin": 656,
      "damageMax": 802,
      "range": 1000,
      "energyConsumption": 295,
      "rateOfFire": 46.73,
      "durability": 1100,
      "weight": 38
    },
    "iconPath": "weapons/lazer.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_10",
    "name": "Лазер 10",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 10,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 750
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_8",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 12,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 12,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 6,
          "catalog": "ore"
        }
      ],
      "bondsCost": 9000
    },
    "stats": {
      "damageMin": 682,
      "damageMax": 833,
      "range": 1200,
      "energyConsumption": 306,
      "rateOfFire": 46.62,
      "durability": 1100,
      "weight": 43
    },
    "iconPath": "weapons/lazer_10.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_100bm1",
    "name": "Лазер 100бм1",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 23830
    },
    "transformsFrom": {
      "fromKey": "lazer_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1728,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1944,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2484,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 63,
          "catalog": "loot"
        }
      ],
      "bondsCost": 3748332,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 12913,
      "damageMax": 15782,
      "range": 1350,
      "energyConsumption": 2300,
      "rateOfFire": 34.78,
      "durability": 1100,
      "weight": 187
    },
    "iconPath": "weapons/lazer_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_11",
    "name": "Лазер 11",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 11,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 902
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_10",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 13,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 13,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 6,
          "catalog": "ore"
        }
      ],
      "bondsCost": 10830
    },
    "stats": {
      "damageMin": 687,
      "damageMax": 840,
      "range": 1000,
      "energyConsumption": 307,
      "rateOfFire": 46.62,
      "durability": 1100,
      "weight": 43
    },
    "iconPath": "weapons/lazer_11.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_13",
    "name": "Лазер 13",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 13,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 909
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_11",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 15,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 15,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 7,
          "catalog": "ore"
        }
      ],
      "bondsCost": 10914
    },
    "stats": {
      "damageMin": 699,
      "damageMax": 854,
      "range": 1000,
      "energyConsumption": 309,
      "rateOfFire": 46.58,
      "durability": 1100,
      "weight": 45
    },
    "iconPath": "weapons/lazer_13.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_16",
    "name": "Лазер 16",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 16,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 1462
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_13",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 19,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 19,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 9,
          "catalog": "ore"
        }
      ],
      "bondsCost": 17547
    },
    "stats": {
      "damageMin": 716,
      "damageMax": 875,
      "range": 1000,
      "energyConsumption": 312,
      "rateOfFire": 46.55,
      "durability": 1100,
      "weight": 46
    },
    "iconPath": "weapons/lazer_16.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_18",
    "name": "Лазер 18",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 18,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 1868
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_16",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 21,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 21,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 10,
          "catalog": "ore"
        }
      ],
      "bondsCost": 22425
    },
    "stats": {
      "damageMin": 727,
      "damageMax": 889,
      "range": 1200,
      "energyConsumption": 315,
      "rateOfFire": 46.55,
      "durability": 1100,
      "weight": 48
    },
    "iconPath": "weapons/lazer_18.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_21",
    "name": "Лазер 21",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 21,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 2115
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_18",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 25,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 25,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 12,
          "catalog": "ore"
        }
      ],
      "bondsCost": 25386
    },
    "stats": {
      "damageMin": 1973,
      "damageMax": 2412,
      "range": 1000,
      "energyConsumption": 585,
      "rateOfFire": 44.05,
      "durability": 1100,
      "weight": 50
    },
    "iconPath": "weapons/lazer_21.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_21m1",
    "name": "Лазер 21м1",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 21,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 1865
    },
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании, усиленное",
    "stats": {
      "damageMin": 2317,
      "damageMax": 2832,
      "range": 1450,
      "energyConsumption": 538,
      "rateOfFire": 47.89,
      "durability": 1650,
      "weight": 40
    },
    "iconPath": "weapons/lazer_21m1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_25",
    "name": "Лазер 25",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 25,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 3037
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_21",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 30,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 30,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 15,
          "catalog": "ore"
        }
      ],
      "bondsCost": 36447
    },
    "stats": {
      "damageMin": 2220,
      "damageMax": 2713,
      "range": 1000,
      "energyConsumption": 637,
      "rateOfFire": 43.6,
      "durability": 1100,
      "weight": 52
    },
    "iconPath": "weapons/lazer_25.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_29",
    "name": "Лазер 29",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 29,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 3582
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_25",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 34,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 34,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 17,
          "catalog": "ore"
        }
      ],
      "bondsCost": 42984
    },
    "stats": {
      "damageMin": 2471,
      "damageMax": 3020,
      "range": 1000,
      "energyConsumption": 690,
      "rateOfFire": 43.17,
      "durability": 1100,
      "weight": 55
    },
    "iconPath": "weapons/lazer_29.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_29m1",
    "name": "Лазер 29м1",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 29,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 3343
    },
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании, усиленное",
    "transformsFrom": {
      "fromKey": "lazer_21m1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 102,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 102,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 51,
          "catalog": "ore"
        }
      ],
      "bondsCost": 48141,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 2901,
      "damageMax": 3546,
      "range": 1450,
      "energyConsumption": 635,
      "rateOfFire": 46.91,
      "durability": 1650,
      "weight": 44
    },
    "iconPath": "weapons/lazer_29m1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_3",
    "name": "Лазер 3",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 3,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 132
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        }
      ],
      "bondsCost": 1590
    },
    "stats": {
      "damageMin": 668,
      "damageMax": 817,
      "range": 1000,
      "energyConsumption": 297,
      "rateOfFire": 46.69,
      "durability": 1100,
      "weight": 39
    },
    "iconPath": "weapons/lazer_3.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_33",
    "name": "Лазер 33",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 33,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 4212
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_29",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 39,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 39,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 19,
          "catalog": "ore"
        }
      ],
      "bondsCost": 50553
    },
    "stats": {
      "damageMin": 2728,
      "damageMax": 3334,
      "range": 1000,
      "energyConsumption": 745,
      "rateOfFire": 42.7,
      "durability": 1100,
      "weight": 57
    },
    "iconPath": "weapons/lazer_33.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_39",
    "name": "Лазер 39",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 39,
    "slot": "Орудие",
    "group": "Лазер",
    "buyPrice": {
      "bonds": 22895
    },
    "sellPrice": {
      "bonds": 5723
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_33",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 46,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 46,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 23,
          "catalog": "ore"
        }
      ],
      "bondsCost": 68685
    },
    "stats": {
      "damageMin": 3123,
      "damageMax": 3817,
      "range": 1000,
      "energyConsumption": 829,
      "rateOfFire": 42.05,
      "durability": 1100,
      "weight": 65
    },
    "iconPath": "weapons/lazer_39.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_39m1",
    "name": "Лазер 39м1",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 39,
    "slot": "Орудие",
    "group": "Лазер",
    "buyPrice": {
      "bonds": 22895,
      "regls": 42
    },
    "sellPrice": {
      "bonds": 5723
    },
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании, усиленное",
    "transformsFrom": {
      "fromKey": "lazer_29m1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 138,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 138,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 69,
          "catalog": "ore"
        }
      ],
      "bondsCost": 82422,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 3666,
      "damageMax": 4481,
      "range": 1450,
      "energyConsumption": 762,
      "rateOfFire": 45.7,
      "durability": 1650,
      "weight": 52
    },
    "iconPath": "weapons/lazer_39m1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_43",
    "name": "Лазер 43",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 43,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 8250
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_39",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 51,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 51,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 25,
          "catalog": "ore"
        }
      ],
      "bondsCost": 99000
    },
    "stats": {
      "damageMin": 3394,
      "damageMax": 4148,
      "range": 1000,
      "energyConsumption": 886,
      "rateOfFire": 41.61,
      "durability": 1100,
      "weight": 72
    },
    "iconPath": "weapons/lazer_43.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_5",
    "name": "Лазер 5",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 5,
    "slot": "Орудие",
    "group": "Лазер",
    "buyPrice": {
      "bonds": 966
    },
    "sellPrice": {
      "bonds": 241
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_3",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 6,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 6,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3,
          "catalog": "ore"
        }
      ],
      "bondsCost": 2898
    },
    "stats": {
      "damageMin": 680,
      "damageMax": 831,
      "range": 1200,
      "energyConsumption": 300,
      "rateOfFire": 46.69,
      "durability": 1100,
      "weight": 40
    },
    "iconPath": "weapons/lazer_5.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_60",
    "name": "Лазер 60",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 11501
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_43",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 36,
          "catalog": "ore"
        }
      ],
      "bondsCost": 138015
    },
    "stats": {
      "damageMin": 4612,
      "damageMax": 5637,
      "range": 1000,
      "energyConsumption": 1145,
      "rateOfFire": 39.68,
      "durability": 1100,
      "weight": 115
    },
    "iconPath": "weapons/lazer_60.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_60m1",
    "name": "Лазер 60м1",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 11501
    },
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании, усиленное",
    "transformsFrom": {
      "fromKey": "lazer_39m1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 108,
          "catalog": "ore"
        }
      ],
      "bondsCost": 165618,
      "reglsCost": 9
    },
    "stats": {
      "damageMin": 5415,
      "damageMax": 6618,
      "range": 1350,
      "energyConsumption": 1053,
      "rateOfFire": 43.13,
      "durability": 1100,
      "weight": 92
    },
    "iconPath": "weapons/lazer_60m1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_70",
    "name": "Лазер 70",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Лазер",
    "buyPrice": {
      "bonds": 54205
    },
    "sellPrice": {
      "bonds": 13551
    },
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_60",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 42,
          "catalog": "ore"
        }
      ],
      "bondsCost": 162615
    },
    "stats": {
      "damageMin": 5385,
      "damageMax": 6582,
      "range": 1000,
      "energyConsumption": 1309,
      "rateOfFire": 38.56,
      "durability": 1100,
      "weight": 126
    },
    "iconPath": "weapons/lazer_70.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_70m1",
    "name": "Лазер 70м1",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Лазер",
    "buyPrice": {
      "bonds": 58375,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 14593
    },
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании, усиленное",
    "transformsFrom": {
      "fromKey": "lazer_70",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 126,
          "catalog": "ore"
        }
      ],
      "bondsCost": 210150,
      "reglsCost": 24
    },
    "stats": {
      "damageMin": 6322,
      "damageMax": 7727,
      "range": 1350,
      "energyConsumption": 1204,
      "rateOfFire": 41.93,
      "durability": 1100,
      "weight": 100
    },
    "iconPath": "weapons/lazer_70m1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_8",
    "name": "Лазер 8",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 8,
    "slot": "Орудие",
    "group": "Лазер",
    "buyPrice": {
      "bonds": 2139
    },
    "sellPrice": {
      "bonds": 534
    },
    "craftFromBlueprints": [],
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_5",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 9,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 9,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 4,
          "catalog": "ore"
        }
      ],
      "bondsCost": 6417
    },
    "stats": {
      "damageMin": 697,
      "damageMax": 852,
      "range": 1000,
      "energyConsumption": 303,
      "rateOfFire": 46.66,
      "durability": 1100,
      "weight": 42
    },
    "iconPath": "weapons/lazer_8.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_80",
    "name": "Лазер 80",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 16196
    },
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "stats": {
      "damageMin": 6205,
      "damageMax": 7584,
      "range": 1000,
      "energyConsumption": 1482,
      "rateOfFire": 37.45,
      "durability": 1100,
      "weight": 138
    },
    "iconPath": "weapons/lazer_80.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_80m1",
    "name": "Лазер 80м1",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 15063
    },
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании, усиленное",
    "transformsFrom": {
      "fromKey": "lazer_70m1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 144,
          "catalog": "ore"
        }
      ],
      "bondsCost": 216918,
      "reglsCost": 72
    },
    "stats": {
      "damageMin": 7284,
      "damageMax": 8903,
      "range": 1350,
      "energyConsumption": 1364,
      "rateOfFire": 40.71,
      "durability": 1100,
      "weight": 110
    },
    "iconPath": "weapons/lazer_80m1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_90",
    "name": "Лазер 90",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 20245
    },
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании",
    "transformsFrom": {
      "fromKey": "lazer_80",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 57,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 21,
          "catalog": "loot"
        }
      ],
      "bondsCost": 233226
    },
    "stats": {
      "damageMin": 7074,
      "damageMax": 8647,
      "range": 1000,
      "energyConsumption": 1667,
      "rateOfFire": 36.34,
      "durability": 1100,
      "weight": 179
    },
    "iconPath": "weapons/lazer_90.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_90m1",
    "name": "Лазер 90м1",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 18829
    },
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании, усиленное",
    "transformsFrom": {
      "fromKey": "lazer_80m1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 345,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 345,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 171,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 45,
          "catalog": "loot"
        }
      ],
      "bondsCost": 260301,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 8305,
      "damageMax": 10150,
      "range": 1350,
      "energyConsumption": 1534,
      "rateOfFire": 39.5,
      "durability": 1100,
      "weight": 142
    },
    "iconPath": "weapons/lazer_90m1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "lazer_95bm1",
    "name": "Лазер 95бм1",
    "model": "Лазер",
    "category": "laser",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Лазер",
    "sellPrice": {
      "bonds": 21183
    },
    "description": "Скорострельное оружие малого радиуса действия, не требует боезапаса или навыков, урон указан в описании, усиленное",
    "transformsFrom": {
      "fromKey": "lazer_90",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1440,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1620,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2070,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 54,
          "catalog": "loot"
        }
      ],
      "bondsCost": 3123612,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 11068,
      "damageMax": 13527,
      "range": 1350,
      "energyConsumption": 1993,
      "rateOfFire": 36.54,
      "durability": 1100,
      "weight": 163
    },
    "iconPath": "weapons/lazer_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3389"
  },
  {
    "key": "mortira",
    "name": "Мортира",
    "model": "Мортира",
    "category": "mortar",
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "buyPrice": {
      "bonds": 80
    },
    "sellPrice": {
      "bonds": 20
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "stats": {
      "damageMin": 195,
      "damageMax": 224,
      "range": 1000,
      "energyConsumption": 201,
      "rateOfFire": 24.3,
      "ammo": 1000,
      "durability": 700,
      "weight": 35
    },
    "iconPath": "weapons/mortira.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_10",
    "name": "Мортира 10",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 10,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 750
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "mortira_5",
      "ingredients": [
        {
          "key": "elitra_tuka",
          "count": 1,
          "catalog": "loot"
        },
        {
          "key": "dvoynaya_elitra_tuka",
          "count": 1,
          "catalog": "loot"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 1,
          "catalog": "loot"
        }
      ],
      "bondsCost": 432
    },
    "stats": {
      "damageMin": 316,
      "damageMax": 364,
      "range": 1100,
      "energyConsumption": 266,
      "rateOfFire": 23.78,
      "ammo": 1000,
      "durability": 700,
      "weight": 40
    },
    "iconPath": "weapons/mortira_10.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_100bm1",
    "name": "Мортира 100бм1",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 316406
    },
    "transformsFrom": {
      "fromKey": "mortira_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3888,
          "catalog": "ore"
        }
      ],
      "bondsCost": 5184000,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 2636,
      "damageMax": 3033,
      "range": 1206,
      "energyConsumption": 1488,
      "rateOfFire": 16.8,
      "ammo": 1000,
      "durability": 1000,
      "weight": 205
    },
    "iconPath": "weapons/mortira_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_100bm2",
    "name": "Мортира 100бм2",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 632812
    },
    "transformsFrom": {
      "fromKey": "mortira_95bm2",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3888,
          "catalog": "ore"
        }
      ],
      "bondsCost": 5184000,
      "reglsCost": 90
    },
    "stats": {
      "damageMin": 4629,
      "damageMax": 4915,
      "range": 1206,
      "energyConsumption": 3977,
      "rateOfFire": 8.8,
      "ammo": 1000,
      "durability": 1000,
      "weight": 205
    },
    "iconPath": "weapons/mortira_100bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_15",
    "name": "Мортира 15",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 15,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "buyPrice": {
      "bonds": 7500
    },
    "sellPrice": {
      "bonds": 1875
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "mortira_10",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 6,
          "catalog": "loot"
        },
        {
          "key": "shchit_zhuka_glavnogo",
          "count": 5,
          "catalog": "loot"
        },
        {
          "key": "shchit_senokosetsa",
          "count": 5,
          "catalog": "loot"
        },
        {
          "key": "zhalo_zhuka_glavnogo",
          "count": 5,
          "catalog": "loot"
        },
        {
          "key": "dvoynoy_shchit_senokosetsa",
          "count": 5,
          "catalog": "loot"
        }
      ],
      "bondsCost": 972
    },
    "stats": {
      "damageMin": 386,
      "damageMax": 445,
      "range": 1100,
      "energyConsumption": 302,
      "rateOfFire": 23.48,
      "ammo": 1000,
      "durability": 700,
      "weight": 42
    },
    "iconPath": "weapons/mortira_15.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_20",
    "name": "Мортира 20",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 20,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 3000
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "mortira_15",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 10,
          "catalog": "loot"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 21,
          "catalog": "loot"
        }
      ],
      "bondsCost": 2592
    },
    "stats": {
      "damageMin": 458,
      "damageMax": 527,
      "range": 1100,
      "energyConsumption": 340,
      "rateOfFire": 23.19,
      "ammo": 1000,
      "durability": 1000,
      "weight": 44
    },
    "iconPath": "weapons/mortira_20.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_30",
    "name": "Мортира 30",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 30,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 15000
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "mortira_20",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 32,
          "catalog": "loot"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "shchit_senokosetsa",
          "count": 43,
          "catalog": "loot"
        },
        {
          "key": "zhalo_zhuka_glavnogo",
          "count": 43,
          "catalog": "loot"
        }
      ],
      "bondsCost": 5659
    },
    "stats": {
      "damageMin": 607,
      "damageMax": 699,
      "range": 1206,
      "energyConsumption": 419,
      "rateOfFire": 22.6,
      "ammo": 1000,
      "durability": 1000,
      "weight": 30
    },
    "iconPath": "weapons/mortira_30.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_40",
    "name": "Мортира 40",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "buyPrice": {
      "bonds": 150000
    },
    "sellPrice": {
      "bonds": 37500
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "mortira_30",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3,
          "catalog": "ore"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 86,
          "catalog": "loot"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 64,
          "catalog": "loot"
        },
        {
          "key": "zhalo_skorpiona",
          "count": 43,
          "catalog": "loot"
        },
        {
          "key": "kleshnya_skorpiona",
          "count": 43,
          "catalog": "loot"
        }
      ],
      "bondsCost": 15530
    },
    "stats": {
      "damageMin": 764,
      "damageMax": 880,
      "range": 1206,
      "energyConsumption": 502,
      "rateOfFire": 22.01,
      "ammo": 1000,
      "durability": 1000,
      "weight": 40
    },
    "iconPath": "weapons/mortira_40.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_5",
    "name": "Мортира 5",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 5,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 250
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "mortira",
      "ingredients": [
        {
          "key": "elitra_tuka",
          "count": 4,
          "catalog": "loot"
        },
        {
          "key": "dvoynaya_elitra_tuka",
          "count": 1,
          "catalog": "loot"
        }
      ],
      "bondsCost": 108
    },
    "stats": {
      "damageMin": 248,
      "damageMax": 285,
      "range": 1100,
      "energyConsumption": 230,
      "rateOfFire": 24.07,
      "ammo": 1000,
      "durability": 700,
      "weight": 40
    },
    "iconPath": "weapons/mortira_5.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_50",
    "name": "Мортира 50",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 75000
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "mortira_40",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 38,
          "catalog": "loot"
        },
        {
          "key": "zhalo_skorpiona",
          "count": 30,
          "catalog": "loot"
        },
        {
          "key": "kleshnya_skorpiona",
          "count": 30,
          "catalog": "loot"
        },
        {
          "key": "lapa_bogomola",
          "count": 15,
          "catalog": "loot"
        },
        {
          "key": "usy_bogomola",
          "count": 15,
          "catalog": "loot"
        }
      ],
      "bondsCost": 10404
    },
    "stats": {
      "damageMin": 930,
      "damageMax": 1070,
      "range": 1206,
      "energyConsumption": 589,
      "rateOfFire": 21.42,
      "ammo": 1000,
      "durability": 1000,
      "weight": 53
    },
    "iconPath": "weapons/mortira_50.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_60",
    "name": "Мортира 60",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 128000
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "mortira_50",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "usy_bogomola",
          "count": 39,
          "catalog": "loot"
        },
        {
          "key": "lapa_bogomola",
          "count": 39,
          "catalog": "loot"
        },
        {
          "key": "parapodii_chervya",
          "count": 19,
          "catalog": "loot"
        },
        {
          "key": "segment_chervya",
          "count": 19,
          "catalog": "loot"
        }
      ],
      "bondsCost": 15903
    },
    "stats": {
      "damageMin": 1105,
      "damageMax": 1272,
      "range": 1206,
      "energyConsumption": 681,
      "rateOfFire": 20.83,
      "ammo": 1000,
      "durability": 1000,
      "weight": 70
    },
    "iconPath": "weapons/mortira_60.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_70m1",
    "name": "Мортира 70м1",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "buyPrice": {
      "bonds": 640000,
      "regls": 70
    },
    "sellPrice": {
      "bonds": 160000
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "mortira_60",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 54,
          "catalog": "ore"
        },
        {
          "key": "khvost_varana",
          "count": 180,
          "catalog": "loot"
        },
        {
          "key": "krototranslyator",
          "count": 18,
          "catalog": "loot"
        }
      ],
      "bondsCost": 2304000,
      "reglsCost": 6
    },
    "stats": {
      "damageMin": 1291,
      "damageMax": 1485,
      "range": 1206,
      "energyConsumption": 779,
      "rateOfFire": 20.25,
      "ammo": 1000,
      "durability": 1000,
      "weight": 92
    },
    "iconPath": "weapons/mortira_70m1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_80bm1",
    "name": "Мортира 80бм1",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "buyPrice": {
      "bonds": 800000,
      "regls": 210
    },
    "sellPrice": {
      "bonds": 200000
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "mortira_70m1",
      "ingredients": [
        {
          "key": "kristall_krasnyy",
          "count": 1800,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 108,
          "catalog": "ore"
        },
        {
          "key": "blokirator",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1800,
          "catalog": "ore"
        },
        {
          "key": "kristall_siniy",
          "count": 1800,
          "catalog": "ore"
        }
      ],
      "bondsCost": 2880000,
      "reglsCost": 45
    },
    "stats": {
      "damageMin": 1487,
      "damageMax": 1711,
      "range": 1206,
      "energyConsumption": 882,
      "rateOfFire": 19.66,
      "ammo": 1000,
      "durability": 1000,
      "weight": 120
    },
    "iconPath": "weapons/mortira_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_90bm1",
    "name": "Мортира 90бм1",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "buyPrice": {
      "bonds": 1000000,
      "regls": 420
    },
    "sellPrice": {
      "bonds": 250000
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "mortira_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4860,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 324,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 27,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 1,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 1,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 27,
          "catalog": "loot"
        },
        {
          "key": "kristall_krasnyy",
          "count": 4860,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4860,
          "catalog": "ore"
        }
      ],
      "bondsCost": 6480000,
      "reglsCost": 18
    },
    "stats": {
      "damageMin": 1695,
      "damageMax": 1951,
      "range": 1206,
      "energyConsumption": 992,
      "rateOfFire": 19.07,
      "ammo": 1000,
      "durability": 1000,
      "weight": 156
    },
    "iconPath": "weapons/mortira_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_90bm2",
    "name": "Мортира 90бм2",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "buyPrice": {
      "bonds": 2000000,
      "regls": 70
    },
    "sellPrice": {
      "bonds": 500000
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "stats": {
      "damageMin": 2977,
      "damageMax": 3161,
      "range": 1206,
      "energyConsumption": 2652,
      "rateOfFire": 9.99,
      "ammo": 1000,
      "durability": 1000,
      "weight": 156
    },
    "iconPath": "weapons/mortira_90bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_95bm1",
    "name": "Мортира 95бм1",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 281250
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "mortira_90bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3240,
          "catalog": "ore"
        }
      ],
      "bondsCost": 4320000,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 2260,
      "damageMax": 2600,
      "range": 1206,
      "energyConsumption": 1289,
      "rateOfFire": 17.64,
      "ammo": 1000,
      "durability": 1000,
      "weight": 179
    },
    "iconPath": "weapons/mortira_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "mortira_95bm2",
    "name": "Мортира 95бм2",
    "model": "Мортира",
    "category": "mortar",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 562500
    },
    "description": "Мощное оружие среднего радиуса действия, скорострельность средняя, мертвой зоны нет",
    "transformsFrom": {
      "fromKey": "mortira_90bm2",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3240,
          "catalog": "ore"
        }
      ],
      "bondsCost": 4320000,
      "reglsCost": 60
    },
    "stats": {
      "damageMin": 3968,
      "damageMax": 4213,
      "range": 1206,
      "energyConsumption": 3446,
      "rateOfFire": 9.24,
      "ammo": 1000,
      "durability": 1000,
      "weight": 179
    },
    "iconPath": "weapons/mortira_95bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3349"
  },
  {
    "key": "pulemyot",
    "name": "Пулемёт",
    "model": "Пулемёт",
    "category": "bullet",
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 18
    },
    "craftFromBlueprints": [],
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "stats": {
      "damageMin": 149,
      "damageMax": 155,
      "range": 1200,
      "energyConsumption": 113,
      "rateOfFire": 34.5,
      "durability": 1000,
      "weight": 30
    },
    "iconPath": "weapons/pulemyot.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_100bm1",
    "name": "Пулемёт 100бм1",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 28156
    },
    "transformsFrom": {
      "fromKey": "pulemyot_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1728,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1944,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 63,
          "catalog": "loot"
        }
      ],
      "bondsCost": 4428690,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 2201,
      "damageMax": 2291,
      "range": 1740,
      "energyConsumption": 771,
      "rateOfFire": 25.92,
      "durability": 1500,
      "weight": 182
    },
    "iconPath": "weapons/pulemyot_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_11b",
    "name": "Пулемёт 11б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 11,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 834
    },
    "craftFromBlueprints": [],
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_9b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 13,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 13,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 6,
          "catalog": "ore"
        }
      ],
      "bondsCost": 10017
    },
    "stats": {
      "damageMin": 244,
      "damageMax": 254,
      "range": 1400,
      "energyConsumption": 154,
      "rateOfFire": 33.65,
      "durability": 1000,
      "weight": 43
    },
    "iconPath": "weapons/pulemyot_11b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_13b",
    "name": "Пулемёт 13б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 13,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 1177
    },
    "craftFromBlueprints": [],
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_11b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 15,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 15,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 7,
          "catalog": "ore"
        }
      ],
      "bondsCost": 14133
    },
    "stats": {
      "damageMin": 264,
      "damageMax": 275,
      "range": 1000,
      "energyConsumption": 162,
      "rateOfFire": 33.5,
      "durability": 1000,
      "weight": 45
    },
    "iconPath": "weapons/pulemyot_13b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_15b",
    "name": "Пулемёт 15б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 15,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 1464
    },
    "craftFromBlueprints": [],
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_13b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 18,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 18,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 9,
          "catalog": "ore"
        }
      ],
      "bondsCost": 17568
    },
    "stats": {
      "damageMin": 285,
      "damageMax": 297,
      "range": 1000,
      "energyConsumption": 170,
      "rateOfFire": 33.33,
      "durability": 1000,
      "weight": 45
    },
    "iconPath": "weapons/pulemyot_15b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_18b",
    "name": "Пулемёт 18б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 18,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 2033
    },
    "craftFromBlueprints": [],
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_15b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 21,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 21,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 10,
          "catalog": "ore"
        }
      ],
      "bondsCost": 24399
    },
    "stats": {
      "damageMin": 317,
      "damageMax": 330,
      "range": 1000,
      "energyConsumption": 183,
      "rateOfFire": 33.08,
      "durability": 1000,
      "weight": 48
    },
    "iconPath": "weapons/pulemyot_18b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_18bm1",
    "name": "Пулемёт 18бм1",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 18,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 1912
    },
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний, усиленное",
    "stats": {
      "damageMin": 358,
      "damageMax": 373,
      "range": 1450,
      "energyConsumption": 168,
      "rateOfFire": 35.95,
      "durability": 1500,
      "weight": 38
    },
    "iconPath": "weapons/pulemyot_18bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_22b",
    "name": "Пулемёт 22б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 22,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 2629
    },
    "craftFromBlueprints": [],
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_18b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 26,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 26,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 13,
          "catalog": "ore"
        }
      ],
      "bondsCost": 31551
    },
    "stats": {
      "damageMin": 346,
      "damageMax": 361,
      "range": 1000,
      "energyConsumption": 200,
      "rateOfFire": 32.73,
      "durability": 1000,
      "weight": 50
    },
    "iconPath": "weapons/pulemyot_22b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_26b",
    "name": "Пулемёт 26б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 26,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 3073
    },
    "craftFromBlueprints": [],
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_22b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 31,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 31,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 15,
          "catalog": "ore"
        }
      ],
      "bondsCost": 36882
    },
    "stats": {
      "damageMin": 389,
      "damageMax": 405,
      "range": 1200,
      "energyConsumption": 218,
      "rateOfFire": 32.41,
      "durability": 1000,
      "weight": 50
    },
    "iconPath": "weapons/pulemyot_26b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_30b",
    "name": "Пулемёт 30б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 30,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 3820
    },
    "craftFromBlueprints": [],
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_26b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 36,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 36,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 18,
          "catalog": "ore"
        }
      ],
      "bondsCost": 45840
    },
    "stats": {
      "damageMin": 432,
      "damageMax": 449,
      "range": 1200,
      "energyConsumption": 236,
      "rateOfFire": 32.07,
      "durability": 1000,
      "weight": 55
    },
    "iconPath": "weapons/pulemyot_30b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_30bm1",
    "name": "Пулемёт 30бм1",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 30,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 4206
    },
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_18bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 108,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 108,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 54,
          "catalog": "ore"
        }
      ],
      "bondsCost": 60573,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 507,
      "damageMax": 528,
      "range": 1740,
      "energyConsumption": 217,
      "rateOfFire": 34.86,
      "durability": 1500,
      "weight": 44
    },
    "iconPath": "weapons/pulemyot_30bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_40b",
    "name": "Пулемёт 40б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "buyPrice": {
      "bonds": 23754
    },
    "sellPrice": {
      "bonds": 5938
    },
    "craftFromBlueprints": [],
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_30b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 48,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 48,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 24,
          "catalog": "ore"
        }
      ],
      "bondsCost": 71262
    },
    "stats": {
      "damageMin": 544,
      "damageMax": 566,
      "range": 800,
      "energyConsumption": 283,
      "rateOfFire": 31.23,
      "durability": 1000,
      "weight": 69
    },
    "iconPath": "weapons/pulemyot_40b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_40bm1",
    "name": "Пулемёт 40бм1",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "buyPrice": {
      "bonds": 24112,
      "regls": 42
    },
    "sellPrice": {
      "bonds": 6028
    },
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_30bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 144,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 144,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 72,
          "catalog": "ore"
        }
      ],
      "bondsCost": 86802,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 638,
      "damageMax": 664,
      "range": 1200,
      "energyConsumption": 260,
      "rateOfFire": 33.96,
      "durability": 1500,
      "weight": 55
    },
    "iconPath": "weapons/pulemyot_40bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_50b",
    "name": "Пулемёт 50б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 8044
    },
    "craftFromBlueprints": [],
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_40b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 30,
          "catalog": "ore"
        }
      ],
      "bondsCost": 96537
    },
    "stats": {
      "damageMin": 661,
      "damageMax": 688,
      "range": 800,
      "energyConsumption": 332,
      "rateOfFire": 30.41,
      "durability": 1000,
      "weight": 92
    },
    "iconPath": "weapons/pulemyot_50b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_50bm1",
    "name": "Пулемёт 50бм1",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 8044
    },
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_40bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 90,
          "catalog": "ore"
        }
      ],
      "bondsCost": 115842,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 777,
      "damageMax": 808,
      "range": 1160,
      "energyConsumption": 305,
      "rateOfFire": 33.04,
      "durability": 1500,
      "weight": 73
    },
    "iconPath": "weapons/pulemyot_50bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_60b",
    "name": "Пулемёт 60б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 15053
    },
    "craftFromBlueprints": [],
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_50b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 36,
          "catalog": "ore"
        }
      ],
      "bondsCost": 180642
    },
    "stats": {
      "damageMin": 786,
      "damageMax": 818,
      "range": 1200,
      "energyConsumption": 384,
      "rateOfFire": 29.57,
      "durability": 1000,
      "weight": 111
    },
    "iconPath": "weapons/pulemyot_60b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_60bm1",
    "name": "Пулемёт 60бм1",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 15053
    },
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_50bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 108,
          "catalog": "ore"
        }
      ],
      "bondsCost": 216768,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 923,
      "damageMax": 961,
      "range": 1740,
      "energyConsumption": 353,
      "rateOfFire": 32.14,
      "durability": 1500,
      "weight": 88
    },
    "iconPath": "weapons/pulemyot_60bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_6b",
    "name": "Пулемёт 6б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 6,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 340
    },
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "stats": {
      "damageMin": 201,
      "damageMax": 209,
      "range": 1200,
      "energyConsumption": 133,
      "rateOfFire": 34.07,
      "durability": 1000,
      "weight": 42
    },
    "iconPath": "weapons/pulemyot_6b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_70b",
    "name": "Пулемёт 70б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "buyPrice": {
      "bonds": 59520
    },
    "sellPrice": {
      "bonds": 14880
    },
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_60b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 42,
          "catalog": "ore"
        }
      ],
      "bondsCost": 178560
    },
    "stats": {
      "damageMin": 918,
      "damageMax": 955,
      "range": 1200,
      "energyConsumption": 439,
      "rateOfFire": 28.74,
      "durability": 1000,
      "weight": 122
    },
    "iconPath": "weapons/pulemyot_70b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_70bm1",
    "name": "Пулемёт 70бм1",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "buyPrice": {
      "bonds": 47267,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 11816
    },
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_70b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 126,
          "catalog": "ore"
        }
      ],
      "bondsCost": 170160,
      "reglsCost": 24
    },
    "stats": {
      "damageMin": 1078,
      "damageMax": 1122,
      "range": 1740,
      "energyConsumption": 404,
      "rateOfFire": 31.23,
      "durability": 1500,
      "weight": 97
    },
    "iconPath": "weapons/pulemyot_70bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_80b",
    "name": "Пулемёт 80б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 19204
    },
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "stats": {
      "damageMin": 1058,
      "damageMax": 1101,
      "range": 1200,
      "energyConsumption": 497,
      "rateOfFire": 27.89,
      "durability": 1000,
      "weight": 134
    },
    "iconPath": "weapons/pulemyot_80b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_80bm1",
    "name": "Пулемёт 80бм1",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 17798
    },
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_70bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 144,
          "catalog": "ore"
        }
      ],
      "bondsCost": 256290,
      "reglsCost": 72
    },
    "stats": {
      "damageMin": 1242,
      "damageMax": 1292,
      "range": 1740,
      "energyConsumption": 457,
      "rateOfFire": 30.32,
      "durability": 1500,
      "weight": 107
    },
    "iconPath": "weapons/pulemyot_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_90b",
    "name": "Пулемёт 90б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 24005
    },
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_80b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 57,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 21,
          "catalog": "loot"
        }
      ],
      "bondsCost": 276548
    },
    "stats": {
      "damageMin": 1206,
      "damageMax": 1255,
      "range": 1200,
      "energyConsumption": 559,
      "rateOfFire": 27.06,
      "durability": 1000,
      "weight": 174
    },
    "iconPath": "weapons/pulemyot_90b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_90bm1",
    "name": "Пулемёт 90бм1",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 22247
    },
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 345,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 345,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 171,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 45,
          "catalog": "loot"
        }
      ],
      "bondsCost": 307548,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 1416,
      "damageMax": 1473,
      "range": 1740,
      "energyConsumption": 514,
      "rateOfFire": 29.41,
      "durability": 1500,
      "weight": 139
    },
    "iconPath": "weapons/pulemyot_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_95bm1",
    "name": "Пулемёт 95бм1",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 25028
    },
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_90b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1440,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1620,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 54,
          "catalog": "loot"
        }
      ],
      "bondsCost": 3690576,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 1887,
      "damageMax": 1964,
      "range": 1740,
      "energyConsumption": 668,
      "rateOfFire": 27.21,
      "durability": 1500,
      "weight": 159
    },
    "iconPath": "weapons/pulemyot_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_9b",
    "name": "Пулемёт 9б",
    "model": "Пулемёт",
    "category": "bullet",
    "requiredLevel": 9,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 631
    },
    "craftFromBlueprints": [],
    "description": "Оружие большой скорострельности, без мертвой зоны, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_6b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 10,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 10,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 5,
          "catalog": "ore"
        }
      ],
      "bondsCost": 7578
    },
    "stats": {
      "damageMin": 232,
      "damageMax": 242,
      "range": 1200,
      "energyConsumption": 145,
      "rateOfFire": 33.82,
      "durability": 1000,
      "weight": 40
    },
    "iconPath": "weapons/pulemyot_9b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3347"
  },
  {
    "key": "pulemyot_enrg_100bm1",
    "name": "Пулемёт Энрг 100бм1",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 53107
    },
    "transformsFrom": {
      "fromKey": "pulemyot_enrg_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1512,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1944,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 5334,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 99,
          "catalog": "loot"
        },
        {
          "key": "zhelezo",
          "count": 99,
          "catalog": "ore"
        },
        {
          "key": "kogot_psa_ogromnogo",
          "count": 45,
          "catalog": "loot"
        }
      ],
      "bondsCost": 4269540,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 2577,
      "damageMax": 2682,
      "range": 1740,
      "energyConsumption": 901,
      "rateOfFire": 22.18,
      "durability": 1500,
      "weight": 483
    },
    "iconPath": "weapons/pulemyot_enrg_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_enrg_40b",
    "name": "Пулемёт Энрг 40б",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "buyPrice": {
      "bonds": 50000
    },
    "sellPrice": {
      "bonds": 12500
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний",
    "stats": {
      "damageMin": 636,
      "damageMax": 662,
      "range": 1000,
      "energyConsumption": 330,
      "rateOfFire": 26.73,
      "durability": 1000,
      "weight": 150
    },
    "iconPath": "weapons/pulemyot_enrg_40b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_enrg_40bm1",
    "name": "Пулемёт Энрг 40бм1",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "buyPrice": {
      "bonds": 55000,
      "regls": 42
    },
    "sellPrice": {
      "bonds": 13750
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний, усиленное",
    "stats": {
      "damageMin": 747,
      "damageMax": 778,
      "range": 1200,
      "energyConsumption": 304,
      "rateOfFire": 29.06,
      "durability": 1500,
      "weight": 100
    },
    "iconPath": "weapons/pulemyot_enrg_40bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_enrg_50b",
    "name": "Пулемёт Энрг 50б",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 15625
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_enrg_40b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "zhelezo",
          "count": 12,
          "catalog": "ore"
        },
        {
          "key": "kogot_psa_ogromnogo",
          "count": 6,
          "catalog": "loot"
        }
      ],
      "bondsCost": 120000
    },
    "stats": {
      "damageMin": 774,
      "damageMax": 806,
      "range": 1000,
      "energyConsumption": 388,
      "rateOfFire": 26.02,
      "durability": 1000,
      "weight": 194
    },
    "iconPath": "weapons/pulemyot_enrg_50b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_enrg_50bm1",
    "name": "Пулемёт Энрг 50бм1",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 17187
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_enrg_40bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 36,
          "catalog": "loot"
        },
        {
          "key": "zhelezo",
          "count": 36,
          "catalog": "ore"
        },
        {
          "key": "kogot_psa_ogromnogo",
          "count": 18,
          "catalog": "loot"
        }
      ],
      "bondsCost": 360000,
      "reglsCost": 45
    },
    "stats": {
      "damageMin": 909,
      "damageMax": 946,
      "range": 1200,
      "energyConsumption": 357,
      "rateOfFire": 28.28,
      "durability": 1500,
      "weight": 129
    },
    "iconPath": "weapons/pulemyot_enrg_50bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_enrg_60b",
    "name": "Пулемёт Энрг 60б",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 19531
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_enrg_50b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 14,
          "catalog": "loot"
        },
        {
          "key": "zhelezo",
          "count": 14,
          "catalog": "ore"
        },
        {
          "key": "kogot_psa_ogromnogo",
          "count": 7,
          "catalog": "loot"
        }
      ],
      "bondsCost": 144000
    },
    "stats": {
      "damageMin": 920,
      "damageMax": 958,
      "range": 1200,
      "energyConsumption": 449,
      "rateOfFire": 25.31,
      "durability": 1000,
      "weight": 252
    },
    "iconPath": "weapons/pulemyot_enrg_60b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_enrg_60bm1",
    "name": "Пулемёт Энрг 60бм1",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 21484
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_enrg_50bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 42,
          "catalog": "loot"
        },
        {
          "key": "zhelezo",
          "count": 42,
          "catalog": "ore"
        },
        {
          "key": "kogot_psa_ogromnogo",
          "count": 21,
          "catalog": "loot"
        }
      ],
      "bondsCost": 432000,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 1080,
      "damageMax": 1124,
      "range": 1740,
      "energyConsumption": 413,
      "rateOfFire": 27.5,
      "durability": 1500,
      "weight": 167
    },
    "iconPath": "weapons/pulemyot_enrg_60bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_enrg_70b",
    "name": "Пулемёт Энрг 70б",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "buyPrice": {
      "bonds": 97656
    },
    "sellPrice": {
      "bonds": 24414
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_enrg_60b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 86,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 86,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 86,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 16,
          "catalog": "loot"
        },
        {
          "key": "zhelezo",
          "count": 16,
          "catalog": "ore"
        },
        {
          "key": "kogot_psa_ogromnogo",
          "count": 8,
          "catalog": "loot"
        }
      ],
      "bondsCost": 172800
    },
    "stats": {
      "damageMin": 1074,
      "damageMax": 1118,
      "range": 1200,
      "energyConsumption": 513,
      "rateOfFire": 24.59,
      "durability": 1000,
      "weight": 327
    },
    "iconPath": "weapons/pulemyot_enrg_70b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_enrg_70bm1",
    "name": "Пулемёт Энрг 70бм1",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "buyPrice": {
      "bonds": 107421,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 26855
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_enrg_60bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 48,
          "catalog": "loot"
        },
        {
          "key": "zhelezo",
          "count": 48,
          "catalog": "ore"
        },
        {
          "key": "kogot_psa_ogromnogo",
          "count": 24,
          "catalog": "loot"
        }
      ],
      "bondsCost": 518400,
      "reglsCost": 24
    },
    "stats": {
      "damageMin": 1261,
      "damageMax": 1313,
      "range": 1740,
      "energyConsumption": 472,
      "rateOfFire": 26.73,
      "durability": 1500,
      "weight": 217
    },
    "iconPath": "weapons/pulemyot_enrg_70bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_enrg_80b",
    "name": "Пулемёт Энрг 80б",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 30517
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний",
    "stats": {
      "damageMin": 1238,
      "damageMax": 1288,
      "range": 1200,
      "energyConsumption": 581,
      "rateOfFire": 23.88,
      "durability": 1000,
      "weight": 425
    },
    "iconPath": "weapons/pulemyot_enrg_80b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_enrg_80bm1",
    "name": "Пулемёт Энрг 80бм1",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 33569
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_enrg_70bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 309,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 309,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 309,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 57,
          "catalog": "loot"
        },
        {
          "key": "zhelezo",
          "count": 57,
          "catalog": "ore"
        },
        {
          "key": "kogot_psa_ogromnogo",
          "count": 27,
          "catalog": "loot"
        }
      ],
      "bondsCost": 622080,
      "reglsCost": 72
    },
    "stats": {
      "damageMin": 1453,
      "damageMax": 1513,
      "range": 1740,
      "energyConsumption": 535,
      "rateOfFire": 25.95,
      "durability": 1500,
      "weight": 282
    },
    "iconPath": "weapons/pulemyot_enrg_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_enrg_90b",
    "name": "Пулемёт Энрг 90б",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 38146
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_enrg_80b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 123,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 123,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 123,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 23,
          "catalog": "loot"
        },
        {
          "key": "zhelezo",
          "count": 23,
          "catalog": "ore"
        },
        {
          "key": "kogot_psa_ogromnogo",
          "count": 11,
          "catalog": "loot"
        }
      ],
      "bondsCost": 248832
    },
    "stats": {
      "damageMin": 1411,
      "damageMax": 1469,
      "range": 1200,
      "energyConsumption": 653,
      "rateOfFire": 23.16,
      "durability": 1000,
      "weight": 552
    },
    "iconPath": "weapons/pulemyot_enrg_90b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_enrg_90bm1",
    "name": "Пулемёт Энрг 90бм1",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 41961
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_enrg_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 369,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 369,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 369,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 69,
          "catalog": "loot"
        },
        {
          "key": "zhelezo",
          "count": 69,
          "catalog": "ore"
        },
        {
          "key": "kogot_psa_ogromnogo",
          "count": 33,
          "catalog": "loot"
        }
      ],
      "bondsCost": 746496,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 1657,
      "damageMax": 1725,
      "range": 1740,
      "energyConsumption": 601,
      "rateOfFire": 25.17,
      "durability": 1500,
      "weight": 366
    },
    "iconPath": "weapons/pulemyot_enrg_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_enrg_95bm1",
    "name": "Пулемёт Энрг 95бм1",
    "model": "Пулемёт Энрг",
    "category": "bullet-eng",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 47206
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний, усиленное",
    "transformsFrom": {
      "fromKey": "pulemyot_enrg_90b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1260,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1620,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 4446,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 81,
          "catalog": "loot"
        },
        {
          "key": "zhelezo",
          "count": 81,
          "catalog": "ore"
        },
        {
          "key": "kogot_psa_ogromnogo",
          "count": 39,
          "catalog": "loot"
        }
      ],
      "bondsCost": 3557952,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 2208,
      "damageMax": 2299,
      "range": 1740,
      "energyConsumption": 781,
      "rateOfFire": 23.28,
      "durability": 1500,
      "weight": 420
    },
    "iconPath": "weapons/pulemyot_enrg_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3373"
  },
  {
    "key": "pulemyot_krupnokalibernyy_100bm1",
    "name": "Пулемёт Крупнокалиберный 100бм1",
    "model": "Пулемёт Крупнокалиберный",
    "category": "bullet-heavy",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 316406
    },
    "transformsFrom": {
      "fromKey": "pulemyot_krupnokalibernyy_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3888,
          "catalog": "ore"
        }
      ],
      "bondsCost": 5184000,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 1916,
      "damageMax": 1994,
      "range": 1640,
      "energyConsumption": 819,
      "rateOfFire": 24.4,
      "durability": 1300,
      "weight": 171
    },
    "iconPath": "weapons/pulemyot_krupnokalibernyy_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3352"
  },
  {
    "key": "pulemyot_krupnokalibernyy_40",
    "name": "Пулемёт Крупнокалиберный 40",
    "model": "Пулемёт Крупнокалиберный",
    "category": "bullet-heavy",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "buyPrice": {
      "bonds": 150000
    },
    "sellPrice": {
      "bonds": 37500
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний",
    "stats": {
      "damageMin": 555,
      "damageMax": 578,
      "range": 1640,
      "energyConsumption": 276,
      "rateOfFire": 31.97,
      "durability": 1300,
      "weight": 33
    },
    "iconPath": "weapons/pulemyot_krupnokalibernyy_40.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3352"
  },
  {
    "key": "pulemyot_krupnokalibernyy_50",
    "name": "Пулемёт Крупнокалиберный 50",
    "model": "Пулемёт Крупнокалиберный",
    "category": "bullet-heavy",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 75000
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_krupnokalibernyy_40",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 38,
          "catalog": "loot"
        },
        {
          "key": "zhalo_skorpiona",
          "count": 30,
          "catalog": "loot"
        },
        {
          "key": "kleshnya_skorpiona",
          "count": 30,
          "catalog": "loot"
        },
        {
          "key": "lapa_bogomola",
          "count": 15,
          "catalog": "loot"
        },
        {
          "key": "usy_bogomola",
          "count": 15,
          "catalog": "loot"
        }
      ],
      "bondsCost": 10404
    },
    "stats": {
      "damageMin": 676,
      "damageMax": 704,
      "range": 1640,
      "energyConsumption": 324,
      "rateOfFire": 31.12,
      "durability": 1300,
      "weight": 44
    },
    "iconPath": "weapons/pulemyot_krupnokalibernyy_50.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3352"
  },
  {
    "key": "pulemyot_krupnokalibernyy_60",
    "name": "Пулемёт Крупнокалиберный 60",
    "model": "Пулемёт Крупнокалиберный",
    "category": "bullet-heavy",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 128000
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_krupnokalibernyy_50",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "usy_bogomola",
          "count": 39,
          "catalog": "loot"
        },
        {
          "key": "lapa_bogomola",
          "count": 39,
          "catalog": "loot"
        },
        {
          "key": "parapodii_chervya",
          "count": 19,
          "catalog": "loot"
        },
        {
          "key": "segment_chervya",
          "count": 19,
          "catalog": "loot"
        }
      ],
      "bondsCost": 15903
    },
    "stats": {
      "damageMin": 803,
      "damageMax": 836,
      "range": 1640,
      "energyConsumption": 375,
      "rateOfFire": 30.26,
      "durability": 1300,
      "weight": 58
    },
    "iconPath": "weapons/pulemyot_krupnokalibernyy_60.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3352"
  },
  {
    "key": "pulemyot_krupnokalibernyy_70m1",
    "name": "Пулемёт Крупнокалиберный 70м1",
    "model": "Пулемёт Крупнокалиберный",
    "category": "bullet-heavy",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "buyPrice": {
      "bonds": 640000,
      "regls": 70
    },
    "sellPrice": {
      "bonds": 160000
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_krupnokalibernyy_60",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 54,
          "catalog": "ore"
        },
        {
          "key": "kogot_medvedya",
          "count": 90,
          "catalog": "loot"
        },
        {
          "key": "kompaund_krotov",
          "count": 18,
          "catalog": "loot"
        }
      ],
      "bondsCost": 2304000,
      "reglsCost": 6
    },
    "stats": {
      "damageMin": 938,
      "damageMax": 976,
      "range": 1640,
      "energyConsumption": 429,
      "rateOfFire": 29.41,
      "durability": 1300,
      "weight": 76
    },
    "iconPath": "weapons/pulemyot_krupnokalibernyy_70m1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3352"
  },
  {
    "key": "pulemyot_krupnokalibernyy_80bm1",
    "name": "Пулемёт Крупнокалиберный 80бм1",
    "model": "Пулемёт Крупнокалиберный",
    "category": "bullet-heavy",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "buyPrice": {
      "bonds": 800000,
      "regls": 210
    },
    "sellPrice": {
      "bonds": 200000
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_krupnokalibernyy_70m1",
      "ingredients": [
        {
          "key": "kristall_krasnyy",
          "count": 1800,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 108,
          "catalog": "ore"
        },
        {
          "key": "komplekt_zp_krotov",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "kristall_siniy",
          "count": 1800,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1800,
          "catalog": "ore"
        }
      ],
      "bondsCost": 2880000,
      "reglsCost": 45
    },
    "stats": {
      "damageMin": 1081,
      "damageMax": 1125,
      "range": 1640,
      "energyConsumption": 486,
      "rateOfFire": 28.56,
      "durability": 1300,
      "weight": 100
    },
    "iconPath": "weapons/pulemyot_krupnokalibernyy_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3352"
  },
  {
    "key": "pulemyot_krupnokalibernyy_90bm1",
    "name": "Пулемёт Крупнокалиберный 90бм1",
    "model": "Пулемёт Крупнокалиберный",
    "category": "bullet-heavy",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "buyPrice": {
      "bonds": 1000000,
      "regls": 420
    },
    "sellPrice": {
      "bonds": 250000
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_krupnokalibernyy_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 2700,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 18,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 18,
          "catalog": "loot"
        },
        {
          "key": "kristall_zelenyy",
          "count": 2700,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2700,
          "catalog": "ore"
        }
      ],
      "bondsCost": 3600000,
      "reglsCost": 60
    },
    "stats": {
      "damageMin": 1232,
      "damageMax": 1283,
      "range": 1640,
      "energyConsumption": 546,
      "rateOfFire": 27.7,
      "durability": 1300,
      "weight": 130
    },
    "iconPath": "weapons/pulemyot_krupnokalibernyy_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3352"
  },
  {
    "key": "pulemyot_krupnokalibernyy_95bm1",
    "name": "Пулемёт Крупнокалиберный 95бм1",
    "model": "Пулемёт Крупнокалиберный",
    "category": "bullet-heavy",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Мортира, Пулемет крупнокалиберный",
    "sellPrice": {
      "bonds": 281250
    },
    "description": "Оружие большой скорострельности, мертвой зоны нет, урон средний",
    "transformsFrom": {
      "fromKey": "pulemyot_krupnokalibernyy_90bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3240,
          "catalog": "ore"
        }
      ],
      "bondsCost": 4320000,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 1642,
      "damageMax": 1709,
      "range": 1640,
      "energyConsumption": 710,
      "rateOfFire": 25.63,
      "durability": 1300,
      "weight": 149
    },
    "iconPath": "weapons/pulemyot_krupnokalibernyy_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3352"
  },
  {
    "key": "pushka",
    "name": "Пушка",
    "model": "Пушка",
    "category": "missile",
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 23
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "stats": {
      "damageMin": 263,
      "damageMax": 290,
      "range": 1000,
      "energyConsumption": 265,
      "rateOfFire": 18.52,
      "ammo": 1000,
      "durability": 850,
      "weight": 38
    },
    "iconPath": "weapons/pushka.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_100bm1",
    "name": "Пушка 100бм1",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 34754
    },
    "transformsFrom": {
      "fromKey": "pushka_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1944,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1728,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 81,
          "catalog": "loot"
        }
      ],
      "bondsCost": 2706630,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 3867,
      "damageMax": 4275,
      "range": 1855,
      "minRange": 400,
      "energyConsumption": 1796,
      "rateOfFire": 13.91,
      "ammo": 1200,
      "durability": 850,
      "weight": 231
    },
    "iconPath": "weapons/pushka_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_100bm2",
    "name": "Пушка 100бм2",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 632812
    },
    "transformsFrom": {
      "fromKey": "pushka_95bm2",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2484,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 81,
          "catalog": "loot"
        }
      ],
      "bondsCost": 5466312,
      "reglsCost": 90
    },
    "stats": {
      "damageMin": 4612,
      "damageMax": 4897,
      "range": 1855,
      "minRange": 400,
      "energyConsumption": 3354,
      "rateOfFire": 10.43,
      "ammo": 1200,
      "durability": 850,
      "weight": 231
    },
    "iconPath": "weapons/pushka_100bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_12b",
    "name": "Пушка 12б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 12,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 904
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_9b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 14,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 14,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 7,
          "catalog": "ore"
        }
      ],
      "bondsCost": 10854
    },
    "stats": {
      "damageMin": 447,
      "damageMax": 494,
      "range": 1400,
      "energyConsumption": 368,
      "rateOfFire": 18.02,
      "ammo": 1000,
      "durability": 850,
      "weight": 44
    },
    "iconPath": "weapons/pushka_12b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_14b",
    "name": "Пушка 14б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 14,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 1148
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_12b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 16,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 16,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 8,
          "catalog": "ore"
        }
      ],
      "bondsCost": 13776
    },
    "stats": {
      "damageMin": 483,
      "damageMax": 534,
      "range": 1200,
      "energyConsumption": 387,
      "rateOfFire": 17.94,
      "ammo": 1000,
      "durability": 850,
      "weight": 45
    },
    "iconPath": "weapons/pushka_14b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_16b",
    "name": "Пушка 16б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 16,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 1503
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_14b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 19,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 19,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 9,
          "catalog": "ore"
        }
      ],
      "bondsCost": 18042
    },
    "stats": {
      "damageMin": 520,
      "damageMax": 575,
      "range": 1200,
      "energyConsumption": 407,
      "rateOfFire": 17.85,
      "ammo": 1000,
      "durability": 850,
      "weight": 46
    },
    "iconPath": "weapons/pushka_16b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_18b",
    "name": "Пушка 18б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 18,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 1814
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_16b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 21,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 21,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 10,
          "catalog": "ore"
        }
      ],
      "bondsCost": 21771
    },
    "stats": {
      "damageMin": 557,
      "damageMax": 616,
      "range": 1200,
      "energyConsumption": 427,
      "rateOfFire": 17.76,
      "ammo": 1000,
      "durability": 850,
      "weight": 48
    },
    "iconPath": "weapons/pushka_18b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_2",
    "name": "Пушка 2",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 2,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 50
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 2,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 2,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        }
      ],
      "bondsCost": 603
    },
    "stats": {
      "damageMin": 281,
      "damageMax": 310,
      "range": 1000,
      "energyConsumption": 274,
      "rateOfFire": 18.47,
      "ammo": 1000,
      "durability": 850,
      "weight": 39
    },
    "iconPath": "weapons/pushka_2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_20b",
    "name": "Пушка 20б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 20,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 1936
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_18b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 24,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 24,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 12,
          "catalog": "ore"
        }
      ],
      "bondsCost": 23232
    },
    "stats": {
      "damageMin": 573,
      "damageMax": 633,
      "range": 1200,
      "energyConsumption": 447,
      "rateOfFire": 17.67,
      "ammo": 1000,
      "durability": 850,
      "weight": 49
    },
    "iconPath": "weapons/pushka_20b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_20bm1",
    "name": "Пушка 20бм1",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 20,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 2138
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "stats": {
      "damageMin": 672,
      "damageMax": 743,
      "range": 1740,
      "energyConsumption": 411,
      "rateOfFire": 19.2,
      "ammo": 1200,
      "durability": 1275,
      "weight": 39
    },
    "iconPath": "weapons/pushka_20bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_24b",
    "name": "Пушка 24б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 24,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 2778
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_20b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 28,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 28,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 14,
          "catalog": "ore"
        }
      ],
      "bondsCost": 33345
    },
    "stats": {
      "damageMin": 646,
      "damageMax": 714,
      "range": 1200,
      "energyConsumption": 487,
      "rateOfFire": 17.49,
      "ammo": 1000,
      "durability": 850,
      "weight": 51
    },
    "iconPath": "weapons/pushka_24b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_28b",
    "name": "Пушка 28б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 28,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 3326
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_24b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 33,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 33,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 16,
          "catalog": "ore"
        }
      ],
      "bondsCost": 39912
    },
    "stats": {
      "damageMin": 721,
      "damageMax": 797,
      "range": 1200,
      "energyConsumption": 529,
      "rateOfFire": 17.31,
      "ammo": 1000,
      "durability": 850,
      "weight": 55
    },
    "iconPath": "weapons/pushka_28b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_28bm1",
    "name": "Пушка 28бм1",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 28,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 3599
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_20bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 99,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 99,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 48,
          "catalog": "ore"
        }
      ],
      "bondsCost": 51828,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 846,
      "damageMax": 935,
      "range": 1620,
      "energyConsumption": 486,
      "rateOfFire": 18.81,
      "ammo": 1000,
      "durability": 850,
      "weight": 44
    },
    "iconPath": "weapons/pushka_28bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_30b",
    "name": "Пушка 30б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 30,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 3653
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_28b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 36,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 36,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 18,
          "catalog": "ore"
        }
      ],
      "bondsCost": 43839
    },
    "stats": {
      "damageMin": 759,
      "damageMax": 839,
      "range": 1560,
      "minRange": 200,
      "energyConsumption": 550,
      "rateOfFire": 17.22,
      "ammo": 1000,
      "durability": 850,
      "weight": 52
    },
    "iconPath": "weapons/pushka_30b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_30bm1",
    "name": "Пушка 30бм1",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 30,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 3902
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_28bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 108,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 108,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 54,
          "catalog": "ore"
        }
      ],
      "bondsCost": 56199
    },
    "stats": {
      "damageMin": 891,
      "damageMax": 985,
      "range": 2262,
      "minRange": 200,
      "energyConsumption": 506,
      "rateOfFire": 18.71,
      "ammo": 1200,
      "durability": 1275,
      "weight": 42
    },
    "iconPath": "weapons/pushka_30bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_4",
    "name": "Пушка 4",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 4,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 181
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_2",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2,
          "catalog": "ore"
        }
      ],
      "bondsCost": 2181
    },
    "stats": {
      "damageMin": 317,
      "damageMax": 350,
      "range": 1000,
      "energyConsumption": 292,
      "rateOfFire": 18.38,
      "ammo": 1000,
      "durability": 850,
      "weight": 39
    },
    "iconPath": "weapons/pushka_4.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_40b",
    "name": "Пушка 40б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "buyPrice": {
      "bonds": 25782
    },
    "sellPrice": {
      "bonds": 6445
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_30b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 48,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 48,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 24,
          "catalog": "ore"
        }
      ],
      "bondsCost": 77346
    },
    "stats": {
      "damageMin": 955,
      "damageMax": 1056,
      "range": 1560,
      "minRange": 200,
      "energyConsumption": 658,
      "rateOfFire": 16.77,
      "ammo": 1000,
      "durability": 850,
      "weight": 63
    },
    "iconPath": "weapons/pushka_40b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_40bm1",
    "name": "Пушка 40бм1",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "buyPrice": {
      "bonds": 22500,
      "regls": 42
    },
    "sellPrice": {
      "bonds": 5625
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_30bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 144,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 144,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 72,
          "catalog": "ore"
        }
      ],
      "bondsCost": 81000,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 1121,
      "damageMax": 1240,
      "range": 2262,
      "minRange": 200,
      "energyConsumption": 606,
      "rateOfFire": 18.23,
      "ammo": 1200,
      "durability": 1275,
      "weight": 50
    },
    "iconPath": "weapons/pushka_40bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_50b",
    "name": "Пушка 50б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 8209
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_40b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 30,
          "catalog": "ore"
        }
      ],
      "bondsCost": 98508
    },
    "stats": {
      "damageMin": 1162,
      "damageMax": 1285,
      "range": 1560,
      "minRange": 400,
      "energyConsumption": 773,
      "rateOfFire": 16.32,
      "ammo": 1000,
      "durability": 850,
      "weight": 82
    },
    "iconPath": "weapons/pushka_50b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_50bm1",
    "name": "Пушка 50бм1",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 8105
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_40bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 180,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 90,
          "catalog": "ore"
        }
      ],
      "bondsCost": 116718,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 1365,
      "damageMax": 1508,
      "range": 2262,
      "minRange": 400,
      "energyConsumption": 711,
      "rateOfFire": 17.74,
      "ammo": 1200,
      "durability": 850,
      "weight": 65
    },
    "iconPath": "weapons/pushka_50bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_60b",
    "name": "Пушка 60б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 12470
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_50b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 36,
          "catalog": "ore"
        }
      ],
      "bondsCost": 149646
    },
    "stats": {
      "damageMin": 1381,
      "damageMax": 1527,
      "range": 1200,
      "minRange": 600,
      "energyConsumption": 894,
      "rateOfFire": 15.87,
      "ammo": 1000,
      "durability": 850,
      "weight": 140
    },
    "iconPath": "weapons/pushka_60b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_60bm1",
    "name": "Пушка 60бм1",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 12470
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_50bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 108,
          "catalog": "ore"
        }
      ],
      "bondsCost": 179574,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 1622,
      "damageMax": 1792,
      "range": 1855,
      "minRange": 600,
      "energyConsumption": 823,
      "rateOfFire": 17.26,
      "ammo": 1200,
      "durability": 850,
      "weight": 112
    },
    "iconPath": "weapons/pushka_60bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_6b",
    "name": "Пушка 6б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 6,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 339
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_4",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 7,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 7,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3,
          "catalog": "ore"
        }
      ],
      "bondsCost": 4077
    },
    "stats": {
      "damageMin": 353,
      "damageMax": 390,
      "range": 1000,
      "energyConsumption": 311,
      "rateOfFire": 18.29,
      "ammo": 1000,
      "durability": 850,
      "weight": 42
    },
    "iconPath": "weapons/pushka_6b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_70b",
    "name": "Пушка 70б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "buyPrice": {
      "bonds": 59217
    },
    "sellPrice": {
      "bonds": 14804
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_60b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 42,
          "catalog": "ore"
        }
      ],
      "bondsCost": 177651
    },
    "stats": {
      "damageMin": 1613,
      "damageMax": 1783,
      "range": 1300,
      "minRange": 600,
      "energyConsumption": 1022,
      "rateOfFire": 15.42,
      "ammo": 1000,
      "durability": 850,
      "weight": 154
    },
    "iconPath": "weapons/pushka_70b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_70bm1",
    "name": "Пушка 70бм1",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "buyPrice": {
      "bonds": 58753,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 14688
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_70b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 126,
          "catalog": "ore"
        }
      ],
      "bondsCost": 211509,
      "reglsCost": 24
    },
    "stats": {
      "damageMin": 1893,
      "damageMax": 2093,
      "range": 1855,
      "minRange": 600,
      "energyConsumption": 940,
      "rateOfFire": 16.77,
      "ammo": 1200,
      "durability": 850,
      "weight": 123
    },
    "iconPath": "weapons/pushka_70bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_80b",
    "name": "Пушка 80б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 24613
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "stats": {
      "damageMin": 1858,
      "damageMax": 2054,
      "range": 1300,
      "minRange": 600,
      "energyConsumption": 1158,
      "rateOfFire": 14.98,
      "ammo": 1000,
      "durability": 850,
      "weight": 169
    },
    "iconPath": "weapons/pushka_80b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_80bm1",
    "name": "Пушка 80бм1",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 21968
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_70bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 144,
          "catalog": "ore"
        }
      ],
      "bondsCost": 316338,
      "reglsCost": 72
    },
    "stats": {
      "damageMin": 2181,
      "damageMax": 2411,
      "range": 1855,
      "minRange": 600,
      "energyConsumption": 1065,
      "rateOfFire": 16.28,
      "ammo": 1200,
      "durability": 850,
      "weight": 135
    },
    "iconPath": "weapons/pushka_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_90b",
    "name": "Пушка 90б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 30767
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_80b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 57,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 13,
          "catalog": "loot"
        }
      ],
      "bondsCost": 354438
    },
    "stats": {
      "damageMin": 2119,
      "damageMax": 2342,
      "range": 1300,
      "minRange": 600,
      "energyConsumption": 1302,
      "rateOfFire": 14.53,
      "ammo": 1000,
      "durability": 850,
      "weight": 219
    },
    "iconPath": "weapons/pushka_90b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_90bm1",
    "name": "Пушка 90бм1",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 27460
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 621,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 621,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 306,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 99,
          "catalog": "loot"
        }
      ],
      "bondsCost": 683289,
      "reglsCost": 36
    },
    "stats": {
      "damageMin": 2487,
      "damageMax": 2749,
      "range": 1855,
      "minRange": 600,
      "energyConsumption": 1198,
      "rateOfFire": 15.79,
      "ammo": 1200,
      "durability": 850,
      "weight": 175
    },
    "iconPath": "weapons/pushka_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_90bm2",
    "name": "Пушка 90бм2",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "buyPrice": {
      "bonds": 2000000,
      "regls": 70
    },
    "sellPrice": {
      "bonds": 500000
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "stats": {
      "damageMin": 2966,
      "damageMax": 3150,
      "range": 1855,
      "minRange": 600,
      "energyConsumption": 2237,
      "rateOfFire": 11.84,
      "ammo": 1200,
      "durability": 850,
      "weight": 175
    },
    "iconPath": "weapons/pushka_90bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_95bm1",
    "name": "Пушка 95бм1",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 30892
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_90b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1620,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1440,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 66,
          "catalog": "loot"
        }
      ],
      "bondsCost": 2255526,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 3315,
      "damageMax": 3664,
      "range": 1855,
      "minRange": 400,
      "energyConsumption": 1557,
      "rateOfFire": 14.61,
      "ammo": 1200,
      "durability": 850,
      "weight": 201
    },
    "iconPath": "weapons/pushka_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_95bm2",
    "name": "Пушка 95бм2",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 562500
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_90bm2",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2070,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 66,
          "catalog": "loot"
        }
      ],
      "bondsCost": 4555260,
      "reglsCost": 60
    },
    "stats": {
      "damageMin": 3953,
      "damageMax": 4198,
      "range": 1855,
      "minRange": 400,
      "energyConsumption": 2906,
      "rateOfFire": 10.96,
      "ammo": 1200,
      "durability": 850,
      "weight": 201
    },
    "iconPath": "weapons/pushka_95bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_9b",
    "name": "Пушка 9б",
    "model": "Пушка",
    "category": "missile",
    "requiredLevel": 9,
    "slot": "Орудие",
    "group": "Пулемет, Пушка",
    "sellPrice": {
      "bonds": 540
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_6b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 10,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 10,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 5,
          "catalog": "ore"
        }
      ],
      "bondsCost": 6483
    },
    "stats": {
      "damageMin": 408,
      "damageMax": 451,
      "range": 1200,
      "energyConsumption": 339,
      "rateOfFire": 18.16,
      "ammo": 1000,
      "durability": 850,
      "weight": 43
    },
    "iconPath": "weapons/pushka_9b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3338"
  },
  {
    "key": "pushka_enrg",
    "name": "Пушка Энрг",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "buyPrice": {
      "bonds": 80
    },
    "sellPrice": {
      "bonds": 20
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "stats": {
      "damageMin": 244,
      "damageMax": 281,
      "range": 1000,
      "energyConsumption": 287,
      "rateOfFire": 19.1,
      "ammo": 1000,
      "durability": 1000,
      "weight": 40
    },
    "iconPath": "weapons/pushka_enrg.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_10",
    "name": "Пушка Энрг 10",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 10,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 750
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_enrg_5",
      "ingredients": [
        {
          "key": "elitra_tuka",
          "count": 1,
          "catalog": "loot"
        },
        {
          "key": "dvoynaya_elitra_tuka",
          "count": 1,
          "catalog": "loot"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 1,
          "catalog": "loot"
        }
      ],
      "bondsCost": 432
    },
    "stats": {
      "damageMin": 397,
      "damageMax": 457,
      "range": 1400,
      "energyConsumption": 379,
      "rateOfFire": 18.68,
      "ammo": 1000,
      "durability": 1000,
      "weight": 42
    },
    "iconPath": "weapons/pushka_enrg_10.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_100bm1",
    "name": "Пушка Энрг 100бм1",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 316406
    },
    "transformsFrom": {
      "fromKey": "pushka_enrg_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3888,
          "catalog": "ore"
        }
      ],
      "bondsCost": 5184000,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 3307,
      "damageMax": 3805,
      "range": 1390,
      "minRange": 400,
      "energyConsumption": 2121,
      "rateOfFire": 13.2,
      "ammo": 1000,
      "durability": 1000,
      "weight": 253
    },
    "iconPath": "weapons/pushka_enrg_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_100bm2",
    "name": "Пушка Энрг 100бм2",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 632812
    },
    "transformsFrom": {
      "fromKey": "pushka_enrg_95bm2",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 258,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 12,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 24,
          "catalog": "loot"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3888,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3888,
          "catalog": "ore"
        }
      ],
      "bondsCost": 5184000,
      "reglsCost": 90
    },
    "stats": {
      "damageMin": 4177,
      "damageMax": 4435,
      "range": 1390,
      "minRange": 400,
      "energyConsumption": 3676,
      "rateOfFire": 9.52,
      "ammo": 1000,
      "durability": 1000,
      "weight": 253
    },
    "iconPath": "weapons/pushka_enrg_100bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_15",
    "name": "Пушка Энрг 15",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 15,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "buyPrice": {
      "bonds": 7500
    },
    "sellPrice": {
      "bonds": 1875
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_enrg_10",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 6,
          "catalog": "loot"
        },
        {
          "key": "shchit_zhuka_glavnogo",
          "count": 5,
          "catalog": "loot"
        },
        {
          "key": "shchit_senokosetsa",
          "count": 5,
          "catalog": "loot"
        },
        {
          "key": "zhalo_zhuka_glavnogo",
          "count": 5,
          "catalog": "loot"
        },
        {
          "key": "dvoynoy_shchit_senokosetsa",
          "count": 5,
          "catalog": "loot"
        }
      ],
      "bondsCost": 972
    },
    "stats": {
      "damageMin": 485,
      "damageMax": 558,
      "range": 1200,
      "energyConsumption": 431,
      "rateOfFire": 18.45,
      "ammo": 1000,
      "durability": 1000,
      "weight": 44
    },
    "iconPath": "weapons/pushka_enrg_15.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_20",
    "name": "Пушка Энрг 20",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 20,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 3000
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_enrg_15",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 10,
          "catalog": "loot"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 21,
          "catalog": "loot"
        }
      ],
      "bondsCost": 2592
    },
    "stats": {
      "damageMin": 575,
      "damageMax": 661,
      "range": 1200,
      "energyConsumption": 485,
      "rateOfFire": 18.22,
      "ammo": 1000,
      "durability": 1000,
      "weight": 48
    },
    "iconPath": "weapons/pushka_enrg_20.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_30",
    "name": "Пушка Энрг 30",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 30,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 15000
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_enrg_20",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 32,
          "catalog": "loot"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "shchit_senokosetsa",
          "count": 43,
          "catalog": "loot"
        },
        {
          "key": "zhalo_zhuka_glavnogo",
          "count": 43,
          "catalog": "loot"
        }
      ],
      "bondsCost": 5659
    },
    "stats": {
      "damageMin": 762,
      "damageMax": 877,
      "range": 1400,
      "energyConsumption": 597,
      "rateOfFire": 17.76,
      "ammo": 1000,
      "durability": 1000,
      "weight": 50
    },
    "iconPath": "weapons/pushka_enrg_30.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_40",
    "name": "Пушка Энрг 40",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "buyPrice": {
      "bonds": 150000
    },
    "sellPrice": {
      "bonds": 37500
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_enrg_30",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3,
          "catalog": "ore"
        },
        {
          "key": "yadovitaya_zheleza_pauka",
          "count": 86,
          "catalog": "loot"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 64,
          "catalog": "loot"
        },
        {
          "key": "zhalo_skorpiona",
          "count": 43,
          "catalog": "loot"
        },
        {
          "key": "kleshnya_skorpiona",
          "count": 43,
          "catalog": "loot"
        }
      ],
      "bondsCost": 15530
    },
    "stats": {
      "damageMin": 959,
      "damageMax": 1103,
      "range": 1400,
      "energyConsumption": 715,
      "rateOfFire": 17.3,
      "ammo": 1000,
      "durability": 1000,
      "weight": 56
    },
    "iconPath": "weapons/pushka_enrg_40.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_5",
    "name": "Пушка Энрг 5",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 5,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 250
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_enrg",
      "ingredients": [
        {
          "key": "elitra_tuka",
          "count": 4,
          "catalog": "loot"
        },
        {
          "key": "dvoynaya_elitra_tuka",
          "count": 1,
          "catalog": "loot"
        }
      ],
      "bondsCost": 108
    },
    "stats": {
      "damageMin": 311,
      "damageMax": 358,
      "range": 1000,
      "energyConsumption": 327,
      "rateOfFire": 18.91,
      "ammo": 1000,
      "durability": 1000,
      "weight": 40
    },
    "iconPath": "weapons/pushka_enrg_5.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_50",
    "name": "Пушка Энрг 50",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 75000
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_enrg_40",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        },
        {
          "key": "khilitsery_pauka_glavnogo",
          "count": 38,
          "catalog": "loot"
        },
        {
          "key": "zhalo_skorpiona",
          "count": 30,
          "catalog": "loot"
        },
        {
          "key": "kleshnya_skorpiona",
          "count": 30,
          "catalog": "loot"
        },
        {
          "key": "lapa_bogomola",
          "count": 15,
          "catalog": "loot"
        },
        {
          "key": "usy_bogomola",
          "count": 15,
          "catalog": "loot"
        }
      ],
      "bondsCost": 10404
    },
    "stats": {
      "damageMin": 1167,
      "damageMax": 1343,
      "range": 1390,
      "minRange": 400,
      "energyConsumption": 840,
      "rateOfFire": 16.83,
      "ammo": 1000,
      "durability": 1000,
      "weight": 66
    },
    "iconPath": "weapons/pushka_enrg_50.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_60",
    "name": "Пушка Энрг 60",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 128000
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции",
    "transformsFrom": {
      "fromKey": "pushka_enrg_50",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 4,
          "catalog": "ore"
        },
        {
          "key": "usy_bogomola",
          "count": 39,
          "catalog": "loot"
        },
        {
          "key": "lapa_bogomola",
          "count": 39,
          "catalog": "loot"
        },
        {
          "key": "parapodii_chervya",
          "count": 19,
          "catalog": "loot"
        },
        {
          "key": "segment_chervya",
          "count": 19,
          "catalog": "loot"
        }
      ],
      "bondsCost": 15903
    },
    "stats": {
      "damageMin": 1386,
      "damageMax": 1595,
      "range": 1390,
      "minRange": 400,
      "energyConsumption": 971,
      "rateOfFire": 16.37,
      "ammo": 1000,
      "durability": 1000,
      "weight": 86
    },
    "iconPath": "weapons/pushka_enrg_60.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_70m1",
    "name": "Пушка Энрг 70м1",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "buyPrice": {
      "bonds": 640000,
      "regls": 70
    },
    "sellPrice": {
      "bonds": 160000
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_enrg_60",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 900,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 54,
          "catalog": "ore"
        },
        {
          "key": "glaz_varana",
          "count": 180,
          "catalog": "loot"
        },
        {
          "key": "magma_konteyner",
          "count": 18,
          "catalog": "loot"
        }
      ],
      "bondsCost": 2304000,
      "reglsCost": 6
    },
    "stats": {
      "damageMin": 1619,
      "damageMax": 1863,
      "range": 1390,
      "minRange": 600,
      "energyConsumption": 1110,
      "rateOfFire": 15.91,
      "ammo": 1000,
      "durability": 1000,
      "weight": 113
    },
    "iconPath": "weapons/pushka_enrg_70m1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_80bm1",
    "name": "Пушка Энрг 80бм1",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "buyPrice": {
      "bonds": 800000,
      "regls": 210
    },
    "sellPrice": {
      "bonds": 200000
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_enrg_70m1",
      "ingredients": [
        {
          "key": "kristall_krasnyy",
          "count": 1800,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 108,
          "catalog": "ore"
        },
        {
          "key": "demultipleksator",
          "count": 18,
          "catalog": "loot"
        },
        {
          "key": "kristall_siniy",
          "count": 1800,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1800,
          "catalog": "ore"
        }
      ],
      "bondsCost": 2880000,
      "reglsCost": 45
    },
    "stats": {
      "damageMin": 1865,
      "damageMax": 2146,
      "range": 1390,
      "minRange": 600,
      "energyConsumption": 1258,
      "rateOfFire": 15.44,
      "ammo": 1000,
      "durability": 1000,
      "weight": 147
    },
    "iconPath": "weapons/pushka_enrg_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_90bm1",
    "name": "Пушка Энрг 90бм1",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "buyPrice": {
      "bonds": 1000000,
      "regls": 420
    },
    "sellPrice": {
      "bonds": 250000
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_enrg_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4860,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 324,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 27,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 1,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 1,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 27,
          "catalog": "loot"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4860,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 4860,
          "catalog": "ore"
        }
      ],
      "bondsCost": 6480000,
      "reglsCost": 18
    },
    "stats": {
      "damageMin": 2127,
      "damageMax": 2447,
      "range": 1390,
      "minRange": 400,
      "energyConsumption": 1414,
      "rateOfFire": 14.99,
      "ammo": 1000,
      "durability": 1000,
      "weight": 192
    },
    "iconPath": "weapons/pushka_enrg_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_90bm2",
    "name": "Пушка Энрг 90бм2",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "buyPrice": {
      "bonds": 2000000,
      "regls": 70
    },
    "sellPrice": {
      "bonds": 500000
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "stats": {
      "damageMin": 2686,
      "damageMax": 2852,
      "range": 1390,
      "minRange": 400,
      "energyConsumption": 2452,
      "rateOfFire": 10.81,
      "ammo": 1000,
      "durability": 1000,
      "weight": 192
    },
    "iconPath": "weapons/pushka_enrg_90bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_95bm1",
    "name": "Пушка Энрг 95бм1",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 281250
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_enrg_90bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3240,
          "catalog": "ore"
        }
      ],
      "bondsCost": 4320000,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 2834,
      "damageMax": 3261,
      "range": 1390,
      "minRange": 400,
      "energyConsumption": 1838,
      "rateOfFire": 13.86,
      "ammo": 1000,
      "durability": 1000,
      "weight": 220
    },
    "iconPath": "weapons/pushka_enrg_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "pushka_enrg_95bm2",
    "name": "Пушка Энрг 95бм2",
    "model": "Пушка Энрг",
    "category": "missile-eng",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Пулемет энрг, Пушка энрг",
    "sellPrice": {
      "bonds": 562500
    },
    "description": "Оружие средней скорострельности, с мертвой зоной вблизи, наносит большой урон на дальней дистанции, усиленное",
    "transformsFrom": {
      "fromKey": "pushka_enrg_90bm2",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "zhelezo",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "verkhniy_rider",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "zaslon",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stimulyator",
          "count": 9,
          "catalog": "loot"
        },
        {
          "key": "stoker",
          "count": 21,
          "catalog": "loot"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3240,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3240,
          "catalog": "ore"
        }
      ],
      "bondsCost": 4320000,
      "reglsCost": 60
    },
    "stats": {
      "damageMin": 3580,
      "damageMax": 3801,
      "range": 1390,
      "minRange": 400,
      "energyConsumption": 3186,
      "rateOfFire": 10,
      "ammo": 1000,
      "durability": 1000,
      "weight": 220
    },
    "iconPath": "weapons/pushka_enrg_95bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3371"
  },
  {
    "key": "remontnaya_pushka_10d",
    "name": "Ремонтная Пушка 10д",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 10,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "buyPrice": {
      "bonds": 4997
    },
    "sellPrice": {
      "bonds": 1249
    },
    "description": "Ремонтный модуль для меха-добытчика",
    "stats": {
      "damageMin": 362,
      "damageMax": 387,
      "range": 600,
      "energyConsumption": 501,
      "rateOfFire": 3.72,
      "ammo": 300,
      "durability": 1000,
      "weight": 82
    },
    "iconPath": "weapons/remontnaya_pushka_10d.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3393"
  },
  {
    "key": "remontnaya_pushka_10dm1",
    "name": "Ремонтная Пушка 10дм1",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 10,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "sellPrice": {
      "bonds": 1446
    },
    "description": "Ремонтный модуль для меха-добытчика,усиленный вариант",
    "stats": {
      "damageMin": 412,
      "damageMax": 440,
      "range": 800,
      "energyConsumption": 420,
      "rateOfFire": 4.57,
      "ammo": 400,
      "durability": 1500,
      "weight": 82
    },
    "iconPath": "weapons/remontnaya_pushka_10dm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3393"
  },
  {
    "key": "remontnaya_pushka_10t",
    "name": "Ремонтная Пушка 10т",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 10,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "buyPrice": {
      "bonds": 4997
    },
    "sellPrice": {
      "bonds": 1249
    },
    "description": "Ремонтный модуль для транспортного робота",
    "stats": {
      "damageMin": 362,
      "damageMax": 387,
      "range": 600,
      "energyConsumption": 501,
      "rateOfFire": 3.72,
      "ammo": 300,
      "durability": 1000,
      "weight": 82
    },
    "iconPath": "weapons/remontnaya_pushka_10t.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3391"
  },
  {
    "key": "remontnaya_pushka_10tm1",
    "name": "Ремонтная Пушка 10тм1",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 10,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "sellPrice": {
      "bonds": 1446
    },
    "description": "Ремонтный модуль для транспортного робота, усиленный вариант",
    "stats": {
      "damageMin": 412,
      "damageMax": 440,
      "range": 800,
      "energyConsumption": 420,
      "rateOfFire": 4.57,
      "ammo": 400,
      "durability": 1500,
      "weight": 82
    },
    "iconPath": "weapons/remontnaya_pushka_10tm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3391"
  },
  {
    "key": "remontnaya_pushka_17d",
    "name": "Ремонтная Пушка 17д",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 17,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "buyPrice": {
      "bonds": 19324
    },
    "sellPrice": {
      "bonds": 4831
    },
    "description": "Ремонтный модуль для меха-добытчика",
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_10d",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 20,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 20,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 10,
          "catalog": "ore"
        }
      ],
      "bondsCost": 57972
    },
    "stats": {
      "damageMin": 448,
      "damageMax": 484,
      "range": 800,
      "energyConsumption": 1016,
      "rateOfFire": 4.96,
      "ammo": 300,
      "durability": 1000,
      "weight": 110
    },
    "iconPath": "weapons/remontnaya_pushka_17d.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3393"
  },
  {
    "key": "remontnaya_pushka_17dm1",
    "name": "Ремонтная Пушка 17дм1",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 17,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "sellPrice": {
      "bonds": 6214
    },
    "description": "Ремонтный модуль для меха-добытчика, усиленный вариант",
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_10dm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 30,
          "catalog": "ore"
        }
      ],
      "bondsCost": 89481,
      "reglsCost": 24
    },
    "stats": {
      "damageMin": 500,
      "damageMax": 560,
      "range": 800,
      "energyConsumption": 915,
      "rateOfFire": 5.94,
      "ammo": 400,
      "durability": 1000,
      "weight": 110
    },
    "iconPath": "weapons/remontnaya_pushka_17dm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3393"
  },
  {
    "key": "remontnaya_pushka_17t",
    "name": "Ремонтная Пушка 17т",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 17,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "buyPrice": {
      "bonds": 19324
    },
    "sellPrice": {
      "bonds": 4831
    },
    "description": "Ремонтный модуль для транспортного робота",
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_10t",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 20,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 20,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 10,
          "catalog": "ore"
        }
      ],
      "bondsCost": 57972
    },
    "stats": {
      "damageMin": 448,
      "damageMax": 484,
      "range": 800,
      "energyConsumption": 1016,
      "rateOfFire": 4.96,
      "ammo": 300,
      "durability": 1000,
      "weight": 110
    },
    "iconPath": "weapons/remontnaya_pushka_17t.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3391"
  },
  {
    "key": "remontnaya_pushka_17tm1",
    "name": "Ремонтная Пушка 17тм1",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 17,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "sellPrice": {
      "bonds": 6214
    },
    "description": "Ремонтный модуль для транспортного робота, усиленный вариант",
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_10tm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 60,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 30,
          "catalog": "ore"
        }
      ],
      "bondsCost": 89481,
      "reglsCost": 24
    },
    "stats": {
      "damageMin": 500,
      "damageMax": 560,
      "range": 800,
      "energyConsumption": 915,
      "rateOfFire": 5.94,
      "ammo": 400,
      "durability": 1000,
      "weight": 110
    },
    "iconPath": "weapons/remontnaya_pushka_17tm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3391"
  },
  {
    "key": "remontnaya_pushka_25d",
    "name": "Ремонтная Пушка 25д",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 25,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "buyPrice": {
      "bonds": 52238
    },
    "sellPrice": {
      "bonds": 13059
    },
    "description": "Ремонтный модуль для меха-добытчика",
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_17d",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 30,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 30,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 15,
          "catalog": "ore"
        }
      ],
      "bondsCost": 156714
    },
    "stats": {
      "damageMin": 540,
      "damageMax": 587,
      "range": 1000,
      "energyConsumption": 1865,
      "rateOfFire": 7.44,
      "ammo": 300,
      "durability": 1000,
      "weight": 150
    },
    "iconPath": "weapons/remontnaya_pushka_25d.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3393"
  },
  {
    "key": "remontnaya_pushka_25t",
    "name": "Ремонтная Пушка 25т",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 25,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "buyPrice": {
      "bonds": 52238
    },
    "sellPrice": {
      "bonds": 13059
    },
    "description": "Ремонтный модуль для транспортного робота",
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_17t",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 30,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 30,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 15,
          "catalog": "ore"
        }
      ],
      "bondsCost": 156714
    },
    "stats": {
      "damageMin": 540,
      "damageMax": 587,
      "range": 1000,
      "energyConsumption": 1865,
      "rateOfFire": 7.44,
      "ammo": 300,
      "durability": 1000,
      "weight": 150
    },
    "iconPath": "weapons/remontnaya_pushka_25t.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3391"
  },
  {
    "key": "remontnaya_pushka_32dm1",
    "name": "Ремонтная Пушка 32дм1",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 32,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "buyPrice": {
      "bonds": 61934,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 15483
    },
    "description": "Ремонтный модуль для меха-добытчика, усиленный вариант",
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_25d",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 114,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 114,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 57,
          "catalog": "ore"
        }
      ],
      "bondsCost": 222960,
      "reglsCost": 12
    },
    "stats": {
      "damageMin": 644,
      "damageMax": 680,
      "range": 1200,
      "energyConsumption": 2520,
      "rateOfFire": 9.92,
      "ammo": 400,
      "durability": 1000,
      "weight": 200
    },
    "iconPath": "weapons/remontnaya_pushka_32dm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3393"
  },
  {
    "key": "remontnaya_pushka_32tm1",
    "name": "Ремонтная Пушка 32тм1",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 32,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "buyPrice": {
      "bonds": 61934,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 15483
    },
    "description": "Ремонтный модуль для транспортного робота, усиленный вариант",
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_25t",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 114,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 114,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 57,
          "catalog": "ore"
        }
      ],
      "bondsCost": 222960,
      "reglsCost": 12
    },
    "stats": {
      "damageMin": 644,
      "damageMax": 680,
      "range": 1200,
      "energyConsumption": 2935,
      "rateOfFire": 9.92,
      "ammo": 400,
      "durability": 1000,
      "weight": 200
    },
    "iconPath": "weapons/remontnaya_pushka_32tm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3391"
  },
  {
    "key": "remontnaya_pushka_40d",
    "name": "Ремонтная Пушка 40д",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "sellPrice": {
      "bonds": 20000
    },
    "description": "Ремонтный модуль для меха-добытчика",
    "stats": {
      "damageMin": 493,
      "damageMax": 558,
      "range": 1400,
      "energyConsumption": 4700,
      "rateOfFire": 14.88,
      "ammo": 300,
      "durability": 1000,
      "weight": 252
    },
    "iconPath": "weapons/remontnaya_pushka_40d.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3393"
  },
  {
    "key": "remontnaya_pushka_40tm1",
    "name": "Ремонтная Пушка 40тм1",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "sellPrice": {
      "bonds": 20000
    },
    "description": "Ремонтный модуль для транспортного робота",
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_32tm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1440,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1440,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 720,
          "catalog": "ore"
        }
      ],
      "bondsCost": 36000000
    },
    "stats": {
      "damageMin": 690,
      "damageMax": 720,
      "range": 1400,
      "energyConsumption": 3480,
      "rateOfFire": 9.76,
      "ammo": 400,
      "durability": 1000,
      "weight": 252
    },
    "iconPath": "weapons/remontnaya_pushka_40tm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3391"
  },
  {
    "key": "remontnaya_pushka_45tm1",
    "name": "Ремонтная Пушка 45тм1",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 45,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "sellPrice": {
      "bonds": 22500
    },
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_40tm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 1800,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 1800,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1800,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 180,
          "catalog": "loot"
        },
        {
          "key": "zashchita_tuka_zheltogo",
          "count": 36,
          "catalog": "loot"
        },
        {
          "key": "usy_tuka_sinego",
          "count": 36,
          "catalog": "loot"
        }
      ],
      "bondsCost": 7200000,
      "reglsCost": 60
    },
    "stats": {
      "damageMin": 741,
      "damageMax": 774,
      "range": 1400,
      "energyConsumption": 3688,
      "rateOfFire": 9.43,
      "ammo": 400,
      "durability": 1000,
      "weight": 289
    },
    "iconPath": "weapons/remontnaya_pushka_45tm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3391"
  },
  {
    "key": "remontnaya_pushka_50tm1",
    "name": "Ремонтная Пушка 50тм1",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 50,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "sellPrice": {
      "bonds": 25312
    },
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_45tm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 2160,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 2160,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2160,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 216,
          "catalog": "loot"
        },
        {
          "key": "zashchita_tuka_zheltogo",
          "count": 42,
          "catalog": "loot"
        },
        {
          "key": "usy_tuka_sinego",
          "count": 42,
          "catalog": "loot"
        }
      ],
      "bondsCost": 8640000,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 796,
      "damageMax": 832,
      "range": 1400,
      "energyConsumption": 3909,
      "rateOfFire": 9.26,
      "ammo": 400,
      "durability": 1000,
      "weight": 332
    },
    "iconPath": "weapons/remontnaya_pushka_50tm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3391"
  },
  {
    "key": "remontnaya_pushka_55tm1",
    "name": "Ремонтная Пушка 55тм1",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 55,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "sellPrice": {
      "bonds": 28476
    },
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_50tm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 2592,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 2592,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2592,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 258,
          "catalog": "loot"
        },
        {
          "key": "zashchita_tuka_zheltogo",
          "count": 48,
          "catalog": "loot"
        },
        {
          "key": "usy_tuka_sinego",
          "count": 48,
          "catalog": "loot"
        }
      ],
      "bondsCost": 10368000,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 855,
      "damageMax": 894,
      "range": 1550,
      "energyConsumption": 4143,
      "rateOfFire": 8.95,
      "ammo": 400,
      "durability": 1000,
      "weight": 381
    },
    "iconPath": "weapons/remontnaya_pushka_55tm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3391"
  },
  {
    "key": "remontnaya_pushka_60tm1",
    "name": "Ремонтная Пушка 60тм1",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "sellPrice": {
      "bonds": 32036
    },
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_55tm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 6000,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 6000,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 6000,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 360,
          "catalog": "loot"
        },
        {
          "key": "zashchita_tuka_zheltogo",
          "count": 150,
          "catalog": "loot"
        },
        {
          "key": "usy_tuka_sinego",
          "count": 150,
          "catalog": "loot"
        },
        {
          "key": "magma",
          "count": 30,
          "catalog": "ore"
        },
        {
          "key": "struktura_liryy",
          "count": 1,
          "catalog": "loot"
        }
      ],
      "bondsCost": 12441600,
      "reglsCost": 200
    },
    "stats": {
      "damageMin": 919,
      "damageMax": 961,
      "range": 1700,
      "energyConsumption": 4391,
      "rateOfFire": 8.95,
      "ammo": 400,
      "durability": 1000,
      "weight": 438
    },
    "iconPath": "weapons/remontnaya_pushka_60tm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3391"
  },
  {
    "key": "remontnaya_pushka_65tm1",
    "name": "Ремонтная Пушка 65тм1",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 65,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "sellPrice": {
      "bonds": 36040
    },
    "transformsFrom": {
      "fromKey": "remontnaya_pushka_60tm1",
      "ingredients": [
        {
          "key": "kristall_krasnyy",
          "count": 9000,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 432,
          "catalog": "loot"
        },
        {
          "key": "usy_tuka_sinego",
          "count": 180,
          "catalog": "loot"
        },
        {
          "key": "magma",
          "count": 36,
          "catalog": "ore"
        },
        {
          "key": "struktura_liryy",
          "count": 1,
          "catalog": "loot"
        },
        {
          "key": "vertlug_teridiona",
          "count": 1,
          "catalog": "loot"
        },
        {
          "key": "khrebet_roytuka",
          "count": 6,
          "catalog": "loot"
        },
        {
          "key": "chasti_pirata_sat",
          "count": 6,
          "catalog": "loot"
        }
      ],
      "bondsCost": 30000000,
      "reglsCost": 300
    },
    "stats": {
      "damageMin": 1100,
      "damageMax": 1300,
      "range": 1900,
      "energyConsumption": 4654,
      "rateOfFire": 8.52,
      "ammo": 400,
      "durability": 1000,
      "weight": 503
    },
    "iconPath": "weapons/remontnaya_pushka_65tm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3391"
  },
  {
    "key": "remontnaya_pushka_70tm1",
    "name": "Ремонтная Пушка 70тм1",
    "model": "Ремонтная Пушка",
    "category": "repair",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Ремонтная пушка",
    "sellPrice": {
      "bonds": 1000000
    },
    "stats": {
      "damageMin": 1450,
      "damageMax": 1700,
      "range": 2000,
      "energyConsumption": 5000,
      "rateOfFire": 8.39,
      "ammo": 500,
      "durability": 800,
      "weight": 2000
    },
    "iconPath": "weapons/remontnaya_pushka_70tm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3391"
  },
  {
    "key": "rk",
    "name": "Рк",
    "model": "Рк",
    "category": "rk-eng",
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 21
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "stats": {
      "damageMin": 142,
      "damageMax": 157,
      "range": 1000,
      "energyConsumption": 109,
      "rateOfFire": 34.15,
      "durability": 900,
      "weight": 38
    },
    "iconPath": "weapons/rk.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_100bm1",
    "name": "Рк 100бм1",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 40129
    },
    "transformsFrom": {
      "fromKey": "rk_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2484,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 66,
          "catalog": "loot"
        }
      ],
      "bondsCost": 2791179,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 2100,
      "damageMax": 2321,
      "range": 2200,
      "energyConsumption": 740,
      "rateOfFire": 25.66,
      "durability": 1500,
      "weight": 163
    },
    "iconPath": "weapons/rk_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_100bm2",
    "name": "Рк 100бм2",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 707812
    },
    "transformsFrom": {
      "fromKey": "rk_95bm2",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4000,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4000,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 6200,
          "catalog": "ore"
        },
        {
          "key": "gafniy",
          "count": 200,
          "catalog": "ore"
        }
      ],
      "bondsCost": 4791179,
      "reglsCost": 380
    },
    "stats": {
      "damageMin": 3767,
      "damageMax": 4000,
      "range": 2200,
      "energyConsumption": 3414,
      "rateOfFire": 11.13,
      "durability": 1500,
      "weight": 163
    },
    "iconPath": "weapons/rk_100bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_12b",
    "name": "Рк 12б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 12,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 720
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_9b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 14,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 14,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 7,
          "catalog": "ore"
        }
      ],
      "bondsCost": 8640
    },
    "stats": {
      "damageMin": 242,
      "damageMax": 268,
      "range": 1000,
      "energyConsumption": 151,
      "rateOfFire": 33.24,
      "durability": 900,
      "weight": 44
    },
    "iconPath": "weapons/rk_12b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_15b",
    "name": "Рк 15б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 15,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 1163
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_12b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 18,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 18,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 9,
          "catalog": "ore"
        }
      ],
      "bondsCost": 13956
    },
    "stats": {
      "damageMin": 272,
      "damageMax": 301,
      "range": 1200,
      "energyConsumption": 163,
      "rateOfFire": 32.99,
      "durability": 900,
      "weight": 45
    },
    "iconPath": "weapons/rk_15b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_17b",
    "name": "Рк 17б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 17,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 1111
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_15b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 20,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 20,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 10,
          "catalog": "ore"
        }
      ],
      "bondsCost": 13338
    },
    "stats": {
      "damageMin": 292,
      "damageMax": 323,
      "range": 1000,
      "energyConsumption": 172,
      "rateOfFire": 32.82,
      "durability": 900,
      "weight": 46
    },
    "iconPath": "weapons/rk_17b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_19b",
    "name": "Рк 19б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 19,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 1635
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_17b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 22,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 22,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 11,
          "catalog": "ore"
        }
      ],
      "bondsCost": 19623
    },
    "stats": {
      "damageMin": 312,
      "damageMax": 345,
      "range": 1200,
      "energyConsumption": 180,
      "rateOfFire": 32.66,
      "durability": 900,
      "weight": 49
    },
    "iconPath": "weapons/rk_19b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_21b",
    "name": "Рк 21б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 21,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 1753
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_19b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 25,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 25,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 12,
          "catalog": "ore"
        }
      ],
      "bondsCost": 21042
    },
    "stats": {
      "damageMin": 321,
      "damageMax": 354,
      "range": 1000,
      "energyConsumption": 188,
      "rateOfFire": 32.5,
      "durability": 900,
      "weight": 50
    },
    "iconPath": "weapons/rk_21b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_21bm1",
    "name": "Рк 21бм1",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 21,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 1712
    },
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели, усиленное",
    "stats": {
      "damageMin": 376,
      "damageMax": 416,
      "range": 1450,
      "energyConsumption": 173,
      "rateOfFire": 35.31,
      "durability": 1350,
      "weight": 40
    },
    "iconPath": "weapons/rk_21bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_24b",
    "name": "Рк 24б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 24,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 2009
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_21b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 28,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 28,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 14,
          "catalog": "ore"
        }
      ],
      "bondsCost": 24108
    },
    "stats": {
      "damageMin": 351,
      "damageMax": 387,
      "range": 1000,
      "energyConsumption": 201,
      "rateOfFire": 32.24,
      "durability": 900,
      "weight": 51
    },
    "iconPath": "weapons/rk_24b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_27b",
    "name": "Рк 27б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 27,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 2525
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_24b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 32,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 32,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 16,
          "catalog": "ore"
        }
      ],
      "bondsCost": 30300
    },
    "stats": {
      "damageMin": 381,
      "damageMax": 421,
      "range": 1200,
      "energyConsumption": 213,
      "rateOfFire": 32,
      "durability": 900,
      "weight": 54
    },
    "iconPath": "weapons/rk_27b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_3",
    "name": "Рк 3",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 3,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 112
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 3,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 3,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 1,
          "catalog": "ore"
        }
      ],
      "bondsCost": 1353
    },
    "stats": {
      "damageMin": 162,
      "damageMax": 179,
      "range": 1000,
      "energyConsumption": 116,
      "rateOfFire": 33.98,
      "durability": 900,
      "weight": 39
    },
    "iconPath": "weapons/rk_3.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_31b",
    "name": "Рк 31б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 31,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 2964
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_27b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 37,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 37,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 18,
          "catalog": "ore"
        }
      ],
      "bondsCost": 35568
    },
    "stats": {
      "damageMin": 422,
      "damageMax": 467,
      "range": 1200,
      "energyConsumption": 231,
      "rateOfFire": 31.66,
      "durability": 900,
      "weight": 56
    },
    "iconPath": "weapons/rk_31b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_31bm1",
    "name": "Рк 31бм1",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 31,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 8500
    },
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_21bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 111,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 111,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 54,
          "catalog": "ore"
        }
      ],
      "bondsCost": 122400,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 496,
      "damageMax": 548,
      "range": 1740,
      "energyConsumption": 212,
      "rateOfFire": 34.42,
      "durability": 1350,
      "weight": 45
    },
    "iconPath": "weapons/rk_31bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_37b",
    "name": "Рк 37б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 37,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 3372
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_31b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 44,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 44,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 22,
          "catalog": "ore"
        }
      ],
      "bondsCost": 40470
    },
    "stats": {
      "damageMin": 486,
      "damageMax": 537,
      "range": 1300,
      "energyConsumption": 257,
      "rateOfFire": 31.17,
      "durability": 900,
      "weight": 64
    },
    "iconPath": "weapons/rk_37b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_41b",
    "name": "Рк 41б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 41,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "buyPrice": {
      "bonds": 17799
    },
    "sellPrice": {
      "bonds": 4449
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_37b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 49,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 49,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 24,
          "catalog": "ore"
        }
      ],
      "bondsCost": 53397
    },
    "stats": {
      "damageMin": 529,
      "damageMax": 585,
      "range": 1300,
      "energyConsumption": 276,
      "rateOfFire": 30.85,
      "durability": 900,
      "weight": 71
    },
    "iconPath": "weapons/rk_41b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_41bm1",
    "name": "Рк 41бм1",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 41,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "buyPrice": {
      "bonds": 17858,
      "regls": 42
    },
    "sellPrice": {
      "bonds": 4464
    },
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_31bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 147,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 147,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 72,
          "catalog": "ore"
        }
      ],
      "bondsCost": 64287,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 622,
      "damageMax": 687,
      "range": 1885,
      "energyConsumption": 254,
      "rateOfFire": 33.52,
      "durability": 1350,
      "weight": 57
    },
    "iconPath": "weapons/rk_41bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_47b",
    "name": "Рк 47б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 47,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 13500
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_41b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 56,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 56,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 28,
          "catalog": "ore"
        }
      ],
      "bondsCost": 162000
    },
    "stats": {
      "damageMin": 597,
      "damageMax": 659,
      "range": 1300,
      "energyConsumption": 304,
      "rateOfFire": 30.35,
      "durability": 900,
      "weight": 84
    },
    "iconPath": "weapons/rk_47b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_5",
    "name": "Рк 5",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 5,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 179
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_3",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 6,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 6,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 3,
          "catalog": "ore"
        }
      ],
      "bondsCost": 2154
    },
    "stats": {
      "damageMin": 182,
      "damageMax": 201,
      "range": 1000,
      "energyConsumption": 124,
      "rateOfFire": 33.82,
      "durability": 900,
      "weight": 40
    },
    "iconPath": "weapons/rk_5.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_60b",
    "name": "Рк 60б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 8257
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_47b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 36,
          "catalog": "ore"
        }
      ],
      "bondsCost": 99087
    },
    "stats": {
      "damageMin": 779,
      "damageMax": 861,
      "range": 1300,
      "energyConsumption": 368,
      "rateOfFire": 29.27,
      "durability": 900,
      "weight": 91
    },
    "iconPath": "weapons/rk_60b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_60bm1",
    "name": "Рк 60бм1",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 8107
    },
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_41bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 108,
          "catalog": "ore"
        }
      ],
      "bondsCost": 116748,
      "reglsCost": 9
    },
    "stats": {
      "damageMin": 880,
      "damageMax": 973,
      "range": 1885,
      "energyConsumption": 339,
      "rateOfFire": 31.81,
      "durability": 1500,
      "weight": 72
    },
    "iconPath": "weapons/rk_60bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_70b",
    "name": "Рк 70б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "buyPrice": {
      "bonds": 84086
    },
    "sellPrice": {
      "bonds": 21021
    },
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_60b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 42,
          "catalog": "ore"
        }
      ],
      "bondsCost": 252258
    },
    "stats": {
      "damageMin": 909,
      "damageMax": 1005,
      "range": 1300,
      "energyConsumption": 421,
      "rateOfFire": 28.45,
      "durability": 900,
      "weight": 110
    },
    "iconPath": "weapons/rk_70b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_70bm1",
    "name": "Рк 70бм1",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "buyPrice": {
      "bonds": 75544,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 18886
    },
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_70b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 126,
          "catalog": "ore"
        }
      ],
      "bondsCost": 271956,
      "reglsCost": 24
    },
    "stats": {
      "damageMin": 1028,
      "damageMax": 1136,
      "range": 1885,
      "energyConsumption": 387,
      "rateOfFire": 30.91,
      "durability": 1500,
      "weight": 88
    },
    "iconPath": "weapons/rk_70bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_80b",
    "name": "Рк 80б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 24016
    },
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "stats": {
      "damageMin": 1048,
      "damageMax": 1158,
      "range": 1300,
      "energyConsumption": 477,
      "rateOfFire": 27.62,
      "durability": 900,
      "weight": 121
    },
    "iconPath": "weapons/rk_80b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_80bm1",
    "name": "Рк 80бм1",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 25365
    },
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_70bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 144,
          "catalog": "ore"
        }
      ],
      "bondsCost": 365265,
      "reglsCost": 72
    },
    "stats": {
      "damageMin": 1184,
      "damageMax": 1309,
      "range": 2200,
      "energyConsumption": 439,
      "rateOfFire": 30.02,
      "durability": 1500,
      "weight": 96
    },
    "iconPath": "weapons/rk_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_90b",
    "name": "Рк 90б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 30020
    },
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_80b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 57,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 24,
          "catalog": "loot"
        }
      ],
      "bondsCost": 345841
    },
    "stats": {
      "damageMin": 1194,
      "damageMax": 1320,
      "range": 1300,
      "energyConsumption": 536,
      "rateOfFire": 26.8,
      "durability": 900,
      "weight": 157
    },
    "iconPath": "weapons/rk_90b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_90bm1",
    "name": "Рк 90бм1",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 31707
    },
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 345,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 345,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 171,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 48,
          "catalog": "loot"
        }
      ],
      "bondsCost": 438318,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 1350,
      "damageMax": 1493,
      "range": 2200,
      "energyConsumption": 494,
      "rateOfFire": 29.13,
      "durability": 1500,
      "weight": 124
    },
    "iconPath": "weapons/rk_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_95bm1",
    "name": "Рк 95бм1",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 35670
    },
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_90b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2070,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 57,
          "catalog": "loot"
        }
      ],
      "bondsCost": 2325981,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 1800,
      "damageMax": 1989,
      "range": 2200,
      "energyConsumption": 641,
      "rateOfFire": 26.94,
      "durability": 1500,
      "weight": 142
    },
    "iconPath": "weapons/rk_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_95bm2",
    "name": "Рк 95бм2",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 612500
    },
    "stats": {
      "damageMin": 3229,
      "damageMax": 3429,
      "range": 2200,
      "energyConsumption": 2958,
      "rateOfFire": 11.69,
      "durability": 1500,
      "weight": 142
    },
    "iconPath": "weapons/rk_95bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_9b",
    "name": "Рк 9б",
    "model": "Рк",
    "category": "rk-eng",
    "requiredLevel": 9,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 375
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, мертвой зоны нет, равный урон на всей дистанции выстрела, основной удар по броне цели",
    "transformsFrom": {
      "fromKey": "rk_5",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 10,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 10,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 5,
          "catalog": "ore"
        }
      ],
      "bondsCost": 4500
    },
    "stats": {
      "damageMin": 222,
      "damageMax": 245,
      "range": 1000,
      "energyConsumption": 140,
      "rateOfFire": 33.48,
      "durability": 900,
      "weight": 43
    },
    "iconPath": "weapons/rk_9b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3386"
  },
  {
    "key": "rk_enrg_100bm1",
    "name": "Рк Энрг 100бм1",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 38759
    },
    "transformsFrom": {
      "fromKey": "rk_enrg_95bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2484,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 57,
          "catalog": "loot"
        }
      ],
      "bondsCost": 4929636,
      "reglsCost": 180
    },
    "stats": {
      "damageMin": 2670,
      "damageMax": 2952,
      "range": 1885,
      "energyConsumption": 1283,
      "rateOfFire": 18.7,
      "durability": 1500,
      "weight": 150
    },
    "iconPath": "weapons/rk_enrg_100bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_100bm2",
    "name": "Рк Энрг 100бм2",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 100,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 632812
    },
    "transformsFrom": {
      "fromKey": "rk_enrg_95bm2",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4968,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2484,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 57,
          "catalog": "loot"
        }
      ],
      "bondsCost": 6096384,
      "reglsCost": 90
    },
    "stats": {
      "damageMin": 3749,
      "damageMax": 3981,
      "range": 1885,
      "energyConsumption": 3223,
      "rateOfFire": 11.48,
      "durability": 1500,
      "weight": 150
    },
    "iconPath": "weapons/rk_enrg_100bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_10b",
    "name": "Рк Энрг 10б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 10,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 554
    },
    "craftFromBlueprints": [],
    "description": "Энергетическое орудие, большой уронДля дальнего бояЭффиктивно против существ/роботовЧасть урона поглощают поля",
    "transformsFrom": {
      "fromKey": "rk_enrg_8b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 12,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 12,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 6,
          "catalog": "ore"
        }
      ],
      "bondsCost": 6654
    },
    "stats": {
      "damageMin": 283,
      "damageMax": 313,
      "range": 1200,
      "energyConsumption": 249,
      "rateOfFire": 24.34,
      "durability": 950,
      "weight": 43
    },
    "iconPath": "weapons/rk_enrg_10b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_13b",
    "name": "Рк Энрг 13б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 13,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 843
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_10b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 15,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 15,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 7,
          "catalog": "ore"
        }
      ],
      "bondsCost": 10116
    },
    "stats": {
      "damageMin": 321,
      "damageMax": 355,
      "range": 1200,
      "energyConsumption": 270,
      "rateOfFire": 24.16,
      "durability": 950,
      "weight": 45
    },
    "iconPath": "weapons/rk_enrg_13b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_14b",
    "name": "Рк Энрг 14б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 14,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 1157
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_13b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 16,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 16,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 8,
          "catalog": "ore"
        }
      ],
      "bondsCost": 13884
    },
    "stats": {
      "damageMin": 333,
      "damageMax": 369,
      "range": 1400,
      "energyConsumption": 277,
      "rateOfFire": 24.11,
      "durability": 950,
      "weight": 44
    },
    "iconPath": "weapons/rk_enrg_14b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_16b",
    "name": "Рк Энрг 16б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 16,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 1060
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_14b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 19,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 19,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 9,
          "catalog": "ore"
        }
      ],
      "bondsCost": 12729
    },
    "stats": {
      "damageMin": 359,
      "damageMax": 397,
      "range": 1200,
      "energyConsumption": 291,
      "rateOfFire": 23.98,
      "durability": 950,
      "weight": 46
    },
    "iconPath": "weapons/rk_enrg_16b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_19b",
    "name": "Рк Энрг 19б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 19,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 1693
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_16b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 22,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 22,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 11,
          "catalog": "ore"
        }
      ],
      "bondsCost": 20319
    },
    "stats": {
      "damageMin": 397,
      "damageMax": 439,
      "range": 1200,
      "energyConsumption": 312,
      "rateOfFire": 23.8,
      "durability": 950,
      "weight": 49
    },
    "iconPath": "weapons/rk_enrg_19b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_19bm1",
    "name": "Рк Энрг 19бм1",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 19,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 1321
    },
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели, усиленное",
    "stats": {
      "damageMin": 449,
      "damageMax": 497,
      "range": 1740,
      "energyConsumption": 287,
      "rateOfFire": 25.87,
      "durability": 1425,
      "weight": 39
    },
    "iconPath": "weapons/rk_enrg_19bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_22b",
    "name": "Рк Энрг 22б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 22,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 1880
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_19b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 26,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 26,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 13,
          "catalog": "ore"
        }
      ],
      "bondsCost": 22563
    },
    "stats": {
      "damageMin": 420,
      "damageMax": 465,
      "range": 1400,
      "energyConsumption": 333,
      "rateOfFire": 23.62,
      "durability": 950,
      "weight": 49
    },
    "iconPath": "weapons/rk_enrg_22b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_24b",
    "name": "Рк Энрг 24б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 24,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 1935
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_22b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 28,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 28,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 14,
          "catalog": "ore"
        }
      ],
      "bondsCost": 23223
    },
    "stats": {
      "damageMin": 446,
      "damageMax": 493,
      "range": 1200,
      "energyConsumption": 348,
      "rateOfFire": 23.5,
      "durability": 950,
      "weight": 51
    },
    "iconPath": "weapons/rk_enrg_24b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_27b",
    "name": "Рк Энрг 27б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 27,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 2679
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_24b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 32,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 32,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 16,
          "catalog": "ore"
        }
      ],
      "bondsCost": 32151
    },
    "stats": {
      "damageMin": 485,
      "damageMax": 536,
      "range": 1200,
      "energyConsumption": 370,
      "rateOfFire": 23.32,
      "durability": 950,
      "weight": 54
    },
    "iconPath": "weapons/rk_enrg_27b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_31b",
    "name": "Рк Энрг 31б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 31,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 2781
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_27b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 37,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 37,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 18,
          "catalog": "ore"
        }
      ],
      "bondsCost": 33381
    },
    "stats": {
      "damageMin": 537,
      "damageMax": 594,
      "range": 1200,
      "energyConsumption": 400,
      "rateOfFire": 23.08,
      "durability": 950,
      "weight": 56
    },
    "iconPath": "weapons/rk_enrg_31b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_31bm1",
    "name": "Рк Энрг 31бм1",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 31,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 2623
    },
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_enrg_19bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 111,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 111,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 54,
          "catalog": "ore"
        }
      ],
      "bondsCost": 37773,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 631,
      "damageMax": 697,
      "range": 1740,
      "energyConsumption": 368,
      "rateOfFire": 25.08,
      "durability": 1425,
      "weight": 45
    },
    "iconPath": "weapons/rk_enrg_31bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_35b",
    "name": "Рк Энрг 35б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 35,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 3377
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_31b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 42,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 42,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 21,
          "catalog": "ore"
        }
      ],
      "bondsCost": 40524
    },
    "stats": {
      "damageMin": 591,
      "damageMax": 653,
      "range": 1300,
      "energyConsumption": 431,
      "rateOfFire": 22.84,
      "durability": 950,
      "weight": 61
    },
    "iconPath": "weapons/rk_enrg_35b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_40b",
    "name": "Рк Энрг 40б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "buyPrice": {
      "bonds": 15663
    },
    "sellPrice": {
      "bonds": 3915
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_35b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 48,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 48,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 24,
          "catalog": "ore"
        }
      ],
      "bondsCost": 46989
    },
    "stats": {
      "damageMin": 659,
      "damageMax": 729,
      "range": 1300,
      "energyConsumption": 470,
      "rateOfFire": 22.54,
      "durability": 950,
      "weight": 69
    },
    "iconPath": "weapons/rk_enrg_40b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_40bm1",
    "name": "Рк Энрг 40бм1",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 40,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "buyPrice": {
      "bonds": 16152,
      "regls": 42
    },
    "sellPrice": {
      "bonds": 4038
    },
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_enrg_31bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 144,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 144,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 72,
          "catalog": "ore"
        }
      ],
      "bondsCost": 58146,
      "reglsCost": 4
    },
    "stats": {
      "damageMin": 774,
      "damageMax": 856,
      "range": 1885,
      "energyConsumption": 433,
      "rateOfFire": 24.5,
      "durability": 1425,
      "weight": 55
    },
    "iconPath": "weapons/rk_enrg_40bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_45b",
    "name": "Рк Энрг 45б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 45,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 13000
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_40b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 54,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 54,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 27,
          "catalog": "ore"
        }
      ],
      "bondsCost": 156000
    },
    "stats": {
      "damageMin": 730,
      "damageMax": 807,
      "range": 1300,
      "energyConsumption": 511,
      "rateOfFire": 22.24,
      "durability": 950,
      "weight": 79
    },
    "iconPath": "weapons/rk_enrg_45b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_60b",
    "name": "Рк Энрг 60б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 8576
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_45b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 72,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 36,
          "catalog": "ore"
        }
      ],
      "bondsCost": 102915
    },
    "stats": {
      "damageMin": 990,
      "damageMax": 1095,
      "range": 1300,
      "energyConsumption": 639,
      "rateOfFire": 21.33,
      "durability": 950,
      "weight": 91
    },
    "iconPath": "weapons/rk_enrg_60b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_60bm1",
    "name": "Рк Энрг 60бм1",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 60,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 8576
    },
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_enrg_40bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 216,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 108,
          "catalog": "ore"
        }
      ],
      "bondsCost": 123498,
      "reglsCost": 9
    },
    "stats": {
      "damageMin": 1120,
      "damageMax": 1237,
      "range": 1885,
      "energyConsumption": 588,
      "rateOfFire": 23.18,
      "durability": 1500,
      "weight": 72
    },
    "iconPath": "weapons/rk_enrg_60bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_6b",
    "name": "Рк Энрг 6б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 6,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 307
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "stats": {
      "damageMin": 244,
      "damageMax": 269,
      "range": 1000,
      "energyConsumption": 222,
      "rateOfFire": 24.58,
      "durability": 950,
      "weight": 40
    },
    "iconPath": "weapons/rk_enrg_6b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_70b",
    "name": "Рк Энрг 70б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "buyPrice": {
      "bonds": 66000
    },
    "sellPrice": {
      "bonds": 16500
    },
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_60b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 84,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 42,
          "catalog": "ore"
        }
      ],
      "bondsCost": 198000
    },
    "stats": {
      "damageMin": 1156,
      "damageMax": 1278,
      "range": 1300,
      "energyConsumption": 730,
      "rateOfFire": 20.73,
      "durability": 950,
      "weight": 100
    },
    "iconPath": "weapons/rk_enrg_70b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_70bm1",
    "name": "Рк Энрг 70бм1",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 70,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "buyPrice": {
      "bonds": 66000,
      "regls": 140
    },
    "sellPrice": {
      "bonds": 16500
    },
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_enrg_70b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 252,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 126,
          "catalog": "ore"
        }
      ],
      "bondsCost": 237600,
      "reglsCost": 24
    },
    "stats": {
      "damageMin": 1307,
      "damageMax": 1445,
      "range": 1885,
      "energyConsumption": 672,
      "rateOfFire": 22.53,
      "durability": 1500,
      "weight": 80
    },
    "iconPath": "weapons/rk_enrg_70bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_80b",
    "name": "Рк Энрг 80б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 24500
    },
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "stats": {
      "damageMin": 1332,
      "damageMax": 1473,
      "range": 1300,
      "energyConsumption": 827,
      "rateOfFire": 20.13,
      "durability": 950,
      "weight": 110
    },
    "iconPath": "weapons/rk_enrg_80b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_80bm1",
    "name": "Рк Энрг 80бм1",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 80,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 24500
    },
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_enrg_70bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 288,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 144,
          "catalog": "ore"
        }
      ],
      "bondsCost": 352800,
      "reglsCost": 72
    },
    "stats": {
      "damageMin": 1506,
      "damageMax": 1665,
      "range": 1885,
      "energyConsumption": 761,
      "rateOfFire": 21.88,
      "durability": 1500,
      "weight": 88
    },
    "iconPath": "weapons/rk_enrg_80bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_8b",
    "name": "Рк Энрг 8б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 8,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 362
    },
    "craftFromBlueprints": [],
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_6b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 9,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 9,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 4,
          "catalog": "ore"
        }
      ],
      "bondsCost": 4353
    },
    "stats": {
      "damageMin": 269,
      "damageMax": 297,
      "range": 1200,
      "energyConsumption": 235,
      "rateOfFire": 24.46,
      "durability": 950,
      "weight": 42
    },
    "iconPath": "weapons/rk_enrg_8b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_90b",
    "name": "Рк Энрг 90б",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 30625
    },
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели",
    "transformsFrom": {
      "fromKey": "rk_enrg_80b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 115,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 57,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 21,
          "catalog": "loot"
        }
      ],
      "bondsCost": 352800
    },
    "stats": {
      "damageMin": 1519,
      "damageMax": 1679,
      "range": 1300,
      "energyConsumption": 930,
      "rateOfFire": 19.52,
      "durability": 950,
      "weight": 142
    },
    "iconPath": "weapons/rk_enrg_90b.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_90bm1",
    "name": "Рк Энрг 90бм1",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 30625
    },
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_enrg_80bm1",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 621,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 621,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 306,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 63,
          "catalog": "loot"
        }
      ],
      "bondsCost": 762048,
      "reglsCost": 36
    },
    "stats": {
      "damageMin": 1717,
      "damageMax": 1898,
      "range": 1885,
      "energyConsumption": 856,
      "rateOfFire": 21.22,
      "durability": 1500,
      "weight": 114
    },
    "iconPath": "weapons/rk_enrg_90bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_90bm2",
    "name": "Рк Энрг 90бм2",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 90,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "buyPrice": {
      "bonds": 2000000,
      "regls": 70
    },
    "sellPrice": {
      "bonds": 500000
    },
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели, усиленное",
    "stats": {
      "damageMin": 2411,
      "damageMax": 2560,
      "range": 1885,
      "energyConsumption": 2149,
      "rateOfFire": 13.03,
      "durability": 1500,
      "weight": 114
    },
    "iconPath": "weapons/rk_enrg_90bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_95bm1",
    "name": "Рк Энрг 95бм1",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 34453
    },
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_enrg_90b",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2070,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 48,
          "catalog": "loot"
        }
      ],
      "bondsCost": 4108032,
      "reglsCost": 120
    },
    "stats": {
      "damageMin": 2289,
      "damageMax": 2530,
      "range": 1885,
      "energyConsumption": 1112,
      "rateOfFire": 19.63,
      "durability": 1500,
      "weight": 131
    },
    "iconPath": "weapons/rk_enrg_95bm1.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  },
  {
    "key": "rk_enrg_95bm2",
    "name": "Рк Энрг 95бм2",
    "model": "Рк Энрг",
    "category": "rk",
    "requiredLevel": 95,
    "slot": "Орудие",
    "group": "Рк, Рк энрг",
    "sellPrice": {
      "bonds": 562500
    },
    "description": "Оружие средней скорострельности, падение урона вблизи, основной удар по полям цели, усиленное",
    "transformsFrom": {
      "fromKey": "rk_enrg_90bm2",
      "ingredients": [
        {
          "key": "kristall_siniy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_zelenyy",
          "count": 4140,
          "catalog": "ore"
        },
        {
          "key": "kristall_krasnyy",
          "count": 2070,
          "catalog": "ore"
        },
        {
          "key": "zakhvat",
          "count": 48,
          "catalog": "loot"
        }
      ],
      "bondsCost": 5080320,
      "reglsCost": 60
    },
    "stats": {
      "damageMin": 3213,
      "damageMax": 3412,
      "range": 1885,
      "energyConsumption": 2793,
      "rateOfFire": 12.05,
      "durability": 1500,
      "weight": 131
    },
    "iconPath": "weapons/rk_enrg_95bm2.webp",
    "wikiUrl": "https://new.mechs.su/?page_id=3384"
  }
] as const satisfies readonly Weapon[];
