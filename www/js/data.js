import { EXTRA_SOURCE_LINKS } from "./growth-diet.js";
import { SYMPTOM_SOURCE_LINKS } from "./symptoms.js";
import { getWeekTodos } from "./week-todos.js";
/** Weekly content. Weeks 20 and 25 keep the confirmed design wording. Other weeks use checkable public sources. */

export const SOURCE_LINKS = Object.assign({
  dtPrenatal: {
    title: "大同市卫生健康委员会《产前检查》",
    url: "https://www.dt.gov.cn/dtszf/hyzcwj/202311/fb0698ab686b4d5fb41b0d9b9d98937a.shtml",
  },
  nhsMovements: {
    title: "英国 NHS《Your baby's movements》",
    url: "https://www.nhs.uk/pregnancy/keeping-well/your-babys-movements/",
  },
  nhsBleeding: {
    title: "英国 NHS《Vaginal bleeding in pregnancy》",
    url: "https://www.nhs.uk/pregnancy/common-symptoms/vaginal-bleeding/",
  },
  acogGrowth: {
    title: "美国 ACOG《How Your Fetus Grows During Pregnancy》",
    url: "https://www.acog.org/womens-health/faqs/how-your-fetus-grows-during-pregnancy",
  },
  nhsDueDate: {
    title: "英国 NHS《Due date calculator》",
    url: "https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/",
  },
  nhsWeek4: {
    title: "英国 NHS 孕周指南《Week 4》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-4/",
  },
  nhsWeek5: {
    title: "英国 NHS 孕周指南《Week 5》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-5/",
  },
  nhsWeek6: {
    title: "英国 NHS 孕周指南《Week 6》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-6/",
  },
  nhsWeek7: {
    title: "英国 NHS 孕周指南《Week 7》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-7/",
  },
  nhsWeek8: {
    title: "英国 NHS 孕周指南《Week 8》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-8/",
  },
  nhsWeek9: {
    title: "英国 NHS 孕周指南《Week 9》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-9/",
  },
  nhsWeek10: {
    title: "英国 NHS 孕周指南《Week 10》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-10/",
  },
  nhsWeek11: {
    title: "英国 NHS 孕周指南《Week 11》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-11/",
  },
  nhsWeek12: {
    title: "英国 NHS 孕周指南《Week 12》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-12/",
  },
  nhsWeek13: {
    title: "英国 NHS 孕周指南《Week 13》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-13/",
  },
  nhsWeek14: {
    title: "英国 NHS 孕周指南《Week 14》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-14/",
  },
  nhsWeek15: {
    title: "英国 NHS 孕周指南《Week 15》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-15/",
  },
  nhsWeek16: {
    title: "英国 NHS 孕周指南《Week 16》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-16/",
  },
  nhsWeek17: {
    title: "英国 NHS 孕周指南《Week 17》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-17/",
  },
  nhsWeek18: {
    title: "英国 NHS 孕周指南《Week 18》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-18/",
  },
  nhsWeek19: {
    title: "英国 NHS 孕周指南《Week 19》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-19/",
  },
  nhsWeek20: {
    title: "英国 NHS 孕周指南《Week 20》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-20/",
  },
  nhsWeek21: {
    title: "英国 NHS 孕周指南《Week 21》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-21/",
  },
  nhsWeek22: {
    title: "英国 NHS 孕周指南《Week 22》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-22/",
  },
  nhsWeek23: {
    title: "英国 NHS 孕周指南《Week 23》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-23/",
  },
  nhsWeek24: {
    title: "英国 NHS 孕周指南《Week 24》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-24/",
  },
  nhsWeek25: {
    title: "英国 NHS 孕周指南《Week 25》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-25/",
  },
  nhsWeek26: {
    title: "英国 NHS 孕周指南《Week 26》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-26/",
  },
  nhsWeek27: {
    title: "英国 NHS 孕周指南《Week 27》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-27/",
  },
  nhsWeek28: {
    title: "英国 NHS 孕周指南《Week 28》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-28/",
  },
  nhsWeek29: {
    title: "英国 NHS 孕周指南《Week 29》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-29/",
  },
  nhsWeek30: {
    title: "英国 NHS 孕周指南《Week 30》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-30/",
  },
  nhsWeek31: {
    title: "英国 NHS 孕周指南《Week 31》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-31/",
  },
  nhsWeek32: {
    title: "英国 NHS 孕周指南《Week 32》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-32/",
  },
  nhsWeek33: {
    title: "英国 NHS 孕周指南《Week 33》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-33/",
  },
  nhsWeek34: {
    title: "英国 NHS 孕周指南《Week 34》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-34/",
  },
  nhsWeek35: {
    title: "英国 NHS 孕周指南《Week 35》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-35/",
  },
  nhsWeek36: {
    title: "英国 NHS 孕周指南《Week 36》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-36/",
  },
  nhsWeek37: {
    title: "英国 NHS 孕周指南《Week 37》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-37/",
  },
  nhsWeek38: {
    title: "英国 NHS 孕周指南《Week 38》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-38/",
  },
  nhsWeek39: {
    title: "英国 NHS 孕周指南《Week 39》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-39/",
  },
  nhsWeek40: {
    title: "英国 NHS 孕周指南《Week 40》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-40/",
  },
  nhsWeek41: {
    title: "英国 NHS 孕周指南《Week 41》",
    url: "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-41/",
  },

  nhcMaternalLaw: {
    title: "国家卫生健康委公布的《中华人民共和国母婴保健法实施办法》",
    url: "https://www.nhc.gov.cn/fzs/c100048/202303/bc5e8bb6c90e4f9e9059b039736bd165.shtml",
  },
  cmaPrenatal2018: {
    title: "中华医学会妇产科学分会《孕前和孕期保健指南（2018）》（武汉市卫生健康委员会页面）",
    url: "https://wjw.wuhan.gov.cn/ztzl_28/fyjkkp/ycbj/202005/t20200518_1323121.shtml",
  },
  whoAnc2016: {
    title: "WHO《WHO recommendations on antenatal care for a positive pregnancy experience》",
    url: "https://www.who.int/publications/i/item/9789241549912",
  },
}, EXTRA_SOURCE_LINKS, SYMPTOM_SOURCE_LINKS);

/**
 * Content keyed by pregnancy week number (0–42).
 */
