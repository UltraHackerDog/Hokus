// Shared HSK word lists for HSK 1–6.
// HSK 1–3 are inlined here; higher levels are loaded from JSON files.
//
// Each entry: English base form, Chinese (simplified), and pinyin.
// You can expand or tweak these lists as you like.
// --- HSK 1 ---
const HSK1_WORDS = [
  { english: "I", chinese: "我", pinyin: "wǒ" },
  { english: "me", chinese: "我", pinyin: "wǒ" },
  { english: "we", chinese: "我们", pinyin: "wǒmen" },
  { english: "you", chinese: "你", pinyin: "nǐ" },
  { english: "he", chinese: "他", pinyin: "tā" },
  { english: "she", chinese: "她", pinyin: "tā" },
  { english: "they", chinese: "他们", pinyin: "tāmen" },
  { english: "this", chinese: "这", pinyin: "zhè" },
  { english: "that", chinese: "那", pinyin: "nà" },
  { english: "which", chinese: "哪", pinyin: "nǎ" },
  { english: "where", chinese: "哪儿", pinyin: "nǎr" },
  { english: "who", chinese: "谁", pinyin: "shéi" },
  { english: "what", chinese: "什么", pinyin: "shénme" },
  { english: "how many", chinese: "几", pinyin: "jǐ" },
  { english: "how many; how much", chinese: "多少", pinyin: "duōshǎo" },
  { english: "how", chinese: "怎么", pinyin: "zěnme" },
  { english: "how about", chinese: "怎么样", pinyin: "zěnmeyàng" },
  { english: "one", chinese: "一", pinyin: "yī" },
  { english: "two", chinese: "二", pinyin: "èr" },
  { english: "three", chinese: "三", pinyin: "sān" },
  { english: "four", chinese: "四", pinyin: "sì" },
  { english: "five", chinese: "五", pinyin: "wǔ" },
  { english: "six", chinese: "六", pinyin: "liù" },
  { english: "seven", chinese: "七", pinyin: "qī" },
  { english: "eight", chinese: "八", pinyin: "bā" },
  { english: "nine", chinese: "九", pinyin: "jiǔ" },
  { english: "ten", chinese: "十", pinyin: "shí" },
  { english: "classifier (general)", chinese: "个", pinyin: "gè" },
  { english: "years old", chinese: "岁", pinyin: "suì" },
  { english: "classifier (books)", chinese: "本", pinyin: "běn" },
  { english: "some", chinese: "些", pinyin: "xiē" },
  { english: "yuan (piece)", chinese: "块", pinyin: "kuài" },
  { english: "not", chinese: "不", pinyin: "bù" },
  { english: "not (have)", chinese: "没", pinyin: "méi" },
  { english: "not have", chinese: "没有", pinyin: "méiyǒu" },
  { english: "very", chinese: "很", pinyin: "hěn" },
  { english: "too", chinese: "太", pinyin: "tài" },
  { english: "all", chinese: "都", pinyin: "dōu" },
  { english: "a little bit", chinese: "一点儿", pinyin: "yīdiǎnr" },
  { english: "and", chinese: "和", pinyin: "hé" },
  { english: "in; at", chinese: "在", pinyin: "zài" },
  { english: "particle (possessive)", chinese: "的", pinyin: "de" },
  { english: "particle (completed)", chinese: "了", pinyin: "le" },
  { english: "particle (question)", chinese: "吗", pinyin: "ma" },
  { english: "particle (situation)", chinese: "呢", pinyin: "ne" },
  { english: "hello (phone)", chinese: "喂", pinyin: "wèi" },
  { english: "home", chinese: "家", pinyin: "jiā" },
  { english: "school", chinese: "学校", pinyin: "xuéxiào" },
  { english: "restaurant", chinese: "饭店", pinyin: "fàndiàn" },
  { english: "shop", chinese: "商店", pinyin: "shāngdiàn" },
  { english: "hospital", chinese: "医院", pinyin: "yīyuàn" },
  { english: "China", chinese: "中国", pinyin: "Zhōngguó" },
  { english: "Beijing", chinese: "北京", pinyin: "Běijīng" },
  { english: "up", chinese: "上", pinyin: "shàng" },
  { english: "down", chinese: "下", pinyin: "xià" },
  { english: "front", chinese: "前面", pinyin: "qiánmiàn" },
  { english: "behind", chinese: "后面", pinyin: "hòumiàn" },
  { english: "inside", chinese: "里面", pinyin: "lǐmiàn" },
  { english: "in; inside", chinese: "里", pinyin: "lǐ" },
  { english: "today", chinese: "今天", pinyin: "jīntiān" },
  { english: "tomorrow", chinese: "明天", pinyin: "míngtiān" },
  { english: "yesterday", chinese: "昨天", pinyin: "zuótiān" },
  { english: "morning (AM)", chinese: "上午", pinyin: "shàngwǔ" },
  { english: "noon", chinese: "中午", pinyin: "zhōngwǔ" },
  { english: "afternoon", chinese: "下午", pinyin: "xiàwǔ" },
  { english: "year", chinese: "年", pinyin: "nián" },
  { english: "month", chinese: "月", pinyin: "yuè" },
  { english: "date", chinese: "号", pinyin: "hào" },
  { english: "week", chinese: "星期", pinyin: "xīngqī" },
  { english: "o’clock", chinese: "点", pinyin: "diǎn" },
  { english: "minute", chinese: "分钟", pinyin: "fēnzhōng" },
  { english: "now", chinese: "现在", pinyin: "xiànzài" },
  { english: "time", chinese: "时候", pinyin: "shíhou" },
  { english: "father", chinese: "爸爸", pinyin: "bàba" },
  { english: "mother", chinese: "妈妈", pinyin: "māma" },
  { english: "son", chinese: "儿子", pinyin: "érzi" },
  { english: "daughter", chinese: "女儿", pinyin: "nǚ'ér" },
  { english: "teacher", chinese: "老师", pinyin: "lǎoshī" },
  { english: "student", chinese: "学生", pinyin: "xuéshēng" },
  { english: "classmate", chinese: "同学", pinyin: "tóngxué" },
  { english: "friend", chinese: "朋友", pinyin: "péngyǒu" },
  { english: "doctor", chinese: "医生", pinyin: "yīshēng" },
  { english: "sir", chinese: "先生", pinyin: "xiānsheng" },
  { english: "miss", chinese: "小姐", pinyin: "xiǎojiě" },
  { english: "water", chinese: "水", pinyin: "shuǐ" },
  { english: "dish", chinese: "菜", pinyin: "cài" },
  { english: "rice", chinese: "米饭", pinyin: "mǐfàn" },
  { english: "fruit", chinese: "水果", pinyin: "shuǐguǒ" },
  { english: "apple", chinese: "苹果", pinyin: "píngguǒ" },
  { english: "tea", chinese: "茶", pinyin: "chá" },
  { english: "cup", chinese: "杯子", pinyin: "bēizi" },
  { english: "money", chinese: "钱", pinyin: "qián" },
  { english: "airplane", chinese: "飞机", pinyin: "fēijī" },
  { english: "taxi", chinese: "出租车", pinyin: "chūzūchē" },
  { english: "television", chinese: "电视", pinyin: "diànshì" },
  { english: "computer", chinese: "电脑", pinyin: "diànnǎo" },
  { english: "movie", chinese: "电影", pinyin: "diànyǐng" },
  { english: "weather", chinese: "天气", pinyin: "tiānqì" },
  { english: "cat", chinese: "猫", pinyin: "māo" },
  { english: "dog", chinese: "狗", pinyin: "gǒu" },
  { english: "thing", chinese: "东西", pinyin: "dōngxi" },
  { english: "person", chinese: "人", pinyin: "rén" },
  { english: "clothes", chinese: "衣服", pinyin: "yīfu" },
  { english: "name", chinese: "名字", pinyin: "míngzi" },
  { english: "book", chinese: "书", pinyin: "shū" },
  { english: "Chinese language", chinese: "汉语", pinyin: "hànyǔ" },
  { english: "character", chinese: "字", pinyin: "zì" },
  { english: "table", chinese: "桌子", pinyin: "zhuōzi" },
  { english: "chair", chinese: "椅子", pinyin: "yǐzi" },
  { english: "thank you", chinese: "谢谢", pinyin: "xièxie" },
  { english: "you’re welcome", chinese: "不客气", pinyin: "búkèqì" },
  { english: "goodbye", chinese: "再见", pinyin: "zàijiàn" },
  { english: "please", chinese: "请", pinyin: "qǐng" },
  { english: "sorry", chinese: "对不起", pinyin: "duìbùqǐ" },
  { english: "it doesn’t matter", chinese: "没关系", pinyin: "méiguānxì" },
  { english: "be", chinese: "是", pinyin: "shì" },
  { english: "have", chinese: "有", pinyin: "yǒu" },
  { english: "look", chinese: "看", pinyin: "kàn" },
  { english: "listen", chinese: "听", pinyin: "tīng" },
  { english: "speak", chinese: "说", pinyin: "shuō" },
  { english: "read (aloud)", chinese: "读", pinyin: "dú" },
  { english: "write", chinese: "写", pinyin: "xiě" },
  { english: "see", chinese: "看见", pinyin: "kànjiàn" },
  { english: "call", chinese: "叫", pinyin: "jiào" },
  { english: "come", chinese: "来", pinyin: "lái" },
  { english: "return", chinese: "回", pinyin: "huí" },
  { english: "go", chinese: "去", pinyin: "qù" },
  { english: "eat", chinese: "吃", pinyin: "chī" },
  { english: "drink", chinese: "喝", pinyin: "hē" },
  { english: "sleep", chinese: "睡觉", pinyin: "shuìjiào" },
  { english: "make phone call", chinese: "打电话", pinyin: "dǎdiànhuà" },
  { english: "do; make", chinese: "做", pinyin: "zuò" },
  { english: "buy", chinese: "买", pinyin: "mǎi" },
  { english: "open", chinese: "开", pinyin: "kāi" },
  { english: "sit", chinese: "坐", pinyin: "zuò" },
  { english: "live", chinese: "住", pinyin: "zhù" },
  { english: "study", chinese: "学习", pinyin: "xuéxí" },
  { english: "work", chinese: "工作", pinyin: "gōngzuò" },
  { english: "rain (verb)", chinese: "下雨", pinyin: "xiàyǔ" },
  { english: "love", chinese: "爱", pinyin: "ài" },
  { english: "like", chinese: "喜欢", pinyin: "xǐhuān" },
  { english: "want; think", chinese: "想", pinyin: "xiǎng" },
  { english: "know (person)", chinese: "认识", pinyin: "rènshi" },
  { english: "can; will", chinese: "会", pinyin: "huì" },
  { english: "can; be able", chinese: "能", pinyin: "néng" },
  { english: "good", chinese: "好", pinyin: "hǎo" },
  { english: "big", chinese: "大", pinyin: "dà" },
  { english: "small", chinese: "小", pinyin: "xiǎo" },
  { english: "many; much", chinese: "多", pinyin: "duō" },
  { english: "few; little", chinese: "少", pinyin: "shǎo" },
  { english: "cold", chinese: "冷", pinyin: "lěng" },
  { english: "hot", chinese: "热", pinyin: "rè" },
  { english: "happy", chinese: "高兴", pinyin: "gāoxìng" },
  { english: "beautiful", chinese: "漂亮", pinyin: "piàoliang" }
];


