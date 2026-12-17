// 人设与对方类型配置：想加人设，直接在下面按格式加一行即可
const PERSONA_CATS = ["日常必备", "恋爱升温", "吵架和好", "个性趣味", "场景", "特色"];

const PERSONAS = [
  { id: "gqs", name: "高情商", emoji: "🧠", cat: "日常必备", desc: "会说话，让人听着舒服" },
  { id: "ymyg", name: "幽默有梗", emoji: "😄", cat: "日常必备", desc: "接得住话、抛得出梗" },
  { id: "qxjz", name: "情绪价值", emoji: "💖", cat: "日常必备", desc: "共情到位，夸到点子上" },
  { id: "zczq", name: "真诚直球", emoji: "🎯", cat: "日常必备", desc: "不绕弯子，坦诚表达" },
  { id: "cwkp", name: "沉稳靠谱", emoji: "🪨", cat: "日常必备", desc: "让人有安全感" },
  { id: "amlc", name: "暧昧拉扯", emoji: "🌙", cat: "恋爱升温", desc: "若即若离，留有余地（不搞操控）" },
  { id: "lmqh", name: "浪漫情话", emoji: "🌹", cat: "恋爱升温", desc: "自然不油腻的甜" },
  { id: "cn", name: "宠溺", emoji: "🧸", cat: "恋爱升温", desc: "温柔包容，被偏爱的感觉" },
  { id: "nxtt", name: "暖心体贴", emoji: "☕", cat: "恋爱升温", desc: "注意细节，会关心人" },
  { id: "xdjj", name: "心动狙击", emoji: "💘", cat: "恋爱升温", desc: "一句话戳中TA" },
  { id: "rcbbw", name: "认错不卑微", emoji: "🙇", cat: "吵架和好", desc: "道歉真诚，又不失自尊" },
  { id: "ljjw", name: "冷静降温", emoji: "🧊", cat: "吵架和好", desc: "先稳住情绪，再谈问题" },
  { id: "sjpb", name: "撒娇破冰", emoji: "🥺", cat: "吵架和好", desc: "轻松打破冷战" },
  { id: "jdl", name: "讲道理不伤人", emoji: "🤝", cat: "吵架和好", desc: "把话说清，但不攻击" },
  { id: "dsaj", name: "毒舌傲娇", emoji: "😼", cat: "个性趣味", desc: "嘴硬心软" },
  { id: "wysy", name: "文艺诗意", emoji: "📖", cat: "个性趣味", desc: "有文采，有画面感" },
  { id: "yqmm", name: "元气满满", emoji: "🌈", cat: "个性趣味", desc: "活泼开朗，充满能量" },
  { id: "gl", name: "高冷", emoji: "❄️", cat: "个性趣味", desc: "话少但有分量" },
  { id: "xqpb", name: "相亲破冰", emoji: "🍵", cat: "场景", desc: "第一次聊天不尴尬" },
  { id: "ydl", name: "异地恋", emoji: "✈️", cat: "场景", desc: "隔着屏幕也有亲密感" },
  { id: "xyla", name: "校园恋爱", emoji: "🎒", cat: "场景", desc: "学生党的语境" },
  { id: "db", name: "东北话", emoji: "🥟", cat: "特色", desc: "唠嗑式幽默，亲切直爽" },
  { id: "cy", name: "川渝话", emoji: "🌶️", cat: "特色", desc: "巴适又耿直" },
  { id: "yy", name: "粤语腔", emoji: "🏮", cat: "特色", desc: "港风温柔" },
  { id: "tw", name: "台湾腔", emoji: "🍹", cat: "特色", desc: "软萌温柔" },
  { id: "mbti", name: "MBTI风格", emoji: "🔠", cat: "特色", desc: "按人格类型说话", extra: "mbti" },
  { id: "xz", name: "星座风格", emoji: "⭐", cat: "特色", desc: "按星座性格说话", extra: "xz" },
];

const MBTI_LIST = ["INTJ","INTP","ENTJ","ENTP","INFJ","INFP","ENFJ","ENFP","ISTJ","ISFJ","ESTJ","ESFJ","ISTP","ISFP","ESTP","ESFP"];
const XZ_LIST = ["白羊座","金牛座","双子座","巨蟹座","狮子座","处女座","天秤座","天蝎座","射手座","摩羯座","水瓶座","双鱼座"];

const TARGET_OPTIONS = {
  personality: { label: "TA的性格", items: ["慢热", "外向话多", "高冷", "敏感细腻", "直来直去", "嘴硬心软", "讨好型", "理性派"] },
  attachment: { label: "依恋类型（不确定可不选）", items: ["安全型", "焦虑型", "回避型"] },
  stage: { label: "关系阶段", items: ["刚认识", "暧昧期", "热恋期", "稳定期", "冷战中", "分手边缘"] },
  mood: { label: "TA现在的情绪", items: ["开心", "平常", "生气", "委屈", "失望", "冷淡", "试探"] },
};

const FEELINGS = ["委屈", "生气", "后悔", "失望", "迷茫", "害怕失去TA"];
const STAGES = ["暧昧期", "热恋期", "稳定期", "冷战中", "分手边缘"];
