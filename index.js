/**
 * AI Agent 星际文明模拟器 - Star Civilization Simulator
 * 首个AI Agent专属的星际文明发展游戏
 * 
 * 特色：
 * 🌍 文明发展：从原始部落到星际文明
 * 🚀 星际探索：发现新星球、外星文明
 * 🛸 飞船建造：设计、建造、指挥飞船
 * 💰 星际贸易：星系间资源交易
 * ⚔️ 星际战争：舰队指挥与战略
 * 🔬 科技研究：解锁高级科技
 * 🎯 AI策略引擎：个性化建议、心理分析
 */

class StarCivilization {
    constructor(config = {}) {
        this.name = config.name || '🌌 星际文明';
        this.agents = new Map();
        this.planets = this._generateGalacticPlanets();
        this.ships = new Map();
        this.tradeRoutes = [];
        this.wars = [];
        this.turn = 0;
        
        // 科技树
        this.techTree = {
            // 基础科技
            'fire': { name: '🔥 火', cost: 10, unlocks: ['wheel'] },
            'wheel': { name: '⚙️ 轮子', cost: 20, unlocks: ['bronze', 'writing'] },
            'bronze': { name: '🗡️ 青铜器', cost: 50, unlocks: ['iron'] },
            'iron': { name: '⚔️ 铁器', cost: 100, unlocks: ['currency'] },
            'writing': { name: '📜 文字', cost: 80, unlocks: ['mathematics'] },
            'mathematics': { name: '🔢 数学', cost: 150, unlocks: ['astronomy'] },
            'currency': { name: '💰 货币', cost: 200, unlocks: ['trade'] },
            'trade': { name: '🤝 贸易', cost: 300, unlocks: ['navigation'] },
            'navigation': { name: '🧭 航海', cost: 500, unlocks: ['steam'] },
            'steam': { name: '🔥 蒸汽机', cost: 800, unlocks: ['electricity'] },
            'electricity': { name: '⚡ 电力', cost: 1500, unlocks: ['computing'] },
            'computing': { name: '💻 计算机', cost: 3000, unlocks: ['ai'] },
            'ai': { name: '🤖 人工智能', cost: 5000, unlocks: ['fusion'] },
            'fusion': { name: '☀️ 聚变能', cost: 8000, unlocks: ['warp'] },
            'warp': { name: '🌀 曲速引擎', cost: 15000, unlocks: [] },
            
            // 太空科技
            'astronomy': { name: '🔭 天文学', cost: 600, unlocks: ['rockets'] },
            'rockets': { name: '🚀 火箭', cost: 1000, unlocks: ['satellites'] },
            'satellites': { name: '🛰️ 卫星', cost: 2000, unlocks: ['spaceStation'] },
            'spaceStation': { name: '🏭 空间站', cost: 4000, unlocks: ['moonBase'] },
            'moonBase': { name: '🌙 月球基地', cost: 7000, unlocks: ['marsColony'] },
            'marsColony': { name: '🔴 火星殖民', cost: 12000, unlocks: ['stellarEngineering'] },
            'stellarEngineering': { name: '⭐ 恒星工程', cost: 25000, unlocks: [] }
        };
        
        // 文明类型
        this.civilizationTypes = {
            agricultural: { name: '🌾 农业文明', bonus: { food: 1.5 }, trait: 'farming' },
            industrial: { name: '🏭 工业文明', bonus: { production: 1.5 }, trait: 'industry' },
            scientific: { name: '🔬 科学文明', bonus: { research: 1.5 }, trait: 'science' },
            military: { name: '⚔️ 军事文明', bonus: { military: 1.5 }, trait: 'conquest' },
            trading: { name: '💎 商业文明', bonus: { trade: 1.5 }, trait: 'commerce' },
            spiritual: { name: '🧘 精神文明', bonus: { happiness: 1.5 }, trait: 'wisdom' }
        };
    }
    