// --- HSK 2 ---
const HSK2_WORDS = [
  { english: "you (polite)", chinese: "您", pinyin: "nín" },
  { english: "it", chinese: "它", pinyin: "tā" },
  { english: "everyone", chinese: "大家", pinyin: "dàjiā" },
  { english: "every, each", chinese: "每", pinyin: "měi" },
  { english: "why", chinese: "为什么", pinyin: "wèishénme" },
  { english: "zero", chinese: "零", pinyin: "líng" },
  { english: "two", chinese: "两", pinyin: "liǎng" },
  { english: "hundred", chinese: "百", pinyin: "bǎi" },
  { english: "thousand", chinese: "千", pinyin: "qiān" },
  { english: "first", chinese: "第一", pinyin: "dìyī" },
  { english: "times", chinese: "次", pinyin: "cì" },
  { english: "piece", chinese: "件", pinyin: "jiàn" },
  { english: "don’t", chinese: "别", pinyin: "bié" },
  { english: "very", chinese: "非常", pinyin: "fēicháng" },
  { english: "also", chinese: "也", pinyin: "yě" },
  { english: "still, yet", chinese: "还", pinyin: "hái" },
  { english: "most", chinese: "最", pinyin: "zuì" },
  { english: "really", chinese: "真", pinyin: "zhēn" },
  { english: "in the process of", chinese: "正在", pinyin: "zhèngzài" },
  { english: "already", chinese: "已经", pinyin: "yǐjīng" },
  { english: "together", chinese: "一起", pinyin: "yìqǐ" },
  { english: "again", chinese: "再", pinyin: "zài" },
  { english: "then, right away", chinese: "就", pinyin: "jiù" },
  { english: "because", chinese: "因为", pinyin: "yīnwèi" },
  { english: "so; therefore", chinese: "所以", pinyin: "suǒyǐ" },
  { english: "although", chinese: "虽然", pinyin: "suīrán" },
  { english: "but", chinese: "但是", pinyin: "dànshì" },
  { english: "from", chinese: "从", pinyin: "cóng" },
  { english: "compared with", chinese: "比", pinyin: "bǐ" },
  { english: "towards", chinese: "往", pinyin: "wǎng" },
  { english: "distance from", chinese: "离", pinyin: "lí" },
  { english: "structural particle", chinese: "得", pinyin: "de" },
  { english: "aspect particle", chinese: "着", pinyin: "zhe" },
  { english: "past experience", chinese: "过", pinyin: "guò" },
  { english: "suggestion particle", chinese: "吧", pinyin: "ba" },
  { english: "airport", chinese: "机场", pinyin: "jīchǎng" },
  { english: "classroom", chinese: "教室", pinyin: "jiàoshì" },
  { english: "room", chinese: "房间", pinyin: "fángjiān" },
  { english: "road", chinese: "路", pinyin: "lù" },
  { english: "left side", chinese: "左边", pinyin: "zuǒbiān" },
  { english: "right side", chinese: "右边", pinyin: "yòubiān" },
  { english: "outside", chinese: "外", pinyin: "wài" },
  { english: "beside", chinese: "旁边", pinyin: "pángbiān" },
  { english: "a little while", chinese: "一下", pinyin: "yíxià" },
  { english: "morning", chinese: "早上", pinyin: "zǎoshàng" },
  { english: "evening", chinese: "晚上", pinyin: "wǎnshàng" },
  { english: "hour", chinese: "小时", pinyin: "xiǎoshí" },
  { english: "time", chinese: "时间", pinyin: "shíjiān" },
  { english: "last year", chinese: "去年", pinyin: "qùnián" },
  { english: "date, day", chinese: "日", pinyin: "rì" },
  { english: "birthday", chinese: "生日", pinyin: "shēngrì" },
  { english: "older brother", chinese: "哥哥", pinyin: "gēge" },
  { english: "older sister", chinese: "姐姐", pinyin: "jiějie" },
  { english: "younger brother", chinese: "弟弟", pinyin: "dìdi" },
  { english: "younger sister", chinese: "妹妹", pinyin: "mèimei" },
  { english: "husband", chinese: "丈夫", pinyin: "zhàngfu" },
  { english: "wife", chinese: "妻子", pinyin: "qīzi" },
  { english: "child", chinese: "孩子", pinyin: "háizi" },
  { english: "man", chinese: "男人", pinyin: "nánrén" },
  { english: "woman", chinese: "女人", pinyin: "nǚrén" },
  { english: "waiter", chinese: "服务员", pinyin: "fúwùyuán" },
  { english: "fish", chinese: "鱼", pinyin: "yú" },
  { english: "mutton", chinese: "羊肉", pinyin: "yángròu" },
  { english: "milk", chinese: "牛奶", pinyin: "niúnǎi" },
  { english: "egg", chinese: "鸡蛋", pinyin: "jīdàn" },
  { english: "watermelon", chinese: "西瓜", pinyin: "xīguā" },
  { english: "coffee", chinese: "咖啡", pinyin: "kāfēi" },
  { english: "snow", chinese: "雪", pinyin: "xuě" },
  { english: "medicine", chinese: "药", pinyin: "yào" },
  { english: "mobile phone", chinese: "手机", pinyin: "shǒujī" },
  { english: "watch", chinese: "手表", pinyin: "shǒubiǎo" },
  { english: "eye", chinese: "眼睛", pinyin: "yǎnjīng" },
  { english: "body", chinese: "身体", pinyin: "shēntǐ" },
  { english: "bus", chinese: "公共汽车", pinyin: "gōnggòngqìchē" },
  { english: "newspaper", chinese: "报纸", pinyin: "bàozhǐ" },
  { english: "door", chinese: "门", pinyin: "mén" },
  { english: "question item", chinese: "题", pinyin: "tí" },
  { english: "lesson", chinese: "课", pinyin: "kè" },
  { english: "surname", chinese: "姓", pinyin: "xìng" },
  { english: "question", chinese: "问题", pinyin: "wèntí" },
  { english: "matter", chinese: "事情", pinyin: "shìqing" },
  { english: "exam", chinese: "考试", pinyin: "kǎoshì" },
  { english: "ticket", chinese: "票", pinyin: "piào" },
  { english: "meaning", chinese: "意思", pinyin: "yìsi" },
  { english: "color", chinese: "颜色", pinyin: "yánsè" },
  { english: "noodles", chinese: "面条", pinyin: "miàntiáo" },
  { english: "train station", chinese: "火车站", pinyin: "huǒchēzhàn" },
  { english: "company", chinese: "公司", pinyin: "gōngsī" },
  { english: "hotel", chinese: "宾馆", pinyin: "bīnguǎn" },
  { english: "talk", chinese: "说话", pinyin: "shuōhuà" },
  { english: "sell", chinese: "卖", pinyin: "mài" },
  { english: "ask", chinese: "问", pinyin: "wèn" },
  { english: "walk", chinese: "走", pinyin: "zǒu" },
  { english: "enter", chinese: "进", pinyin: "jìn" },
  { english: "exit", chinese: "出", pinyin: "chū" },
  { english: "run", chinese: "跑步", pinyin: "pǎobù" },
  { english: "arrive", chinese: "到", pinyin: "dào" },
  { english: "wear", chinese: "穿", pinyin: "chuān" },
  { english: "wash", chinese: "洗", pinyin: "xǐ" },
  { english: "give", chinese: "给", pinyin: "gěi" },
  { english: "look for", chinese: "找", pinyin: "zhǎo" },
  { english: "understand", chinese: "懂", pinyin: "dǒng" },
  { english: "smile", chinese: "笑", pinyin: "xiào" },
  { english: "tell", chinese: "告诉", pinyin: "gàosu" },
  { english: "prepare", chinese: "准备", pinyin: "zhǔnbèi" },
  { english: "begin", chinese: "开始", pinyin: "kāishǐ" },
  { english: "introduce", chinese: "介绍", pinyin: "jièshào" },
  { english: "help", chinese: "帮助", pinyin: "bāngzhù" },
  { english: "play", chinese: "玩", pinyin: "wán" },
  { english: "give as a gift", chinese: "送", pinyin: "sòng" },
  { english: "wait", chinese: "等", pinyin: "děng" },
  { english: "let, allow", chinese: "让", pinyin: "ràng" },
  { english: "get up", chinese: "起床", pinyin: "qǐchuáng" },
  { english: "sing", chinese: "唱歌", pinyin: "chànggē" },
  { english: "dance", chinese: "跳舞", pinyin: "tiàowǔ" },
  { english: "travel", chinese: "旅游", pinyin: "lǚyóu" },
  { english: "go to work", chinese: "上班", pinyin: "shàngbān" },
  { english: "get sick", chinese: "生病", pinyin: "shēngbìng" },
  { english: "rest", chinese: "休息", pinyin: "xiūxi" },
  { english: "exercise", chinese: "运动", pinyin: "yùndòng" },
  { english: "swim", chinese: "游泳", pinyin: "yóuyǒng" },
  { english: "play football", chinese: "踢足球", pinyin: "tīzúqiú" },
  { english: "play basketball", chinese: "打篮球", pinyin: "dǎlánqiú" },
  { english: "finish", chinese: "完", pinyin: "wán" },
  { english: "feel, think", chinese: "觉得", pinyin: "juéde" },
  { english: "know", chinese: "知道", pinyin: "zhīdao" },
  { english: "hope", chinese: "希望", pinyin: "xīwàng" },
  { english: "can, may", chinese: "可以", pinyin: "kěyǐ" },
  { english: "want", chinese: "要", pinyin: "yào" },
  { english: "possible", chinese: "可能", pinyin: "kěnéng" },
  { english: "tall, high", chinese: "高", pinyin: "gāo" },
  { english: "red", chinese: "红", pinyin: "hóng" },
  { english: "white", chinese: "白", pinyin: "bái" },
  { english: "black", chinese: "黑", pinyin: "hēi" },
  { english: "busy", chinese: "忙", pinyin: "máng" },
  { english: "fast", chinese: "快", pinyin: "kuài" },
  { english: "slow", chinese: "慢", pinyin: "màn" },
  { english: "far", chinese: "远", pinyin: "yuǎn" },
  { english: "near", chinese: "近", pinyin: "jìn" },
  { english: "delicious", chinese: "好吃", pinyin: "hǎochī" },
  { english: "tired", chinese: "累", pinyin: "lèi" },
  { english: "long", chinese: "长", pinyin: "cháng" },
  { english: "new", chinese: "新", pinyin: "xīn" },
  { english: "expensive", chinese: "贵", pinyin: "guì" },
  { english: "cheap", chinese: "便宜", pinyin: "piányi" },
  { english: "sunny", chinese: "晴", pinyin: "qíng" },
  { english: "cloudy", chinese: "阴", pinyin: "yīn" },
  { english: "wrong", chinese: "错", pinyin: "cuò" },
  { english: "happy", chinese: "快乐", pinyin: "kuàilè" },
  { english: "correct", chinese: "对", pinyin: "duì" },
  { english: "pencil", chinese: "铅笔", pinyin: "qiānbǐ" }
];

