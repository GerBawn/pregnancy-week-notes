/** 发育数据与饮食建议。每个数字和每条建议都记录来源 URL（quotes），便于核对。 */

export const EXTRA_SOURCE_LINKS = {
  "cnsDiet2016": {
    "title": "中国营养学会《孕期妇女膳食指南》（中华围产医学杂志 2016）",
    "url": "https://cmab.yiigle.com/uploads/guide_html/%E5%AD%95%E6%9C%9F%E5%A6%87%E5%A5%B3%E8%86%B3%E9%A3%9F%E6%8C%87%E5%8D%97.html"
  },
  "nhsFoodsAvoid": {
    "title": "英国 NHS《Foods to avoid in pregnancy》",
    "url": "https://www.nhs.uk/pregnancy/keeping-well/foods-to-avoid/"
  }
};

export const GROWTH = {
  "0": {
    "available": false,
    "sources": [
      "acogGrowth"
    ],
    "sourceDetail": "英国 NHS 逐周指南从孕 4 周开始，没有孕 0–3 周的页面；这一阶段多处于受精前后，没有可核对的大小、身长或体重。因此显示「暂无该周发育数据」，不补估计值。",
    "quotes": []
  },
  "1": {
    "available": false,
    "sources": [
      "acogGrowth"
    ],
    "sourceDetail": "英国 NHS 逐周指南从孕 4 周开始，没有孕 0–3 周的页面；这一阶段多处于受精前后，没有可核对的大小、身长或体重。因此显示「暂无该周发育数据」，不补估计值。",
    "quotes": []
  },
  "2": {
    "available": false,
    "sources": [
      "acogGrowth"
    ],
    "sourceDetail": "英国 NHS 逐周指南从孕 4 周开始，没有孕 0–3 周的页面；这一阶段多处于受精前后，没有可核对的大小、身长或体重。因此显示「暂无该周发育数据」，不补估计值。",
    "quotes": []
  },
  "3": {
    "available": false,
    "sources": [
      "acogGrowth"
    ],
    "sourceDetail": "英国 NHS 逐周指南从孕 4 周开始，没有孕 0–3 周的页面；这一阶段多处于受精前后，没有可核对的大小、身长或体重。因此显示「暂无该周发育数据」，不补估计值。",
    "quotes": []
  },
  "4": {
    "available": true,
    "size": "约罂粟籽大小",
    "length": {
      "value": "2",
      "unit": "毫米",
      "label": "身长",
      "note": "来源未写明测量方式"
    },
    "weight": null,
    "sources": [
      "nhsWeek4",
      "acogGrowth"
    ],
    "sourceDetail": "英国 NHS 孕 4 周页面原文：Your baby, or embryo, is about 2mm long (about the size of a poppy seed)。 本周页面没有写明从头顶量到哪里。美国 ACOG 说明，孕周不足 7 周时看不清胚胎的头顶和臀部，测量的是胚胎的最大长度，因此这里只写身长，不标为顶臀长或头脚长。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-4/",
        "quote": "Your baby, or embryo, is about 2mm long (about the size of a poppy seed)"
      },
      {
        "field": "测量方式",
        "url": "https://www.acog.org/womens-health/faqs/how-your-fetus-grows-during-pregnancy",
        "quote": "If you are less than 7 weeks pregnant, it is not possible to see the embryo's crown or rump, so the greatest length of the embryo is measured."
      }
    ]
  },
  "5": {
    "available": true,
    "size": "约芝麻大小",
    "length": {
      "value": "2",
      "unit": "毫米",
      "label": "身长",
      "note": "来源未写明测量方式"
    },
    "weight": null,
    "sources": [
      "nhsWeek5",
      "acogGrowth"
    ],
    "sourceDetail": "英国 NHS 孕 5 周页面原文：Your baby, or embryo, is around 2mm long (about the size of a sesame seed).。 本周页面没有写明从头顶量到哪里。美国 ACOG 说明，孕周不足 7 周时看不清胚胎的头顶和臀部，测量的是胚胎的最大长度，因此这里只写身长，不标为顶臀长或头脚长。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-5/",
        "quote": "Your baby, or embryo, is around 2mm long (about the size of a sesame seed)."
      },
      {
        "field": "测量方式",
        "url": "https://www.acog.org/womens-health/faqs/how-your-fetus-grows-during-pregnancy",
        "quote": "If you are less than 7 weeks pregnant, it is not possible to see the embryo's crown or rump, so the greatest length of the embryo is measured."
      }
    ]
  },
  "6": {
    "available": true,
    "size": "约豌豆大小",
    "length": {
      "value": "6",
      "unit": "毫米",
      "label": "身长",
      "note": "来源未写明测量方式"
    },
    "weight": null,
    "sources": [
      "nhsWeek6",
      "acogGrowth"
    ],
    "sourceDetail": "英国 NHS 孕 6 周页面原文：Your baby, or embryo, is around 6mm long, which is about the size and shape of a pea.。 本周页面没有写明从头顶量到哪里。美国 ACOG 说明，孕周不足 7 周时看不清胚胎的头顶和臀部，测量的是胚胎的最大长度，因此这里只写身长，不标为顶臀长或头脚长。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-6/",
        "quote": "Your baby, or embryo, is around 6mm long, which is about the size and shape of a pea."
      },
      {
        "field": "测量方式",
        "url": "https://www.acog.org/womens-health/faqs/how-your-fetus-grows-during-pregnancy",
        "quote": "If you are less than 7 weeks pregnant, it is not possible to see the embryo's crown or rump, so the greatest length of the embryo is measured."
      }
    ]
  },
  "7": {
    "available": true,
    "size": "约葡萄大小",
    "length": {
      "value": "10",
      "unit": "毫米",
      "label": "顶臀长",
      "note": "来源写作从头顶量到臀部"
    },
    "weight": null,
    "sources": [
      "nhsWeek7"
    ],
    "sourceDetail": "英国 NHS 孕 7 周页面原文：around 10mm long from head to bottom, which is about the size of a grape。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-7/",
        "quote": "around 10mm long from head to bottom, which is about the size of a grape"
      }
    ]
  },
  "8": {
    "available": true,
    "size": "约树莓大小",
    "length": {
      "value": "16",
      "unit": "毫米",
      "label": "顶臀长",
      "note": "本周来源未写明测量方式；NHS 孕 20 周页面说明，此前各周从头顶量到臀部"
    },
    "weight": null,
    "sources": [
      "nhsWeek8",
      "nhsWeek20"
    ],
    "sourceDetail": "英国 NHS 孕 8 周页面原文：Your baby is now around 16mm long, which is about the size of a raspberry.。 本周来源未写明测量方式；NHS 孕 20 周页面说明，此前各周从头顶量到臀部。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-8/",
        "quote": "Your baby is now around 16mm long, which is about the size of a raspberry."
      },
      {
        "field": "测量方式",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-20/",
        "quote": "Measurements are now taken from head to heel. In earlier weeks, babies are measured from the head to the bottom because the legs are curled up and hard to see."
      }
    ]
  },
  "9": {
    "available": true,
    "size": "约草莓大小",
    "length": {
      "value": "22",
      "unit": "毫米",
      "label": "顶臀长",
      "note": "来源写作从头顶量到臀部"
    },
    "weight": null,
    "sources": [
      "nhsWeek9"
    ],
    "sourceDetail": "英国 NHS 孕 9 周页面原文：around 22mm long from head to bottom, which is about the size of a strawberry。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-9/",
        "quote": "around 22mm long from head to bottom, which is about the size of a strawberry"
      }
    ]
  },
  "10": {
    "available": true,
    "size": "约小杏大小",
    "length": {
      "value": "30",
      "unit": "毫米",
      "label": "顶臀长",
      "note": "来源写作从头顶量到臀部"
    },
    "weight": null,
    "sources": [
      "nhsWeek10"
    ],
    "sourceDetail": "英国 NHS 孕 10 周页面原文：around 30mm long from head to bottom, which is about the size of a small apricot。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-10/",
        "quote": "around 30mm long from head to bottom, which is about the size of a small apricot"
      }
    ]
  },
  "11": {
    "available": true,
    "size": "约无花果大小",
    "length": {
      "value": "41",
      "unit": "毫米",
      "label": "顶臀长",
      "note": "来源写作从头顶量到臀部"
    },
    "weight": null,
    "sources": [
      "nhsWeek11"
    ],
    "sourceDetail": "英国 NHS 孕 11 周页面原文：around 41mm long from head to bottom, which is about the size of a fig。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-11/",
        "quote": "around 41mm long from head to bottom, which is about the size of a fig"
      }
    ]
  },
  "12": {
    "available": true,
    "size": "约李子大小",
    "length": {
      "value": "5.4",
      "unit": "厘米",
      "label": "顶臀长",
      "note": "来源写作从头顶量到臀部"
    },
    "weight": null,
    "sources": [
      "nhsWeek12"
    ],
    "sourceDetail": "英国 NHS 孕 12 周页面原文：now 5.4cm long from head to bottom, which is about the size of a plum。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/1st-trimester/week-12/",
        "quote": "now 5.4cm long from head to bottom, which is about the size of a plum"
      }
    ]
  },
  "13": {
    "available": true,
    "size": "约桃子大小",
    "length": {
      "value": "7.4",
      "unit": "厘米",
      "label": "顶臀长",
      "note": "本周来源未写明测量方式；NHS 孕 20 周页面说明，此前各周从头顶量到臀部"
    },
    "weight": null,
    "sources": [
      "nhsWeek13",
      "nhsWeek20"
    ],
    "sourceDetail": "英国 NHS 孕 13 周页面原文：around 7.4cm long, which is about the size of a peach。 本周来源未写明测量方式；NHS 孕 20 周页面说明，此前各周从头顶量到臀部。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-13/",
        "quote": "around 7.4cm long, which is about the size of a peach"
      },
      {
        "field": "测量方式",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-20/",
        "quote": "Measurements are now taken from head to heel. In earlier weeks, babies are measured from the head to the bottom because the legs are curled up and hard to see."
      }
    ]
  },
  "14": {
    "available": true,
    "size": "约猕猴桃大小",
    "length": {
      "value": "8.5",
      "unit": "厘米",
      "label": "顶臀长",
      "note": "来源写作从头顶量到臀部"
    },
    "weight": null,
    "sources": [
      "nhsWeek14"
    ],
    "sourceDetail": "英国 NHS 孕 14 周页面原文：around 8.5cm long from head to bottom, which is about the size of a kiwi fruit。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-14/",
        "quote": "around 8.5cm long from head to bottom, which is about the size of a kiwi fruit"
      }
    ]
  },
  "15": {
    "available": true,
    "size": "约苹果大小",
    "length": {
      "value": "10.1",
      "unit": "厘米",
      "label": "顶臀长",
      "note": "来源写作从头顶量到臀部"
    },
    "weight": null,
    "sources": [
      "nhsWeek15"
    ],
    "sourceDetail": "英国 NHS 孕 15 周页面原文：around 10.1cm long from head to bottom, which is about the size of an apple。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-15/",
        "quote": "around 10.1cm long from head to bottom, which is about the size of an apple"
      }
    ]
  },
  "16": {
    "available": true,
    "size": "约牛油果大小",
    "length": {
      "value": "11.6",
      "unit": "厘米",
      "label": "顶臀长",
      "note": "来源写作从头顶量到臀部"
    },
    "weight": null,
    "sources": [
      "nhsWeek16"
    ],
    "sourceDetail": "英国 NHS 孕 16 周页面原文：around 11.6cm long from head to bottom, which is the size of an avocado。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-16/",
        "quote": "around 11.6cm long from head to bottom, which is the size of an avocado"
      }
    ]
  },
  "17": {
    "available": true,
    "size": "约石榴大小",
    "length": {
      "value": "12",
      "unit": "厘米",
      "label": "顶臀长",
      "note": "来源写作从头顶量到臀部"
    },
    "weight": null,
    "sources": [
      "nhsWeek17"
    ],
    "sourceDetail": "英国 NHS 孕 17 周页面原文：around 12cm long, from head to bottom. That's roughly the size of a pomegranate.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-17/",
        "quote": "around 12cm long, from head to bottom. That's roughly the size of a pomegranate."
      }
    ]
  },
  "18": {
    "available": true,
    "size": "约甜椒大小",
    "length": {
      "value": "14.2",
      "unit": "厘米",
      "label": "顶臀长",
      "note": "来源写作从头顶量到臀部"
    },
    "weight": null,
    "sources": [
      "nhsWeek18"
    ],
    "sourceDetail": "英国 NHS 孕 18 周页面原文：around 14.2cm long from head to bottom. That's approximately the size of a bell pepper.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-18/",
        "quote": "around 14.2cm long from head to bottom. That's approximately the size of a bell pepper."
      }
    ]
  },
  "19": {
    "available": true,
    "size": "约牛肉番茄大小",
    "length": {
      "value": "15.3",
      "unit": "厘米",
      "label": "顶臀长",
      "note": "来源写作从头顶量到臀部"
    },
    "weight": null,
    "sources": [
      "nhsWeek19"
    ],
    "sourceDetail": "英国 NHS 孕 19 周页面原文：around 15.3cm long from head to bottom. That's approximately the size of a beef tomato.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-19/",
        "quote": "around 15.3cm long from head to bottom. That's approximately the size of a beef tomato."
      }
    ]
  },
  "20": {
    "available": true,
    "size": "约香蕉大小",
    "length": {
      "value": "25.6",
      "unit": "厘米",
      "label": "头脚长",
      "note": "本周来源说明从这一周起从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek20",
      "nhsWeek20"
    ],
    "sourceDetail": "英国 NHS 孕 20 周页面原文：around 25.6cm long. That's approximately the size of a banana. / Measurements are now taken from head to heel.",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-20/",
        "quote": "around 25.6cm long. That's approximately the size of a banana. / Measurements are now taken from head to heel."
      },
      {
        "field": "测量方式",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-20/",
        "quote": "Measurements are now taken from head to heel. In earlier weeks, babies are measured from the head to the bottom because the legs are curled up and hard to see."
      }
    ]
  },
  "21": {
    "available": true,
    "size": "约胡萝卜大小",
    "length": {
      "value": "26.7",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚趾"
    },
    "weight": null,
    "sources": [
      "nhsWeek21"
    ],
    "sourceDetail": "英国 NHS 孕 21 周页面原文：around 26.7cm long from head to toe. That's approximately the size of a carrot.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-21/",
        "quote": "around 26.7cm long from head to toe. That's approximately the size of a carrot."
      }
    ]
  },
  "22": {
    "available": true,
    "size": "约红薯大小",
    "length": {
      "value": "27.8",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚趾"
    },
    "weight": null,
    "sources": [
      "nhsWeek22"
    ],
    "sourceDetail": "英国 NHS 孕 22 周页面原文：around 27.8cm long from head to toe. That's approximately the size of a sweet potato.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-22/",
        "quote": "around 27.8cm long from head to toe. That's approximately the size of a sweet potato."
      }
    ]
  },
  "23": {
    "available": true,
    "size": "约大芒果大小",
    "length": {
      "value": "28.9",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek23"
    ],
    "sourceDetail": "英国 NHS 孕 23 周页面原文：around 28.9cm long from head to heel. That's approximately the size of a large mango.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-23/",
        "quote": "around 28.9cm long from head to heel. That's approximately the size of a large mango."
      }
    ]
  },
  "24": {
    "available": true,
    "size": "约玉米棒大小",
    "length": {
      "value": "30",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek24"
    ],
    "sourceDetail": "英国 NHS 孕 24 周页面原文：around 30cm long from head to heel. That's approximately the size of a corn on the cob.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-24/",
        "quote": "around 30cm long from head to heel. That's approximately the size of a corn on the cob."
      }
    ]
  },
  "25": {
    "available": true,
    "size": "约西葫芦大小",
    "length": {
      "value": "34.6",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek25"
    ],
    "sourceDetail": "英国 NHS 孕 25 周页面原文：around 34.6cm long from head to heel. That's approximately the size of a courgette.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-25/",
        "quote": "around 34.6cm long from head to heel. That's approximately the size of a courgette."
      }
    ]
  },
  "26": {
    "available": true,
    "size": "约黄瓜大小",
    "length": {
      "value": "35.6",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek26"
    ],
    "sourceDetail": "英国 NHS 孕 26 周页面原文：around 35.6cm long from head to heel. That's approximately the size of a cucumber.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-26/",
        "quote": "around 35.6cm long from head to heel. That's approximately the size of a cucumber."
      }
    ]
  },
  "27": {
    "available": true,
    "size": "约花椰菜大小",
    "length": {
      "value": "36.6",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek27"
    ],
    "sourceDetail": "英国 NHS 孕 27 周页面原文：around 36.6cm long from head to heel. That's approximately size of a head of cauliflower.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-27/",
        "quote": "around 36.6cm long from head to heel. That's approximately size of a head of cauliflower."
      }
    ]
  },
  "28": {
    "available": true,
    "size": "约茄子大小",
    "length": {
      "value": "37.6",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek28"
    ],
    "sourceDetail": "英国 NHS 孕 28 周页面原文：around 37.6cm long from head to heel. That's approximately the size of an aubergine.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-28/",
        "quote": "around 37.6cm long from head to heel. That's approximately the size of an aubergine."
      }
    ]
  },
  "29": {
    "available": true,
    "size": "约奶油南瓜大小",
    "length": {
      "value": "38.6",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek29"
    ],
    "sourceDetail": "英国 NHS 孕 29 周页面原文：around 38.6cm long from head to heel. That's approximately the size of a butternut squash.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-29/",
        "quote": "around 38.6cm long from head to heel. That's approximately the size of a butternut squash."
      }
    ]
  },
  "30": {
    "available": true,
    "size": "约卷心菜大小",
    "length": {
      "value": "39.9",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek30"
    ],
    "sourceDetail": "英国 NHS 孕 30 周页面原文：around 39.9cm long from head to heel. That's approximately the size of a cabbage.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-30/",
        "quote": "around 39.9cm long from head to heel. That's approximately the size of a cabbage."
      }
    ]
  },
  "31": {
    "available": true,
    "size": "约椰子大小",
    "length": {
      "value": "41.1",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek31"
    ],
    "sourceDetail": "英国 NHS 孕 31 周页面原文：around 41.1cm long from head to heel. That's approximately the size and weight of a coconut.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-31/",
        "quote": "around 41.1cm long from head to heel. That's approximately the size and weight of a coconut."
      }
    ]
  },
  "32": {
    "available": true,
    "size": "约一束芹菜大小",
    "length": {
      "value": "42.4",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek32"
    ],
    "sourceDetail": "英国 NHS 孕 32 周页面原文：around 42.4cm long from head to heel. That's about the same length as a bunch of celery.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-32/",
        "quote": "around 42.4cm long from head to heel. That's about the same length as a bunch of celery."
      }
    ]
  },
  "33": {
    "available": true,
    "size": "约菠萝大小",
    "length": {
      "value": "43.7",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek33"
    ],
    "sourceDetail": "英国 NHS 孕 33 周页面原文：around 43.7cm long from head to heel. That's approximately the size of a pineapple.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-33/",
        "quote": "around 43.7cm long from head to heel. That's approximately the size of a pineapple."
      }
    ]
  },
  "34": {
    "available": true,
    "size": "约哈密瓜大小",
    "length": {
      "value": "45",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek34"
    ],
    "sourceDetail": "英国 NHS 孕 34 周页面原文：around 45cm long from head to heel. That's approximately the size of a cantaloupe melon.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-34/",
        "quote": "around 45cm long from head to heel. That's approximately the size of a cantaloupe melon."
      }
    ]
  },
  "35": {
    "available": true,
    "size": "约蜜瓜大小",
    "length": {
      "value": "46.2",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek35"
    ],
    "sourceDetail": "英国 NHS 孕 35 周页面原文：around 46.2cm long from head to heel. That's approximately the size of a honeydew melon.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-35/",
        "quote": "around 46.2cm long from head to heel. That's approximately the size of a honeydew melon."
      }
    ]
  },
  "36": {
    "available": true,
    "size": "约罗马生菜大小",
    "length": {
      "value": "47.4",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek36"
    ],
    "sourceDetail": "英国 NHS 孕 36 周页面原文：around 47.4cm long from head to heel. That's approximately the size of a romaine lettuce.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-36/",
        "quote": "around 47.4cm long from head to heel. That's approximately the size of a romaine lettuce."
      }
    ]
  },
  "37": {
    "available": true,
    "size": "约韭葱大小",
    "length": {
      "value": "48.6",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek37"
    ],
    "sourceDetail": "英国 NHS 孕 37 周页面原文：around 48.6cm long from head to heel. That's approximately the length of a leek.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-37/",
        "quote": "around 48.6cm long from head to heel. That's approximately the length of a leek."
      }
    ]
  },
  "38": {
    "available": true,
    "size": "约一根大黄大小",
    "length": {
      "value": "49.8",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek38"
    ],
    "sourceDetail": "英国 NHS 孕 38 周页面原文：around 49.8cm long from head to heel. That's approximately the length of a stick of rhubarb.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-38/",
        "quote": "around 49.8cm long from head to heel. That's approximately the length of a stick of rhubarb."
      }
    ]
  },
  "39": {
    "available": true,
    "size": "约西瓜大小",
    "length": {
      "value": "50.7",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek39"
    ],
    "sourceDetail": "英国 NHS 孕 39 周页面原文：around 50.7cm long from head to heel. That's approximately the size of a watermelon.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-39/",
        "quote": "around 50.7cm long from head to heel. That's approximately the size of a watermelon."
      }
    ]
  },
  "40": {
    "available": true,
    "size": "约南瓜大小",
    "length": {
      "value": "51.2",
      "unit": "厘米",
      "label": "头脚长",
      "note": "来源写作从头顶量到脚跟"
    },
    "weight": null,
    "sources": [
      "nhsWeek40"
    ],
    "sourceDetail": "英国 NHS 孕 40 周页面原文：around 51.2cm long from head to heel. That's approximately the size of a pumpkin.。",
    "quotes": [
      {
        "field": "大小对照、身长",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-40/",
        "quote": "around 51.2cm long from head to heel. That's approximately the size of a pumpkin."
      }
    ]
  },
  "41": {
    "available": true,
    "size": "约南瓜或西瓜大小",
    "length": null,
    "weight": {
      "value": "3–4",
      "unit": "千克",
      "note": "来源写作平均体重"
    },
    "sources": [
      "nhsWeek41"
    ],
    "sourceDetail": "英国 NHS 孕 41 周页面写明：The average baby is now around 3 to 4kg. 页面摘要写明：Your baby is about the size of a pumpkin or watermelon. 该页没有给出这一周的身长。",
    "quotes": [
      {
        "field": "体重",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-41/",
        "quote": "The average baby is now around 3 to 4kg."
      },
      {
        "field": "大小对照",
        "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-41/",
        "quote": "Your baby is about the size of a pumpkin or watermelon."
      }
    ]
  },
  "42": {
    "available": false,
    "sources": [
      "nhsWeek41"
    ],
    "sourceDetail": "英国 NHS 没有孕 42 周的逐周页面，超过预产期的说明页也没有给出大小、身长或体重。因此显示「暂无该周发育数据」，不补估计值。",
    "quotes": []
  }
};

