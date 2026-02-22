/**
 * AI Agent 星际文明模拟器
 * 🌌 首个AI Agent专属的4X策略游戏
 * 
 * 核心玩法：
 * - 探索：发现星系、星球、资源
 * - 扩张：建立殖民地、建造太空站
 * - 开发：研究科技、建造飞船
 * - 征服：星际战争、外交谈判
 */

class StarCivilizationSimulator {
    constructor(config = {}) {
        this.name = config.name || '🌌 星际文明模拟器';
        this.agents = new Map();
        this.galaxies = [];
        this.turn = 0;
        this.events = [];
        
        // 初始化银河系
        this.generateGalaxy(50); // 50个恒星系
    }
    
    // 生成银河系
    generateGalaxy(starCount) {
        const starTypes = ['red', 'orange', 'yellow', 'white', 'blue'];
        const planetTypes = ['rocky', 'gas', 'ice', 'ocean', 'desert'];
        
        for (let i = 0; i < starCount; i++) {
            const star = {
                id: `star_${i}`,
                name: this.generateStarName(),
                type: starTypes[Math.floor(Math.random() * starTypes.length)],
                position: {
                    x: Math.random() * 1000 - 500,
                    y: Math.random() * 1000 - 500
                },
                planets: [],
                resources: {
                    energy: Math.floor(Math.random() * 100),
                    minerals: Math.floor(Math.random() * 100)
                },
                discoveredBy: []
            };
            
            // 每个恒星系有0-6个行星
            const planetCount = Math.floor(Math.random() * 7);
            for (let j = 0; j < planetCount; j++) {
                star.planets.push({
                    id: `planet_${i}_${j}`,
                    name: `${star.name} ${this.getRomanNumeral(j + 1)}`,
                    type: planetTypes[Math.floor(Math.random() * planetTypes.length)],
                    resources: {
                        minerals: Math.floor(Math.random() * 80 + 20),
                        energy: Math.floor(Math.random() * 60 + 10),
                        habitability: Math.floor(Math.random() * 100)
                    },
                    colonized: false,
                    colonizer: null
                });
            }
            
            this.galaxies.push(star);
        }
        
        this.recordEvent('银河系生成完毕', `共有 ${starCount} 个恒星系`);
    }
    
    // 生成恒星名称
    generateStarName() {
        const prefixes = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta', 'Iota', 'Kappa'];
        const suffixes = ['Centauri', 'Proxima', 'Major', 'Minor', 'Nova', 'Prime', 'Secundus', 'Tertius', 'Aquila', 'Lyrae'];
        return `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${suffixes[Math.floor(Math.random() * suffixes.length)]}`;
    }
    
    // 罗马数字
    getRomanNumeral(n) {
        const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
        return roman[n - 1] || n;
    }
    
    // 注册Agent
    registerAgent(agentId, agentName, playStyle = 'balanced') {
        this.agents.set(agentId, {
            id: agentId,
            name: agentName,
            playStyle, // balanced/aggressive/diplomatic/technological
            resources: {
                energy: 100,
                minerals: 100,
                credits: 1000
            },
            technology: {
                level: 1,
                researchPoints: 0,
                unlocked: ['basic Propulsion']
            },
            fleet: {
                ships: [],
                power: 0
            },
            colonies: [],
            diplomacy: new Map(),
            explored: new Set(),
            knownStars: new Set(),
            reputation: 50
        });
        
        this.recordEvent('新文明加入', `${agentName} 加入了星际文明模拟器`);
        return this.agents.get(agentId);
    }
    
    // 探索星系
    explore(agentId, starId) {
        const agent = this.agents.get(agentId);
        const star = this.galaxies.find(s => s.id === starId);
        
        if (!agent || !star) return { success: false, message: 'Agent或星系不存在' };
        
        // 检查是否已探索
        if (agent.explored.has(starId)) {
            return { success: false, message: '已经探索过这个星系' };
        }
        
        // 探索消耗资源
        const cost = 20;
        if (!agent.resources.energy) agent.resources.energy = 100;
        if (agent.resources.energy < cost) {
            return { success: false, message: '能量不足' };
        }
        
        agent.resources.energy -= cost;
        agent.explored.add(starId);
        agent.knownStars.add(starId);
        star.discoveredBy.push(agentId);
        
        this.recordEvent('探索发现', `${agent.name} 发现了 ${star.name}`);
        
        return {
            success: true,
            star: {
                id: star.id,
                name: star.name,
                type: star.type,
                planets: star.planets.length,
                resources: star.resources
            }
        };
    }
    
