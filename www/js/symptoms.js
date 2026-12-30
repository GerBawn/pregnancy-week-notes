/** 分阶段常见不适与生活护理缓解。每条建议都记录可核对的公开来源。 */

export const SYMPTOM_SOURCE_LINKS = {
  nhsMorningSickness: {
    title: "英国 NHS《Vomiting and morning sickness》",
    url: "https://www.nhs.uk/pregnancy/common-symptoms/vomiting-and-morning-sickness/",
  },
  nhsTiredness: {
    title: "英国 NHS《Tiredness and sleep problems in pregnancy》",
    url: "https://www.nhs.uk/pregnancy/common-symptoms/tiredness/",
  },
  nhsCommonProblems: {
    title: "英国 NHS《Common health problems in pregnancy》",
    url: "https://www.nhs.uk/pregnancy/common-symptoms/common-health-problems/",
  },
  nhsHeartburn: {
    title: "英国 NHS《Indigestion and heartburn in pregnancy》",
    url: "https://www.nhs.uk/pregnancy/common-symptoms/indigestion-and-heartburn/",
  },
  nhsBackPain: {
    title: "英国 NHS《Back pain in pregnancy》",
    url: "https://www.nhs.uk/pregnancy/common-symptoms/back-pain/",
  },
  nhsSwollen: {
    title: "英国 NHS《Swollen ankles, feet and fingers in pregnancy》",
    url: "https://www.nhs.uk/pregnancy/common-symptoms/swollen-ankles-feet-and-fingers/",
  },
  scDiscomfort: {
    title: "四川省卫生健康委员会《这些方法可以缓解孕期不适，孕妈妈们快收藏！》",
    url: "https://wsjkw.sc.gov.cn/scwsjkw/fybj/2023/10/31/87bc16128a464ab59a283ccd2280a5b0.shtml",
  },
};