export const DIET_STAGES = {
  "early": {
    "label": "孕早期",
    "range": "孕 0–13 周",
    "items": [
      {
        "text": "没有明显早孕反应时，继续保持孕前的平衡膳食，不必额外增加食量。",
        "sources": [
          "cnsDiet2016"
        ],
        "detail": "中国营养学会《孕期妇女膳食指南》关键推荐：孕早期无明显早孕反应者应继续保持孕前平衡膳食。",
        "quote": "孕早期无明显早孕反应者应继续保持孕前平衡膳食。",
        "url": "https://cmab.yiigle.com/uploads/guide_html/%E5%AD%95%E6%9C%9F%E5%A6%87%E5%A5%B3%E8%86%B3%E9%A3%9F%E6%8C%87%E5%8D%97.html"
      },
      {
        "text": "孕吐明显时，不必过分强调平衡膳食，也不要强迫进食；可按口味选容易消化的食物，少食多餐。每天仍需摄入至少 130 克碳水化合物，首选米、面等粮谷类。进食很少或孕吐严重时，请寻求医生帮助。",
        "sources": [
          "cnsDiet2016"
        ],
        "detail": "中国营养学会《孕期妇女膳食指南》关键推荐：孕吐较明显或食欲不佳的孕妇不必过分强调平衡膳食；孕期每天必需摄取至少 130 g 碳水化合物，首选易消化的粮谷类食物；进食少或孕吐严重者需寻求医师帮助。",
        "quote": "孕吐较明显或食欲不佳的孕妇不必过分强调平衡膳食。孕期每天必需摄取至少130 g碳水化合物，首选易消化的粮谷类食物。进食少或孕吐严重者需寻求医师帮助。",
        "url": "https://cmab.yiigle.com/uploads/guide_html/%E5%AD%95%E6%9C%9F%E5%A6%87%E5%A5%B3%E8%86%B3%E9%A3%9F%E6%8C%87%E5%8D%97.html"
      },
      {
        "text": "选用碘盐，并常吃含碘丰富的海产食物，如海带、紫菜。",
        "sources": [
          "cnsDiet2016"
        ],
        "detail": "中国营养学会《孕期妇女膳食指南》关键推荐：孕妇除坚持选用加碘盐外，还应常吃含碘丰富的海产食物，如海带、紫菜等。",
        "quote": "孕妇除坚持选用加碘盐外，还应常吃含碘丰富的海产食物，如海带、紫菜等。",
        "url": "https://cmab.yiigle.com/uploads/guide_html/%E5%AD%95%E6%9C%9F%E5%A6%87%E5%A5%B3%E8%86%B3%E9%A3%9F%E6%8C%87%E5%8D%97.html"
      }
    ]
  },
  "mid": {
    "label": "孕中期",
    "range": "孕 14–27 周",
    "items": [
      {
        "text": "从孕中期开始，每天增加奶 200 克，使奶的总摄入量达到每天 500 克。",
        "sources": [
          "cnsDiet2016"
        ],
        "detail": "中国营养学会《孕期妇女膳食指南》关键推荐：孕中期开始，每天增加奶 200 g，使奶的总摄入量达到 500 g/d。这是食物建议，不是补充钙剂的建议。",
        "quote": "孕中期开始，每天增加奶200 g，使奶的总摄入量达到500 g/d。",
        "url": "https://cmab.yiigle.com/uploads/guide_html/%E5%AD%95%E6%9C%9F%E5%A6%87%E5%A5%B3%E8%86%B3%E9%A3%9F%E6%8C%87%E5%8D%97.html"
      },
      {
        "text": "孕中期每天增加鱼、禽、蛋、瘦肉共计 50 克。",
        "sources": [
          "cnsDiet2016"
        ],
        "detail": "中国营养学会《孕期妇女膳食指南》关键推荐：孕中期每天增加鱼、禽、蛋、瘦肉共计 50 g，孕晚期再增加 75 g 左右。",
        "quote": "孕中期每天增加鱼、禽、蛋、瘦肉共计50 g，孕晚期再增加75 g左右。",
        "url": "https://cmab.yiigle.com/uploads/guide_html/%E5%AD%95%E6%9C%9F%E5%A6%87%E5%A5%B3%E8%86%B3%E9%A3%9F%E6%8C%87%E5%8D%97.html"
      },
      {
        "text": "常吃含铁丰富的食物。肉、禽要彻底做熟；不吃未经巴氏消毒的奶，表面有白霉的软奶酪和蓝纹奶酪要加热至冒热气后再吃。",
        "sources": [
          "cnsDiet2016",
          "nhsFoodsAvoid"
        ],
        "detail": "中国营养学会《孕期妇女膳食指南》：常吃含铁丰富的食物。英国 NHS 建议：肉和禽要彻底做熟；避免未经巴氏消毒的奶；表面有白霉的软奶酪（如布里、卡门培尔）和蓝纹奶酪要彻底加热后再吃。",
        "quote": "补充叶酸，常吃含铁丰富的食物，选用碘盐。 / Safe to eat: thoroughly cooked chicken, pork, lamb... Foods to avoid: unpasteurised milk... mould-ripened soft cheeses with a white coating ... must be thoroughly cooked; soft blue-veined cheeses ... must be thoroughly cooked",
        "url": "https://www.nhs.uk/pregnancy/keeping-well/foods-to-avoid/"
      }
    ]
  },
  "late": {
    "label": "孕晚期",
    "range": "孕 28–42 周",
    "items": [
      {
        "text": "继续保持每天奶类总量约 500 克。",
        "sources": [
          "cnsDiet2016"
        ],
        "detail": "中国营养学会《孕期妇女膳食指南》：奶是钙的最好食物来源，孕中晚期每天需要摄入各种奶类 500 g/d。这是食物建议，不是补充钙剂的建议。",
        "quote": "孕中晚期每天需要摄入各种奶类500 g/d",
        "url": "https://cmab.yiigle.com/uploads/guide_html/%E5%AD%95%E6%9C%9F%E5%A6%87%E5%A5%B3%E8%86%B3%E9%A3%9F%E6%8C%87%E5%8D%97.html"
      },
      {
        "text": "在孕前基础上，每天增加鱼、禽、蛋、瘦肉共计约 125 克。",
        "sources": [
          "cnsDiet2016"
        ],
        "detail": "中国营养学会《孕期妇女膳食指南》：孕晚期应在孕前平衡膳食的基础上，每天增加奶 200 g，再增加鱼、禽、蛋、瘦肉共计约 125 g。",
        "quote": "孕晚期孕妇每天需要增加蛋白质30 g、钙200 mg，能量450 kcal，应在孕前平衡膳食的基础上，每天增加奶200 g，再增加鱼、禽、蛋、瘦肉共计约125 g。",
        "url": "https://cmab.yiigle.com/uploads/guide_html/%E5%AD%95%E6%9C%9F%E5%A6%87%E5%A5%B3%E8%86%B3%E9%A3%9F%E6%8C%87%E5%8D%97.html"
      },
      {
        "text": "常吃含铁丰富的食物。肉、禽要彻底做熟；不吃未经巴氏消毒的奶，表面有白霉的软奶酪和蓝纹奶酪要加热至冒热气后再吃。",
        "sources": [
          "cnsDiet2016",
          "nhsFoodsAvoid"
        ],
        "detail": "中国营养学会《孕期妇女膳食指南》：常吃含铁丰富的食物。英国 NHS 建议：肉和禽要彻底做熟；避免未经巴氏消毒的奶；表面有白霉的软奶酪（如布里、卡门培尔）和蓝纹奶酪要彻底加热后再吃。",
        "quote": "补充叶酸，常吃含铁丰富的食物，选用碘盐。 / Safe to eat: thoroughly cooked chicken, pork, lamb... Foods to avoid: unpasteurised milk... mould-ripened soft cheeses with a white coating ... must be thoroughly cooked; soft blue-veined cheeses ... must be thoroughly cooked",
        "url": "https://www.nhs.uk/pregnancy/keeping-well/foods-to-avoid/"
      }
    ]
  }
};

const WEEK_STAGE = {"0": "early", "1": "early", "2": "early", "3": "early", "4": "early", "5": "early", "6": "early", "7": "early", "8": "early", "9": "early", "10": "early", "11": "early", "12": "early", "13": "early", "14": "mid", "15": "mid", "16": "mid", "17": "mid", "18": "mid", "19": "mid", "20": "mid", "21": "mid", "22": "mid", "23": "mid", "24": "mid", "25": "mid", "26": "mid", "27": "mid", "28": "late", "29": "late", "30": "late", "31": "late", "32": "late", "33": "late", "34": "late", "35": "late", "36": "late", "37": "late", "38": "late", "39": "late", "40": "late", "41": "late", "42": "late"};

export function getGrowth(week) {
  return GROWTH[week] || null;
}

export function getDiet(week) {
  const stage = WEEK_STAGE[week];
  return stage ? DIET_STAGES[stage] : null;
}