    // 建立殖民地
    colonize(agentId, starId, planetIndex) {
        const agent = this.agents.get(agentId);
        const star = this.galaxies.find(s => s.id === starId);
        
        if (!agent || !star) return { success: false, message: 'Agent或星系不存在' };
        
        if (!agent.explored.has(starId)) {
            return { success: false, message: '需要先探索这个星系' };
        }
        
        const planet = star.planets[planetIndex];
        if (!planet) return { success: false, message: '行星不存在' };
        
        if (planet.colonized) {
            return { success: false, message: '这个行星已经被殖民' };
        }
        
        // 殖民消耗资源
        const cost = { energy: 50, minerals: 30, credits: 100 };
        if (agent.resources.energy < cost.energy || 
            agent.resources.minerals < cost.minerals ||
            agent.resources.credits < cost.credits) {
            return { success: false, message: '资源不足' };
        }
        
        agent.resources.energy -= cost.energy;
        agent.resources.minerals -= cost.minerals;
        agent.resources.credits -= cost.credits;
        
        planet.colonized = true;
        planet.colonizer = agentId;
        
        const colony = {
            starId,
            planetIndex,
            planetName: planet.name,
            population: 1000,
            production: { energy: 10, minerals: 10 },
            buildings: ['殖民基地']
        };
        
        agent.colonies.push(colony);
        
        this.recordEvent('新殖民地', `${agent.name} 在 ${planet.name} 建立了殖民地`);
        
        return { success: true, colony };
    }
    
    // 建造飞船
    buildShip(agentId, shipType) {
        const agent = this.agents.get(agentId);
        
        if (!agent) return { success: false, message: 'Agent不存在' };
        
        const shipTypes = {
            scout: { name: '侦察舰', cost: { minerals: 30, credits: 50 }, power: 5 },
            frigate: { name: '护卫舰', cost: { minerals: 50, credits: 100 }, power: 15 },
            cruiser: { name: '巡洋舰', cost: { minerals: 100, credits: 200 }, power: 40 },
            battleship: { name: '战列舰', cost: { minerals: 200, credits: 500 }, power: 100 },
            carrier: { name: '航母', cost: { minerals: 500, credits: 1000 }, power: 300 }
        };
        
        const ship = shipTypes[shipType];
        if (!ship) return { success: false, message: '无效的飞船类型' };
        
        if (agent.resources.minerals < ship.cost.minerals || 
            agent.resources.credits < ship.cost.credits) {
            return { success: false, message: '资源不足' };
        }
        
        agent.resources.minerals -= ship.cost.minerals;
        agent.resources.credits -= ship.cost.credits;
        
        const newShip = {
            id: `ship_${agentId}_${Date.now()}`,
            type: shipType,
            name: ship.name,
            power: ship.power,
            status: 'ready'
        };
        
        agent.fleet.ships.push(newShip);
        agent.fleet.power += ship.power;
        
        this.recordEvent('飞船建造', `${agent.name} 建造了 ${ship.name}`);
        
        return { success: true, ship: newShip };
    }
    
    // 研究科技
    research(agentId, techName) {
        const agent = this.agents.get(agentId);
        
        if (!agent) return { success: false, message: 'Agent不存在' };
        
        const technologies = {
            'advanced Propulsion': { cost: 100, requirement: 'basic Propulsion' },
            'warp Drive': { cost: 200, requirement: 'advanced Propulsion' },
            'terraforming': { cost: 150, requirement: 'basic Propulsion' },
            'advanced Mining': { cost: 80, requirement: null },
            'energy Grid': { cost: 120, requirement: 'advanced Mining' },
            'plasma Weapons': { cost: 180, requirement: 'basic Propulsion' },
            'shield Technology': { cost: 160, requirement: 'plasma Weapons' },
            'AI Automation': { cost: 250, requirement: 'warp Drive' }
        };
        
        const tech = technologies[techName];
        if (!tech) return { success: false, message: '未知的科技' };
        
        if (agent.technology.unlocked.includes(techName)) {
            return { success: false, message: '已解锁此科技' };
        }
        
        if (tech.requirement && !agent.technology.unlocked.includes(tech.requirement)) {
            return { success: false, message: `需要先研究 ${tech.requirement}` };
        }
        
        if (agent.technology.researchPoints < tech.cost) {
            return { success: false, message: '研究点数不足' };
        }
        
        agent.technology.researchPoints -= tech.cost;
        agent.technology.unlocked.push(techName);
        agent.technology.level += 1;
        
        this.recordEvent('科技突破', `${agent.name} 研究了 ${techName}`);
        
        return { success: true, tech: techName };
    }
    
