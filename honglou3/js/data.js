/* =====================================================
 * 红楼梦中人 · 数据
 * traits: ling 灵慧 | wen 稳重 | hao 豪爽 | linglong 玲珑
 *         dan 淡泊 | lie 烈性 | wenshun 温顺 | jin 进取
 * ===================================================== */

const TRAITS = ['ling', 'wen', 'hao', 'linglong', 'dan', 'lie', 'wenshun', 'jin'];

const CHARACTERS = [
  {
    id: 'daiyu', name: '林黛玉', book: '金陵十二钗 · 正册', color: '#8e5a9e',
    tagline: '花谢花飞花满天，红消香断有谁怜。',
    poem: '「花谢花飞花满天，红消香断有谁怜」',
    poemSource: '—— 林黛玉《葬花吟》',
    tags: ['至情至性', '才华横溢', '心思细腻'],
    analysis: '你心思细腻，才华横溢，对世界有着比常人更深的感知。你重情重义，宁为玉碎不为瓦全，在喧嚣红尘中守着一份清高与孤傲。愿你的敏感，终能遇见真正懂得你的人。',
    traits: { ling: 5, wen: 1, hao: 0, linglong: 1, dan: 2, lie: 3, wenshun: 1, jin: 1 }
  },
  {
    id: 'baochai', name: '薛宝钗', book: '金陵十二钗 · 正册', color: '#b08d2e',
    tagline: '好风凭借力，送我上青云。',
    poem: '「好风凭借力，送我上青云」',
    poemSource: '—— 薛宝钗《临江仙》',
    tags: ['稳重通透', '人情练达', '藏锋守拙'],
    analysis: '你温润如玉，世事洞明，人情练达。你不争不抢，却总能恰到好处地处理好一切，是朋友眼中最可靠的存在。你懂得藏锋守拙，心中自有丘壑。',
    traits: { ling: 4, wen: 5, hao: 1, linglong: 4, dan: 2, lie: 0, wenshun: 4, jin: 1 }
  },
  {
    id: 'yuanchun', name: '贾元春', book: '金陵十二钗 · 正册', color: '#c0392b',
    tagline: '二十年来辨是非，榴花开处照宫闱。',
    poem: '「二十年来辨是非，榴花开处照宫闱」',
    poemSource: '——《红楼梦》判词',
    tags: ['端庄大气', '顾全大局', '有担当'],
    analysis: '你知书达理、顾全大局，习惯把责任稳稳扛在肩上。你身上有一种天然的端庄与贵气，是众人信赖的大家风范。愿你也能偶尔为自己而活，不负此生。',
    traits: { ling: 3, wen: 4, hao: 1, linglong: 3, dan: 1, lie: 0, wenshun: 4, jin: 3 }
  },
  {
    id: 'tanchun', name: '贾探春', book: '金陵十二钗 · 正册', color: '#d2691e',
    tagline: '才自精明志自高，生于末世运偏消。',
    poem: '「才自精明志自高」',
    poemSource: '——《红楼梦》判词',
    tags: ['精明强干', '有抱负', '敢作敢为'],
    analysis: '你目光长远，心思缜密，敢想敢做，是天生的管理者与改革家。你不甘平庸，总想凭自己的双手闯出一片天地。请记住：你的才华，足以支撑你的野心。',
    traits: { ling: 4, wen: 4, hao: 2, linglong: 4, dan: 0, lie: 2, wenshun: 2, jin: 5 }
  },
  {
    id: 'xiangyun', name: '史湘云', book: '金陵十二钗 · 正册', color: '#e0637a',
    tagline: '英豪阔大宽宏量，从未将儿女私情略萦心上。',
    poem: '「英豪阔大宽宏量」',
    poemSource: '——《红楼梦》判词',
    tags: ['豪爽率真', '阳光开朗', '心直口快'],
    analysis: '你性格开朗，心直口快，像一束光温暖着身边的人。你爱笑爱闹，醉卧芍药也自在，是朋友圈里最讨人喜欢的开心果。愿你这般明媚，永远向阳而生。',
    traits: { ling: 3, wen: 2, hao: 5, linglong: 2, dan: 1, lie: 1, wenshun: 2, jin: 2 }
  },
  {
    id: 'miaoyu', name: '妙玉', book: '金陵十二钗 · 正册', color: '#5d8aa8',
    tagline: '气质美如兰，才华馥比仙。',
    poem: '「气质美如兰，才华馥比仙」',
    poemSource: '——《红楼梦》曲词',
    tags: ['清高孤傲', '品味高雅', '精神洁癖'],
    analysis: '你品位高雅，精神世界丰盈，宁缺毋滥，不愿与俗世同流。你守着自己的边界，看似清冷，实则内心炽热。红尘虽扰，愿你终能寻得真正的知己。',
    traits: { ling: 5, wen: 2, hao: 0, linglong: 1, dan: 5, lie: 2, wenshun: 0, jin: 0 }
  },
  {
    id: 'yingchun', name: '贾迎春', book: '金陵十二钗 · 正册', color: '#7f9c6e',
    tagline: '金闺花柳质，一载赴黄粱。',
    poem: '「金闺花柳质」',
    poemSource: '——《红楼梦》判词',
    tags: ['温柔善良', '与世无争', '岁月静好'],
    analysis: '你天性温顺，与人为善，宁愿委屈自己也不愿与人起冲突。你向往简单平和的日子，不争不抢。愿你学会保护自己——善良，也要带一点锋芒。',
    traits: { ling: 1, wen: 2, hao: 0, linglong: 1, dan: 2, lie: 0, wenshun: 5, jin: 0 }
  },
  {
    id: 'xichun', name: '贾惜春', book: '金陵十二钗 · 正册', color: '#6a7f9c',
    tagline: '勘破三春景不长，缁衣顿改昔年妆。',
    poem: '「勘破三春景不长」',
    poemSource: '——《红楼梦》判词',
    tags: ['通透冷静', '独善其身', '自有天地'],
    analysis: '你心思通透，早早看破世事无常，习惯与人保持距离。你不喜热闹，偏爱独处，在自己的世界里安之若素。冷淡的外表下，藏着一颗清醒而自洽的心。',
    traits: { ling: 3, wen: 3, hao: 0, linglong: 2, dan: 5, lie: 1, wenshun: 1, jin: 0 }
  },
  {
    id: 'xifeng', name: '王熙凤', book: '金陵十二钗 · 正册', color: '#b23a48',
    tagline: '机关算尽太聪明，反算了卿卿性命。',
    poem: '「机关算尽太聪明」',
    poemSource: '——《红楼梦》曲词',
    tags: ['精明泼辣', '八面玲珑', '管理能手'],
    analysis: '你八面玲珑，雷厉风行，是天生的领导者，人情世故尽在掌握。你爱憎分明，敢作敢当，是身边人又爱又敬的存在。记得：聪明，要用在值得的地方。',
    traits: { ling: 3, wen: 2, hao: 2, linglong: 5, dan: 0, lie: 4, wenshun: 0, jin: 4 }
  },
  {
    id: 'qiaojie', name: '巧姐', book: '金陵十二钗 · 正册', color: '#d8a0a6',
    tagline: '势败休云贵，家亡莫论亲。',
    poem: '「势败休云贵」',
    poemSource: '——《红楼梦》判词',
    tags: ['天真烂漫', '心地纯良', '自带福气'],
    analysis: '你天真烂漫，心地纯良，眼里都是美好的事物。你的人生或许有起伏，但善良与乐观会为你带来好运。愿你在纷繁世界里，永远保留一份孩童般的赤诚。',
    traits: { ling: 2, wen: 3, hao: 1, linglong: 1, dan: 1, lie: 0, wenshun: 4, jin: 1 }
  },
  {
    id: 'liwan', name: '李纨', book: '金陵十二钗 · 正册', color: '#7b8f6a',
    tagline: '桃李春风结子完，到头谁似一盆兰。',
    poem: '「桃李春风结子完」',
    poemSource: '——《红楼梦》判词',
    tags: ['沉静内敛', '守拙持家', '以德服人'],
    analysis: '你沉稳内敛，不显山不露水，却把日子过得妥帖安稳。你持家有道、待人宽和，看似平淡，实则最有大智慧。你的世界，自有暗香浮动。',
    traits: { ling: 3, wen: 4, hao: 0, linglong: 3, dan: 3, lie: 0, wenshun: 3, jin: 1 }
  },
  {
    id: 'kexing', name: '秦可卿', book: '金陵十二钗 · 正册', color: '#cf6f8f',
    tagline: '情天情海幻情身，情既相逢必主淫。',
    poem: '「情天情海幻情身」',
    poemSource: '——《红楼梦》判词',
    tags: ['温柔可人', '善解人意', '体恤周到'],
    analysis: '你温柔可人，善解人意，让人如沐春风。你心思周到，总能照顾到每个人的情绪，是朋友眼中的解语花。愿你被世界温柔以待，也学会先好好爱自己。',
    traits: { ling: 4, wen: 3, hao: 1, linglong: 4, dan: 1, lie: 0, wenshun: 3, jin: 1 }
  },
  {
    id: 'xiangling', name: '香菱', book: '金陵十二钗 · 副册', color: '#c67b3d',
    tagline: '根并荷花一茎香，平生遭际实堪伤。',
    poem: '「根并荷花一茎香」',
    poemSource: '——《红楼梦》判词',
    tags: ['坚韧向上', '虚心好学', '苦尽甘来'],
    analysis: '你历经风雨，却依然保有对生活的热爱。你虚心好学，孜孜不倦，像一株出淤泥而不染的莲。命运或许曲折，但你向上的心，终会迎来自己的光。',
    traits: { ling: 3, wen: 3, hao: 0, linglong: 1, dan: 1, lie: 1, wenshun: 4, jin: 2 }
  },
  {
    id: 'baoqin', name: '薛宝琴', book: '金陵十二钗 · 副册', color: '#a08c3f',
    tagline: '琉璃世界白雪红梅。',
    poem: '「琉璃世界白雪红梅」',
    poemSource: '——《红楼梦》联句意境',
    tags: ['见多识广', '才华灵动', '乐观豁达'],
    analysis: '你见多识广，才华灵动，走到哪里都是一道风景。你乐观豁达，见过更大的世界，也更有底气面对人生。愿你像那雪中红梅，绚烂而自在。',
    traits: { ling: 5, wen: 3, hao: 3, linglong: 3, dan: 1, lie: 0, wenshun: 3, jin: 2 }
  },
  {
    id: 'xiuyan', name: '邢岫烟', book: '金陵十二钗 · 副册', color: '#8fa5a0',
    tagline: '看来岂是寻常色，浓淡由他冰雪中。',
    poem: '「浓淡由他冰雪中」',
    poemSource: '——《红楼梦》诗句',
    tags: ['端雅脱俗', '安贫乐道', '自有风骨'],
    analysis: '你清雅脱俗，安贫乐道，于平凡处见风骨。你不攀附、不张扬，却在关键时刻赢得所有人的尊重。你的淡定从容，是岁月赠予你最好的礼物。',
    traits: { ling: 4, wen: 4, hao: 1, linglong: 3, dan: 3, lie: 0, wenshun: 3, jin: 1 }
  },
  {
    id: 'youerjie', name: '尤二姐', book: '金陵十二钗 · 副册', color: '#d9a0a0',
    tagline: '无瑕美玉，温柔似水。',
    poem: '「温柔和顺，凡事心中只有别人」',
    poemSource: '—— 读者心中的尤二姐',
    tags: ['温柔似水', '与世无争', '相信善良'],
    analysis: '你温柔似水，与世无争，总把最好的一面留给别人。你相信善良能化解一切，有时却忘了为自己争取。请记住：善良值得，但你也值得被好好守护。',
    traits: { ling: 1, wen: 2, hao: 0, linglong: 1, dan: 0, lie: 0, wenshun: 5, jin: 0 }
  },
  {
    id: 'yousanjie', name: '尤三姐', book: '金陵十二钗 · 副册', color: '#b5544e',
    tagline: '揉碎桃花红满地，玉山倾倒再难扶。',
    poem: '「揉碎桃花红满地」',
    poemSource: '——《红楼梦》回目诗',
    tags: ['刚烈决绝', '爱憎分明', '有情有义'],
    analysis: '你爱憎分明，宁折不弯，认定的事九头牛也拉不回。你外表爽利，内心却有最纯粹的原则与深情。你的烈性，是这世间最珍贵的真性情。',
    traits: { ling: 2, wen: 1, hao: 3, linglong: 3, dan: 0, lie: 5, wenshun: 0, jin: 1 }
  },
  {
    id: 'xiren', name: '袭人', book: '金陵十二钗 · 副册', color: '#b0916a',
    tagline: '枉自温柔和顺，空云似桂如兰。',
    poem: '「枉自温柔和顺」',
    poemSource: '——《红楼梦》判词',
    tags: ['贤惠体贴', '识大体', '做事周全'],
    analysis: '你温柔体贴，做事周全，总把身边人照顾得妥妥帖帖。你识大体、懂进退，是团队里不可或缺的润滑剂。你的付出或许不显眼，但所有人都离不开你。',
    traits: { ling: 2, wen: 5, hao: 0, linglong: 4, dan: 0, lie: 0, wenshun: 5, jin: 1 }
  },
  {
    id: 'qingwen', name: '晴雯', book: '金陵十二钗 · 副册', color: '#c96f8f',
    tagline: '霁月难逢，彩云易散。心比天高，身为下贱。',
    poem: '「霁月难逢，彩云易散」',
    poemSource: '——《红楼梦》判词',
    tags: ['心灵手巧', '心直口快', '宁折不弯'],
    analysis: '你心灵手巧，心直口快，眼里揉不得沙子。你自尊心强，宁折不弯，哪怕身处逆境也不肯低头。你的骄傲，是你最动人的光芒。',
    traits: { ling: 4, wen: 1, hao: 3, linglong: 1, dan: 0, lie: 4, wenshun: 0, jin: 1 }
  },
  {
    id: 'sheyue', name: '麝月', book: '金陵十二钗 · 副册', color: '#8b9a6e',
    tagline: '开到荼蘼花事了。',
    poem: '「开到荼蘼花事了」',
    poemSource: '——《红楼梦》掣花签',
    tags: ['低调沉稳', '不争不抢', '最靠谱'],
    analysis: '你低调沉稳，不争不抢，却是最让人安心的存在。你不显摆、不邀功，关键时刻却总能顶上去。你的靠谱，是比任何锋芒都更珍贵的品质。',
    traits: { ling: 2, wen: 4, hao: 1, linglong: 2, dan: 0, lie: 1, wenshun: 4, jin: 0 }
  },
  {
    id: 'yuanyang', name: '鸳鸯', book: '金陵十二钗 · 副册', color: '#a05a5a',
    tagline: '鸳鸯女誓绝鸳鸯偶。',
    poem: '「鸳鸯女誓绝鸳鸯偶」',
    poemSource: '——《红楼梦》回目',
    tags: ['忠诚可靠', '嫉恶如仇', '有骨气'],
    analysis: '你忠诚可靠，嫉恶如仇，关键时刻敢于为原则抗争。你身上有股凛然正气，宁可玉石俱焚也不愿妥协。你的骨气，值得所有人敬重。',
    traits: { ling: 2, wen: 4, hao: 2, linglong: 4, dan: 1, lie: 4, wenshun: 1, jin: 0 }
  },
  {
    id: 'pinger', name: '平儿', book: '金陵十二钗 · 副册', color: '#c2a45a',
    tagline: '俏也不争春，只把春来报。',
    poem: '「俏也不争春，只把春来报」',
    poemSource: '—— 读者心中的平儿',
    tags: ['善良周全', '情商极高', '不失本心'],
    analysis: '你在复杂的环境中周旋，却始终保持善良与分寸。你情商极高，左右逢源却不失本心，是所有人都愿意亲近的人。你的温柔与智慧，让你立于不败之地。',
    traits: { ling: 3, wen: 4, hao: 1, linglong: 5, dan: 1, lie: 1, wenshun: 3, jin: 1 }
  },
  {
    id: 'zijuan', name: '紫鹃', book: '金陵十二钗 · 副册', color: '#7d6fa8',
    tagline: '慧紫鹃情辞试莽玉。',
    poem: '「慧紫鹃情辞试莽玉」',
    poemSource: '——《红楼梦》回目',
    tags: ['忠诚体贴', '心思细腻', '知己型朋友'],
    analysis: '你对认定的人掏心掏肺，处处为其着想，是真正的知己型朋友。你心思细腻，能读懂别人没说出口的心事。一生得一紫鹃，夫复何求。',
    traits: { ling: 3, wen: 4, hao: 0, linglong: 3, dan: 1, lie: 2, wenshun: 4, jin: 0 }
  },
  {
    id: 'xiaohong', name: '小红', book: '金陵十二钗 · 副册', color: '#d2603f',
    tagline: '千里搭长棚，没有不散的筵席。',
    poem: '「千里搭长棚，没有不散的筵席」',
    poemSource: '——《红楼梦》小红语录',
    tags: ['机敏上进', '目标明确', '有远见'],
    analysis: '你聪明机灵，目标明确，善于抓住机会改变命运。你清醒地知道想要什么，并愿意为之努力。你的上进心，终会让你遇见更大的舞台。',
    traits: { ling: 3, wen: 2, hao: 1, linglong: 5, dan: 0, lie: 1, wenshun: 1, jin: 4 }
  }
];