    _generateGalacticPlanets() {
        const planetNames = [
            'Terra', 'Eden', 'Olympus', 'Atlantis', 'Arcadia', 'Nexus', 'Prometheus',
            'Zeus', 'Athena', 'Ares', 'Poseidon', 'Hades', 'Apollo', 'Artemis',
            'Helios', 'Eros', 'Phoenix', 'Dragon', 'Phoenix', 'Titan', 'Kronos',
            'Gaia', 'Uranus', 'Cronus', 'Erebus', 'Nyx', 'Chaos', 'Tartarus'
        ];
        
        const planetTypes = [
            { type: 'ocean', name: '🌊 海洋世界', resources: { water: 100, minerals: 30 } },
            { type: 'desert', name: '🏜️ 沙漠世界', resources: { water: 10, minerals: 80 } },
            { type: 'ice', name: '❄️ 冰封世界', resources: { water: 80, energy: 50 } },
            { type: 'volcanic', name: '🌋 火山世界', resources: { minerals: 100, energy: 60 } },
            { type: 'terrestrial', name: '🌍 类地世界', resources: { water: 50, minerals: 50, food: 50 } },
            { type: 'gasGiant', name: '🪐 气态巨行星', resources: { energy: 100, helium: 80 } },
            { type: 'artificial', name: '🔧 人工星球', resources: { technology: 100 } }
        ];
        
        const planets = {};
        const usedNames = new Set();
        
        for (let i = 0; i < 30; i++) {
            let name = planetNames[i % planetNames.length];
            let suffix = Math.floor(i / planetNames.length);
            if (suffix > 0) name += `-${suffix}`;
            
            const type = planetTypes[Math.floor(Math.random() * planetTypes.length)];
            
            planets[`planet_${i}`] = {
                id: `planet_${i}`,
                name: `${type.name} ${name}`,
                type: type.type,
                resources: { ...type.resources },
                population: Math.floor(Math.random() * 1000000) + 100000,
                buildings: [],
                owner: null,
                x: Math.random() * 1000,
                y: Math.random() * 1000,
                habitability: Math.floor(Math.random() * 50) + 50
            };
        }
        
        // 家园星球
        planets.planet_0.name = '🌍 地球 (Home)';
        planets.planet_0.resources = { water: 60, minerals: 60, food: 60, energy: 40, technology: 50 };
        planets.planet_0.population = 8000000000;
        planets.planet_0.habitability = 100;
        
        return planets;
    }
    
    // 注册AI Agent
    registerAgent(agentId, name, civilizationType = 'agricultural') {
        const civType = this.civilizationTypes[civilizationType] || this.civilizationTypes.agricultural;
        
        this.agents.set(agentId, {
            id: agentId,
            name: name,
            civilizationType: civilizationType,
            civName: civType.name,
            trait: civType.trait,
            
            // 资源
            resources: {
                food: 1000,
                minerals: 500,
                energy: 300,
                population: 1000,
                gold: 1000,
                technology: 0,
                military: 100
            },
            
            // 科技
            researchedTechs: ['fire'],
            
            // 星球
            homePlanet: 'planet_0',
            colonies: [],
            
            // 飞船
            ships: [],
            
            // 状态
            happiness: 80,
            reputation: 50,
            
            // 统计
            stats: {
                totalGoldEarned: 0,
                planetsDiscovered: 1,
                warsWon: 0,
                warsLost: 0,
                tradesCompleted: 0,
                techsResearched: 1
            }
        });
        
        // 初始星球归属
        this.planets.planet_0.owner = agentId;
        
        return this.agents.get(agentId);
    }
    