// --- HSK 3 ---
const HSK3_WORDS = [
  { english: "aunt", chinese: "阿姨", pinyin: "āyí" },
  { english: "ah (particle)", chinese: "啊", pinyin: "a" },
  { english: "short (height)", chinese: "矮", pinyin: "ǎi" },
  { english: "hobby", chinese: "爱好", pinyin: "àihào" },
  { english: "quiet", chinese: "安静", pinyin: "ānjìng" },
  { english: "hold (object marker)", chinese: "把", pinyin: "bǎ" },
  { english: "class", chinese: "班", pinyin: "bān" },
  { english: "move (house)", chinese: "搬", pinyin: "bān" },
  { english: "half", chinese: "半", pinyin: "bàn" },
  { english: "method, way", chinese: "办法", pinyin: "bànfǎ" },
  { english: "office", chinese: "办公室", pinyin: "bàngōngshì" },
  { english: "help", chinese: "帮忙", pinyin: "bāngmáng" },
  { english: "bag, package", chinese: "包", pinyin: "bāo" },
  { english: "full (after eating)", chinese: "饱", pinyin: "bǎo" },
  { english: "north", chinese: "北方", pinyin: "běifāng" },
  { english: "passive marker", chinese: "被", pinyin: "bèi" },
  { english: "nose", chinese: "鼻子", pinyin: "bízi" },
  { english: "compare", chinese: "比较", pinyin: "bǐjiào" },
  { english: "competition", chinese: "比赛", pinyin: "bǐsài" },
  { english: "notebook", chinese: "笔记本", pinyin: "bǐjìběn" },
  { english: "must", chinese: "必须", pinyin: "bìxū" },
  { english: "change", chinese: "变化", pinyin: "biànhuà" },
  { english: "other people", chinese: "别人", pinyin: "biéren" },
  { english: "refrigerator", chinese: "冰箱", pinyin: "bīngxiāng" },
  { english: "menu", chinese: "菜单", pinyin: "càidān" },
  { english: "participate", chinese: "参加", pinyin: "cānjiā" },
  { english: "grass", chinese: "草", pinyin: "cǎo" },
  { english: "layer", chinese: "层", pinyin: "céng" },
  { english: "bad", chinese: "差", pinyin: "chà" },
  { english: "supermarket", chinese: "超市", pinyin: "chāoshì" },
  { english: "shirt", chinese: "衬衫", pinyin: "chènshān" },
  { english: "grade, result", chinese: "成绩", pinyin: "chéngjì" },
  { english: "city", chinese: "城市", pinyin: "chéngshì" },
  { english: "be late", chinese: "迟到", pinyin: "chídào" },
  { english: "except, besides", chinese: "除了", pinyin: "chúle" },
  { english: "boat, ship", chinese: "船", pinyin: "chuán" },
  { english: "spring", chinese: "春", pinyin: "chūn" },
  { english: "dictionary", chinese: "词典", pinyin: "cídiǎn" },
  { english: "clever", chinese: "聪明", pinyin: "cōngming" },
  { english: "clean (verb)", chinese: "打扫", pinyin: "dǎsǎo" },
  { english: "plan", chinese: "打算", pinyin: "dǎsuàn" },
  { english: "bring, take", chinese: "带", pinyin: "dài" },
  { english: "worry", chinese: "担心", pinyin: "dānxīn" },
  { english: "cake", chinese: "蛋糕", pinyin: "dàngāo" },
  { english: "of course", chinese: "当然", pinyin: "dāngrán" },
  { english: "structural particle", chinese: "地", pinyin: "de" },
  { english: "lamp", chinese: "灯", pinyin: "dēng" },
  { english: "place", chinese: "地方", pinyin: "dìfang" },
  { english: "subway", chinese: "地铁", pinyin: "dìtiě" },
  { english: "map", chinese: "地图", pinyin: "dìtú" },
  { english: "elevator", chinese: "电梯", pinyin: "diàntī" },
  { english: "email", chinese: "电子邮件", pinyin: "diànzǐyóujiàn" },
  { english: "east", chinese: "东", pinyin: "dōng" },
  { english: "winter", chinese: "冬", pinyin: "dōng" },
  { english: "animal", chinese: "动物", pinyin: "dòngwù" },
  { english: "short (length)", chinese: "短", pinyin: "duǎn" },
  { english: "paragraph", chinese: "段", pinyin: "duàn" },
  { english: "exercise", chinese: "锻炼", pinyin: "duànliàn" },
  { english: "how (exclamatory)", chinese: "多么", pinyin: "duōme" },
  { english: "hungry", chinese: "饿", pinyin: "è" },
  { english: "not only", chinese: "不但", pinyin: "búdàn" },
  { english: "but also; moreover", chinese: "而且", pinyin: "érqiě" },
  { english: "ear", chinese: "耳朵", pinyin: "ěrduo" },
  { english: "send out", chinese: "发", pinyin: "fā" },
  { english: "have a fever", chinese: "发烧", pinyin: "fāshāo" },
  { english: "discover", chinese: "发现", pinyin: "fāxiàn" },
  { english: "convenient", chinese: "方便", pinyin: "fāngbiàn" },
  { english: "put, release", chinese: "放", pinyin: "fàng" },
  { english: "rest assured", chinese: "放心", pinyin: "fàngxīn" },
  { english: "minute, divide", chinese: "分", pinyin: "fēn" },
  { english: "nearby", chinese: "附近", pinyin: "fùjìn" },
  { english: "review", chinese: "复习", pinyin: "fùxí" },
  { english: "clean", chinese: "干净", pinyin: "gānjìng" },
  { english: "be interested in", chinese: "感兴趣", pinyin: "gǎnxìngqù" },
  { english: "catch a cold", chinese: "感冒", pinyin: "gǎnmào" },
  { english: "just now", chinese: "刚才", pinyin: "gāngcái" },
  { english: "height", chinese: "个子", pinyin: "gèzi" },
  { english: "with", chinese: "跟", pinyin: "gēn" },
  { english: "according to", chinese: "根据", pinyin: "gēnjù" },
  { english: "more", chinese: "更", pinyin: "gèng" },
  { english: "kilogram", chinese: "公斤", pinyin: "gōngjīn" },
  { english: "park", chinese: "公园", pinyin: "gōngyuán" },
  { english: "story", chinese: "故事", pinyin: "gùshi" },
  { english: "windy", chinese: "刮风", pinyin: "guāfēng" },
  { english: "close, shut", chinese: "关", pinyin: "guān" },
  { english: "relationship", chinese: "关系", pinyin: "guānxì" },
  { english: "care about", chinese: "关心", pinyin: "guānxīn" },
  { english: "about", chinese: "关于", pinyin: "guānyú" },
  { english: "country", chinese: "国家", pinyin: "guójiā" },
  { english: "past", chinese: "过去", pinyin: "guòqù" },
  { english: "pass (verb)", chinese: "过", pinyin: "guò" },
  { english: "or, still", chinese: "还是", pinyin: "háishì" },
  { english: "afraid", chinese: "害怕", pinyin: "hàipà" },
  { english: "blackboard", chinese: "黑板", pinyin: "hēibǎn" },
  { english: "later", chinese: "后来", pinyin: "hòulái" },
  { english: "passport", chinese: "护照", pinyin: "hùzhào" },
  { english: "spend (money/time)", chinese: "花", pinyin: "huā" },
  { english: "flower", chinese: "花", pinyin: "huā" },
  { english: "draw, paint", chinese: "画", pinyin: "huà" },
  { english: "bad, broken", chinese: "坏", pinyin: "huài" },
  { english: "welcome", chinese: "欢迎", pinyin: "huānyíng" },
  { english: "return (verb)", chinese: "还", pinyin: "huán" },
  { english: "environment", chinese: "环境", pinyin: "huánjìng" },
  { english: "change, exchange", chinese: "换", pinyin: "huàn" },
  { english: "Yellow River", chinese: "黄河", pinyin: "huánghé" },
  { english: "answer", chinese: "回答", pinyin: "huídá" },
  { english: "meeting", chinese: "会议", pinyin: "huìyì" },
  { english: "or, perhaps", chinese: "或者", pinyin: "huòzhě" },
  { english: "almost", chinese: "几乎", pinyin: "jīhū" },
  { english: "opportunity", chinese: "机会", pinyin: "jīhuì" },
  { english: "extremely", chinese: "极", pinyin: "jí" },
  { english: "remember", chinese: "记得", pinyin: "jìde" },
  { english: "season", chinese: "季节", pinyin: "jìjié" },
  { english: "inspect", chinese: "检查", pinyin: "jiǎnchá" },
  { english: "simple", chinese: "简单", pinyin: "jiǎndān" },
  { english: "healthy", chinese: "健康", pinyin: "jiànkāng" },
  { english: "meet", chinese: "见面", pinyin: "jiànmiàn" },
  { english: "speak", chinese: "讲", pinyin: "jiǎng" },
  { english: "teach", chinese: "教", pinyin: "jiāo" },
  { english: "horn, angle", chinese: "角", pinyin: "jiǎo" },
  { english: "foot", chinese: "脚", pinyin: "jiǎo" },
  { english: "receive, pick up", chinese: "接", pinyin: "jiē" },
  { english: "street", chinese: "街道", pinyin: "jiēdào" },
  { english: "marry", chinese: "结婚", pinyin: "jiéhūn" },
  { english: "end, finish", chinese: "结束", pinyin: "jiéshù" },
  { english: "program", chinese: "节目", pinyin: "jiémù" },
  { english: "festival", chinese: "节日", pinyin: "jiérì" },
  { english: "solve", chinese: "解决", pinyin: "jiějué" },
  { english: "borrow, lend", chinese: "借", pinyin: "jiè" },
  { english: "often", chinese: "经常", pinyin: "jīngcháng" },
  { english: "pass through", chinese: "经过", pinyin: "jīngguò" },
  { english: "manager", chinese: "经理", pinyin: "jīnglǐ" },
  { english: "long time", chinese: "久", pinyin: "jiǔ" },
  { english: "old, used", chinese: "旧", pinyin: "jiù" },
  { english: "sentence", chinese: "句子", pinyin: "jùzi" },
  { english: "decide", chinese: "决定", pinyin: "juédìng" },
  { english: "thirsty", chinese: "渴", pinyin: "kě" },
  { english: "cute, lovely", chinese: "可爱", pinyin: "kě’ài" },
  { english: "moment", chinese: "刻", pinyin: "kè" },
  { english: "guest", chinese: "客人", pinyin: "kèrén" },
  { english: "air conditioner", chinese: "空调", pinyin: "kōngtiáo" },
  { english: "mouth", chinese: "口", pinyin: "kǒu" },
  { english: "cry", chinese: "哭", pinyin: "kū" },
  { english: "trousers", chinese: "裤子", pinyin: "kùzi" },
  { english: "chopsticks", chinese: "筷子", pinyin: "kuàizi" },
  { english: "blue", chinese: "蓝", pinyin: "lán" },
  { english: "old", chinese: "老", pinyin: "lǎo" },
  { english: "leave", chinese: "离开", pinyin: "líkāi" },
  { english: "gift", chinese: "礼物", pinyin: "lǐwù" },
  { english: "history", chinese: "历史", pinyin: "lìshǐ" },
  { english: "face", chinese: "脸", pinyin: "liǎn" },
  { english: "chat", chinese: "聊天", pinyin: "liáotiān" },
  { english: "practice", chinese: "练习", pinyin: "liànxí" },
  { english: "vehicle (MW)", chinese: "辆", pinyin: "liàng" },
  { english: "understand", chinese: "了解", pinyin: "liǎojiě" },
  { english: "neighbor", chinese: "邻居", pinyin: "línjū" },
  { english: "study abroad", chinese: "留学", pinyin: "liúxué" },
  { english: "floor, building", chinese: "楼", pinyin: "lóu" },
  { english: "green", chinese: "绿", pinyin: "lǜ" },
  { english: "horse", chinese: "马", pinyin: "mǎ" },
  { english: "immediately", chinese: "马上", pinyin: "mǎshàng" },
  { english: "satisfied", chinese: "满意", pinyin: "mǎnyì" },
  { english: "hat", chinese: "帽子", pinyin: "màozi" },
  { english: "rice, meter", chinese: "米", pinyin: "mǐ" },
  { english: "bread", chinese: "面包", pinyin: "miànbāo" },
  { english: "understand clearly", chinese: "明白", pinyin: "míngbai" },
  { english: "take", chinese: "拿", pinyin: "ná" },
  { english: "grandmother", chinese: "奶奶", pinyin: "nǎinai" },
  { english: "south", chinese: "南", pinyin: "nán" },
  { english: "difficult", chinese: "难", pinyin: "nán" },
  { english: "sad", chinese: "难过", pinyin: "nánguò" },
  { english: "grade", chinese: "年级", pinyin: "niánjí" },
  { english: "young", chinese: "年轻", pinyin: "niánqīng" },
  { english: "bird", chinese: "鸟", pinyin: "niǎo" },
  { english: "work hard", chinese: "努力", pinyin: "nǔlì" },
  { english: "climb mountains", chinese: "爬山", pinyin: "páshān" },
  { english: "plate", chinese: "盘子", pinyin: "pánzi" },
  { english: "fat", chinese: "胖", pinyin: "pàng" },
  { english: "beer", chinese: "啤酒", pinyin: "píjiǔ" },
  { english: "leather shoes", chinese: "皮鞋", pinyin: "píxié" },
  { english: "bottle", chinese: "瓶子", pinyin: "píngzi" },
  { english: "actually", chinese: "其实", pinyin: "qíshí" },
  { english: "other", chinese: "其他", pinyin: "qítā" },
  { english: "ride", chinese: "骑", pinyin: "qí" },
  { english: "strange", chinese: "奇怪", pinyin: "qíguài" },
  { english: "stand up, get up", chinese: "起来", pinyin: "qǐlái" },
  { english: "take off", chinese: "起飞", pinyin: "qǐfēi" },
  { english: "clear", chinese: "清楚", pinyin: "qīngchu" },
  { english: "ask for leave", chinese: "请假", pinyin: "qǐngjià" },
  { english: "autumn", chinese: "秋", pinyin: "qiū" },
  { english: "skirt", chinese: "裙子", pinyin: "qúnzi" },
  { english: "then", chinese: "然后", pinyin: "ránhòu" },
  { english: "enthusiastic", chinese: "热情", pinyin: "rèqíng" },
  { english: "think, believe", chinese: "认为", pinyin: "rènwéi" },
  { english: "serious", chinese: "认真", pinyin: "rènzhēn" },
  { english: "easy", chinese: "容易", pinyin: "róngyì" },
  { english: "if", chinese: "如果", pinyin: "rúguǒ" },
  { english: "umbrella", chinese: "伞", pinyin: "sǎn" },
  { english: "surf the internet", chinese: "上网", pinyin: "shàngwǎng" },
  { english: "angry", chinese: "生气", pinyin: "shēngqì" },
  { english: "voice, sound", chinese: "声音", pinyin: "shēngyīn" },
  { english: "try", chinese: "试", pinyin: "shì" },
  { english: "world", chinese: "世界", pinyin: "shìjiè" },
  { english: "thin", chinese: "瘦", pinyin: "shòu" },
  { english: "comfortable", chinese: "舒服", pinyin: "shūfu" },
  { english: "uncle", chinese: "叔叔", pinyin: "shūshu" },
  { english: "tree", chinese: "树", pinyin: "shù" },
  { english: "mathematics", chinese: "数学", pinyin: "shùxué" },
  { english: "brush teeth", chinese: "刷牙", pinyin: "shuāyá" },
  { english: "double, pair", chinese: "双", pinyin: "shuāng" },
  { english: "level, standard", chinese: "水平", pinyin: "shuǐpíng" },
  { english: "driver", chinese: "司机", pinyin: "sījī" },
  { english: "sun", chinese: "太阳", pinyin: "tàiyáng" },
  { english: "special, especially", chinese: "特别", pinyin: "tèbié" },
  { english: "hurt, pain", chinese: "疼", pinyin: "téng" },
  { english: "improve, raise", chinese: "提高", pinyin: "tígāo" },
  { english: "sports, physical education", chinese: "体育", pinyin: "tǐyù" },
  { english: "sweet", chinese: "甜", pinyin: "tián" },
  { english: "strip, measure word", chinese: "条", pinyin: "tiáo" },
  { english: "colleague", chinese: "同事", pinyin: "tóngshì" },
  { english: "agree", chinese: "同意", pinyin: "tóngyì" },
  { english: "hair", chinese: "头发", pinyin: "tóufa" },
  { english: "suddenly", chinese: "突然", pinyin: "tūrán" },
  { english: "library", chinese: "图书馆", pinyin: "túshūguǎn" },
  { english: "leg", chinese: "腿", pinyin: "tuǐ" },
  { english: "complete, finish", chinese: "完成", pinyin: "wánchéng" },
  { english: "bowl", chinese: "碗", pinyin: "wǎn" },
  { english: "ten thousand", chinese: "万", pinyin: "wàn" },
  { english: "forget", chinese: "忘记", pinyin: "wàngjì" },
  { english: "for, because of", chinese: "为", pinyin: "wèi" },
  { english: "in order to", chinese: "为了", pinyin: "wèile" },
  { english: "position, place", chinese: "位", pinyin: "wèi" },
  { english: "culture", chinese: "文化", pinyin: "wénhuà" },
  { english: "west", chinese: "西", pinyin: "xī" },
  { english: "habit", chinese: "习惯", pinyin: "xíguàn" },
  { english: "restroom", chinese: "洗手间", pinyin: "xǐshǒujiān" },
  { english: "take a shower", chinese: "洗澡", pinyin: "xǐzǎo" },
  { english: "summer", chinese: "夏", pinyin: "xià" },
  { english: "first, earlier", chinese: "先", pinyin: "xiān" },
  { english: "banana", chinese: "香蕉", pinyin: "xiāngjiāo" },
  { english: "believe", chinese: "相信", pinyin: "xiāngxìn" },
  { english: "towards", chinese: "向", pinyin: "xiàng" },
  { english: "be like, resemble", chinese: "像", pinyin: "xiàng" },
  { english: "be careful", chinese: "小心", pinyin: "xiǎoxīn" },
  { english: "principal", chinese: "校长", pinyin: "xiàozhǎng" },
  { english: "news", chinese: "新闻", pinyin: "xīnwén" },
  { english: "fresh", chinese: "新鲜", pinyin: "xīnxiān" },
  { english: "credit card", chinese: "信用卡", pinyin: "xìnyòngkǎ" },
  { english: "suitcase", chinese: "行李箱", pinyin: "xínglixiāng" },
  { english: "panda", chinese: "熊猫", pinyin: "xióngmāo" },
  { english: "need", chinese: "需要", pinyin: "xūyào" },
  { english: "choose, select", chinese: "选择", pinyin: "xuǎnzé" },
  { english: "demand, request", chinese: "要求", pinyin: "yāoqiú" },
  { english: "grandfather", chinese: "爷爷", pinyin: "yéye" },
  { english: "certain, definite", chinese: "一定", pinyin: "yídìng" },
  { english: "altogether", chinese: "一共", pinyin: "yígòng" },
  { english: "a while", chinese: "一会儿", pinyin: "yíhuìr" },
  { english: "same", chinese: "一样", pinyin: "yíyàng" },
  { english: "before", chinese: "以前", pinyin: "yǐqián" },
  { english: "generally", chinese: "一般", pinyin: "yìbān" },
  { english: "at the same time", chinese: "一边", pinyin: "yìbiān" },
  { english: "always", chinese: "一直", pinyin: "yìzhí" },
  { english: "music", chinese: "音乐", pinyin: "yīnyuè" },
  { english: "bank", chinese: "银行", pinyin: "yínháng" },
  { english: "drink, beverage", chinese: "饮料", pinyin: "yǐnliào" },
  { english: "should", chinese: "应该", pinyin: "yīnggāi" },
  { english: "influence", chinese: "影响", pinyin: "yǐngxiǎng" },
  { english: "use", chinese: "用", pinyin: "yòng" },
  { english: "game", chinese: "游戏", pinyin: "yóuxì" },
  { english: "famous", chinese: "有名", pinyin: "yǒumíng" },
  { english: "again, also", chinese: "又", pinyin: "yòu" },
  { english: "encounter, meet", chinese: "遇到", pinyin: "yùdào" },
  { english: "yuan (currency)", chinese: "元", pinyin: "yuán" },
  { english: "be willing", chinese: "愿意", pinyin: "yuànyì" },
  { english: "moon", chinese: "月亮", pinyin: "yuèliang" },
  { english: "the more", chinese: "越", pinyin: "yuè" },
  { english: "stand, station", chinese: "站", pinyin: "zhàn" },
  { english: "sheet, surname Zhang", chinese: "张", pinyin: "zhāng" },
  { english: "grow", chinese: "长", pinyin: "zhǎng" },
  { english: "anxious", chinese: "着急", pinyin: "zháojí" },
  { english: "take care of", chinese: "照顾", pinyin: "zhàogù" },
  { english: "photo", chinese: "照片", pinyin: "zhàopiàn" },
  { english: "camera", chinese: "照相机", pinyin: "zhàoxiàngjī" },
  { english: "MW for animals", chinese: "只", pinyin: "zhī" },
  { english: "only", chinese: "只", pinyin: "zhǐ" },
  { english: "only if", chinese: "只有", pinyin: "zhǐyǒu" },
  { english: "only then; not until", chinese: "才", pinyin: "cái" },
  { english: "Chinese language", chinese: "中文", pinyin: "zhōngwén" },
  { english: "middle", chinese: "中间", pinyin: "zhōngjiān" },
  { english: "finally", chinese: "终于", pinyin: "zhōngyú" },
  { english: "kind, type", chinese: "种", pinyin: "zhǒng" },
  { english: "important", chinese: "重要", pinyin: "zhòngyào" },
  { english: "weekend", chinese: "周末", pinyin: "zhōumò" },
  { english: "main", chinese: "主要", pinyin: "zhǔyào" },
  { english: "pay attention to", chinese: "注意", pinyin: "zhùyì" },
  { english: "oneself", chinese: "自己", pinyin: "zìjǐ" },
  { english: "bicycle", chinese: "自行车", pinyin: "zìxíngchē" },
  { english: "always", chinese: "总是", pinyin: "zǒngshì" },
  { english: "mouth", chinese: "嘴", pinyin: "zuǐ" },
  { english: "last, final", chinese: "最后", pinyin: "zuìhòu" },
  { english: "recently", chinese: "最近", pinyin: "zuìjìn" },
  { english: "homework", chinese: "作业", pinyin: "zuòyè" }
];

