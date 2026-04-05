import type { Symbol, Category } from '../types'

export const categories: Category[] = [
  { id: 'basic', name: '基础', icon: '🏠', order: 1 },
  { id: 'food', name: '食物', icon: '🍎', order: 2 },
  { id: 'drink', name: '饮料', icon: '🥤', order: 3 },
  { id: 'people', name: '人物', icon: '👨', order: 4 },
  { id: 'action', name: '动作', icon: '🏃', order: 5 },
  { id: 'emotion', name: '情绪', icon: '😊', order: 6 },
  { id: 'place', name: '地点', icon: '📍', order: 7 },
  { id: 'daily', name: '日常', icon: '📅', order: 8 },
  { id: 'nature', name: '自然', icon: '🌳', order: 9 },
  { id: 'color', name: '颜色', icon: '🎨', order: 10 },
  { id: 'number', name: '数字', icon: '🔢', order: 11 },
  { id: 'question', name: '问题', icon: '❓', order: 12 },
  { id: 'animal', name: '动物', icon: '🐾', order: 13 },
  { id: 'body', name: '身体', icon: '🧍', order: 14 },
  { id: 'weather', name: '天气', icon: '☀️', order: 15 },
  { id: 'transport', name: '交通', icon: '🚗', order: 16 },
]

