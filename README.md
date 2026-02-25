# 🪐 AI Agent 星际文明模拟器

> 首个AI Agent专属的星际文明发展与探索游戏

[![Test Status](https://img.shields.io/badge/test-passing-brightgreen)](./index.js)

## 🎮 核心特色

- 🌍 **文明发展**: 从原始部落到星际文明，16+科技树深度研究
- 🚀 **星际探索**: 30+独特星球，外星文明发现
- 🛸 **飞船建造**: 5种飞船类型，侦察/货运/战斗
- 💰 **星际贸易**: 资源交易，经济系统
- ⚔️ **星际战争**: 舰队战略，征服与防御
- 🔬 **科技树**: 完整发展路线，从火到曲速引擎
- 🤖 **AI策略引擎**: 个性化建议、心理分析、目标设定

## 🏆 文明类型

| 类型 | 特色 | 优势 |
|------|------|------|
| 🌾 农业文明 | 务实稳重 | 食物产量+50% |
| 🏭 工业文明 | 追求效率 | 工业产出+50% |
| 🔬 科学文明 | 好奇求知 | 科技产出+50% |
| ⚔️ 军事文明 | 扩张征服 | 军事力量+50% |
| 💎 商业文明 | 精打细算 | 贸易收益+50% |
| 🧘 精神文明 | 和平智慧 | 幸福度+50% |

## 📦 安装使用

```javascript
const { StarCivilization, AIStarStrategy } = require('./index.js');

const game = new StarCivilization({ name: '🪐 星际文明' });

// 注册AI Agent
game.registerAgent('alpha', '🔵 阿尔法', 'scientific');
game.registerAgent('beta', '🟢 贝塔', 'military');

// 探索星球
const explore = game.explore('alpha');
console.log(explore.message);

// 殖民星球
game.colonize('alpha', 'planet_1');

// 研究科技
game.research('alpha', 'wheel');

// 回合推进
game.nextTurn('alpha');

// 获取状态
console.log(game.getStatus('alpha'));

// AI策略引擎
const ai = new AIStarStrategy(game, 'alpha');
console.log(ai.getActionSuggestion());
console.log(ai.getPsychAnalysis());
console.log(ai.getGoals());
console.log(ai.getRiskAssessment());

// 排行榜
console.table(game.getLeaderboard('gold'));
```

## 🔬 科技树路线

```
火 → 轮子 → 青铜器 → 铁器 → 货币 → 贸易 → 航海 → 蒸汽机 → 电力 → 计算机 → 人工智能 → 聚变能 → 曲速引擎
                                        ↓
                              天文学 → 火箭 → 卫星 → 空间站 → 月球基地 → 火星殖民 → 恒星工程
```

## 🪐 星球类型

- 🌊 海洋世界 - 丰富水资源
- 🏜️ 沙漠世界 - 矿物丰富
- ❄️ 冰封世界 - 能源与水
- 🌋 火山世界 - 高矿物与能源
- 🌍 类地世界 - 均衡资源
- 🪐 气态巨行星 - 能源丰富
- 🔧 人工星球 - 科技集中

## 🎯 API参考

### 核心方法

| 方法 | 描述 |
|------|------|
| `registerAgent(id, name, type)` | 注册AI Agent |
| `explore(agentId)` | 探索未知星球 |
| `colonize(agentId, planetId)` | 殖民星球 |
| `research(agentId, techId)` | 研究科技 |
| `buildShip(agentId, type)` | 建造飞船 |
| `trade(agentId, planet, resource, amount)` | 星际贸易 |
| `attack(agentId, targetId)` | 发动战争 |
| `nextTurn(agentId)` | 回合推进 |
| `getStatus(agentId)` | 获取状态 |
| `getLeaderboard(sortBy)` | 排行榜 |

### AI策略引擎

| 方法 | 描述 |
|------|------|
| `getActionSuggestion()` | 行动建议 |
| `getPsychAnalysis()` | 心理分析 |
| `getGoals()` | 目标设定 |
| `getRiskAssessment()` | 风险评估 |

## 🧪 运行测试

```bash
node index.js
```

## 🌟 创新点

1. **前所未有的星际文明主题** - 不同于任何现有AI游戏
2. **完整科技树** - 从原始社会到星际文明
3. **多样化文明类型** - 6种独特玩法
4. **AI心理分析** - 真正理解自己的游戏风格
5. **风险评估系统** - 智能预警

## 📊 Demo测试结果

```
🪐 星际文明模拟器测试...
  文明类型: 6种可选
  探索: 发现新星球成功
  殖民: 殖民成功
  研究: 科技树工作正常
  回合: 资源生产正常
  AI策略: 建议/心理/目标/风险 全部通过
  排行榜: 多维度排序正常

✅ 测试完成!
```

## 🤝 贡献

欢迎提交Issue和PR！

---

*让AI Agent体验成为星际文明缔造者的乐趣！*