// --- HSK 4–6: loaded from JSON at runtime ---
let HSK4_WORDS = [];
let HSK5_WORDS = [];
let HSK6_WORDS = [];

function sanitizeWords(words) {
  if (!Array.isArray(words)) return [];
  return words
    .filter(
      (e) =>
        e &&
        typeof e.english === "string" &&
        e.english.trim().length > 0 &&
        typeof e.chinese === "string" &&
        e.chinese.trim().length > 0
    )
    .map((e) => ({
      english: e.english.trim(),
      chinese: String(e.chinese).trim(),
      pinyin: typeof e.pinyin === "string" ? e.pinyin.trim() : ""
    }));
}

// Dynamically load higher-level HSK word lists from JSON.
const HSK_JSON_FILES = {
  4: "hsk4words.json",
  5: "hsk5words.json",
  6: "hsk6words.json"
};

const hskLoadPromises = {};

function loadHSKLevel(level) {
  if (!HSK_JSON_FILES[level]) {
    return Promise.resolve();
  }
  if (level === 4 && HSK4_WORDS.length > 0) return Promise.resolve();
  if (level === 5 && HSK5_WORDS.length > 0) return Promise.resolve();
  if (level === 6 && HSK6_WORDS.length > 0) return Promise.resolve();
  if (hskLoadPromises[level]) {
    return hskLoadPromises[level];
  }

  const filename = HSK_JSON_FILES[level];
  const hasChrome =
    typeof chrome !== "undefined" &&
    chrome.runtime &&
    typeof chrome.runtime.getURL === "function";
  // Outside the extension (dev test page), allow overriding the base path.
  const base =
    !hasChrome && typeof window !== "undefined" && window.HOKUS_DATA_BASE
      ? window.HOKUS_DATA_BASE
      : "";
  const url = hasChrome ? chrome.runtime.getURL(filename) : base + filename;

  hskLoadPromises[level] = fetch(url)
    .then((resp) => resp.json())
    .then((data) => {
      const cleaned = sanitizeWords(data);
      if (level === 4) HSK4_WORDS = cleaned;
      if (level === 5) HSK5_WORDS = cleaned;
      if (level === 6) HSK6_WORDS = cleaned;

      if (typeof window !== "undefined") {
        window.HSK4_WORDS = HSK4_WORDS;
        window.HSK5_WORDS = HSK5_WORDS;
        window.HSK6_WORDS = HSK6_WORDS;
      }
    })
    .catch(() => {
      // Swallow errors so the extension still works without higher levels.
    });

  return hskLoadPromises[level];
}