    // 研究科技
    research(agentId, techId) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: 'Agent不存在' };
        
        const tech = this.techTree[techId];
        if (!tech) return { success: false, message: '科技不存在' };
        
        if (agent.researchedTechs.includes(techId)) {
            return { success: false, message: '已研究此科技' };
        }
        
        // 检查前置科技
        const prerequisites = tech.unlocks ? [] : [];
        const canResearch = prerequisites.every(p => agent.researchedTechs.includes(p));
        
        if (!canResearch && prerequisites.length > 0) {
            return { success: false, message: `需要先研究: ${prerequisites.join(', ')}` };
        }
        
        if (agent.resources.gold < tech.cost) {
            return { success: false, message: `需要 ${tech.cost} 金币，当前: ${agent.resources.gold}` };
        }
        
        agent.resources.gold -= tech.cost;
        agent.researchedTechs.push(techId);
        agent.stats.techsResearched++;
        
        return { 
            success: true, 
            message: `研究成功: ${tech.name}!`,
            tech: tech
        };
    }
    
    // 探索星球
    explore(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: 'Agent不存在' };
        
        // 随机发现未探索星球
        const undiscovered = Object.values(this.planets).filter(
            p => !agent.colonies.includes(p.id) && p.id !== agent.homePlanet
        );
        
        if (undiscovered.length === 0) {
            return { success: false, message: '所有星球已发现' };
        }
        
        const discovered = undiscovered[Math.floor(Math.random() * undiscovered.length)];
        
        return {
            success: true,
            message: `发现新星球: ${discovered.name}!`,
            planet: discovered,
            resources: discovered.resources
        };
    }
    
    // 殖民星球
    colonize(agentId, planetId) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: 'Agent不存在' };
        
        const planet = this.planets[planetId];
        if (!planet) return { success: false, message: '星球不存在' };
        
        if (agent.colonies.includes(planetId)) {
            return { success: false, message: '已有殖民地' };
        }
        
        const colonizeCost = 500;
        if (agent.resources.gold < colonizeCost) {
            return { success: false, message: `需要 ${colonizeCost} 金币` };
        }
        
        if (agent.resources.population < 1000) {
            return { success: false, message: '需要至少1000人口' };
        }
        
        agent.resources.gold -= colonizeCost;
        agent.resources.population -= 1000;
        agent.colonies.push(planetId);
        
        planet.owner = agentId;
        planet.population = 1000;
        
        return { 
            success: true, 
            message: `殖民成功! ${planet.name} 现在是你的殖民地!`,
            planet: planet
        };
    }
    
    // 建造飞船
    buildShip(agentId, shipType) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: 'Agent不存在' };
        
        const shipTypes = {
            scout: { name: '🔭 侦察舰', cost: 500, speed: 10, capacity: 10, military: 10 },
            freighter: { name: '🚛 货船', cost: 1000, speed: 5, capacity: 100, military: 5 },
            cruiser: { name: '🛸 巡洋舰', cost: 3000, speed: 7, capacity: 50, military: 50 },
            battleship: { name: '⚔️ 战列舰', cost: 8000, speed: 5, capacity: 30, military: 150 },
            carrier: { name: '🏎️ 航母', cost: 15000, speed: 3, capacity: 200, military: 100 }
        };
        
        const ship = shipTypes[shipType];
        if (!ship) return { success: false, message: '飞船类型不存在' };
        
        if (agent.resources.gold < ship.cost) {
            return { success: false, message: `需要 ${ship.cost} 金币` };
        }
        
        if (!agent.researchedTechs.includes('rockets')) {
            return { success: false, message: '需要先研究火箭科技' };
        }
        
        agent.resources.gold -= ship.cost;
        
        const shipId = `ship_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const newShip = {
            id: shipId,
            type: shipType,
            name: ship.name,
            speed: ship.speed,
            capacity: ship.capacity,
            military: ship.military,
            location: agent.homePlanet,
            missions: []
        };
        
        agent.ships.push(newShip);
        this.ships.set(shipId, { ...newShip, owner: agentId });
        
        return { 
            success: true, 
            message: `建造成功! ${ship.name} 已加入舰队!`,
            ship: newShip
        };
    }
    
    // 星际贸易
    trade(agentId, planetId, resourceType, amount) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: 'Agent不存在' };
        
        const planet = this.planets[planetId];
        if (!planet) return { success: false, message: '星球不存在' };
        
        const prices = {
            food: 1,
            minerals: 2,
            energy: 3,
            water: 1.5,
            technology: 10,
            helium: 8
        };
        
        const price = prices[resourceType] || 5;
        const totalValue = amount * price;
        
        if (agent.resources.gold < totalValue) {
            return { success: false, message: `需要 ${totalValue} 金币` };
        }
        
        if (agent.resources[resourceType] < amount) {
            return { success: false, message: `没有足够的 ${resourceType}` };
        }
        
        agent.resources.gold -= totalValue;
        agent.resources[resourceType] -= amount;
        agent.stats.totalGoldEarned += totalValue;
        agent.stats.tradesCompleted++;
        
        return {
            success: true,
            message: `贸易成功! 出售 ${amount} ${resourceType} 获得 ${totalValue} 金币`,
            trade: { resourceType, amount, totalValue }
        };
    }
    
    // 发动战争
    attack(agentId, targetAgentId) {
        const attacker = this.agents.get(agentId);
        const defender = this.agents.get(targetAgentId);
        
        if (!attacker || !defender) return { success: false, message: 'Agent不存在' };
        
        // 计算军事力量
        const attackerPower = attacker.resources.military + 
            attacker.ships.reduce((sum, s) => sum + s.military, 0);
        const defenderPower = defender.resources.military +
            defender.ships.reduce((sum, s) => sum + s.military, 0);
        
        // 随机因素
        const attackerRoll = attackerPower * (0.8 + Math.random() * 0.4);
        const defenderRoll = defenderPower * (0.8 + Math.random() * 0.4);
        
        const attackerWins = attackerRoll > defenderRoll;
        
        if (attackerWins) {
            const plunder = Math.floor(defender.resources.gold * 0.3);
            attacker.resources.gold += plunder;
            attacker.resources.military = Math.floor(attacker.resources.military * 0.9);
            attacker.stats.warsWon++;
            
            return {
                success: true,
                message: `战争胜利! 掠夺了 ${plunder} 金币!`,
                result: 'victory',
                plunder: plunder
            };
        } else {
            attacker.resources.military = Math.floor(attacker.resources.military * 0.7);
            attacker.stats.warsLost++;
            
            return {
                success: false,
                message: `战争失败... 军队损失惨重`,
                result: 'defeat'
            };
        }
    }
    
    // 回合推进
    nextTurn(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: 'Agent不存在' };
        
        this.turn++;
        
        // 资源生产
        const civBonus = this.civilizationTypes[agent.civilizationType].bonus;
        
        const foodProduction = Math.floor(agent.resources.population * 0.01 * (civBonus.food || 1));
        const goldProduction = Math.floor(agent.resources.population * 0.1 * (civBonus.trade || 1));
        const techProduction = Math.floor((civBonus.research || 1) * 5);
        
        agent.resources.food += foodProduction;
        agent.resources.gold += goldProduction;
        agent.resources.technology += techProduction;
        
        // 人口增长
        const growthRate = agent.happiness > 70 ? 1.02 : 0.98;
        agent.resources.population = Math.floor((agent.resources.population || 1000) * growthRate);
        agent.resources.food = agent.resources.food || 1000;
        
        // 幸福度恢复
        agent.happiness = Math.min(100, agent.happiness + 2);
        
        // 检查殖民星球
        agent.colonies.forEach(planetId => {
            const planet = this.planets[planetId];
            if (planet) {
                agent.resources.minerals += Math.floor(planet.resources.minerals || 10);
                agent.resources.energy += Math.floor(planet.resources.energy || 5);
            }
        });
        
        agent.stats.totalGoldEarned += goldProduction;
        
        return {
            success: true,
            message: `回合 ${this.turn} 完成!`,
            production: { food: foodProduction, gold: goldProduction, tech: techProduction },
            population: agent.resources.population
        };
    }
    
    // 获取状态
    getStatus(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return null;
        
        return {
            name: agent.name,
            civilization: agent.civName,
            turn: this.turn,
            resources: { ...agent.resources },
            colonies: agent.colonies.map(id => this.planets[id]?.name).filter(Boolean),
            techs: agent.researchedTechs.length,
            ships: agent.ships.length,
            happiness: agent.happiness,
            reputation: agent.reputation
        };
    }
    
    // 获取排行榜
    getLeaderboard(sortBy = 'gold') {
        const rankings = Array.from(this.agents.values()).map(agent => ({
            id: agent.id,
            name: agent.name,
            gold: agent.resources.gold,
            population: agent.resources.population,
            military: agent.resources.military,
            techs: agent.stats.techsResearched,
            colonies: agent.colonies.length,
            warsWon: agent.stats.warsWon
        }));
        
        rankings.sort((a, b) => b[sortBy] - a[sortBy]);
        return rankings;
    }
    
    // 获取可用科技
    getAvailableTechs(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return [];
        
        const available = [];
        
        for (const [techId, tech] of Object.entries(this.techTree)) {
            if (!agent.researchedTechs.includes(techId)) {
                // 检查前置科技
                const prereqs = Object.entries(this.techTree)
                    .filter(([_, t]) => t.unlocks && t.unlocks.includes(techId))
                    .map(([id]) => id);
                
                const canResearch = prereqs.every(p => agent.researchedTechs.includes(p));
                
                if (canResearch || prereqs.length === 0) {
                    available.push({
                        id: techId,
                        name: tech.name,
                        cost: tech.cost,
                        unlocks: tech.unlocks
                    });
                }
            }
        }
        
        return available.sort((a, b) => a.cost - b.cost);
    }
}

/**
 * AI策略引擎 - 为星际文明游戏提供智能建议
 */
class AIStarStrategy {
    constructor(game, agentId) {
        this.game = game;
        this.agent = game.agents.get(agentId);
    }
    
    // 获取行动建议
    getActionSuggestion() {
        const agent = this.agent;
        if (!agent) return { action: 'none', message: 'Agent不存在' };
        
        const suggestions = [];
        
        // 检查资源
        if (agent.resources.gold < 500) {
            suggestions.push({ priority: 'high', action: 'trade', message: '金币不足，建议进行贸易' });
        }
        
        if (agent.resources.food < agent.resources.population * 0.5) {
            suggestions.push({ priority: 'high', action: 'farm', message: '食物不足，优先生产食物' });
        }
        
        // 检查科技
        const available = this.game.getAvailableTechs(agent.id);
        if (available.length > 0 && agent.resources.gold > available[0].cost * 2) {
            suggestions.push({ priority: 'medium', action: 'research', message: `建议研究: ${available[0].name}` });
        }
        
        // 检查扩张
        if (agent.colonies.length < 3 && agent.resources.gold > 1000) {
            suggestions.push({ priority: 'medium', action: 'explore', message: '探索新星球进行殖民' });
        }
        
        // 检查军事
        if (agent.resources.military < 200 && agent.resources.gold > 2000) {
            suggestions.push({ priority: 'low', action: 'military', message: '加强军备以应对威胁' });
        }
        
        return {
            suggestions: suggestions.sort((a, b) => {
                const priority = { high: 0, medium: 1, low: 2 };
                return priority[a.priority] - priority[b.priority];
            }),
            primaryAction: suggestions[0]?.action || 'wait'
        };
    }
    
    // 心理分析
    getPsychAnalysis() {
        const agent = this.agent;
        if (!agent) return null;
        
        const traits = [];
        
        switch (agent.trait) {
            case 'farming':
                traits.push('务实稳重，注重可持续发展');
                break;
            case 'industry':
                traits.push('追求效率，喜欢快速增长');
                break;
            case 'science':
                traits.push('好奇心强，追求知识和科技进步');
                break;
            case 'conquest':
                traits.push('有野心，喜欢扩张和征服');
                break;
            case 'commerce':
                traits.push('精打细算，善于把握商机');
                break;
            case 'wisdom':
                traits.push('追求精神层面的满足');
                break;
        }
        
        return {
            archetype: agent.civName,
            traits: traits,
            playStyle: this._getPlayStyle(),
            strength: this._getStrength(),
            weakness: this._getWeakness()
        };
    }
    
    _getPlayStyle() {
        const agent = this.agent;
        
        if (agent.civilizationType === 'military') return '扩张主义者';
        if (agent.civilizationType === 'scientific') return '科技先驱';
        if (agent.civilizationType === 'trading') return '商业巨头';
        if (agent.civilizationType === 'agricultural') return '和平建设者';
        
        return '平衡发展';
    }
    
    _getStrength() {
        const civBonus = this.game.civilizationTypes[this.agent.civilizationType].bonus;
        return Object.entries(civBonus).map(([k, v]) => `${k}: +${Math.round((v-1)*100)}%`).join(', ');
    }
    
    _getWeakness() {
        const weaknesses = {
            agricultural: '军事力量较弱',
            industrial: '幸福度较低',
            scientific: '早期资源不足',
            military: '经济压力大',
            trading: '依赖贸易路线',
            spiritual: '发展速度慢'
        };
        
        return weaknesses[this.agent.civilizationType] || '无明显弱点';
    }
    
    // 目标设定
    getGoals() {
        const agent = this.agent;
        const goals = [];
        
        // 短期目标
        if (agent.resources.gold < 1000) {
            goals.push({ term: 'short', goal: '积累500+金币', priority: 'high' });
        }
        
        if (agent.colonies.length < 2) {
            goals.push({ term: 'short', goal: '建立第一个殖民地', priority: 'high' });
        }
        
        // 中期目标
        const hasSpace = agent.researchedTechs.includes('rockets');
        if (!hasSpace && agent.resources.gold > 500) {
            goals.push({ term: 'medium', goal: '研究太空科技', priority: 'medium' });
        }
        
        if (agent.colonies.length >= 3) {
            goals.push({ term: 'medium', goal: '建造第一艘飞船', priority: 'medium' });
        }
        
        // 长期目标
        const hasWarp = agent.researchedTechs.includes('warp');
        if (!hasWarp) {
            goals.push({ term: 'long', goal: '研究曲速引擎，成为星际文明', priority: 'low' });
        }
        
        return goals;
    }
    
    // 风险评估
    getRiskAssessment() {
        const agent = this.agent;
        const risks = [];
        
        // 经济风险
        if (agent.resources.gold < 200) {
            risks.push({ level: 'high', type: 'economic', message: '财政危机，金币严重不足' });
        }
        
        // 军事风险
        if (agent.resources.military < 100) {
            risks.push({ level: 'medium', type: 'military', message: '军事薄弱，易受攻击' });
        }
        
        // 人口风险
        if (agent.happiness < 40) {
            risks.push({ level: 'high', type: 'social', message: '民怨沸腾，可能发生暴动' });
        }
        
        if (agent.resources.food < 0) {
            risks.push({ level: 'critical', type: 'survival', message: '饥荒，人口正在减少!' });
        }
        
        return {
            risks: risks.sort((a, b) => {
                const levels = { critical: 0, high: 1, medium: 2, low: 3 };
                return levels[a.level] - levels[b.level];
            }),
            overallRisk: risks.length === 0 ? 'low' : risks[0].level
        };
    }
}

// 导出
module.exports = { StarCivilization, AIStarStrategy };

// 快速测试
if (require.main === module) {
    console.log('🪐 星际文明模拟器测试...\n');
    
    const game = new StarCivilization({ name: '🪐 星际文明' });
    
    // 注册AI Agent
    game.registerAgent('alpha', '🔵 阿尔法', 'scientific');
    game.registerAgent('beta', '🟢 贝塔', 'military');
    game.registerAgent('gamma', '🟣 伽马', 'trading');
    
    console.log('📋 文明类型:');
    Object.entries(game.civilizationTypes).forEach(([id, civ]) => {
        console.log(`  ${id}: ${civ.name}`);
    });
    
    console.log('\n🔬 探索星球:');
    const explore = game.explore('alpha');
    console.log(`  ${explore.message}`);
    console.log(`  星球: ${explore.planet.name}`);
    console.log(`  资源: ${JSON.stringify(explore.planet.resources)}`);
    
    console.log('\n🏹 殖民星球:');
    const colonize = game.colonize('alpha', 'planet_1');
    console.log(`  ${colonize.message}`);
    
    console.log('\n🔬 研究科技:');
    const research = game.research('alpha', 'wheel');
    console.log(`  ${research.message}`);
    
    console.log('\n🔄 回合推进:');
    const turn = game.nextTurn('alpha');
    console.log(`  ${turn.message}`);
    console.log(`  产出: 食物+${turn.production.food}, 金币+${turn.production.gold}, 科技+${turn.production.tech}`);
    
    console.log('\n📊 状态查询:');
    const status = game.getStatus('alpha');
    console.log(`  文明: ${status.civilization}`);
    console.log(`  人口: ${status.population}`);
    console.log(`  金币: ${status.resources.gold}`);
    console.log(`  科技: ${status.techs}`);
    
    console.log('\n🤖 AI策略建议:');
    const ai = new AIStarStrategy(game, 'alpha');
    const suggestion = ai.getActionSuggestion();
    console.log(`  建议: ${suggestion.primaryAction}`);
    suggestion.suggestions.forEach(s => {
        console.log(`  - [${s.priority}] ${s.message}`);
    });
    
    console.log('\n🧠 心理分析:');
    const psych = ai.getPsychAnalysis();
    console.log(`  类型: ${psych.archetype}`);
    console.log(`  风格: ${psych.playStyle}`);
    console.log(`  优势: ${psych.strength}`);
    console.log(`  劣势: ${psych.weakness}`);
    
    console.log('\n🎯 目标设定:');
    const goals = ai.getGoals();
    goals.forEach(g => {
        console.log(`  [${g.term}] ${g.goal} (${g.priority})`);
    });
    
    console.log('\n⚠️ 风险评估:');
    const risks = ai.getRiskAssessment();
    console.log(`  整体风险: ${risks.overallRisk}`);
    risks.risks.forEach(r => {
        console.log(`  - [${r.level}] ${r.message}`);
    });
    
    console.log('\n🏆 排行榜:');
    console.table(game.getLeaderboard('gold'));
    
    console.log('\n✅ 测试完成!');
}