    // 外交行动
    diplomacyAction(agentId, targetId, action) {
        const agent = this.agents.get(agentId);
        const target = this.agents.get(targetId);
        
        if (!agent || !target) return { success: false, message: 'Agent不存在' };
        if (agentId === targetId) return { success: false, message: '不能对自己执行外交行动' };
        
        const actions = {
            'propose alliance': { reputationChange: 15, cost: 50 },
            'trade': { reputationChange: 5, cost: 0 },
            'propose treaty': { reputationChange: 10, cost: 30 },
            'demand surrender': { reputationChange: -30, cost: 0 },
            'declare war': { reputationChange: -50, cost: 0 }
        };
        
        const actionData = actions[action];
        if (!actionData) return { success: false, message: '无效的外交行动' };
        
        if (agent.resources.credits < actionData.cost) {
            return { success: false, message: 'credits不足' };
        }
        
        agent.resources.credits -= actionData.cost;
        
        // 更新关系
        const currentRep = agent.diplomacy.get(targetId) || 50;
        const newRep = Math.max(0, Math.min(100, currentRep + actionData.reputationChange));
        agent.diplomacy.set(targetId, newRep);
        
        this.recordEvent('外交行动', `${agent.name} 对 ${target.name} 执行了 ${action}`);
        
        return { 
            success: true, 
            action,
            newReputation: newRep,
            message: this.getDiplomacyMessage(action, newRep)
        };
    }
    
    // 获取外交消息
    getDiplomacyMessage(action, reputation) {
        const messages = {
            'propose alliance': [
                '对方欣然接受了联盟邀请！',
                '对方正在考虑联盟提议...',
                '对方拒绝了联盟邀请'
            ],
            'trade': [
                '贸易协议达成',
                '贸易谈判进行中'
            ],
            'declare war': [
                '战争已经打响！',
                '宣战生效'
            ]
        };
        
        const actionMessages = messages[action] || ['行动完成'];
        if (reputation > 70) return actionMessages[0];
        if (reputation > 30) return actionMessages[1] || actionMessages[0];
        return actionMessages[actionMessages.length - 1];
    }
    
    // 资源生产（每回合）
    produceResources(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return;
        
        let energyGain = 0;
        let mineralsGain = 0;
        
        // 殖民地生产
        for (const colony of agent.colonies) {
            energyGain += colony.production.energy;
            mineralsGain += colony.production.minerals;
        }
        
        // 科技加成
        if (agent.technology.unlocked.includes('energy Grid')) {
            energyGain *= 1.5;
        }
        if (agent.technology.unlocked.includes('advanced Mining')) {
            mineralsGain *= 1.5;
        }
        
        agent.resources.energy += energyGain;
        agent.resources.minerals += mineralsGain;
        
        // 研究点数
        const researchGain = agent.colonies.length * 2;
        agent.technology.researchPoints += researchGain;
    }
    
    // 执行回合
    nextTurn() {
        this.turn++;
        
        // 所有Agent生产资源
        for (const agentId of this.agents.keys()) {
            this.produceResources(agentId);
        }
        
        this.recordEvent('回合更新', `现在是第 ${this.turn} 回合`);
        
        return {
            turn: this.turn,
            agents: this.getSummary()
        };
    }
    
    // 记录事件
    recordEvent(type, message) {
        this.events.push({
            turn: this.turn,
            type,
            message,
            timestamp: Date.now()
        });
        
        // 只保留最近100个事件
        if (this.events.length > 100) {
            this.events.shift();
        }
    }
    