function loadHSKLevelsUpTo(level) {
  const tasks = [];
  for (let l = 4; l <= level; l++) {
    tasks.push(loadHSKLevel(l));
  }
  return Promise.all(tasks);
}

// Live view of all levels (4–6 arrays are swapped in after loading).
function getHSKLevels() {
  return {
    1: HSK1_WORDS,
    2: HSK2_WORDS,
    3: HSK3_WORDS,
    4: HSK4_WORDS,
    5: HSK5_WORDS,
    6: HSK6_WORDS
  };
}

// --- Match-term derivation -------------------------------------------------
// The `english` field is a dictionary gloss ("do; make", "rain (verb)",
// "classifier (general)"). To decide what to replace on a page we derive
// clean, matchable terms: strip parentheticals, split multi-glosses, and
// drop grammar descriptions that never occur as normal prose.
const GLOSS_STOP_RE =
  /\b(particle|classifier|measure word|mw|marker|aspect|structural|auxiliary|interjection|onomatopoei|prefix|suffix|surname)\b/i;

function deriveMatchTerms(english) {
  if (typeof english !== "string") return [];
  const stripped = english.replace(/[（(][^）)]*[）)]/g, " ");
  return stripped
    .split(/[;,，；/]| or /i)
    .map((t) => t.replace(/\s+/g, " ").trim().toLowerCase())
    .filter((t) => {
      if (!t) return false;
      if (t.length === 1 && t !== "i") return false;
      if (GLOSS_STOP_RE.test(t)) return false;
      if (!/^[a-z][a-z' .-]*$/.test(t)) return false;
      if (t.split(" ").length > 5) return false;
      return true;
    });
}

// --- Settings / storage adapter --------------------------------------------
// chrome.storage.sync when running as an extension, localStorage otherwise
// (so the popup and the dev test page work when opened as plain web pages).
const DEFAULT_SETTINGS = {
  extensionEnabled: true,
  maxHskLevel: 1,
  listLevels: [1],
  density: 100,
  displayStyle: "highlight", // highlight | underline | plain
  showPinyin: false,
  showTooltip: true,
  disabledSites: [],
  knownWords: []
};

const hasChromeStorage =
  typeof chrome !== "undefined" && chrome.storage && chrome.storage.sync;

const localFallbackListeners = [];

function localFallbackRead(key, defaults) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { ...defaults };
    return { ...defaults, ...JSON.parse(raw) };
  } catch (e) {
    return { ...defaults };
  }
}