export const SYMPTOMS = {
  "morning-sickness": {
    id: "morning-sickness",
    name: "早孕反应（恶心呕吐）",
    when: "多见于孕早期。英国 NHS：妊娠恶心呕吐在孕早期很常见，通常到孕 16–20 周左右好转。四川省卫健委：通常从孕 6 周左右开始，到孕 16 周左右基本缓解；少数可持续更久。",
    relief: [
      "尽量多休息；疲倦可能加重恶心。",
      "避开让你恶心的食物或气味。",
      "早晨可先吃一点干吐司或清淡饼干。",
      "少量多餐，选择高碳水、低脂肪的清淡食物，如面包、米饭、饼干、意面。",
      "若热食气味容易诱发恶心，可改吃凉的食物。",
      "少量多次喝水等液体。",
      "可尝试含姜的食物或饮料；如考虑姜类补充剂，请先咨询药师或医生。",
      "可尝试按压手腕附近的穴位，或使用相应腕带（英国 NHS 称有一些证据提示可能有帮助）。",
      "清淡饮食，避免辛辣和油腻；按自己的胃口选择食物，少食多餐，也可尝试饼干、馒头等淀粉类食物。",
      "减少刺激气味、噪音和闪烁光线等诱因，并保证充足睡眠。",
    ],
    seek: [
      "呕吐且出现下列情况时，请联系医生或助产士：尿色很深或超过 8 小时未排尿；24 小时内无法进食或饮水；站立时明显虚弱、头晕或要晕倒；腹痛；发热；呕血；体重下降。",
      "进食量显著下降甚至完全不能进食、体重大幅度下降、明显虚脱或乏力时，需警惕妊娠剧吐，应及时就医。",
    ],
    sources: ["nhsMorningSickness", "scDiscomfort"],
    detail:
      "缓解办法综合英国 NHS《Vomiting and morning sickness》与四川省卫健委公开文《这些方法可以缓解孕期不适》。只写来源中的生活护理；来源提到的处方药、补充剂剂量未写入应用。",
    quotes: [
      {
        field: "阶段与缓解",
        url: "https://www.nhs.uk/pregnancy/common-symptoms/vomiting-and-morning-sickness/",
        quote:
          "Nausea and vomiting in pregnancy ... is very common in early pregnancy. ... usually clears up by weeks 16 to 20 ... get plenty of rest ... avoid foods or smells that make you feel sick ... dry toast or a plain biscuit ... small, frequent meals of plain foods that are high in carbohydrate and low in fat ... eat cold foods rather than hot ones ... drink plenty of fluids ... foods or drinks containing ginger ... try acupressure",
      },
      {
        field: "阶段与缓解、就医",
        url: "https://wsjkw.sc.gov.cn/scwsjkw/fybj/2023/10/31/87bc16128a464ab59a283ccd2280a5b0.shtml",
        quote:
          "早孕反应通常从孕6周开始，到孕16周左右基本缓解……清淡饮食，避免辛辣和油腻食物……少食多餐，尝试淀粉类食物……减少刺激气味、噪音和闪烁的光线等诱因，并保证充足的睡眠……体重大幅度下降、明显感觉虚脱或乏力时，需要警惕“妊娠剧吐”，应当及时就医。",
      },
    ],
  },
  tiredness: {
    id: "tiredness",
    name: "疲劳",
    when: "英国 NHS：孕期感到疲倦甚至精疲力尽很常见，尤其在前 12 周。激素变化可使人感到疲倦、恶心和情绪波动。",
    relief: [
      "尽量多休息。",
      "白天可抬高双脚坐一会儿，并接受同事和家人的帮助。",
      "注意身体健康：保证健康饮食，并有充足休息和睡眠。",
    ],
    seek: [
      "若失眠同时伴有绝望感、对以往喜欢的事情失去兴趣等表现，请告诉医生或助产士；这可能与抑郁有关，来源写明有可帮助的处理方式。",
    ],
    sources: ["nhsTiredness"],
    detail: "内容来自英国 NHS《Tiredness and sleep problems in pregnancy》中关于孕期疲劳的说明。",
    quotes: [
      {
        field: "阶段与缓解",
        url: "https://www.nhs.uk/pregnancy/common-symptoms/tiredness/",
        quote:
          "It's common to feel tired, or even exhausted, during pregnancy, especially in the first 12 weeks. ... The only answer is to rest as much as possible. Make time to sit with your feet up during the day, and accept any offers of help ... make sure you eat a healthy diet, and get plenty of rest and sleep.",
      },
    ],
  },
  constipation: {
    id: "constipation",
    name: "便秘",
    when: "英国 NHS：孕早期的激素变化就可能导致便秘。四川省卫健委也提到孕期子宫增大、激素变化可加重便秘。",
    relief: [
      "多吃高纤维食物，如全麦面包和谷物、水果、蔬菜，以及豆子、扁豆等豆类。",
      "规律运动，有助于保持肌肉张力。",
      "多喝水。",
      "含铁补充剂可能加重便秘；是否停用或更换，请咨询医生，不要自行停药。",
      "也可参考：避免久坐，养成定时排便的习惯；适度散步或游泳。",
    ],
    seek: [
      "出现发热、尿痛、腰痛、血尿，并伴有三天以上不排便、大便带血，或恶心呕吐、腹痛时，应及时就医。",
    ],
    sources: ["nhsCommonProblems", "scDiscomfort"],
    detail:
      "缓解办法以英国 NHS《Common health problems in pregnancy》便秘一节为主；就医指征与部分生活建议补充自四川省卫健委公开文。来源提到的通便药物未写入应用。",
    quotes: [
      {
        field: "缓解",
        url: "https://www.nhs.uk/pregnancy/common-symptoms/common-health-problems/",
        quote:
          "The hormonal changes in your body may cause you to become constipated very early on in your pregnancy. To help prevent constipation, you can: eat foods that are high in fibre ... exercise regularly ... drink plenty of water ... avoid iron supplements, which can make you constipated – ask your doctor if you can either manage without them or change to a different type",
      },
      {
        field: "就医与习惯",
        url: "https://wsjkw.sc.gov.cn/scwsjkw/fybj/2023/10/31/87bc16128a464ab59a283ccd2280a5b0.shtml",
        quote:
          "多饮水可以很好地预防孕期便秘……适度运动，如散步、游泳……避免久坐，养成定时排便的习惯……当孕妇出现发热、尿痛、腰痛、血尿伴三天以上不排便、大便带血或者恶心呕吐、腹痛时，需要及时就医。",
      },
    ],
  },
  heartburn: {
    id: "heartburn",
    name: "烧心与消化不良",
    when: "英国 NHS：孕期任何时候都可能出现消化不良或烧心，但更常见于孕 12 周以后；激素变化与胎儿顶压胃部都可能有关。",
    relief: [
      "少食多餐，避免一顿吃得过饱。",
      "睡前 3 小时内尽量不进食。",
      "吃饭时和饭后保持坐直，减轻对胃的压迫。",
      "减少含咖啡因的饮料，以及油腻、辛辣或过于油重的食物。",
      "睡觉时垫高头部和肩部；也可尝试左侧卧。",
      "孕期应避免吸烟和饮酒；二者也可能加重烧心。",
    ],
    seek: [
      "生活方式调整后仍难缓解，或需要用药帮助时，请咨询医生或助产士（本应用不写具体药物）。",
      "若出现吞咽困难、声音嘶哑、久咳不好或反复咳嗽、颈两侧淋巴结肿大、体重下降，或胃部疼痛/肿胀，请就医。",
    ],
    sources: ["nhsHeartburn"],
    detail: "内容来自英国 NHS《Indigestion and heartburn in pregnancy》。来源中的药物方案未写入应用。",
    quotes: [
      {
        field: "阶段与缓解、就医",
        url: "https://www.nhs.uk/pregnancy/common-symptoms/indigestion-and-heartburn/",
        quote:
          "You can get symptoms at any point during your pregnancy, but they are more common from 12 weeks onwards. ... eat small meals often ... not eat within 3 hours of going to bed ... Sit up straight when you eat ... Cutting down on drinks containing caffeine, and foods that are rich, spicy or fatty ... Propping your head and shoulders up ... Sleeping on your left side ... Stop smoking ... Avoid alcohol ... See your midwife or GP if ... difficulty swallowing; a hoarse voice; a cough that does not get better ... swollen glands ... weight loss; pain or swelling in your stomach",
      },
    ],
  },
  "leg-cramp": {
    id: "leg-cramp",
    name: "腿抽筋",
    when: "英国 NHS：孕期可出现小腿或足部突然、尖锐的抽筋，夜间更常见。",
    relief: [
      "规律做轻柔运动，尤其脚踝和腿部活动，有助于改善循环、预防抽筋。",
      "足部练习：将脚上下用力弯曲约 30 次；每只脚向一个方向画圈 8 次，再向反方向 8 次。",
      "抽筋时，可将脚趾用力向上勾向脚踝，或用力揉搓该处肌肉。",
    ],
    seek: [
      "来源未单列腿抽筋的就医指征。若抽筋频繁、疼痛剧烈或让你担心，请咨询医生或助产士。",
    ],
    sources: ["nhsCommonProblems"],
    detail: "内容来自英国 NHS《Common health problems in pregnancy》抽筋一节。该节未单列就医指征，已在页面标明。",
    quotes: [
      {
        field: "症状与缓解",
        url: "https://www.nhs.uk/pregnancy/common-symptoms/common-health-problems/",
        quote:
          "Cramp is a sudden, sharp pain, usually in your calf muscles or feet. It's most common at night. Regular gentle exercise in pregnancy, particularly ankle and leg movements ... bend and stretch your foot vigorously up and down 30 times; rotate your foot 8 times one way and 8 times the other way ... It may help to ease cramp if you pull your toes hard up towards your ankle or rub the muscle hard.",
      },
    ],
  },
  backache: {
    id: "backache",
    name: "腰背痛",
    when: "英国 NHS：孕期腰痛很常见；韧带变软、拉伸会增加下背部和骨盆关节负担。四川省卫健委：松弛素使关节韧带松弛，加上妊娠晚期重心前移，晚孕期腰骶部疼痛不少见。",
    relief: [
      "从地上搬东西时屈膝、保持背部挺直；避免搬重物。",
      "转身时移动双脚，避免扭腰。",
      "穿平底鞋，使体重分布更均匀；也可穿低跟、柔软的鞋。",
      "提购物袋时尽量左右重量平衡。",
      "坐时背部挺直并有支撑，可使用孕期支撑靠垫；坐时可铺软垫。",
      "保证足够休息，尤其妊娠较晚时；经常变换姿势，避免久站或久坐。",
      "可尝试按摩或温水浴。",
      "使用能提供足够支撑的床垫。",
      "可使用托腹带，减轻耻骨等处压力（四川省卫健委）。",
    ],
    seek: [
      "腰痛很重时，请告诉医生或助产士。",
      "若腰痛发生在孕中期或孕晚期，或同时有发热、阴道出血、排尿疼痛，或肋骨下方一侧或两侧疼痛，请尽快联系医生或助产士。",
      "若腰痛并出现一侧或双侧腿、臀部或外阴部位感觉消失，请立即急诊就医。",
      "疼痛剧烈、活动明显受限，或腰痛伴腿部放射性疼痛时，应及时就医。",
    ],
    sources: ["nhsBackPain", "scDiscomfort"],
    detail:
      "缓解与就医指征综合英国 NHS《Back pain in pregnancy》与四川省卫健委公开文。来源提到的止痛药未写入应用。",
    quotes: [
      {
        field: "缓解与就医",
        url: "https://www.nhs.uk/pregnancy/common-symptoms/back-pain/",
        quote:
          "bend your knees and keep your back straight when you lift ... avoid lifting heavy objects ... move your feet when you turn ... wear flat shoes ... balance the weight between 2 bags ... keep your back straight and well supported when sitting ... get enough rest ... have a massage or a warm bath ... use a mattress that supports you properly ... Contact your GP or midwife urgently if: You have back pain and you: are in your second or third trimester ... also have a fever, bleeding from your vagina or pain when you pee ... have pain in one or more of your sides (under your ribs) ... Call 999 or go to A&E if: ... lose feeling in one or both of your legs, your bum, or your genitals",
      },
      {
        field: "阶段与缓解、就医",
        url: "https://wsjkw.sc.gov.cn/scwsjkw/fybj/2023/10/31/87bc16128a464ab59a283ccd2280a5b0.shtml",
        quote:
          "胎盘分泌松弛素造成关节、韧带的松弛，加上妊娠晚期重心前移……注意休息，经常变换姿势，避免久站或久坐；使用托腹带……坐着时可铺软垫……穿低跟、柔软的鞋……如果孕妇疼痛剧烈，活动明显受限，腰痛伴有腿部放射性痛时，要及时就医。",
      },
    ],
  },
  swelling: {
    id: "swelling",
    name: "水肿（踝、足、手指）",
    when: "英国 NHS：孕期腿、踝、足、手指出现一些肿胀很常见，一天结束时和妊娠较晚时往往更明显。四川省卫健委：生理性水肿常发生于孕晚期，程度轻，休息后可以消退。",
    relief: [
      "避免长时间站立。",
      "穿舒适的鞋袜，避免过紧的鞋带或夹脚设计。",
      "尽量抬高双脚休息。",
      "白天规律散步，或做足部练习。",
      "足部练习：脚上下弯曲约 30 次；每脚向两侧各画圈 8 次。",
      "充分休息；休息时抬高双腿；中晚孕期尽量侧卧睡觉。",
      "注意低盐、高蛋白饮食，并进食足量蔬菜和水果。",
    ],
    seek: [
      "若面部、手或足突然明显加重肿胀，或同时有很重的头痛、视物模糊或闪光感、肋骨下方剧痛、持续不适的烧心、明显难受，或恶心呕吐，请立即联系医生、助产士或产房——这些可能是子痫前期征象。",
      "下肢水肿明显且休息后不消退，或体重增长过快（来源写每周增重超过 0.5 千克）并伴头痛头晕等，需警惕妊娠期高血压，应及时就医。",
    ],
    sources: ["nhsSwollen", "scDiscomfort"],
    detail:
      "缓解与就医指征综合英国 NHS《Swollen ankles, feet and fingers in pregnancy》与四川省卫健委公开文。来源中与抗酸药相关的表述未写成用药建议。",
    quotes: [
      {
        field: "阶段、缓解、就医",
        url: "https://www.nhs.uk/pregnancy/common-symptoms/swollen-ankles-feet-and-fingers/",
        quote:
          "It's normal to get some swelling in pregnancy, particularly in your legs, ankles, feet and fingers. It's often worse at the end of the day and further into your pregnancy. ... avoid standing for long periods; wear comfortable shoes and socks; try to rest with your feet up; ... take regular walks ... foot exercises ... Call your midwife, GP or labour ward immediately if you have: a sudden increase in swelling in your face, hands or feet; a very bad headache; problems with your vision ... severe pain just below your ribs; heartburn that does not go away ... feeling very unwell; feeling sick ... and being sick",
      },
      {
        field: "阶段、缓解、就医",
        url: "https://wsjkw.sc.gov.cn/scwsjkw/fybj/2023/10/31/87bc16128a464ab59a283ccd2280a5b0.shtml",
        quote:
          "生理性水肿常发生于孕晚期，程度轻，休息后可以消退……充分休息；低盐、高蛋白饮食……避免久站和久坐，休息时抬高双腿，中晚孕期尽量侧卧位睡觉……若孕妇下肢水肿明显，休息后不消退；体重增长过快，每周增重超过0.5千克或伴有头痛头晕等症状时，需警惕妊娠期高血压，应及时就医。",
      },
    ],
  },
  sleep: {
    id: "sleep",
    name: "失眠与睡眠不适",
    when: "英国 NHS：妊娠较晚时因体重增加可能更易疲倦；随着腹部增大，躺下可能不舒服，夜间也可能更频繁起夜。关于睡姿，来源写明孕 28 周后仰睡入睡与死产风险升高有关。",
    relief: [
      "保证充足休息。",
      "入睡时尽量侧卧（左侧或右侧均可）；若醒来发现仰躺，转到侧卧再睡即可。",
      "可用枕头支撑腹部，并在两膝之间夹一个枕头。",
      "睡前尽量放松；下午或傍晚尽量少午睡，以免晚上更难入睡。",
      "晚间避免茶、咖啡或可乐等含咖啡因的饮料。",
      "可参加产前瑜伽或普拉提（需告知教练已怀孕）；白天散步或游泳等活动也可能有助于减轻疲倦感。",
    ],
    seek: [
      "睡眠不足困扰你时，可与伴侣、朋友、医生或助产士谈谈。",
      "若失眠同时伴有绝望感、对以往喜欢的事情失去兴趣等表现，请告诉医生或助产士。",
    ],
    sources: ["nhsTiredness"],
    detail: "内容来自英国 NHS《Tiredness and sleep problems in pregnancy》中睡眠与睡姿相关段落。",
    quotes: [
      {
        field: "阶段与缓解、就医",
        url: "https://www.nhs.uk/pregnancy/common-symptoms/tiredness/",
        quote:
          "Later in pregnancy, you may feel tired because of the extra weight you're carrying. ... As your bump gets bigger, it can be difficult to get a good night's sleep. ... The safest position to go to sleep is on your side, either left or right. Research suggests that, after 28 weeks, falling asleep on your back can double the risk of stillbirth. ... supporting your bump with pillows and putting a pillow between your knees. ... It’s best not to nap in the afternoon or evening ... Avoid tea, coffee or cola drinks in the evening ... You could join an antenatal yoga or pilates class ... If lack of sleep is bothering you, talk to your partner, a friend, doctor or midwife. ... sleeplessness – when accompanied by other symptoms – can be a sign of depression.",
      },
    ],
  },
};