const QUESTIONS = [
  {
    text: '难得的周末午后，你会怎样度过？',
    options: [
      { text: '捧一本书，读到动情处悄悄落泪', traits: { ling: 3, dan: 1 } },
      { text: '约三五好友，谈天说地，笑声不断', traits: { hao: 3, wenshun: 1 } },
      { text: '把房间收拾得井井有条，泡一壶茶', traits: { wen: 3, wenshun: 1 } },
      { text: '独自发呆，想一些别人不懂的心事', traits: { ling: 1, dan: 3 } },
      { text: '出门参加活动，结识新的朋友', traits: { jin: 3, linglong: 1 } }
    ]
  },
  {
    text: '遇到一件不公平的事，你会怎么做？',
    options: [
      { text: '忍一忍，家和万事兴', traits: { wenshun: 3, wen: 1 } },
      { text: '直接怼回去，谁也别想欺负我', traits: { lie: 3, hao: 1 } },
      { text: '用智慧周旋，让对方心服口服', traits: { linglong: 3, ling: 1 } },
      { text: '看淡些，人生本就不公平', traits: { dan: 3, ling: 1 } },
      { text: '记在心里，日后找机会翻盘', traits: { jin: 2, linglong: 2 } }
    ]
  },
  {
    text: '朋友向你倾诉烦恼，你通常会？',
    options: [
      { text: '耐心安慰，帮他理性分析利弊', traits: { wen: 3, wenshun: 1 } },
      { text: '陪他一起吐槽，替他抱不平', traits: { hao: 3, lie: 1 } },
      { text: '讲个笑话，先让他开心起来', traits: { hao: 2, ling: 1, wenshun: 1 } },
      { text: '安静地陪着，不多说但一直在', traits: { wenshun: 3, dan: 1 } },
      { text: '直言不讳，指出他的问题所在', traits: { lie: 2, ling: 2 } }
    ]
  },
  {
    text: '你理想中的生活，更接近哪一种？',
    options: [
      { text: '诗酒花茶，红袖添香，岁月静好', traits: { ling: 3, dan: 1 } },
      { text: '事业有成，受人敬重', traits: { jin: 3, wen: 1 } },
      { text: '知己两三，快意人生', traits: { hao: 3, wenshun: 1 } },
      { text: '安稳平顺，家庭和睦', traits: { wenshun: 3, wen: 1 } },
      { text: '独善其身，守好自己的一方天地', traits: { dan: 3, wenshun: 1 } }
    ]
  },
  {
    text: '被人误解的时候，你的第一反应是？',
    options: [
      { text: '委屈，但不想解释——懂我的人自然懂', traits: { ling: 2, dan: 2 } },
      { text: '立刻解释清楚，绝不能背锅', traits: { lie: 2, linglong: 2 } },
      { text: '很难过，但选择沉默', traits: { wenshun: 3, ling: 1 } },
      { text: '哈哈一笑，随他们去', traits: { hao: 3, dan: 1 } },
      { text: '不辩解，用事实和行动证明自己', traits: { jin: 2, wen: 2 } }
    ]
  },
  {
    text: '以下哪种品质，最让你欣赏？',
    options: [
      { text: '才华横溢，出口成章', traits: { ling: 4 } },
      { text: '沉稳大气，处变不惊', traits: { wen: 4 } },
      { text: '敢爱敢恨，快意恩仇', traits: { lie: 4 } },
      { text: '机敏通透，世事洞明', traits: { linglong: 4 } },
      { text: '淡泊宁静，与世无争', traits: { dan: 4 } }
    ]
  },
  {
    text: '在一场聚会中，你通常是？',
    options: [
      { text: '焦点人物，妙语连珠', traits: { hao: 3, ling: 1 } },
      { text: '安静聆听，偶尔点拨一句', traits: { dan: 2, ling: 2 } },
      { text: '张罗一切，照顾每个人的感受', traits: { wenshun: 3, linglong: 1 } },
      { text: '默默观察，心里自有计较', traits: { linglong: 3, dan: 1 } },
      { text: '主动结交新朋友，扩展人脉', traits: { jin: 3, linglong: 1 } }
    ]
  },
  {
    text: '你对爱情的态度，更接近？',
    options: [
      { text: '宁为玉碎，不为瓦全，一生一世一双人', traits: { lie: 3, ling: 1 } },
      { text: '细水长流，相敬如宾', traits: { wenshun: 3, wen: 1 } },
      { text: '两情若是长久时，又岂在朝朝暮暮', traits: { dan: 2, ling: 2 } },
      { text: '爱就轰轰烈烈，不留遗憾', traits: { lie: 3, hao: 1 } },
      { text: '缘分天定，一切顺其自然', traits: { dan: 3, wenshun: 1 } }
    ]
  },
  {
    text: '如果用一句话评价自己，你会说？',
    options: [
      { text: '心思细腻，多愁善感', traits: { ling: 3, dan: 1 } },
      { text: '务实可靠，让人放心', traits: { wen: 3, wenshun: 1 } },
      { text: '心直口快，光明磊落', traits: { hao: 3, lie: 1 } },
      { text: '精明能干，滴水不漏', traits: { linglong: 3, jin: 1 } },
      { text: '与世无争，自有风骨', traits: { dan: 3, ling: 1 } }
    ]
  },
  {
    text: '如果能穿越回大观园，你最想成为？',
    options: [
      { text: '吟诗作赋、才惊四座的才女', traits: { ling: 3, dan: 1 } },
      { text: '管家理事、运筹帷幄的当家奶奶', traits: { linglong: 3, jin: 1 } },
      { text: '快意恩仇、笑傲江湖的侠女', traits: { lie: 3, hao: 1 } },
      { text: '平淡度日、知足常乐的小家碧玉', traits: { wenshun: 3, wen: 1 } },
      { text: '隐于市井、超然物外的世外高人', traits: { dan: 3, ling: 1 } }
    ]
  }
];