export const symbols: Symbol[] = [
  // ============ BASIC ============
  { id: 'basic-1', label: '我', category: 'basic', image: '👤', tags: ['代词', '自己'] },
  { id: 'basic-2', label: '要', category: 'basic', image: '✋', tags: ['动词', '想要'] },
  { id: 'basic-3', label: '有', category: 'basic', image: '✔️', tags: ['动词', '拥有'] },
  { id: 'basic-4', label: '没有', category: 'basic', image: '✖️', tags: ['动词', '否定'] },
  { id: 'basic-5', label: '喜欢', category: 'basic', image: '❤️', tags: ['动词', '情感'] },
  { id: 'basic-6', label: '不喜欢', category: 'basic', image: '👎', tags: ['动词', '情感', '否定'] },
  { id: 'basic-7', label: '什么', category: 'basic', image: '❓', tags: ['疑问词'] },
  { id: 'basic-8', label: '谁', category: 'basic', image: '🧑', tags: ['疑问词', '人'] },
  { id: 'basic-9', label: '为什么', category: 'basic', image: '🤔', tags: ['疑问词', '原因'] },
  { id: 'basic-10', label: '怎么', category: 'basic', image: '🔄', tags: ['疑问词', '方式'] },
  { id: 'basic-11', label: '哪里', category: 'basic', image: '📍', tags: ['疑问词', '地点'] },
  { id: 'basic-12', label: '什么时候', category: 'basic', image: '⏰', tags: ['疑问词', '时间'] },
  { id: 'basic-13', label: '和', category: 'basic', image: '🤝', tags: ['连词', '一起'] },
  { id: 'basic-14', label: '很', category: 'basic', image: '➡️', tags: ['副词', '程度'] },
  { id: 'basic-15', label: '不', category: 'basic', image: '🚫', tags: ['副词', '否定'] },
  { id: 'basic-16', label: '会', category: 'basic', image: '💪', tags: ['动词', '能力'] },
  { id: 'basic-17', label: '想', category: 'basic', image: '💭', tags: ['动词', '思考'] },
  { id: 'basic-18', label: '看', category: 'basic', image: '👀', tags: ['动词', '感知'] },
  { id: 'basic-19', label: '听', category: 'basic', image: '👂', tags: ['动词', '感知'] },
  { id: 'basic-20', label: '说', category: 'basic', image: '💬', tags: ['动词', '交流'] },

  // ============ FOOD ============
  { id: 'food-1', label: '苹果', category: 'food', image: '🍎', tags: ['水果', '红色'] },
  { id: 'food-2', label: '香蕉', category: 'food', image: '🍌', tags: ['水果', '黄色'] },
  { id: 'food-3', label: '米饭', category: 'food', image: '🍚', tags: ['主食', '白色'] },
  { id: 'food-4', label: '面条', category: 'food', image: '🍜', tags: ['主食', '面食'] },
  { id: 'food-5', label: '面包', category: 'food', image: '🍞', tags: ['面食', '早餐'] },
  { id: 'food-6', label: '蛋糕', category: 'food', image: '🍰', tags: ['甜点', '零食'] },
  { id: 'food-7', label: '饺子', category: 'food', image: '🥟', tags: ['面食', '传统'] },
  { id: 'food-9', label: '汉堡', category: 'food', image: '🍔', tags: ['快餐', '肉'] },
  { id: 'food-10', label: '披萨', category: 'food', image: '🍕', tags: ['快餐', '面食'] },
  { id: 'food-11', label: '薯条', category: 'food', image: '🍟', tags: ['快餐', '零食'] },
  { id: 'food-12', label: '冰淇淋', category: 'food', image: '🍦', tags: ['甜点', '冷'] },
  { id: 'food-13', label: '水果', category: 'food', image: '🍇', tags: ['总类'] },
  { id: 'food-14', label: '蔬菜', category: 'food', image: '🥬', tags: ['总类', '健康'] },
  { id: 'food-15', label: '肉', category: 'food', image: '🥩', tags: ['蛋白质'] },
  { id: 'food-16', label: '鸡蛋', category: 'food', image: '🥚', tags: ['蛋白质', '早餐'] },
  { id: 'food-17', label: '鱼', category: 'food', image: '🐟', tags: ['海鲜', '蛋白质'] },
  { id: 'food-18', label: '虾', category: 'food', image: '🦐', tags: ['海鲜', '蛋白质'] },
  { id: 'food-19', label: '糖', category: 'food', image: '🍬', tags: ['零食', '甜'] },
  { id: 'food-20', label: '巧克力', category: 'food', image: '🍫', tags: ['零食', '甜'] },
  { id: 'food-21', label: '饼干', category: 'food', image: '🍪', tags: ['零食', '甜'] },
  { id: 'food-22', label: '葡萄', category: 'food', image: '🍇', tags: ['水果', '紫色'] },
  { id: 'food-23', label: '西瓜', category: 'food', image: '🍉', tags: ['水果', '夏季'] },
  { id: 'food-24', label: '草莓', category: 'food', image: '🍓', tags: ['水果', '红色'] },
  { id: 'food-25', label: '橙子', category: 'food', image: '🍊', tags: ['水果', '橙色'] },
  { id: 'food-26', label: '桃子', category: 'food', image: '🍑', tags: ['水果', '粉色'] },
  { id: 'food-27', label: '菠萝', category: 'food', image: '🍍', tags: ['水果', '热带'] },
  { id: 'food-28', label: '芒果', category: 'food', image: '🥭', tags: ['水果', '热带'] },
  { id: 'food-29', label: '米饭团', category: 'food', image: '🍙', tags: ['主食', '日式'] },

  // ============ DRINK ============
  { id: 'drink-1', label: '水', category: 'drink', image: '💧', tags: ['饮品', '必需'] },
  { id: 'drink-2', label: '牛奶', category: 'drink', image: '🥛', tags: ['饮品', '健康'] },
  { id: 'drink-3', label: '果汁', category: 'drink', image: '🧃', tags: ['饮品', '甜'] },
  { id: 'drink-4', label: '可乐', category: 'drink', image: '🥤', tags: ['汽水', '甜'] },
  { id: 'drink-5', label: '茶', category: 'drink', image: '🍵', tags: ['饮品', '传统'] },
  { id: 'drink-6', label: '咖啡', category: 'drink', image: '☕', tags: ['饮品', '成人'] },
  { id: 'drink-7', label: '汤', category: 'drink', image: '🍲', tags: ['热饮', '营养'] },
  { id: 'drink-8', label: '蜂蜜水', category: 'drink', image: '🍯', tags: ['饮品', '健康'] },

  // ============ PEOPLE ============
  { id: 'people-1', label: '爸爸', category: 'people', image: '👨', tags: ['家人', '男性'] },
  { id: 'people-2', label: '妈妈', category: 'people', image: '👩', tags: ['家人', '女性'] },
  { id: 'people-3', label: '爷爷', category: 'people', image: '👴', tags: ['家人', '男性'] },
  { id: 'people-4', label: '奶奶', category: 'people', image: '👵', tags: ['家人', '女性'] },
  { id: 'people-5', label: '外公', category: 'people', image: '👴', tags: ['家人', '男性'] },
  { id: 'people-6', label: '外婆', category: 'people', image: '👵', tags: ['家人', '女性'] },
  { id: 'people-7', label: '哥哥', category: 'people', image: '👦', tags: ['家人', '男性'] },
  { id: 'people-8', label: '姐姐', category: 'people', image: '👧', tags: ['家人', '女性'] },
  { id: 'people-9', label: '弟弟', category: 'people', image: '👶', tags: ['家人', '男性'] },
  { id: 'people-10', label: '妹妹', category: 'people', image: '👧', tags: ['家人', '女性'] },
  { id: 'people-11', label: '老师', category: 'people', image: '👨‍🏫', tags: ['学校', '职业'] },
  { id: 'people-12', label: '同学', category: 'people', image: '👨‍🎓', tags: ['学校'] },
  { id: 'people-13', label: '朋友', category: 'people', image: '👯', tags: ['社交'] },
  { id: 'people-14', label: '医生', category: 'people', image: '👨‍⚕️', tags: ['职业', '健康'] },
  { id: 'people-15', label: '大家', category: 'people', image: '👥', tags: ['群体'] },
  { id: 'people-16', label: '小男孩', category: 'people', image: '👦', tags: ['儿童', '男性'] },
  { id: 'people-17', label: '小女孩', category: 'people', image: '👧', tags: ['儿童', '女性'] },
  { id: 'people-18', label: '校长', category: 'people', image: '👨‍💼', tags: ['学校', '职业'] },
  { id: 'people-19', label: '护士', category: 'people', image: '👩‍⚕️', tags: ['职业', '健康'] },
  { id: 'people-20', label: '警察', category: 'people', image: '👮', tags: ['职业'] },

  // ============ ACTION ============
  { id: 'action-1', label: '吃', category: 'action', image: '🍽️', tags: ['动词', '食物'] },
  { id: 'action-2', label: '喝', category: 'action', image: '🥤', tags: ['动词', '饮品'] },
  { id: 'action-3', label: '玩', category: 'action', image: '🎮', tags: ['动词', '娱乐'] },
  { id: 'action-4', label: '去', category: 'action', image: '🚗', tags: ['动词', '移动'] },
  { id: 'action-5', label: '走', category: 'action', image: '🚶', tags: ['动词', '移动'] },
  { id: 'action-6', label: '跑步', category: 'action', image: '🏃', tags: ['动词', '移动'] },
  { id: 'action-7', label: '站', category: 'action', image: '🧍', tags: ['动词'] },
  { id: 'action-8', label: '睡觉', category: 'action', image: '😴', tags: ['动词', '休息'] },
  { id: 'action-9', label: '起床', category: 'action', image: '🌅', tags: ['动词', '日常'] },
  { id: 'action-10', label: '洗澡', category: 'action', image: '🛁', tags: ['动词', '日常'] },
  { id: 'action-11', label: '穿衣', category: 'action', image: '👕', tags: ['动词', '日常'] },
  { id: 'action-12', label: '上学', category: 'action', image: '🏫', tags: ['动词', '学校'] },
  { id: 'action-13', label: '回家', category: 'action', image: '🏠', tags: ['动词', '日常'] },
  { id: 'action-14', label: '做作业', category: 'action', image: '📝', tags: ['动词', '学校'] },
  { id: 'action-15', label: '看电视', category: 'action', image: '📺', tags: ['动词', '娱乐'] },
  { id: 'action-16', label: '玩手机', category: 'action', image: '📱', tags: ['动词', '娱乐'] },
  { id: 'action-17', label: '读书', category: 'action', image: '📖', tags: ['动词', '学习'] },
  { id: 'action-18', label: '画画', category: 'action', image: '🎨', tags: ['动词', '创造'] },
  { id: 'action-21', label: '唱歌', category: 'action', image: '🎤', tags: ['动词', '娱乐'] },
  { id: 'action-22', label: '跳舞', category: 'action', image: '💃', tags: ['动词', '娱乐'] },
  { id: 'action-23', label: '开门', category: 'action', image: '🚪', tags: ['动词'] },
  { id: 'action-24', label: '关门', category: 'action', image: '🚪', tags: ['动词'] },
  { id: 'action-25', label: '拿', category: 'action', image: '✋', tags: ['动词'] },
  { id: 'action-26', label: '给', category: 'action', image: '🤝', tags: ['动词'] },
  { id: 'action-27', label: '洗手', category: 'action', image: '🧼', tags: ['动词', '卫生'] },
  { id: 'action-28', label: '刷牙', category: 'action', image: '🦷', tags: ['动词', '卫生'] },
  { id: 'action-29', label: '整理', category: 'action', image: '📦', tags: ['动词'] },
  { id: 'action-30', label: '休息', category: 'action', image: '☕', tags: ['动词'] },

  // ============ EMOTION ============
  { id: 'emotion-1', label: '开心', category: 'emotion', image: '😊', tags: ['正面', '高兴'] },
  { id: 'emotion-2', label: '难过', category: 'emotion', image: '😢', tags: ['负面', '伤心'] },
  { id: 'emotion-3', label: '生气', category: 'emotion', image: '😠', tags: ['负面', '愤怒'] },
  { id: 'emotion-4', label: '害怕', category: 'emotion', image: '😨', tags: ['负面', '恐惧'] },
  { id: 'emotion-5', label: '惊讶', category: 'emotion', image: '😲', tags: ['中性', '意外'] },
  { id: 'emotion-6', label: '困', category: 'emotion', image: '😪', tags: ['负面', '疲劳'] },
  { id: 'emotion-7', label: '累', category: 'emotion', image: '😩', tags: ['负面', '疲劳'] },
  { id: 'emotion-8', label: '饿', category: 'emotion', image: '😋', tags: ['生理', '需求'] },
  { id: 'emotion-9', label: '无聊', category: 'emotion', image: '😐', tags: ['中性', '不满'] },
  { id: 'emotion-10', label: '高兴', category: 'emotion', image: '😄', tags: ['正面', '高兴'] },
  { id: 'emotion-11', label: '伤心', category: 'emotion', image: '😭', tags: ['负面', '伤心'] },
  { id: 'emotion-12', label: '紧张', category: 'emotion', image: '😰', tags: ['负面', '焦虑'] },
  { id: 'emotion-13', label: '兴奋', category: 'emotion', image: '🤩', tags: ['正面', '激动'] },
  { id: 'emotion-14', label: '满意', category: 'emotion', image: '😌', tags: ['正面', '满足'] },
  { id: 'emotion-15', label: '害羞', category: 'emotion', image: '😳', tags: ['中性', '尴尬'] },
  { id: 'emotion-16', label: '尴尬', category: 'emotion', image: '😬', tags: ['中性', '尴尬'] },

  // ============ PLACE ============
  { id: 'place-1', label: '家', category: 'place', image: '🏠', tags: ['地点', '休息'] },
  { id: 'place-2', label: '学校', category: 'place', image: '🏫', tags: ['地点', '学习'] },
  { id: 'place-3', label: '公园', category: 'place', image: '🌳', tags: ['地点', '户外'] },
  { id: 'place-4', label: '超市', category: 'place', image: '🛒', tags: ['地点', '购物'] },
  { id: 'place-5', label: '医院', category: 'place', image: '🏥', tags: ['地点', '健康'] },
  { id: 'place-6', label: '餐厅', category: 'place', image: '🍽️', tags: ['地点', '食物'] },
  { id: 'place-7', label: '商场', category: 'place', image: '🏬', tags: ['地点', '购物'] },
  { id: 'place-8', label: '图书馆', category: 'place', image: '📚', tags: ['地点', '学习'] },
  { id: 'place-9', label: '游乐场', category: 'place', image: '🎡', tags: ['地点', '娱乐'] },
  { id: 'place-10', label: '游泳池', category: 'place', image: '🏊', tags: ['地点', '运动'] },
  { id: 'place-11', label: '厕所', category: 'place', image: '🚽', tags: ['地点', '必需'] },
  { id: 'place-12', label: '教室', category: 'place', image: '🏫', tags: ['地点', '学校'] },
  { id: 'place-13', label: '操场', category: 'place', image: '🏃', tags: ['地点', '学校'] },
  { id: 'place-14', label: '动物园', category: 'place', image: '🦁', tags: ['地点'] },
  { id: 'place-15', label: '厨房', category: 'place', image: '🍳', tags: ['地点', '家'] },
  { id: 'place-16', label: '卧室', category: 'place', image: '🛏️', tags: ['地点', '家'] },
  { id: 'place-17', label: '客厅', category: 'place', image: '🛋️', tags: ['地点', '家'] },
  { id: 'place-18', label: '电影院', category: 'place', image: '🎬', tags: ['地点', '娱乐'] },
  { id: 'place-19', label: '咖啡厅', category: 'place', image: '☕', tags: ['地点'] },
  { id: 'place-20', label: '银行', category: 'place', image: '🏦', tags: ['地点'] },

  // ============ DAILY ============
  { id: 'daily-1', label: '起床', category: 'daily', image: '🌅', tags: ['早晨', '日常'] },
  { id: 'daily-2', label: '刷牙', category: 'daily', image: '🦷', tags: ['卫生', '早晨'] },
  { id: 'daily-3', label: '洗脸', category: 'daily', image: '🧴', tags: ['卫生', '早晨'] },
  { id: 'daily-4', label: '吃早饭', category: 'daily', image: '🍳', tags: ['食物', '早晨'] },
  { id: 'daily-5', label: '上学', category: 'daily', image: '🏫', tags: ['学校', '上午'] },
  { id: 'daily-6', label: '吃午饭', category: 'daily', image: '🍱', tags: ['食物', '中午'] },
  { id: 'daily-7', label: '放学', category: 'daily', image: '🎒', tags: ['学校', '下午'] },
  { id: 'daily-8', label: '回家', category: 'daily', image: '🏠', tags: ['地点'] },
  { id: 'daily-9', label: '做作业', category: 'daily', image: '📝', tags: ['学习', '下午'] },
  { id: 'daily-10', label: '吃晚饭', category: 'daily', image: '🍽️', tags: ['食物', '晚上'] },
  { id: 'daily-11', label: '看电视', category: 'daily', image: '📺', tags: ['娱乐', '晚上'] },
  { id: 'daily-12', label: '洗澡', category: 'daily', image: '🛁', tags: ['卫生', '晚上'] },
  { id: 'daily-13', label: '睡觉', category: 'daily', image: '😴', tags: ['休息', '晚上'] },
  { id: 'daily-14', label: '整理书包', category: 'daily', image: '🎒', tags: ['学习'] },
  { id: 'daily-15', label: '洗手', category: 'daily', image: '🧼', tags: ['卫生'] },
  { id: 'daily-16', label: '穿衣服', category: 'daily', image: '👕', tags: ['日常'] },
  { id: 'daily-17', label: '出去玩', category: 'daily', image: '🌳', tags: ['娱乐'] },
  { id: 'daily-18', label: '散步', category: 'daily', image: '🚶', tags: ['运动'] },
  { id: 'daily-19', label: '运动', category: 'daily', image: '🏃', tags: ['健康'] },
  { id: 'daily-20', label: '打招呼', category: 'daily', image: '👋', tags: ['社交'] },

  // ============ NATURE ============
  { id: 'nature-1', label: '太阳', category: 'nature', image: '☀️', tags: ['自然', '户外'] },
  { id: 'nature-2', label: '月亮', category: 'nature', image: '🌙', tags: ['自然', '夜晚'] },
  { id: 'nature-3', label: '星星', category: 'nature', image: '⭐', tags: ['自然', '夜晚'] },
  { id: 'nature-4', label: '云', category: 'nature', image: '☁️', tags: ['自然'] },
  { id: 'nature-5', label: '雨', category: 'nature', image: '🌧️', tags: ['天气'] },
  { id: 'nature-6', label: '雪', category: 'nature', image: '❄️', tags: ['天气', '冬天'] },
  { id: 'nature-7', label: '风', category: 'nature', image: '💨', tags: ['天气'] },
  { id: 'nature-8', label: '花', category: 'nature', image: '🌸', tags: ['植物'] },
  { id: 'nature-9', label: '树', category: 'nature', image: '🌳', tags: ['植物'] },
  { id: 'nature-10', label: '草', category: 'nature', image: '🌿', tags: ['植物'] },
  { id: 'nature-11', label: '山', category: 'nature', image: '⛰️', tags: ['地形'] },
  { id: 'nature-12', label: '海', category: 'nature', image: '🌊', tags: ['地形'] },
  { id: 'nature-13', label: '沙滩', category: 'nature', image: '🏖️', tags: ['地形', '夏天'] },
  { id: 'nature-14', label: '彩虹', category: 'nature', image: '🌈', tags: ['天气'] },

  // ============ COLOR ============
  { id: 'color-1', label: '红色', category: 'color', image: '🔴', tags: ['颜色', '红色系'] },
  { id: 'color-2', label: '蓝色', category: 'color', image: '🔵', tags: ['颜色', '蓝色系'] },
  { id: 'color-3', label: '黄色', category: 'color', image: '🟡', tags: ['颜色', '黄色系'] },
  { id: 'color-4', label: '绿色', category: 'color', image: '🟢', tags: ['颜色', '绿色系'] },
  { id: 'color-5', label: '橙色', category: 'color', image: '🟠', tags: ['颜色', '橙色系'] },
  { id: 'color-6', label: '紫色', category: 'color', image: '🟣', tags: ['颜色', '紫色系'] },
  { id: 'color-7', label: '粉色', category: 'color', image: '💗', tags: ['颜色', '粉色系'] },
  { id: 'color-8', label: '棕色', category: 'color', image: '🟤', tags: ['颜色', '棕色系'] },
  { id: 'color-9', label: '黑色', category: 'color', image: '⚫', tags: ['颜色', '深色'] },
  { id: 'color-10', label: '白色', category: 'color', image: '⚪', tags: ['颜色', '浅色'] },

  // ============ NUMBER ============
  { id: 'num-1', label: '1', category: 'number', image: '1️⃣', tags: ['数字'] },
  { id: 'num-2', label: '2', category: 'number', image: '2️⃣', tags: ['数字'] },
  { id: 'num-3', label: '3', category: 'number', image: '3️⃣', tags: ['数字'] },
  { id: 'num-4', label: '4', category: 'number', image: '4️⃣', tags: ['数字'] },
  { id: 'num-5', label: '5', category: 'number', image: '5️⃣', tags: ['数字'] },
  { id: 'num-6', label: '6', category: 'number', image: '6️⃣', tags: ['数字'] },
  { id: 'num-7', label: '7', category: 'number', image: '7️⃣', tags: ['数字'] },
  { id: 'num-8', label: '8', category: 'number', image: '8️⃣', tags: ['数字'] },
  { id: 'num-9', label: '9', category: 'number', image: '9️⃣', tags: ['数字'] },
  { id: 'num-10', label: '10', category: 'number', image: '🔟', tags: ['数字'] },
  { id: 'num-11', label: '很多', category: 'number', image: '💯', tags: ['量词'] },
  { id: 'num-12', label: '一点点', category: 'number', image: '👌', tags: ['量词'] },

  // ============ QUESTION ============
  { id: 'quest-1', label: '要', category: 'question', image: '✋', tags: ['意愿'] },
  { id: 'quest-2', label: '不要', category: 'question', image: '🚫', tags: ['意愿', '否定'] },
  { id: 'quest-3', label: '可以', category: 'question', image: '✔️', tags: ['许可'] },
  { id: 'quest-4', label: '不可以', category: 'question', image: '✖️', tags: ['许可', '否定'] },
  { id: 'quest-5', label: '为什么', category: 'question', image: '❓', tags: ['疑问'] },
  { id: 'quest-6', label: '怎么办', category: 'question', image: '🤔', tags: ['疑问'] },
  { id: 'quest-7', label: '在哪里', category: 'question', image: '📍', tags: ['疑问', '地点'] },
  { id: 'quest-8', label: '怎么样', category: 'question', image: '⏰', tags: ['疑问', '方式'] },
  { id: 'quest-9', label: '谁', category: 'question', image: '🧑', tags: ['疑问', '人物'] },
  { id: 'quest-10', label: '什么', category: 'question', image: '❓', tags: ['疑问'] },
  { id: 'quest-11', label: '做什么', category: 'question', image: '❓', tags: ['疑问', '动作'] },
  { id: 'quest-12', label: '多少', category: 'question', image: '🔢', tags: ['疑问', '数量'] },
  { id: 'quest-13', label: '好不好', category: 'question', image: '🤔', tags: ['疑问', '询问意见'] },
  { id: 'quest-14', label: '对不对', category: 'question', image: '❓', tags: ['疑问', '确认'] },

  // ============ ANIMAL ============
  { id: 'animal-1', label: '小狗', category: 'animal', image: '🐕', tags: ['动物', '宠物'] },
  { id: 'animal-2', label: '小猫', category: 'animal', image: '🐱', tags: ['动物', '宠物'] },
  { id: 'animal-3', label: '小鸟', category: 'animal', image: '🐦', tags: ['动物'] },
  { id: 'animal-4', label: '小鱼', category: 'animal', image: '🐟', tags: ['动物'] },
  { id: 'animal-5', label: '蝴蝶', category: 'animal', image: '🦋', tags: ['动物', '昆虫'] },
  { id: 'animal-6', label: '蚂蚁', category: 'animal', image: '🐜', tags: ['动物', '昆虫'] },
  { id: 'animal-7', label: '蜜蜂', category: 'animal', image: '🐝', tags: ['动物', '昆虫'] },
  { id: 'animal-8', label: '青蛙', category: 'animal', image: '🐸', tags: ['动物'] },
  { id: 'animal-9', label: '兔子', category: 'animal', image: '🐰', tags: ['动物', '宠物'] },
  { id: 'animal-10', label: '公鸡', category: 'animal', image: '🐓', tags: ['动物'] },
  { id: 'animal-11', label: '小鸭', category: 'animal', image: '🐤', tags: ['动物'] },
  { id: 'animal-12', label: '乌龟', category: 'animal', image: '🐢', tags: ['动物'] },
  { id: 'animal-13', label: '猴子', category: 'animal', image: '🐵', tags: ['动物'] },
  { id: 'animal-14', label: '大象', category: 'animal', image: '🐘', tags: ['动物'] },
  { id: 'animal-15', label: '长颈鹿', category: 'animal', image: '🦒', tags: ['动物'] },
  { id: 'animal-16', label: '斑马', category: 'animal', image: '🦓', tags: ['动物'] },
  { id: 'animal-17', label: '狮子', category: 'animal', image: '🦁', tags: ['动物'] },
  { id: 'animal-18', label: '老虎', category: 'animal', image: '🐯', tags: ['动物'] },
  { id: 'animal-19', label: '熊猫', category: 'animal', image: '🐼', tags: ['动物'] },
  { id: 'animal-20', label: '猪', category: 'animal', image: '🐷', tags: ['动物'] },
  { id: 'animal-21', label: '大猩猩', category: 'animal', image: '🦍', tags: ['动物'] },
  { id: 'animal-22', label: '马', category: 'animal', image: '🐴', tags: ['动物'] },
  { id: 'animal-23', label: '鳄鱼', category: 'animal', image: '🐊', tags: ['动物'] },
  { id: 'animal-24', label: '恐龙', category: 'animal', image: '🦖', tags: ['动物'] },
  { id: 'animal-25', label: '羊', category: 'animal', image: '🐏', tags: ['动物'] },
  { id: 'animal-26', label: '牛', category: 'animal', image: '🐂', tags: ['动物'] },
  { id: 'animal-27', label: '蓝鲸', category: 'animal', image: '🐋', tags: ['动物'] },
  { id: 'animal-28', label: '章鱼', category: 'animal', image: '🐙', tags: ['动物'] },
  { id: 'animal-29', label: '螃蟹', category: 'animal', image: '🦀', tags: ['动物'] },
  { id: 'animal-30', label: '鲨鱼', category: 'animal', image: '🦈', tags: ['动物'] },
  { id: 'animal-31', label: '蛇', category: 'animal', image: '🐍', tags: ['动物'] },
  { id: 'animal-32', label: '老鼠', category: 'animal', image: '🐀', tags: ['动物'] },

  // ============ BODY ============
  { id: 'body-1', label: '头', category: 'body', image: '🗣️', tags: ['身体'] },
  { id: 'body-2', label: '眼睛', category: 'body', image: '👁️', tags: ['身体', '面部'] },
  { id: 'body-3', label: '耳朵', category: 'body', image: '👂', tags: ['身体', '面部'] },
  { id: 'body-4', label: '鼻子', category: 'body', image: '👃', tags: ['身体', '面部'] },
  { id: 'body-5', label: '嘴巴', category: 'body', image: '👄', tags: ['身体', '面部'] },
  { id: 'body-6', label: '牙齿', category: 'body', image: '🦷', tags: ['身体', '面部'] },
  { id: 'body-7', label: '舌头', category: 'body', image: '👅', tags: ['身体', '面部'] },
  { id: 'body-8', label: '手', category: 'body', image: '✋', tags: ['身体'] },
  { id: 'body-9', label: '脚', category: 'body', image: '🦶', tags: ['身体'] },
  { id: 'body-10', label: '肚子', category: 'body', image: '🤰', tags: ['身体'] },
  { id: 'body-11', label: '腿', category: 'body', image: '🦵', tags: ['身体'] },
  { id: 'body-12', label: '胳膊', category: 'body', image: '💪', tags: ['身体'] },

  // ============ WEATHER ============
  { id: 'weather-1', label: '晴天', category: 'weather', image: '☀️', tags: ['天气'] },
  { id: 'weather-2', label: '雨天', category: 'weather', image: '🌧️', tags: ['天气'] },
  { id: 'weather-3', label: '雪天', category: 'weather', image: '❄️', tags: ['天气', '冬天'] },
  { id: 'weather-4', label: '阴天', category: 'weather', image: '☁️', tags: ['天气'] },
  { id: 'weather-5', label: '刮风', category: 'weather', image: '💨', tags: ['天气'] },
  { id: 'weather-6', label: '打雷', category: 'weather', image: '⛈️', tags: ['天气'] },
  { id: 'weather-7', label: '彩虹', category: 'weather', image: '🌈', tags: ['天气'] },
  { id: 'weather-8', label: '炎热', category: 'weather', image: '🔥', tags: ['天气', '温度'] },
  { id: 'weather-9', label: '寒冷', category: 'weather', image: '🥶', tags: ['天气', '温度'] },
  { id: 'weather-10', label: '凉爽', category: 'weather', image: '🍃', tags: ['天气', '温度'] },

  // ============ TRANSPORT ============
  { id: 'transport-1', label: '汽车', category: 'transport', image: '🚗', tags: ['交通工具', '陆地'] },
  { id: 'transport-2', label: '公交车', category: 'transport', image: '🚌', tags: ['交通工具', '陆地'] },
  { id: 'transport-3', label: '自行车', category: 'transport', image: '🚲', tags: ['交通工具', '陆地'] },
  { id: 'transport-4', label: '出租车', category: 'transport', image: '🚕', tags: ['交通工具', '陆地'] },
  { id: 'transport-5', label: '火车', category: 'transport', image: '🚂', tags: ['交通工具', '陆地'] },
  { id: 'transport-6', label: '地铁', category: 'transport', image: '🚇', tags: ['交通工具', '地下'] },
  { id: 'transport-7', label: '飞机', category: 'transport', image: '✈️', tags: ['交通工具', '空中'] },
  { id: 'transport-8', label: '船', category: 'transport', image: '🚢', tags: ['交通工具', '水上'] },
  { id: 'transport-9', label: '救护车', category: 'transport', image: '🚑', tags: ['交通工具', '紧急'] },
  { id: 'transport-10', label: '消防车', category: 'transport', image: '🚒', tags: ['交通工具', '紧急'] },
  { id: 'transport-11', label: '警车', category: 'transport', image: '🚓', tags: ['交通工具', '紧急'] },
  { id: 'transport-12', label: '摩托车', category: 'transport', image: '🏍️', tags: ['交通工具', '陆地'] },
  { id: 'transport-13', label: '卡车', category: 'transport', image: '🚚', tags: ['交通工具', '陆地'] },
  { id: 'transport-14', label: '直升机', category: 'transport', image: '🚁', tags: ['交通工具', '空中'] },
  { id: 'transport-15', label: '火箭', category: 'transport', image: '🚀', tags: ['交通工具', '太空'] },
  { id: 'transport-16', label: '小船', category: 'transport', image: '⛵', tags: ['交通工具', '水上'] },
]