export const SYMPTOM_STAGES = {
  early: {
    label: "孕早期",
    range: "孕 0–13 周",
    ids: ["morning-sickness", "tiredness", "constipation"],
  },
  mid: {
    label: "孕中期",
    range: "孕 14–27 周",
    ids: ["heartburn", "leg-cramp", "backache"],
  },
  late: {
    label: "孕晚期",
    range: "孕 28–42 周",
    ids: ["swelling", "sleep", "heartburn", "backache"],
  },
};

const WEEK_STAGE = {
  0: "early", 1: "early", 2: "early", 3: "early", 4: "early", 5: "early", 6: "early", 7: "early",
  8: "early", 9: "early", 10: "early", 11: "early", 12: "early", 13: "early",
  14: "mid", 15: "mid", 16: "mid", 17: "mid", 18: "mid", 19: "mid", 20: "mid", 21: "mid",
  22: "mid", 23: "mid", 24: "mid", 25: "mid", 26: "mid", 27: "mid",
  28: "late", 29: "late", 30: "late", 31: "late", 32: "late", 33: "late", 34: "late", 35: "late",
  36: "late", 37: "late", 38: "late", 39: "late", 40: "late", 41: "late", 42: "late",
};

export function getSymptomStage(week) {
  return WEEK_STAGE[week] || null;
}

export function getSymptoms(week) {
  const stageKey = getSymptomStage(week);
  if (!stageKey) return null;
  const stage = SYMPTOM_STAGES[stageKey];
  return {
    label: stage.label,
    range: stage.range,
    stageKey,
    items: stage.ids.map((id) => SYMPTOMS[id]).filter(Boolean),
  };
}

export function getSymptom(id) {
  return SYMPTOMS[id] || null;
}
