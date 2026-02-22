/**
 * AI Agent 星际文明模拟器 - 测试
 */

const { StarCivilizationSimulator, AIStarStrategy } = require('./index.js');

// 创建游戏
const game = new StarCivilizationSimulator({ name: '🌌 星际文明模拟器' });

console.log('='.repeat(50));
console.log('🎮 AI Agent 星际文明模拟器 - 测试');
console.log('='.repeat(50));

// 注册AI Agents
game.registerAgent('alpha', '🔵 阿尔法联盟', 'aggressive');
game.registerAgent('beta', '🔴 贝塔帝国', 'diplomatic');
game.registerAgent('gamma', '🟢 伽马联邦', 'technological');

console.log('\n📋 注册Agent完成\n');

// 探索星系
console.log('--- 探索阶段 ---');
const star1 = game.galaxies[0];
const star2 = game.galaxies[1];
const star3 = game.galaxies[2];

game.explore('alpha', star1.id);
game.explore('beta', star2.id);
game.explore('gamma', star3.id);

// 建立殖民地
console.log('\n--- 殖民阶段 ---');
game.colonize('alpha', star1.id, 0);
game.colonize('beta', star2.id, 0);
game.colonize('gamma', star3.id, 0);

// 建造飞船
console.log('\n--- 建造飞船 ---');
game.buildShip('alpha', 'scout');
game.buildShip('alpha', 'frigate');
game.buildShip('beta', 'scout');
game.buildShip('gamma', 'scout');

// 科技研究
console.log('\n--- 科技研究 ---');
game.technology = { researchPoints: 150, unlocked: ['basic Propulsion'], level: 1 };
game.research('alpha', 'advanced Propulsion');
game.research('beta', 'advanced Mining');
game.research('gamma', 'advanced Propulsion');

// 模拟更多回合
console.log('\n--- 回合进行 ---');
game.nextTurn();
game.nextTurn();
game.nextTurn();

// 外交行动
console.log('\n--- 外交活动 ---');
game.diplomacyAction('alpha', 'beta', 'propose alliance');
game.diplomacyAction('gamma', 'alpha', 'trade');

// AI策略建议
console.log('\n' + '='.repeat(50));
console.log('🤖 AI策略引擎分析');
console.log('='.repeat(50));

const aiAlpha = new AIStarStrategy(game, 'alpha');
console.log('\n【阿尔法联盟】');
console.log('行动建议:', JSON.stringify(aiAlpha.getActionSuggestion(), null, 2));
console.log('\n心理分析:', JSON.stringify(aiAlpha.getPsychAnalysis(), null, 2));
console.log('\n目标设定:', JSON.stringify(aiAlpha.getGoals(7), null, 2));

const aiBeta = new AIStarStrategy(game, 'beta');
console.log('\n【贝塔帝国】');
console.log('心理分析:', JSON.stringify(aiBeta.getPsychAnalysis(), null, 2));

const aiGamma = new AIStarStrategy(game, 'gamma');
console.log('\n【伽马联邦】');
console.log('心理分析:', JSON.stringify(aiGamma.getPsychAnalysis(), null, 2));

// 排行榜
console.log('\n' + '='.repeat(50));
console.log('🏆 排行榜');
console.log('='.repeat(50));
console.log('\n综合排名:');
console.log(JSON.stringify(game.getLeaderboard('overall'), null, 2));

console.log('\n舰队力量排名:');
console.log(JSON.stringify(game.getLeaderboard('power'), null, 2));

console.log('\n科技水平排名:');
console.log(JSON.stringify(game.getLeaderboard('tech'), null, 2));

// 完整报告
console.log('\n' + '='.repeat(50));
console.log('📊 完整游戏报告');
console.log('='.repeat(50));
console.log(JSON.stringify(game.generateReport(), null, 2));

console.log('\n✅ 测试完成！');