// ============ CONTEXT PREDICTION RULES ============
// When user types certain keywords, suggest these categories
export const contextRules: Record<string, string[]> = {
  // Verb-based suggestions
  '吃': ['food', 'drink', 'action'], // After "吃", suggest food
  '喝': ['drink', 'food', 'action'], // After "喝", suggest drinks
  '玩': ['action', 'animal', 'daily'], // After "玩", suggest toys/activities
  '去': ['place', 'daily'], // After "去", suggest places
  '看': ['daily', 'action', 'nature'], // After "看", suggest activities
  '听': ['daily', 'action'], // After "听", suggest activities
  '说': ['action', 'daily'], // After "说", suggest activities
  
  // Subject-based suggestions
  '我': ['action', 'emotion', 'basic'], // "I want / I feel"
  '我要': ['action', 'food', 'drink'], // "I want to..."
  '我想': ['action', 'food', 'drink', 'place'], // "I want to..."
  '我要吃': ['food'], // After "我要吃", show food
  '我要喝': ['drink'], // After "我要喝", show drinks
  '我想吃': ['food'], // After "我想吃", show food
  '我想喝': ['drink'], // After "我想喝", show drinks
  
  // Conjunction-based suggestions
  '和': ['people'], // "和...一起" - with someone
  '和爸爸': ['action', 'place'],
  '和妈妈': ['action', 'place'],
  
  // Modifier-based suggestions
  '很': ['emotion'], // "很..." - degree + emotion
  '很开': ['emotion'], // "很开..." → 开心
  '很生': ['emotion'], // "很生..." → 生气
  '很难': ['emotion'], // "很难..." → 难过
  
  // Location-based suggestions
  '在家': ['action', 'daily'],
  '在学校': ['action', 'daily'],
  '在': ['place', 'nature'],
  
  // Question patterns
  '什么': ['food', 'animal', 'nature'],
  '谁': ['people'],
  '哪里': ['place'],
  '为什么': ['basic'],
  '怎么': ['action'],
  
  // Time-based suggestions
  '早上': ['daily', 'action'],
  '中午': ['daily', 'food'],
  '下午': ['daily', 'action'],
  '晚上': ['daily', 'action'],
  
  // Common phrases
  '想': ['action', 'food', 'drink', 'place'],
  '不要': ['basic', 'food', 'action'],
  '没有': ['basic', 'food', 'action'],
  
  // After meal related
  '饿了': ['food', 'drink'],
  '渴了': ['drink'],
  
  // After emotion
  '开心': ['basic', 'action'],
  '难过': ['basic', 'action'],
  
  // Before places
  '去家': ['place'],
  '去学校': ['place'],
}