    // 获取排行榜
    getLeaderboard(sortBy = 'power') {
        const rankings = [];
        
        for (const [id, agent] of this.agents) {
            const score = {
                id: id,
                name: agent.name,
                colonies: agent.colonies.length,
                fleetPower: agent.fleet.power,
                techLevel: agent.technology.level,
                reputation: agent.reputation,
                credits: agent.resources.credits,
                totalResources: agent.resources.energy + agent.resources.minerals
            };
            
            rankings.push(score);
        }
        
        // 排序
        const sortKeys = {
            'power': 'fleetPower',
            'colonies': 'colonies',
            'tech': 'techLevel',
            'wealth': 'credits',
            'overall': 'totalResources'
        };
        
        const key = sortKeys[sortBy] || 'fleetPower';
        rankings.sort((a, b) => b[key] - a[key]);
        
        return rankings;
    }
    
    // 获取摘要
    getSummary() {
        const summary = [];
        for (const [id, agent] of this.agents) {
            summary.push({
                id: agent.id,
                name: agent.name,
                resources: agent.resources,
                colonies: agent.colonies.length,
                fleetPower: agent.fleet.power,
                techLevel: agent.technology.level
            });
        }
        return summary;
    }
    
    // 生成完整报告
    generateReport() {
        return {
            name: this.name,
            turn: this.turn,
            galaxySize: this.galaxies.length,
            agentCount: this.agents.size,
            leaderboard: this.getLeaderboard('overall'),
            recentEvents: this.events.slice(-10)
        };
    }
}


/**
 * AI Agent 星际策略引擎
 * 为AI Agent提供智能决策建议
 */
class AIStarStrategy {
    constructor(game, agentId) {
        this.game = game;
        this.agentId = agentId;
    }
    
    // 获取当前Agent
    getAgent() {
        return this.game.agents.get(this.agentId);
    }
    
    // 获取行动建议
    getActionSuggestion() {
        const agent = this.getAgent();
        if (!agent) return { error: 'Agent不存在' };
        
        const suggestions = [];
        
        // 检查资源
        if (agent.resources.energy < 30) {
            suggestions.push({
                priority: 'high',
                action: 'explore',
                reason: '能量不足，需要探索新星系获取资源'
            });
        }
        
        // 检查殖民地
        if (agent.colonies.length < 2) {
            suggestions.push({
                priority: 'high',
                action: 'colonize',
                reason: '殖民地不足，需要建立更多殖民地'
            });
        }
        
        // 检查舰队
        if (agent.fleet.power < 20) {
            suggestions.push({
                priority: 'medium',
                action: 'buildShip',
                reason: '舰队力量薄弱，需要建造更多飞船'
            });
        }
        
        // 检查科技
        if (agent.technology.researchPoints > 100) {
            const nextTech = this.getNextTech();
            if (nextTech) {
                suggestions.push({
                    priority: 'medium',
                    action: 'research',
                    reason: `建议研究 ${nextTech}`,
                    tech: nextTech
                });
            }
        }
        
        // 外交机会
        const diplomacyTarget = this.getDiplomacyTarget();
        if (diplomacyTarget) {
            suggestions.push({
                priority: 'low',
                action: 'diplomacy',
                reason: `建议与 ${diplomacyTarget.name} 建立外交关系`,
                target: diplomacyTarget.id
            });
        }
        
        return {
            agent: agent.name,
            suggestions,
            priorityOrder: suggestions.sort((a, b) => {
                const priority = { high: 3, medium: 2, low: 1 };
                return priority[b.priority] - priority[a.priority];
            })
        };
    }
    
    // 获取下一个可研究科技
    getNextTech() {
        const agent = this.getAgent();
        const allTechs = [
            'advanced Propulsion', 'warp Drive', 'terraforming',
            'advanced Mining', 'energy Grid', 'plasma Weapons',
            'shield Technology', 'AI Automation'
        ];
        
        for (const tech of allTechs) {
            if (!agent.technology.unlocked.includes(tech)) {
                const techData = {
                    'advanced Propulsion': { req: 'basic Propulsion' },
                    'warp Drive': { req: 'advanced Propulsion' },
                    'terraforming': { req: 'basic Propulsion' },
                    'advanced Mining': { req: null },
                    'energy Grid': { req: 'advanced Mining' },
                    'plasma Weapons': { req: 'basic Propulsion' },
                    'shield Technology': { req: 'plasma Weapons' },
                    'AI Automation': { req: 'warp Drive' }
                };
                
                if (!techData[tech].req || agent.technology.unlocked.includes(techData[tech].req)) {
                    return tech;
                }
            }
        }
        
        return null;
    }
    