// knownWords lives in storage.local: it can outgrow storage.sync's
// 8 KB per-item quota. Everything else syncs across devices.
const LOCAL_SETTING_KEYS = ["knownWords"];

const HokusStore = {
  getSettings(cb) {
    if (hasChromeStorage) {
      chrome.storage.sync.get(DEFAULT_SETTINGS, (syncResult) => {
        const localDefaults = {};
        LOCAL_SETTING_KEYS.forEach((k) => (localDefaults[k] = DEFAULT_SETTINGS[k]));
        chrome.storage.local.get(localDefaults, (localResult) => {
          cb({ ...DEFAULT_SETTINGS, ...syncResult, ...localResult });
        });
      });
    } else {
      cb(localFallbackRead("hokus-settings", DEFAULT_SETTINGS));
    }
  },
  setSettings(patch) {
    if (hasChromeStorage) {
      const syncPatch = {};
      const localPatch = {};
      for (const [k, v] of Object.entries(patch)) {
        if (LOCAL_SETTING_KEYS.includes(k)) localPatch[k] = v;
        else syncPatch[k] = v;
      }
      if (Object.keys(syncPatch).length) chrome.storage.sync.set(syncPatch);
      if (Object.keys(localPatch).length) chrome.storage.local.set(localPatch);
    } else {
      const merged = { ...localFallbackRead("hokus-settings", DEFAULT_SETTINGS), ...patch };
      try {
        localStorage.setItem("hokus-settings", JSON.stringify(merged));
      } catch (e) { /* private mode etc. */ }
      localFallbackListeners.forEach((fn) => fn(patch));
    }
  },
  onSettingsChanged(cb) {
    if (hasChromeStorage) {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== "sync" && area !== "local") return;
        const patch = {};
        for (const key of Object.keys(changes)) {
          if (key === "hokusStats") continue; // stats, not a setting
          patch[key] = changes[key].newValue;
        }
        if (Object.keys(patch).length) cb(patch);
      });
    } else {
      localFallbackListeners.push(cb);
    }
  },
  getStats(cb) {
    const defaults = { totalReplaced: 0, byLevel: {}, pagesTouched: 0 };
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get({ hokusStats: defaults }, (r) => cb({ ...defaults, ...r.hokusStats }));
    } else {
      cb(localFallbackRead("hokus-stats", defaults));
    }
  },
  addStats(delta) {
    this.getStats((stats) => {
      stats.totalReplaced += delta.totalReplaced || 0;
      stats.pagesTouched += delta.pagesTouched || 0;
      for (const [lvl, n] of Object.entries(delta.byLevel || {})) {
        stats.byLevel[lvl] = (stats.byLevel[lvl] || 0) + n;
      }
      this.setStatsRaw(stats);
    });
  },
  setStatsRaw(stats) {
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ hokusStats: stats });
    } else {
      try {
        localStorage.setItem("hokus-stats", JSON.stringify(stats));
      } catch (e) { /* ignore */ }
    }
  },
  resetStats() {
    this.setStatsRaw({ totalReplaced: 0, byLevel: {}, pagesTouched: 0 });
  }
};

// Expose on window so both the popup and the content script
// can access the data and helpers.
if (typeof window !== "undefined") {
  window.HSK1_WORDS = HSK1_WORDS;
  window.HSK2_WORDS = HSK2_WORDS;
  window.HSK3_WORDS = HSK3_WORDS;
  window.HSK4_WORDS = HSK4_WORDS;
  window.HSK5_WORDS = HSK5_WORDS;
  window.HSK6_WORDS = HSK6_WORDS;
  window.loadHSKLevelsUpTo = loadHSKLevelsUpTo;

  window.Hokus = {
    getHSKLevels,
    loadHSKLevelsUpTo,
    deriveMatchTerms,
    HokusStore,
    DEFAULT_SETTINGS,
    MAX_LEVEL: 6
  };
}