// Get predicted categories based on current message
export function getPredictedCategories(message: string): string[] {
  const trimmed = message.trim()
  
  // Check from longest to shortest match
  const rules = Object.entries(contextRules)
    .sort((a, b) => b[0].length - a[0].length)
  
  for (const [pattern, categories] of rules) {
    if (trimmed.endsWith(pattern) || trimmed.includes(pattern)) {
      return categories
    }
  }
  
  // Get last word
  const words = trimmed.split(/[\s,，,。]+/)
  const lastWord = words[words.length - 1] || ''
  
  // Direct word matching
  if (lastWord.length >= 2) {
    for (const [pattern, categories] of rules) {
      if (lastWord.startsWith(pattern) || lastWord.includes(pattern)) {
        return categories
      }
    }
  }
  
  return []
}

// Get predicted symbols based on message
export function getPredictedSymbols(message: string, limit: number = 8): Symbol[] {
  const categories = getPredictedCategories(message)
  
  if (categories.length === 0) {
    return []
  }
  
  const predicted: Symbol[] = []
  
  for (const cat of categories) {
    const catSymbols = symbols.filter(s => s.category === cat)
    predicted.push(...catSymbols)
  }
  
  // Remove duplicates and limit
  const seen = new Set<string>()
  return predicted.filter(s => {
    if (seen.has(s.id)) return false
    seen.add(s.id)
    return true
  }).slice(0, limit)
}
