// seed-data.js — 演示种子数据，首次访问时填充
// 让 4 个方案打开即可看到内容，便于演示差异化呈现

const DAY = 24 * 60 * 60 * 1000;
const now = Date.now();

export const SEED_ENTRIES = [
  {
    id: 'seed-001',
    title: '雨后的清晨',
    content: `清晨推开窗，雨刚停。空气里有泥土与青草的气息，远处的山被薄雾笼着，像一幅未干的水墨。

我端着咖啡站在阳台，看麻雀跳来跳去啄食。这一刻安静得不像清晨，倒像世界为我按下了暂停键。

也许生活就是这样，被一场雨、一杯咖啡、一只麻雀悄悄治愈。`,
    mood: '😌',
    weather: '🌧️',
    tags: ['清晨', '治愈', '自然'],
    createdAt: now - DAY * 1,
    updatedAt: now - DAY * 1,
    design: 'editorial',
  },
  {
    id: 'seed-002',
    title: '深夜的代码与咖啡',
    content: `凌晨两点，终于把那个困扰三天的 bug 修好了。

原来是一个不起眼的 off-by-one 错误。当我把 < 改成 <= 的瞬间，所有测试都绿了。屏幕的光照在我脸上，我竟然笑出了声。

这种时刻，是程序员独有的浪漫吧。孤独、专注、与世界为敌，然后在一行代码里和解。

明天，不，今天，要奖励自己睡到自然醒。`,
    mood: '🔥',
    weather: '🌫️',
    tags: ['编程', '深夜', '成就感'],
    createdAt: now - DAY * 2,
    updatedAt: now - DAY * 2,
    design: 'terminal',
  },
  {
    id: 'seed-003',
    title: '给未来的自己',
    content: `亲爱的未来的我：

如果你读到这页，希望你还记得今天。今天我二十七岁，租着小小的房子，养着一只叫"饭团"的橘猫。

我希望你比现在勇敢，比现在温柔，比现在更知道自己要什么。

但也别太苛责自己。能走到"未来"，本身就已经很了不起了。`,
    mood: '✨',
    weather: '☀️',
    tags: ['写给未来', '自我', '期许'],
    createdAt: now - DAY * 3,
    updatedAt: now - DAY * 3,
    design: 'notebook',
  },
  {
    id: 'seed-004',
    title: '一场没有目的的散步',
    content: `下午忽然决定出门走走，没有目的地。

沿着河走了很久，看老人钓鱼，看小孩追鸽子，看情侣在长椅上分一只冰淇淋。我什么都没想，只是走。

回来时天快黑了，路灯一盏盏亮起来。我突然觉得，日子可以这样过下去——不赶时间，不追意义，只是活着，并允许自己活着。`,
    mood: '😊',
    weather: '⛅',
    tags: ['散步', '日常', '平静'],
    createdAt: now - DAY * 4,
    updatedAt: now - DAY * 4,
    design: 'glass',
  },
  {
    id: 'seed-005',
    title: '失去与拥有',
    content: `今天得知一个老朋友要出国了，可能很久不会再见。

我们没有很熟，但失去一个"知道你过去样子的人"，总会有些空落落的。

也许人生就是个不断道别的过程。但正因如此，每一次相聚才显得珍贵。

我把她送我的那本旧书找出来，扉页有她的字迹。这本，我会一直留着。`,
    mood: '😢',
    weather: '🌧️',
    tags: ['离别', '友情', '回忆'],
    createdAt: now - DAY * 5,
    updatedAt: now - DAY * 5,
    design: 'editorial',
  },
  {
    id: 'seed-006',
    title: '小饭团的捕猎时刻',
    content: `今天饭团抓到了一只飞蛾。

它蹲在窗边，眼睛瞪得圆圆的，尾巴一抖一抖。然后猛地一扑——

我笑得肚子疼。这只懒洋洋的橘猫，原来还记得自己是个猎手。

晚饭给它加了一勺罐头，算是奖励。它吃完舔舔爪子，又瘫成一团睡着了。

啊，做猫真好。`,
    mood: '😊',
    weather: '☀️',
    tags: ['饭团', '猫咪', '日常'],
    createdAt: now - DAY * 6,
    updatedAt: now - DAY * 6,
    design: 'notebook',
  },
];