export const WEEK_CONTENT = {
  0: {
    "todos": [
      {
        "id": "early-book",
        "title": "确认妊娠后，建立孕期保健档案",
        "icon": "check",
        "sourceDetail": "确定妊娠后，携带身份证及产检资料到居住地辖区基层医疗机构领取母子健康手册、建档。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "nhcMaternalLaw", "cmaPrenatal2018"]},
      {
        "id": "early-first",
        "title": "了解第一次产检安排在妊娠 6–13 周＋6 天",
        "icon": "clip",
        "sourceDetail": "《母婴保健法实施办法》要求为孕产妇建立保健手册（卡）并定期产前检查。大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均推荐第一次产前检查在妊娠 6－13 周＋6 天。这一阶段（孕 0–5 周）可先了解建档和首次产检的时间。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "nhcMaternalLaw", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "孕周从末次月经第一天起算。",
        "妊娠通常在末次月经后约 2 周开始，因此孕 0–3 周多处于受精前后，一般还没有可单独描述的胎儿发育。"
      ],
      "sourceTitle": "孕周从末次月经第一天起算",
      "sourceDetail": "正常妊娠从末次月经第一天起约 40 周。妊娠通常假定在末次月经后 2 周开始，所以孕周起算时包含这两周。",
      "source": "acogGrowth"
    },
    "mom": {
      "lines": [
        "这一阶段可能还看不出怀孕，也可能没有任何症状。",
        "若之后月经推迟或怀疑怀孕，可再确认，并了解建档安排。"
      ],
      "sourceTitle": "早期可能还没有症状",
      "sourceDetail": "英国 NHS 孕 4 周页面写明，开始时可能完全没有症状，并且孕周从末次月经第一天开始计算。孕 0–3 周沿用这一早期说明，不另写每周不同的变化。",
      "source": "nhsWeek4"
    },
    "combined": false
  },
  1: {
    "todos": [
      {
        "id": "early-book",
        "title": "确认妊娠后，建立孕期保健档案",
        "icon": "check",
        "sourceDetail": "确定妊娠后，携带身份证及产检资料到居住地辖区基层医疗机构领取母子健康手册、建档。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "nhcMaternalLaw", "cmaPrenatal2018"]},
      {
        "id": "early-first",
        "title": "了解第一次产检安排在妊娠 6–13 周＋6 天",
        "icon": "clip",
        "sourceDetail": "《母婴保健法实施办法》要求为孕产妇建立保健手册（卡）并定期产前检查。大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均推荐第一次产前检查在妊娠 6－13 周＋6 天。这一阶段（孕 0–5 周）可先了解建档和首次产检的时间。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "nhcMaternalLaw", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "孕周从末次月经第一天起算。",
        "妊娠通常在末次月经后约 2 周开始，因此孕 0–3 周多处于受精前后，一般还没有可单独描述的胎儿发育。"
      ],
      "sourceTitle": "孕周从末次月经第一天起算",
      "sourceDetail": "正常妊娠从末次月经第一天起约 40 周。妊娠通常假定在末次月经后 2 周开始，所以孕周起算时包含这两周。",
      "source": "acogGrowth"
    },
    "mom": {
      "lines": [
        "这一阶段可能还看不出怀孕，也可能没有任何症状。",
        "若之后月经推迟或怀疑怀孕，可再确认，并了解建档安排。"
      ],
      "sourceTitle": "早期可能还没有症状",
      "sourceDetail": "英国 NHS 孕 4 周页面写明，开始时可能完全没有症状，并且孕周从末次月经第一天开始计算。孕 0–3 周沿用这一早期说明，不另写每周不同的变化。",
      "source": "nhsWeek4"
    },
    "combined": false
  },
  2: {
    "todos": [
      {
        "id": "early-book",
        "title": "确认妊娠后，建立孕期保健档案",
        "icon": "check",
        "sourceDetail": "确定妊娠后，携带身份证及产检资料到居住地辖区基层医疗机构领取母子健康手册、建档。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "nhcMaternalLaw", "cmaPrenatal2018"]},
      {
        "id": "early-first",
        "title": "了解第一次产检安排在妊娠 6–13 周＋6 天",
        "icon": "clip",
        "sourceDetail": "《母婴保健法实施办法》要求为孕产妇建立保健手册（卡）并定期产前检查。大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均推荐第一次产前检查在妊娠 6－13 周＋6 天。这一阶段（孕 0–5 周）可先了解建档和首次产检的时间。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "nhcMaternalLaw", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "孕周从末次月经第一天起算。",
        "妊娠通常在末次月经后约 2 周开始，因此孕 0–3 周多处于受精前后，一般还没有可单独描述的胎儿发育。"
      ],
      "sourceTitle": "孕周从末次月经第一天起算",
      "sourceDetail": "正常妊娠从末次月经第一天起约 40 周。妊娠通常假定在末次月经后 2 周开始，所以孕周起算时包含这两周。",
      "source": "acogGrowth"
    },
    "mom": {
      "lines": [
        "这一阶段可能还看不出怀孕，也可能没有任何症状。",
        "若之后月经推迟或怀疑怀孕，可再确认，并了解建档安排。"
      ],
      "sourceTitle": "早期可能还没有症状",
      "sourceDetail": "英国 NHS 孕 4 周页面写明，开始时可能完全没有症状，并且孕周从末次月经第一天开始计算。孕 0–3 周沿用这一早期说明，不另写每周不同的变化。",
      "source": "nhsWeek4"
    },
    "combined": false
  },
  3: {
    "todos": [
      {
        "id": "early-book",
        "title": "确认妊娠后，建立孕期保健档案",
        "icon": "check",
        "sourceDetail": "确定妊娠后，携带身份证及产检资料到居住地辖区基层医疗机构领取母子健康手册、建档。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "nhcMaternalLaw", "cmaPrenatal2018"]},
      {
        "id": "early-first",
        "title": "了解第一次产检安排在妊娠 6–13 周＋6 天",
        "icon": "clip",
        "sourceDetail": "《母婴保健法实施办法》要求为孕产妇建立保健手册（卡）并定期产前检查。大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均推荐第一次产前检查在妊娠 6－13 周＋6 天。这一阶段（孕 0–5 周）可先了解建档和首次产检的时间。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "nhcMaternalLaw", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "孕周从末次月经第一天起算。",
        "妊娠通常在末次月经后约 2 周开始，因此孕 0–3 周多处于受精前后，一般还没有可单独描述的胎儿发育。"
      ],
      "sourceTitle": "孕周从末次月经第一天起算",
      "sourceDetail": "正常妊娠从末次月经第一天起约 40 周。妊娠通常假定在末次月经后 2 周开始，所以孕周起算时包含这两周。",
      "source": "acogGrowth"
    },
    "mom": {
      "lines": [
        "这一阶段可能还看不出怀孕，也可能没有任何症状。",
        "若之后月经推迟或怀疑怀孕，可再确认，并了解建档安排。"
      ],
      "sourceTitle": "早期可能还没有症状",
      "sourceDetail": "英国 NHS 孕 4 周页面写明，开始时可能完全没有症状，并且孕周从末次月经第一天开始计算。孕 0–3 周沿用这一早期说明，不另写每周不同的变化。",
      "source": "nhsWeek4"
    },
    "combined": false
  },
  4: {
    "todos": [
      {
        "id": "early-book",
        "title": "确认妊娠后，建立孕期保健档案",
        "icon": "check",
        "sourceDetail": "确定妊娠后，携带身份证及产检资料到居住地辖区基层医疗机构领取母子健康手册、建档。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "nhcMaternalLaw", "cmaPrenatal2018"]},
      {
        "id": "early-first",
        "title": "了解第一次产检安排在妊娠 6–13 周＋6 天",
        "icon": "clip",
        "sourceDetail": "《母婴保健法实施办法》要求为孕产妇建立保健手册（卡）并定期产前检查。大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均推荐第一次产前检查在妊娠 6－13 周＋6 天。这一阶段（孕 0–5 周）可先了解建档和首次产检的时间。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "nhcMaternalLaw", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "胚胎受到充满液体的羊膜囊保护，并与提供营养的卵黄囊相连。",
        "外层以后会发育成胎盘，为宝宝提供氧气和营养。"
      ],
      "sourceTitle": "羊膜囊与卵黄囊",
      "sourceDetail": "胚胎受到充满液体的羊膜囊保护，并与提供营养的卵黄囊相连；外层以后会发育成胎盘。",
      "source": "nhsWeek4"
    },
    "mom": {
      "lines": [
        "这时可能还看不出怀孕，也可能还没有任何症状。",
        "孕周从末次月经第一天开始计算。"
      ],
      "sourceTitle": "可能还看不出怀孕",
      "sourceDetail": "这时可能还看不出怀孕，也可能还没有任何症状。孕周从末次月经第一天开始计算。",
      "source": "nhsWeek4"
    },
    "combined": false
  },
  5: {
    "todos": [
      {
        "id": "early-book",
        "title": "确认妊娠后，建立孕期保健档案",
        "icon": "check",
        "sourceDetail": "确定妊娠后，携带身份证及产检资料到居住地辖区基层医疗机构领取母子健康手册、建档。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "nhcMaternalLaw", "cmaPrenatal2018"]},
      {
        "id": "early-first",
        "title": "了解第一次产检安排在妊娠 6–13 周＋6 天",
        "icon": "clip",
        "sourceDetail": "《母婴保健法实施办法》要求为孕产妇建立保健手册（卡）并定期产前检查。大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均推荐第一次产前检查在妊娠 6－13 周＋6 天。这一阶段（孕 0–5 周）可先了解建档和首次产检的时间。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "nhcMaternalLaw", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "面部开始成形，大脑和脊髓正在迅速形成。",
        "胎盘正在形成，之后会为宝宝提供营养和氧气，并带走废物。"
      ],
      "sourceTitle": "面部、大脑和脊髓开始形成",
      "sourceDetail": "面部开始成形；大脑和脊髓正在迅速形成。胎盘正在形成。",
      "source": "nhsWeek5"
    },
    "mom": {
      "lines": [
        "很多人在孕 5 周左右意识到自己怀孕，可能发现月经推迟，或觉得有些不适。",
        "得知怀孕可能令人兴奋，有担忧也很正常。不要把担忧放在心里，可以和医生谈谈。"
      ],
      "sourceTitle": "可能发现月经推迟",
      "sourceDetail": "很多人在孕 5 周左右意识到自己怀孕。得知怀孕时有担忧也很正常，可以和医生谈谈。",
      "source": "nhsWeek5"
    },
    "combined": false
  },
  6: {
    "todos": [
      {
        "id": "s1-checkup",
        "title": "安排第一次产检（妊娠 6–13 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第一次检查包括建立孕期保健手册、确定孕周、推算预产期，以及血常规、尿常规、血型等检查。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s1-folate",
        "title": "了解这一阶段持续补充叶酸的建议",
        "icon": "clip",
        "sourceDetail": "大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均写明：持续补充叶酸 0.4–0.8mg/d 至孕三个月。WHO《antenatal care》亦建议孕期补充铁剂和叶酸。具体是否补充、如何补充，请遵医嘱。本应用不另列 WHO 的 8 次产检时间表。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "whoAnc2016"]}
    ],
    "baby": {
      "lines": [
        "手臂和腿开始形成，称为肢芽。",
        "耳朵将来所在的位置出现小凹陷，心脏和头部所在的位置也开始隆起。"
      ],
      "sourceTitle": "肢芽开始形成",
      "sourceDetail": "手臂和腿开始形成，称为肢芽；耳朵将来所在的位置出现小凹陷。",
      "source": "nhsWeek6"
    },
    "mom": {
      "lines": [
        "孕吐一天中任何时候都可能出现，通常在刚醒来时更明显。"
      ],
      "sourceTitle": "孕吐可能出现",
      "sourceDetail": "孕吐一天中任何时候都可能出现，通常在刚醒来时更明显。",
      "source": "nhsWeek6"
    },
    "combined": false
  },
  7: {
    "todos": [
      {
        "id": "s1-checkup",
        "title": "安排第一次产检（妊娠 6–13 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第一次检查包括建立孕期保健手册、确定孕周、推算预产期，以及血常规、尿常规、血型等检查。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s1-folate",
        "title": "了解这一阶段持续补充叶酸的建议",
        "icon": "clip",
        "sourceDetail": "大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均写明：持续补充叶酸 0.4–0.8mg/d 至孕三个月。WHO《antenatal care》亦建议孕期补充铁剂和叶酸。具体是否补充、如何补充，请遵医嘱。本应用不另列 WHO 的 8 次产检时间表。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "whoAnc2016"]}
    ],
    "baby": {
      "lines": [
        "大脑比身体其他部分长得更快。",
        "肢芽开始形成以后构成手臂和腿骨骼的软骨，手臂末端以后会变成小手。"
      ],
      "sourceTitle": "大脑快速生长，肢芽开始形成软骨",
      "sourceDetail": "大脑比身体其他部分长得更快；肢芽开始形成软骨，手臂末端以后会变成小手。",
      "source": "nhsWeek7"
    },
    "mom": {
      "lines": [
        "体内的血液比之前增多，之后还会继续增加，以便为子宫和宝宝输送氧气和营养。",
        "这可能让人比平时更容易口渴。"
      ],
      "sourceTitle": "血量增加，可能更容易口渴",
      "sourceDetail": "体内的血液增多，以便为子宫和宝宝输送氧气和营养，这可能让人比平时更容易口渴。",
      "source": "nhsWeek7"
    },
    "combined": false
  },
  8: {
    "todos": [
      {
        "id": "s1-checkup",
        "title": "安排第一次产检（妊娠 6–13 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第一次检查包括建立孕期保健手册、确定孕周、推算预产期，以及血常规、尿常规、血型等检查。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s1-folate",
        "title": "了解这一阶段持续补充叶酸的建议",
        "icon": "clip",
        "sourceDetail": "大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均写明：持续补充叶酸 0.4–0.8mg/d 至孕三个月。WHO《antenatal care》亦建议孕期补充铁剂和叶酸。具体是否补充、如何补充，请遵医嘱。本应用不另列 WHO 的 8 次产检时间表。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "whoAnc2016"]}
    ],
    "baby": {
      "lines": [
        "头部开始稍微伸展开，手臂和腿都在变长。",
        "大约在这时，胚胎开始称为胎儿。"
      ],
      "sourceTitle": "胚胎开始称为胎儿",
      "sourceDetail": "头部开始稍微伸展开，手臂和腿都在变长。大约在这时，胚胎开始称为胎儿。",
      "source": "nhsWeek8"
    },
    "mom": {
      "lines": [
        "胎盘正在准备为宝宝提供营养和氧气，并带走废物。",
        "有时会感到焦虑或有压力。照顾好自己，尽量多休息。"
      ],
      "sourceTitle": "胎盘正在准备接手营养供给",
      "sourceDetail": "胎盘正在准备为宝宝提供营养和氧气，并带走废物。有时会感到焦虑或有压力，尽量多休息。",
      "source": "nhsWeek8"
    },
    "combined": false
  },
  9: {
    "todos": [
      {
        "id": "s1-checkup",
        "title": "安排第一次产检（妊娠 6–13 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第一次检查包括建立孕期保健手册、确定孕周、推算预产期，以及血常规、尿常规、血型等检查。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s1-folate",
        "title": "了解这一阶段持续补充叶酸的建议",
        "icon": "clip",
        "sourceDetail": "大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均写明：持续补充叶酸 0.4–0.8mg/d 至孕三个月。WHO《antenatal care》亦建议孕期补充铁剂和叶酸。具体是否补充、如何补充，请遵医嘱。本应用不另列 WHO 的 8 次产检时间表。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "whoAnc2016"]}
    ],
    "baby": {
      "lines": [
        "面部更易辨认，眼睛有眼睑保护，并已有小嘴。",
        "心脏、大脑、肺、肾和肠等主要内器官正在发育，骨骼开始形成。"
      ],
      "sourceTitle": "主要内器官正在发育",
      "sourceDetail": "面部更易辨认。心脏、大脑、肺、肾和肠等主要内器官正在发育，骨骼开始形成。",
      "source": "nhsWeek9"
    },
    "mom": {
      "lines": [
        "孕早期激素水平较高，有人形容这段时间像情绪过山车。",
        "尽量多休息，并接受别人提供的帮助。"
      ],
      "sourceTitle": "情绪可能起伏较大",
      "sourceDetail": "孕早期激素水平较高，有人形容这段时间像情绪过山车。尽量多休息。",
      "source": "nhsWeek9"
    },
    "combined": false
  },
  10: {
    "todos": [
      {
        "id": "s1-checkup",
        "title": "安排第一次产检（妊娠 6–13 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第一次检查包括建立孕期保健手册、确定孕周、推算预产期，以及血常规、尿常规、血型等检查。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s1-folate",
        "title": "了解这一阶段持续补充叶酸的建议",
        "icon": "clip",
        "sourceDetail": "大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均写明：持续补充叶酸 0.4–0.8mg/d 至孕三个月。WHO《antenatal care》亦建议孕期补充铁剂和叶酸。具体是否补充、如何补充，请遵医嘱。本应用不另列 WHO 的 8 次产检时间表。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "whoAnc2016"]}
    ],
    "baby": {
      "lines": [
        "宝宝会做出急促的动作，这些动作可以在超声检查中看到。",
        "面部比例更清楚，眼睛半闭，但已能对光线作出反应。"
      ],
      "sourceTitle": "动作可以在超声检查中看到",
      "sourceDetail": "宝宝会做出急促的动作，这些动作可以在超声检查中看到。眼睛半闭，但已能对光线作出反应。",
      "source": "nhsWeek10"
    },
    "mom": {
      "lines": [
        "可能感到腹胀，这与激素有关。",
        "孕激素会放松子宫肌肉，也会让消化道肌肉变松，可能引起胃灼热等不适。"
      ],
      "sourceTitle": "可能腹胀或胃灼热",
      "sourceDetail": "可能感到腹胀。孕激素会让消化道肌肉变松，可能引起胃灼热等不适。",
      "source": "nhsWeek10"
    },
    "combined": false
  },
  11: {
    "todos": [
      {
        "id": "s1-checkup",
        "title": "安排第一次产检（妊娠 6–13 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第一次检查包括建立孕期保健手册、确定孕周、推算预产期，以及血常规、尿常规、血型等检查。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s1-folate",
        "title": "了解这一阶段持续补充叶酸的建议",
        "icon": "clip",
        "sourceDetail": "大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均写明：持续补充叶酸 0.4–0.8mg/d 至孕三个月。WHO《antenatal care》亦建议孕期补充铁剂和叶酸。具体是否补充、如何补充，请遵医嘱。本应用不另列 WHO 的 8 次产检时间表。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "whoAnc2016"]}
    ],
    "baby": {
      "lines": [
        "手指和脚趾正在分开，并出现细小的指甲和耳朵。",
        "宝宝已在子宫内活动，但通常还要再过几周才能感觉到。"
      ],
      "sourceTitle": "手指和脚趾正在分开",
      "sourceDetail": "手指和脚趾正在分开。宝宝已在子宫内活动，但通常还要再过几周才能感觉到。",
      "source": "nhsWeek11"
    },
    "mom": {
      "lines": [
        "腹部开始隆起时，肌肉和韧带被拉伸，可能引起腹部周围疼痛。如果疼得很厉害，请尽快就医。",
        "血量增加可能让人感到热、出汗或头晕，这时适合休息。"
      ],
      "sourceTitle": "腹部可能因拉伸而疼痛",
      "sourceDetail": "肌肉和韧带被拉伸，可能引起腹部周围疼痛。如果疼得很厉害，请尽快就医。",
      "source": "nhsWeek11"
    },
    "combined": false
  },
  12: {
    "todos": [
      {
        "id": "s1-checkup",
        "title": "安排第一次产检（妊娠 6–13 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第一次检查包括建立孕期保健手册、确定孕周、推算预产期，以及血常规、尿常规、血型等检查。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s1-folate",
        "title": "了解这一阶段持续补充叶酸的建议",
        "icon": "clip",
        "sourceDetail": "大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均写明：持续补充叶酸 0.4–0.8mg/d 至孕三个月。WHO《antenatal care》亦建议孕期补充铁剂和叶酸。具体是否补充、如何补充，请遵医嘱。本应用不另列 WHO 的 8 次产检时间表。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "whoAnc2016"]}
    ],
    "baby": {
      "lines": [
        "内器官和肌肉继续生长，超声检查可以听到胎心。",
        "骨骼正在由组织逐渐变硬成骨。"
      ],
      "sourceTitle": "超声检查可以听到胎心",
      "sourceDetail": "内器官和肌肉继续生长，超声检查可以听到胎心。骨骼正在逐渐变硬成骨。",
      "source": "nhsWeek12"
    },
    "mom": {
      "lines": [
        "胎盘多半已接替卵黄囊为宝宝提供营养，之后激素水平可能会平稳一些。",
        "腰围可能变粗，乳房可能变大。"
      ],
      "sourceTitle": "胎盘多半已接替营养供给",
      "sourceDetail": "胎盘多半已接替卵黄囊为宝宝提供营养，之后激素水平可能会平稳一些。",
      "source": "nhsWeek12"
    },
    "combined": false
  },
  13: {
    "todos": [
      {
        "id": "s1-checkup",
        "title": "安排第一次产检（妊娠 6–13 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第一次检查包括建立孕期保健手册、确定孕周、推算预产期，以及血常规、尿常规、血型等检查。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s1-folate",
        "title": "了解这一阶段持续补充叶酸的建议",
        "icon": "clip",
        "sourceDetail": "大同市卫生健康委员会与《孕前和孕期保健指南（2018）》均写明：持续补充叶酸 0.4–0.8mg/d 至孕三个月。WHO《antenatal care》亦建议孕期补充铁剂和叶酸。具体是否补充、如何补充，请遵医嘱。本应用不另列 WHO 的 8 次产检时间表。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "whoAnc2016"]}
    ],
    "baby": {
      "lines": [
        "宝宝在活动。起初动作急促、不规则，之后逐渐显得更有目的。",
        "有的宝宝会在子宫内吮吸拇指，这有助于发展吮吸反射。"
      ],
      "sourceTitle": "宝宝在活动",
      "sourceDetail": "宝宝在活动，动作起初急促、不规则，之后逐渐显得更有目的。可能要到 17 周左右才感觉到胎动。",
      "source": "nhsWeek13"
    },
    "mom": {
      "lines": [
        "随着子宫向上向外生长，可能开始显出小小的孕肚。",
        "如果之前小便次数增多，这时可能减少，因为子宫离开了膀胱。"
      ],
      "sourceTitle": "可能开始显出孕肚",
      "sourceDetail": "随着子宫向上向外生长，可能开始显出小小的孕肚。之前小便次数增多的情况这时可能减少。",
      "source": "nhsWeek13"
    },
    "combined": false
  },
  14: {
    "todos": [
      {
        "id": "s2-checkup",
        "title": "安排第二次产检（妊娠 14–19 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第二次检查包括分析首次产前检查的结果、血压及体重、宫底高度、胎心率。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s2-screen",
        "title": "了解中孕期胎儿非整倍体筛查的意义",
        "icon": "clip",
        "sourceDetail": "健康教育及指导包括中孕期胎儿非整倍体筛查的意义。可在产检时向医生了解。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]},
      {
        "id": "s2-calcium",
        "title": "了解这一阶段开始补充钙剂的建议",
        "icon": "clip",
        "sourceDetail": "《孕前和孕期保健指南（2018）》在妊娠 14–19 周＋6 天阶段写明：开始常规补充钙剂 0.6～1.5 g/d。具体是否补充、如何补充，请遵医嘱。",
        "source": "cmaPrenatal2018"
      }
    ],
    "baby": {
      "lines": [
        "宝宝在踢动，但这时通常还感觉不到。",
        "宝宝会吞入少量羊水，经肾处理后又以尿液排出。"
      ],
      "sourceTitle": "宝宝在踢动，但通常还感觉不到",
      "sourceDetail": "宝宝在踢动，但这时通常还感觉不到。助产士也许能用放在腹部的手持仪器听到胎心。",
      "source": "nhsWeek14"
    },
    "mom": {
      "lines": [
        "胎盘负责输送营养、氧气和激素，并带走废物。",
        "妈妈的血液和宝宝的血液在胎盘中靠近，但并不混合。",
        "可能注意到内衣上有黄色痕迹，这多半是初乳。"
      ],
      "sourceTitle": "胎盘输送营养并带走废物",
      "sourceDetail": "胎盘负责输送营养、氧气和激素，并带走废物。妈妈的血液和宝宝的血液在胎盘中靠近，但并不混合。",
      "source": "nhsWeek14"
    },
    "combined": false
  },
  15: {
    "todos": [
      {
        "id": "s2-checkup",
        "title": "安排第二次产检（妊娠 14–19 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第二次检查包括分析首次产前检查的结果、血压及体重、宫底高度、胎心率。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s2-screen",
        "title": "了解中孕期胎儿非整倍体筛查的意义",
        "icon": "clip",
        "sourceDetail": "健康教育及指导包括中孕期胎儿非整倍体筛查的意义。可在产检时向医生了解。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]},
      {
        "id": "s2-calcium",
        "title": "了解这一阶段开始补充钙剂的建议",
        "icon": "clip",
        "sourceDetail": "《孕前和孕期保健指南（2018）》在妊娠 14–19 周＋6 天阶段写明：开始常规补充钙剂 0.6～1.5 g/d。具体是否补充、如何补充，请遵医嘱。",
        "source": "cmaPrenatal2018"
      }
    ],
    "baby": {
      "lines": [
        "全身开始长出一层称为胎毛的柔软细毛，眉毛和睫毛也开始发育。",
        "眼睛已对光线敏感，大约这时也开始有听觉。"
      ],
      "sourceTitle": "胎毛开始生长，眼睛对光线敏感",
      "sourceDetail": "全身开始长出称为胎毛的柔软细毛。眼睛已对光线敏感，大约这时也开始有听觉。",
      "source": "nhsWeek15"
    },
    "mom": {
      "lines": [
        "孕肚两侧可能偶尔出现刺痛，称为圆韧带疼痛，休息并把脚抬高可能有帮助。",
        "皮肤也可能发痒。如果瘙痒加重，尤其在夜间，请告诉医生。"
      ],
      "sourceTitle": "可能出现圆韧带疼痛或皮肤发痒",
      "sourceDetail": "孕肚两侧可能偶尔出现刺痛，称为圆韧带疼痛。如果皮肤瘙痒加重，尤其在夜间，请告诉医生。",
      "source": "nhsWeek15"
    },
    "combined": false
  },
  16: {
    "todos": [
      {
        "id": "s2-checkup",
        "title": "安排第二次产检（妊娠 14–19 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第二次检查包括分析首次产前检查的结果、血压及体重、宫底高度、胎心率。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s2-screen",
        "title": "了解中孕期胎儿非整倍体筛查的意义",
        "icon": "clip",
        "sourceDetail": "健康教育及指导包括中孕期胎儿非整倍体筛查的意义。可在产检时向医生了解。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]},
      {
        "id": "s2-calcium",
        "title": "了解这一阶段开始补充钙剂的建议",
        "icon": "clip",
        "sourceDetail": "《孕前和孕期保健指南（2018）》在妊娠 14–19 周＋6 天阶段写明：开始常规补充钙剂 0.6～1.5 g/d。具体是否补充、如何补充，请遵医嘱。",
        "source": "cmaPrenatal2018"
      }
    ],
    "baby": {
      "lines": [
        "宝宝开始做出表情，但因为还没有肌肉控制，这些动作是随机的。",
        "神经系统继续发育，宝宝开始活动手臂和腿，手可以握拳。"
      ],
      "sourceTitle": "开始活动手臂和腿",
      "sourceDetail": "神经系统继续发育，宝宝开始活动手臂和腿，手可以握拳。",
      "source": "nhsWeek16"
    },
    "mom": {
      "lines": [
        "这一阶段可能会拿到建档检查时血液检查的结果。",
        "具体时间和项目以产检医院的安排为准。"
      ],
      "sourceTitle": "可能拿到建档时的血液检查结果",
      "sourceDetail": "英国 NHS 提到，这一阶段可能会拿到建档检查时血液检查的结果。国内的时间和项目以产检医院安排为准。",
      "source": "nhsWeek16"
    },
    "combined": false
  },
  17: {
    "todos": [
      {
        "id": "s2-checkup",
        "title": "安排第二次产检（妊娠 14–19 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第二次检查包括分析首次产前检查的结果、血压及体重、宫底高度、胎心率。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s2-screen",
        "title": "了解中孕期胎儿非整倍体筛查的意义",
        "icon": "clip",
        "sourceDetail": "健康教育及指导包括中孕期胎儿非整倍体筛查的意义。可在产检时向医生了解。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]},
      {
        "id": "s2-calcium",
        "title": "了解这一阶段开始补充钙剂的建议",
        "icon": "clip",
        "sourceDetail": "《孕前和孕期保健指南（2018）》在妊娠 14–19 周＋6 天阶段写明：开始常规补充钙剂 0.6～1.5 g/d。具体是否补充、如何补充，请遵医嘱。",
        "source": "cmaPrenatal2018"
      }
    ],
    "baby": {
      "lines": [
        "宝宝可以活动眼睛（这时眼睛仍闭着），也能对较大的声音作出反应，并张合嘴巴。",
        "指甲开始生长。"
      ],
      "sourceTitle": "可以活动眼睛、张合嘴巴",
      "sourceDetail": "宝宝可以活动眼睛，对较大的声音作出反应，并张合嘴巴。指甲开始生长。",
      "source": "nhsWeek17"
    },
    "mom": {
      "lines": [
        "子宫从盆腔向上向外移动，腰线可能不再明显，看起来更像怀孕了。",
        "如果感到难过或担心，可以和医生谈谈。"
      ],
      "sourceTitle": "看起来可能更像怀孕了",
      "sourceDetail": "子宫从盆腔向上向外移动，看起来可能更像怀孕了。如果感到难过或担心，可以和医生谈谈。",
      "source": "nhsWeek17"
    },
    "combined": false
  },
  18: {
    "todos": [
      {
        "id": "s2-checkup",
        "title": "安排第二次产检（妊娠 14–19 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第二次检查包括分析首次产前检查的结果、血压及体重、宫底高度、胎心率。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s2-screen",
        "title": "了解中孕期胎儿非整倍体筛查的意义",
        "icon": "clip",
        "sourceDetail": "健康教育及指导包括中孕期胎儿非整倍体筛查的意义。可在产检时向医生了解。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]},
      {
        "id": "s2-calcium",
        "title": "了解这一阶段开始补充钙剂的建议",
        "icon": "clip",
        "sourceDetail": "《孕前和孕期保健指南（2018）》在妊娠 14–19 周＋6 天阶段写明：开始常规补充钙剂 0.6～1.5 g/d。具体是否补充、如何补充，请遵医嘱。",
        "source": "cmaPrenatal2018"
      }
    ],
    "baby": {
      "lines": [
        "听觉，以及感觉、吞咽和吮吸反射正在发育。",
        "宝宝会较多地扭动，并活动手臂和腿。"
      ],
      "sourceTitle": "听觉和吞咽、吮吸反射正在发育",
      "sourceDetail": "听觉，以及感觉、吞咽和吮吸反射正在发育。宝宝会较多地扭动，并活动手臂和腿。",
      "source": "nhsWeek18"
    },
    "mom": {
      "lines": [
        "腹部变大后，可能开始觉得自己有些笨拙。",
        "这时可能开始感觉到胎动，像腹部里有冒泡或轻颤。",
        "血压可能比之前略低，从沙发上起身不要太猛，以免头晕。"
      ],
      "sourceTitle": "可能开始感觉到胎动",
      "sourceDetail": "这时可能开始感觉到胎动，像腹部里有冒泡或轻颤。血压可能比之前略低，起身不要太猛。",
      "source": "nhsWeek18"
    },
    "combined": false
  },
  19: {
    "todos": [
      {
        "id": "s2-checkup",
        "title": "安排第二次产检（妊娠 14–19 周＋6 天）",
        "icon": "check",
        "sourceDetail": "第二次检查包括分析首次产前检查的结果、血压及体重、宫底高度、胎心率。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s2-screen",
        "title": "了解中孕期胎儿非整倍体筛查的意义",
        "icon": "clip",
        "sourceDetail": "健康教育及指导包括中孕期胎儿非整倍体筛查的意义。可在产检时向医生了解。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]},
      {
        "id": "s2-calcium",
        "title": "了解这一阶段开始补充钙剂的建议",
        "icon": "clip",
        "sourceDetail": "《孕前和孕期保健指南（2018）》在妊娠 14–19 周＋6 天阶段写明：开始常规补充钙剂 0.6～1.5 g/d。具体是否补充、如何补充，请遵医嘱。",
        "source": "cmaPrenatal2018"
      }
    ],
    "baby": {
      "lines": [
        "恒牙开始生长，排列在第一副牙齿的后面。",
        "宝宝继续生长，为之后的出生做准备。"
      ],
      "sourceTitle": "恒牙开始生长",
      "sourceDetail": "恒牙开始生长，排列在第一副牙齿的后面。宝宝继续生长。",
      "source": "nhsWeek19"
    },
    "mom": {
      "lines": [
        "保持活动对妈妈和宝宝都有好处，但跑步等运动可能变得不舒服。",
        "这是因为松弛素使韧带变松，腰背、膝盖和脚踝缺少平时的支撑。"
      ],
      "sourceTitle": "有些运动可能变得不舒服",
      "sourceDetail": "保持活动有好处，但跑步等运动可能变得不舒服，因为松弛素使韧带变松。",
      "source": "nhsWeek19"
    },
    "combined": false
  },
  20: {
    todos: [
      {
        id: "w20-checkup",
        title: "安排 20–24 周阶段的产检",
        icon: "check",
        sourceDetail: "该阶段包括胎儿系统超声筛查、血常规和尿常规。",
        source: "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]
      },
    ],
    baby: {
      lines: ["留意胎儿开始活动的感觉。"],
      sourceTitle: "留意胎儿开始活动的感觉",
      sourceDetail: "通常在 16–24 周开始感觉到胎动，个体差异较大。",
      source: "nhsMovements",
    },
    mom: {
      lines: ["熟悉平时的胎动规律。", "胎动减少、消失或改变时，请立即联系产科。"],
      sourceTitle: "熟悉平时的胎动规律",
      sourceDetail: "胎动减少、消失或改变时，请立即联系产科。",
      source: "nhsMovements",
    },
    combined: false,
  },
  21: {
    "todos": [
      {
        "id": "s3-checkup",
        "title": "安排 20–24 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段包括胎儿系统超声筛查、血常规和尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]}
    ],
    "baby": {
      "lines": [
        "宝宝身上有一层细软的胎毛，通常在出生前脱落；头发和眉毛也在发育。",
        "宝宝现在能听到子宫外的声音。"
      ],
      "sourceTitle": "能听到子宫外的声音",
      "sourceDetail": "宝宝身上有一层细软的胎毛，通常在出生前脱落。宝宝现在能听到子宫外的声音。",
      "source": "nhsWeek21"
    },
    "mom": {
      "lines": [
        "随着孕肚变大，可能开始觉得站不稳，因为重心改变，关节也更松。",
        "如果不慎摔倒，宝宝通常受到较好的保护，但仍应尽快告诉医生。"
      ],
      "sourceTitle": "可能觉得站不稳",
      "sourceDetail": "随着孕肚变大，可能开始觉得站不稳。如果不慎摔倒，仍应尽快告诉医生。",
      "source": "nhsWeek21"
    },
    "combined": false
  },
  22: {
    "todos": [
      {
        "id": "s3-checkup",
        "title": "安排 20–24 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段包括胎儿系统超声筛查、血常规和尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]}
    ],
    "baby": {
      "lines": [
        "肺在发育，宝宝会在子宫内做呼吸练习。",
        "宝宝开始吞入少量羊水。"
      ],
      "sourceTitle": "肺在发育",
      "sourceDetail": "肺在发育，宝宝会在子宫内做呼吸练习，并开始吞入少量羊水。",
      "source": "nhsWeek22"
    },
    "mom": {
      "lines": [
        "皮肤上可能开始出现妊娠纹，常见于腹部、大腿上部或乳房。",
        "妊娠纹无害，通常在产后逐渐变淡。"
      ],
      "sourceTitle": "可能出现妊娠纹",
      "sourceDetail": "皮肤上可能开始出现妊娠纹。妊娠纹无害，通常在产后逐渐变淡。",
      "source": "nhsWeek22"
    },
    "combined": false
  },
  23: {
    "todos": [
      {
        "id": "s3-checkup",
        "title": "安排 20–24 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段包括胎儿系统超声筛查、血常规和尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]}
    ],
    "baby": {
      "lines": [
        "四肢比例已经协调。",
        "接下来几周会感到宝宝踢动，也可能看到腹部随之移动。留意宝宝平时的活动规律；如果踢动变少，请告知医生。"
      ],
      "sourceTitle": "留意宝宝平时的活动规律",
      "sourceDetail": "四肢比例已经协调。留意宝宝平时的活动规律；如果踢动变少，请告知医生或助产士。",
      "source": "nhsWeek23"
    },
    "mom": {
      "lines": [
        "乳房可能开始渗出初乳。",
        "这一周可能因胸廓扩张而出现肋骨疼痛，也可能因宝宝压迫肺部而更容易气短。如果担心任何症状，请和医生谈谈。"
      ],
      "sourceTitle": "可能出现肋骨疼痛或气短",
      "sourceDetail": "乳房可能开始渗出初乳。可能出现肋骨疼痛，或更容易气短。如果担心任何症状，请和医生谈谈。",
      "source": "nhsWeek23"
    },
    "combined": false
  },
  24: {
    "todos": [
      {
        "id": "s3-checkup",
        "title": "安排 20–24 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段包括胎儿系统超声筛查、血常规和尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]}
    ],
    "baby": {
      "lines": [
        "身体各部分比例已经协调。",
        "如果这时出生，宝宝有可能在子宫外存活；新生儿科可以为早产儿提供呼吸、喂养、保暖和抗感染方面的帮助。"
      ],
      "sourceTitle": "身体各部分比例已经协调",
      "sourceDetail": "身体各部分比例已经协调。如果这时出生，宝宝有可能在子宫外存活。",
      "source": "nhsWeek24"
    },
    "mom": {
      "lines": [
        "可能会开始觉得特别饿。",
        "是否需要调整饮食，请以医生的建议为准。"
      ],
      "sourceTitle": "可能会开始觉得特别饿",
      "sourceDetail": "可能会开始觉得特别饿。是否需要调整饮食，请以医生的建议为准。",
      "source": "nhsWeek24"
    },
    "combined": false
  },
  25: {
    todos: [
      {
        id: "w25-checkup",
        title: "安排 25–28 周阶段的产检",
        icon: "check",
        sourceDetail: "该阶段需做 75 克糖耐量试验，以及血常规和尿常规。",
        source: "dtPrenatal",
      },
      {
        id: "w25-gdm",
        title: "了解妊娠期糖尿病筛查",
        icon: "clip",
        sourceDetail: "可在产检时向医生了解这项筛查的意义。",
        source: "dtPrenatal",
      },
    ],
    baby: null,
    mom: null,
    combined: {
      titleMode: "combined",
      lines: ["继续熟悉平时的胎动规律。"],
      pending: "检查前是否需要空腹",
      pendingDetail: "目前无法确定，请提前询问产检医院。",
      sourceTitle: "继续熟悉平时的胎动规律",
      sourceDetail: "胎动次数因人而异，注意了解宝宝平时的活动规律。",
      source: "nhsMovements",
    },
  },
  26: {
    "todos": [
      {
        "id": "s4-checkup",
        "title": "安排 25–28 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段需做 75 克糖耐量试验，以及血常规和尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s4-gdm",
        "title": "了解妊娠期糖尿病筛查",
        "icon": "clip",
        "sourceDetail": "可在产检时向医生了解这项筛查的意义。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "大约这时，宝宝的眼睛会第一次睁开，之后还会学习眨眼。"
      ],
      "sourceTitle": "眼睛大约这时第一次睁开",
      "sourceDetail": "大约这时，宝宝的眼睛会第一次睁开，之后还会学习眨眼。",
      "source": "nhsWeek26"
    },
    "mom": {
      "lines": [
        "这时腹部里的活动比较多。",
        "如果担心胎动变慢或停止，请立即联系产科。"
      ],
      "sourceTitle": "腹部里的活动比较多",
      "sourceDetail": "这时腹部里的活动比较多。如果担心胎动变慢或停止，请立即联系产科。",
      "source": "nhsWeek26"
    },
    "combined": false
  },
  27: {
    "todos": [
      {
        "id": "s4-checkup",
        "title": "安排 25–28 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段需做 75 克糖耐量试验，以及血常规和尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s4-gdm",
        "title": "了解妊娠期糖尿病筛查",
        "icon": "clip",
        "sourceDetail": "可在产检时向医生了解这项筛查的意义。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "肺已经能够呼吸。",
        "皮肤的褶皱正被脂肪填充，各器官也在成熟，为离开子宫后的生活做准备。"
      ],
      "sourceTitle": "肺已经能够呼吸",
      "sourceDetail": "肺已经能够呼吸。皮肤的褶皱正被脂肪填充，各器官也在成熟。",
      "source": "nhsWeek27"
    },
    "mom": {
      "lines": [
        "可能感到腹胀和便秘。",
        "部分原因是胃被长大的宝宝挤压，也与孕激素有关。"
      ],
      "sourceTitle": "可能感到腹胀和便秘",
      "sourceDetail": "可能感到腹胀和便秘，部分原因是胃被长大的宝宝挤压，也与孕激素有关。",
      "source": "nhsWeek27"
    },
    "combined": false
  },
  28: {
    "todos": [
      {
        "id": "s4-checkup",
        "title": "安排 25–28 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段需做 75 克糖耐量试验，以及血常规和尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s4-gdm",
        "title": "了解妊娠期糖尿病筛查",
        "icon": "clip",
        "sourceDetail": "可在产检时向医生了解这项筛查的意义。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "宝宝的心率一直在变化，这时比出生时快，也比妈妈的心率快。",
        "用听诊器可以听到宝宝的心跳。"
      ],
      "sourceTitle": "心率一直在变化",
      "sourceDetail": "宝宝的心率一直在变化，这时比出生时快，也比妈妈的心率快。用听诊器可以听到宝宝的心跳。",
      "source": "nhsWeek28"
    },
    "mom": {
      "lines": [
        "可能出现胃灼热和消化不良，这与长大的宝宝以及影响消化的激素有关。",
        "脚踝、脚和面部可能有些浮肿，尤其在天热时。这可能是水分潴留，但仍应请医生检查。"
      ],
      "sourceTitle": "可能胃灼热，或有些浮肿",
      "sourceDetail": "可能出现胃灼热和消化不良。脚踝、脚和面部可能有些浮肿，仍应请医生检查。",
      "source": "nhsWeek28"
    },
    "combined": false
  },
  29: {
    "todos": [
      {
        "id": "s5-checkup",
        "title": "安排 29–32 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段常规保健包括血压、宫底高度、胎心率和胎位；必查项目包括产科超声检查、血常规和尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s5-move",
        "title": "开始注意胎动",
        "icon": "clip",
        "sourceDetail": "该阶段的健康教育及指导包括开始注意胎动。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhsMovements"]
      }
    ],
    "baby": {
      "lines": [
        "宝宝已经发育成形，接下来几周主要是器官继续成熟、继续生长。",
        "此前覆盖身体、保护皮肤的白色油脂状胎脂，这时开始减少。"
      ],
      "sourceTitle": "器官继续成熟",
      "sourceDetail": "宝宝已经发育成形，接下来几周主要是器官继续成熟、继续生长。保护皮肤的胎脂这时开始减少。",
      "source": "nhsWeek29"
    },
    "mom": {
      "lines": [
        "这时睡眠可能不太容易。",
        "可能出现腿部抽筋；如果宝宝压迫膀胱，夜里可能更频繁地上厕所。",
        "宝宝有自己的睡眠和清醒规律，常常在妈妈想睡时特别活跃。"
      ],
      "sourceTitle": "睡眠可能不太容易",
      "sourceDetail": "这时睡眠可能不太容易，可能出现腿部抽筋，夜里也可能更频繁地上厕所。",
      "source": "nhsWeek29"
    },
    "combined": false
  },
  30: {
    "todos": [
      {
        "id": "s5-checkup",
        "title": "安排 29–32 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段常规保健包括血压、宫底高度、胎心率和胎位；必查项目包括产科超声检查、血常规和尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s5-move",
        "title": "开始注意胎动",
        "icon": "clip",
        "sourceDetail": "该阶段的健康教育及指导包括开始注意胎动。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhsMovements"]
      }
    ],
    "baby": {
      "lines": [
        "宝宝的眼睛现在能够对焦。",
        "视力在出生前和出生后都会继续发育。"
      ],
      "sourceTitle": "眼睛能够对焦",
      "sourceDetail": "宝宝的眼睛现在能够对焦，视力在出生前和出生后都会继续发育。",
      "source": "nhsWeek30"
    },
    "mom": {
      "lines": [
        "可能难以入睡，睡着后也可能做令人不安的梦。",
        "如果感到有压力，可以和医生谈谈。"
      ],
      "sourceTitle": "可能难以入睡",
      "sourceDetail": "可能难以入睡，睡着后也可能做令人不安的梦。如果感到有压力，可以和医生谈谈。",
      "source": "nhsWeek30"
    },
    "combined": false
  },
  31: {
    "todos": [
      {
        "id": "s5-checkup",
        "title": "安排 29–32 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段常规保健包括血压、宫底高度、胎心率和胎位；必查项目包括产科超声检查、血常规和尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s5-move",
        "title": "开始注意胎动",
        "icon": "clip",
        "sourceDetail": "该阶段的健康教育及指导包括开始注意胎动。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhsMovements"]
      }
    ],
    "baby": {
      "lines": [
        "宝宝很活跃，会活动、吮吸手指，偶尔翻身。",
        "宝宝会开始辨认子宫外的声音。"
      ],
      "sourceTitle": "宝宝很活跃",
      "sourceDetail": "宝宝很活跃，会活动、吮吸手指，偶尔翻身，并会开始辨认子宫外的声音。",
      "source": "nhsWeek31"
    },
    "mom": {
      "lines": [
        "宝宝和孕肚仍在生长。",
        "产检时医生会轻轻触摸腹部，了解宝宝的位置。有的宝宝已经头朝下，为出生做准备。"
      ],
      "sourceTitle": "产检时会了解宝宝的位置",
      "sourceDetail": "宝宝和孕肚仍在生长。产检时医生会了解宝宝的位置。有的宝宝已经头朝下。",
      "source": "nhsWeek31"
    },
    "combined": false
  },
  32: {
    "todos": [
      {
        "id": "s5-checkup",
        "title": "安排 29–32 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段常规保健包括血压、宫底高度、胎心率和胎位；必查项目包括产科超声检查、血常规和尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s5-move",
        "title": "开始注意胎动",
        "icon": "clip",
        "sourceDetail": "该阶段的健康教育及指导包括开始注意胎动。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhsMovements"]
      }
    ],
    "baby": {
      "lines": [
        "宝宝已经发育成形，接下来几周主要是继续生长。",
        "这时宝宝多已头朝下，为出生做准备；如果还不是，也还有时间调整。"
      ],
      "sourceTitle": "已经发育成形，多已头朝下",
      "sourceDetail": "宝宝已经发育成形，接下来几周主要是继续生长。这时多已头朝下；如果还不是，也还有时间调整。",
      "source": "nhsWeek32"
    },
    "mom": {
      "lines": [
        "肚子变大后，走路可能更吃力，步态也可能有些摇摆。",
        "宝宝长大后子宫里的空间会变小，但胎动仍应保持原来的频率，直到分娩。如果胎动规律改变或停止，请尽快联系产科。"
      ],
      "sourceTitle": "走路可能更吃力",
      "sourceDetail": "肚子变大后，走路可能更吃力。宝宝长大后空间变小，但胎动仍应保持原来的频率；如果胎动规律改变或停止，请尽快联系产科。",
      "source": "nhsWeek32"
    },
    "combined": false
  },
  33: {
    "todos": [
      {
        "id": "s6-checkup",
        "title": "安排 33–36 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段常规保健包括血压、宫底高度、胎心率和胎位；必查项目包括尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s6-birth",
        "title": "了解分娩相关知识",
        "icon": "clip",
        "sourceDetail": "该阶段的健康教育及指导包括分娩前生活方式的指导和分娩相关知识。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "大脑和神经系统现已发育完全。",
        "骨骼在变硬，但颅骨仍保持柔软并分开，便于通过产道。"
      ],
      "sourceTitle": "大脑和神经系统现已发育完全",
      "sourceDetail": "大脑和神经系统现已发育完全。骨骼在变硬，但颅骨仍保持柔软并分开。",
      "source": "nhsWeek33"
    },
    "mom": {
      "lines": [
        "子宫可能开始出现 Braxton Hicks 收缩，也叫练习性收缩，表现为腹部发紧约 20 到 30 秒，然后放松。",
        "这通常不疼。如果收缩变得疼痛，或开始规律出现，请联系医生或医院。"
      ],
      "sourceTitle": "可能出现练习性收缩",
      "sourceDetail": "可能出现练习性收缩，表现为腹部发紧约 20 到 30 秒。如果收缩变得疼痛或开始规律出现，请联系医生或医院。",
      "source": "nhsWeek33"
    },
    "combined": false
  },
  34: {
    "todos": [
      {
        "id": "s6-checkup",
        "title": "安排 33–36 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段常规保健包括血压、宫底高度、胎心率和胎位；必查项目包括尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s6-birth",
        "title": "了解分娩相关知识",
        "icon": "clip",
        "sourceDetail": "该阶段的健康教育及指导包括分娩前生活方式的指导和分娩相关知识。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "宝宝在子宫内蜷曲着，双腿弯向胸前。",
        "空间已经不多，但仍应能感觉到宝宝在活动，也可能看到腹部形状变化。"
      ],
      "sourceTitle": "仍应能感觉到宝宝在活动",
      "sourceDetail": "宝宝在子宫内蜷曲着。空间已经不多，但仍应能感觉到宝宝在活动，也可能看到腹部形状变化。",
      "source": "nhsWeek34"
    },
    "mom": {
      "lines": [
        "宝宝头朝下进入骨盆的过程称为入盆。之后腹部空间增加，如果之前气短或胃灼热，可能会减轻。",
        "这种变化并不表示马上要分娩，通常还要再等几周。"
      ],
      "sourceTitle": "宝宝可能开始入盆",
      "sourceDetail": "宝宝头朝下进入骨盆的过程称为入盆，之后气短或胃灼热可能会减轻。这并不表示马上要分娩。",
      "source": "nhsWeek34"
    },
    "combined": false
  },
  35: {
    "todos": [
      {
        "id": "s6-checkup",
        "title": "安排 33–36 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段常规保健包括血压、宫底高度、胎心率和胎位；必查项目包括尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s6-birth",
        "title": "了解分娩相关知识",
        "icon": "clip",
        "sourceDetail": "该阶段的健康教育及指导包括分娩前生活方式的指导和分娩相关知识。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "宝宝继续生长，这有助于出生后保持合适的体温。",
        "子宫内越来越挤，但宝宝仍应在活动，胎动应和前几周一样明显、规律。如果胎动改变或停止，请联系医生。"
      ],
      "sourceTitle": "胎动应和前几周一样明显、规律",
      "sourceDetail": "子宫内越来越挤，但宝宝仍应在活动，胎动应和前几周一样明显、规律。如果胎动改变或停止，请联系医生或助产士。",
      "source": "nhsWeek35"
    },
    "mom": {
      "lines": [
        "如果内衣上有黄色痕迹，多半是初乳。有的孕妇在分娩前几周甚至几个月就开始产生初乳。"
      ],
      "sourceTitle": "可能出现初乳",
      "sourceDetail": "如果内衣上有黄色痕迹，多半是初乳。有的孕妇在分娩前几周甚至几个月就开始产生初乳。",
      "source": "nhsWeek35"
    },
    "combined": false
  },
  36: {
    "todos": [
      {
        "id": "s6-checkup",
        "title": "安排 33–36 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段常规保健包括血压、宫底高度、胎心率和胎位；必查项目包括尿常规。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s6-birth",
        "title": "了解分娩相关知识",
        "icon": "clip",
        "sourceDetail": "该阶段的健康教育及指导包括分娩前生活方式的指导和分娩相关知识。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "这时肺通常已足够成熟，出生后可以不借助帮助进行呼吸。",
        "宝宝也将能够吮吸并消化母乳。"
      ],
      "sourceTitle": "肺通常已足够成熟",
      "sourceDetail": "这时肺通常已足够成熟，出生后可以不借助帮助进行呼吸。宝宝也将能够吮吸并消化母乳。",
      "source": "nhsWeek36"
    },
    "mom": {
      "lines": [
        "宝宝可能已经头朝下进入骨盆，处于适合分娩的位置。",
        "这并不表示临产，可能还要再过几周。"
      ],
      "sourceTitle": "宝宝可能已经入盆",
      "sourceDetail": "宝宝可能已经头朝下进入骨盆。这并不表示临产，可能还要再过几周。",
      "source": "nhsWeek36"
    },
    "combined": false
  },
  37: {
    "todos": [
      {
        "id": "s7-checkup",
        "title": "安排 37–41 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段常规保健包括血压、宫底高度、胎心率和胎位；必查项目包括产科超声检查，以及每周一次的 NST 检查。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s7-monitor",
        "title": "了解胎儿宫内情况的监护",
        "icon": "clip",
        "sourceDetail": "该阶段的健康教育及指导包括胎儿宫内情况的监护。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "宝宝会尝试不同的面部表情，例如皱眉和微笑。这些是随机的，与难过或开心无关。",
        "这时通常已经能分辨宝宝什么时候活跃、什么时候比较安静。"
      ],
      "sourceTitle": "会尝试不同的面部表情",
      "sourceDetail": "宝宝会尝试不同的面部表情，这些是随机的。这时通常已经能分辨宝宝什么时候活跃、什么时候比较安静。",
      "source": "nhsWeek37"
    },
    "mom": {
      "lines": [
        "这时大多数宝宝会头朝下，这是适合分娩的位置。宝宝的头部进入骨盆时，称为入盆，孕肚可能看起来有所下降。",
        "如果仍是臀位，也不必担心，仍有时间转过来。有的宝宝直到临产才转到合适的位置。"
      ],
      "sourceTitle": "大多数宝宝这时头朝下",
      "sourceDetail": "这时大多数宝宝会头朝下。如果仍是臀位，仍有时间转过来；有的宝宝直到临产才转到合适的位置。",
      "source": "nhsWeek37"
    },
    "combined": false
  },
  38: {
    "todos": [
      {
        "id": "s7-checkup",
        "title": "安排 37–41 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段常规保健包括血压、宫底高度、胎心率和胎位；必查项目包括产科超声检查，以及每周一次的 NST 检查。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s7-monitor",
        "title": "了解胎儿宫内情况的监护",
        "icon": "clip",
        "sourceDetail": "该阶段的健康教育及指导包括胎儿宫内情况的监护。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "孕中期覆盖身体的细软胎毛这时大多已经脱落。",
        "肠道内积存胎便，通常在出生后作为第一次排便排出。"
      ],
      "sourceTitle": "胎毛大多已经脱落",
      "sourceDetail": "孕中期覆盖身体的细软胎毛这时大多已经脱落。肠道内积存胎便，通常在出生后排出。",
      "source": "nhsWeek38"
    },
    "mom": {
      "lines": [
        "这一阶段的产检通常会测量腹部，并检查血压。",
        "医生也会留意尿液情况。具体项目以产检医院安排为准。"
      ],
      "sourceTitle": "这一阶段的产检会检查血压",
      "sourceDetail": "英国 NHS 提到，这一阶段的产检通常会测量腹部并检查血压。国内具体项目以产检医院安排为准。",
      "source": "nhsWeek38"
    },
    "combined": false
  },
  39: {
    "todos": [
      {
        "id": "s7-checkup",
        "title": "安排 37–41 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段常规保健包括血压、宫底高度、胎心率和胎位；必查项目包括产科超声检查，以及每周一次的 NST 检查。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s7-monitor",
        "title": "了解胎儿宫内情况的监护",
        "icon": "clip",
        "sourceDetail": "该阶段的健康教育及指导包括胎儿宫内情况的监护。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "皮肤长出更结实的新一层，更有利于保护内器官和调节体温。",
        "皮肤表面有一层白色蜡状的胎脂，有助于保护皮肤。"
      ],
      "sourceTitle": "皮肤长出更结实的新一层",
      "sourceDetail": "皮肤长出更结实的新一层。皮肤表面有一层白色蜡状的胎脂，有助于保护皮肤。",
      "source": "nhsWeek39"
    },
    "mom": {
      "lines": [
        "阴道分泌物可能比平时明显增多。如果是稀薄、白色、气味不明显的分泌物，通常如此。",
        "如果出现黄色或带血的黏液团，称为见红，可能是宝宝即将出生的早期迹象之一，但仍可能再等几天。",
        "宝宝下移时可能出现背痛，孕肚下方的压迫感也可能增加。"
      ],
      "sourceTitle": "分泌物可能增多",
      "sourceDetail": "阴道分泌物可能比平时明显增多。出现见红可能是宝宝即将出生的早期迹象之一，但仍可能再等几天。",
      "source": "nhsWeek39"
    },
    "combined": false
  },
  40: {
    "todos": [
      {
        "id": "s7-checkup",
        "title": "安排 37–41 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段常规保健包括血压、宫底高度、胎心率和胎位；必查项目包括产科超声检查，以及每周一次的 NST 检查。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s7-monitor",
        "title": "了解胎儿宫内情况的监护",
        "icon": "clip",
        "sourceDetail": "该阶段的健康教育及指导包括胎儿宫内情况的监护。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "宝宝现在比较挤，但仍应按平时的规律活动。",
        "胎动不应变慢或停止；如果发现变化，请立即联系产科。"
      ],
      "sourceTitle": "仍应按平时的规律活动",
      "sourceDetail": "宝宝现在比较挤，但仍应按平时的规律活动。胎动不应变慢或停止；如果发现变化，请立即联系产科。",
      "source": "nhsWeek40"
    },
    "mom": {
      "lines": [
        "这一周的产检通常会检查血压、测量腹部。",
        "医生会留意子痫前期的迹象。具体安排以产检医院为准。"
      ],
      "sourceTitle": "这一周的产检通常会检查血压",
      "sourceDetail": "英国 NHS 提到，这一周的产检通常会检查血压、测量腹部，并留意子痫前期的迹象。国内安排以产检医院为准。",
      "source": "nhsWeek40"
    },
    "combined": false
  },
  41: {
    "todos": [
      {
        "id": "s7-checkup",
        "title": "安排 37–41 周阶段的产检",
        "icon": "check",
        "sourceDetail": "该阶段常规保健包括血压、宫底高度、胎心率和胎位；必查项目包括产科超声检查，以及每周一次的 NST 检查。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhcMaternalLaw"]},
      {
        "id": "s7-monitor",
        "title": "了解胎儿宫内情况的监护",
        "icon": "clip",
        "sourceDetail": "该阶段的健康教育及指导包括胎儿宫内情况的监护。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018"]}
    ],
    "baby": {
      "lines": [
        "快速生长的阶段已经过去，宝宝通常已足够成熟，可以在子宫外存活。",
        "超过预产期的宝宝皮肤可能偏红、干燥、脱皮，通常是因为保护皮肤的胎脂减少了。"
      ],
      "sourceTitle": "快速生长的阶段已经过去",
      "sourceDetail": "快速生长的阶段已经过去，宝宝通常已足够成熟，可以在子宫外存活。",
      "source": "nhsWeek41"
    },
    "mom": {
      "lines": [
        "到孕 41 周，宝宝只是比预产期晚一些。医生会和你沟通下一步，帮助宝宝安全出生。",
        "从 40 周到 41 周，超过预产期一周通常仍属常见情况；到 41 周后，风险虽然仍然很小，但开始增加。医生可能会讨论加强监测或引产等选择。"
      ],
      "sourceTitle": "超过预产期后的安排",
      "sourceDetail": "到孕 41 周，医生会和你沟通下一步。到 41 周后，风险虽然仍然很小，但开始增加，可能会讨论加强监测或引产。",
      "source": "nhsWeek41"
    },
    "combined": false
  },
  42: {
    "todos": [
      {
        "id": "w42-overdue",
        "title": "若已超过 41 周，按医生安排住院并讨论引产",
        "icon": "check",
        "sourceDetail": "来源写明：超过 41 周住院并引产。具体安排请以医生建议为准。",
        "source": "dtPrenatal",
        sources: ["dtPrenatal", "cmaPrenatal2018", "nhsDueDate"]}
    ],
    "baby": {
      "lines": [
        "孕 42 周没有单独的逐周发育说明。",
        "可参考孕 41 周的说明：快速生长的阶段已经过去，宝宝通常已足够成熟，可以在子宫外存活。"
      ],
      "sourceTitle": "沿用孕 41 周的阶段说明",
      "sourceDetail": "英国 NHS 孕周指南目前没有孕 42 周页面。这里沿用孕 41 周关于宝宝已足够成熟的说明，不另写发育描述。",
      "source": "nhsWeek41"
    },
    "mom": {
      "lines": [
        "妊娠通常从末次月经第一天起持续 37 周到 42 周。",
        "来源写明超过 41 周住院并引产。具体安排请以医生建议为准。"
      ],
      "sourceTitle": "超过 41 周的安排",
      "sourceDetail": "NHS 写明妊娠通常从末次月经第一天起持续 37 周到 42 周。大同市卫生健康委员会写明超过 41 周住院并引产。",
      "source": "dtPrenatal",
      "sources": [
        "dtPrenatal",
        "nhsDueDate"
      ]
    },
    "combined": false
  },
};

export const URGENT_ITEMS = [
  {
    id: "movements",
    title: "胎动减少、消失或规律改变",
    detail: "请立即联系产科，不要等到第二天。",
    source: "nhsMovements",
  },
  {
    id: "bleeding",
    title: "阴道出血或点滴出血",
    detail: "请及时就医。若出血量大，或伴严重腹痛、头晕、晕厥，请立即求助。",
    source: "nhsBleeding",
  },
  {
    id: "fluid",
    title: "阴道流水或其他异常症状",
    detail: "出现阴道自然流水、腹痛、见红、头晕、头痛或眼花时，请及时就诊。",
    source: "dtPrenatal",
    sources: ["dtPrenatal", "nhcMaternalLaw", "cmaPrenatal2018"],
  },
];

export function getWeekContent(week) {
  const base = WEEK_CONTENT[week];
  if (!base) return null;
  const todos = getWeekTodos(week);
  return todos ? Object.assign({}, base, { todos }) : base;
}