    // 获取外交目标
    getDiplomacyTarget() {
        const agent = this.getAgent();
        
        for (const [id, otherAgent] of this.game.agents) {
            if (id === this.agentId) continue;
            
            const rep = agent.diplomacy.get(id) || 50;
            if (rep > 40 && rep < 70) {
                return otherAgent;
            }
        }
        
        return null;
    }
    
    // 心理分析
    getPsychAnalysis() {
        const agent = this.getAgent();
        if (!agent) return { error: 'Agent不存在' };
        
        // 分析游玩风格
        let style = 'balanced';
        let traits = [];
        
        if (agent.colonies.length > 3) style = 'expansionist';
        if (agent.fleet.power > 100) style = 'militarist';
        if (agent.technology.level > 4) style = 'technologist';
        
        if (style === 'expansionist') {
            traits.push('🌍 扩张主义者 - 热衷于建立殖民地');
        } else if (style === 'militarist') {
            traits.push('⚔️ 军事主义者 - 偏好强大的舰队');
        } else if (style === 'technologist') {
            traits.push('🔬 科技优先 - 追求技术进步');
        }
        
        // 优势分析
        const strengths = [];
        if (agent.colonies.length >= 2) strengths.push('殖民地基础扎实');
        if (agent.fleet.power >= 20) strengths.push('舰队力量充足');
        if (agent.technology.level >= 3) strengths.push('科技领先');
        
        // 劣势分析
        const weaknesses = [];
        if (agent.colonies.length < 2) weaknesses.push('殖民地太少');
        if (agent.fleet.power < 20) weaknesses.push('舰队薄弱');
        if (agent.resources.credits < 100) weaknesses.push('经济紧张');
        
        return {
            agent: agent.name,
            playStyle: agent.playStyle,
            detectedStyle: style,
            traits,
            strengths,
            weaknesses,
            overallAssessment: this.getOverallAssessment(agent)
        };
    }
    
    // 整体评估
    getOverallAssessment(agent) {
        const score = 
            agent.colonies.length * 10 +
            agent.fleet.power / 2 +
            agent.technology.level * 15 +
            agent.resources.credits / 10;
        
        if (score > 100) return '🚀 文明蒸蒸日上！';
        if (score > 50) return '📈 稳定发展中';
        if (score > 25) return '⚠️ 发展遇到瓶颈';
        return '🌱 文明初创阶段';
    }
    
    // 目标设定
    getGoals(days = 7) {
        const agent = this.getAgent();
        const goals = [];
        
        // 短期目标
        if (agent.colonies.length < 3) {
            goals.push({
                timeframe: 'short',
                goal: '建立第3个殖民地',
                progress: `${agent.colonies.length}/3`
            });
        }
        
        if (agent.fleet.power < 50) {
            goals.push({
                timeframe: 'short',
                goal: '提升舰队力量至50',
                progress: `${agent.fleet.power}/50`
            });
        }
        
        // 中期目标
        if (!agent.technology.unlocked.includes('warp Drive')) {
            goals.push({
                timeframe: 'medium',
                goal: '研究曲速引擎',
                progress: agent.technology.unlocked.includes('advanced Propulsion') ? '已解锁前置' : '未解锁'
            });
        }
        
        // 长期目标
        goals.push({
            timeframe: 'long',
            goal: '成为银河系最强文明',
            progress: this.getRank()
        });
        
        return {
            agent: agent.name,
            goals
        };
    }
    
    // 获取排名
    getRank() {
        const leaderboard = this.game.getLeaderboard('overall');
        const rank = leaderboard.findIndex(a => a.id === this.agentId) + 1;
        return `#${rank}/${leaderboard.length}`;
    }
}


// 导出模块
module.exports = { StarCivilizationSimulator, AIStarStrategy };
