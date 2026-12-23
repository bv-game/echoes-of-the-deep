/* Pure campaign rules, shared by the quest hosts and merchant catalogue. */
(function(g){
const gear={
 ringUndying:{name:'Ring of the Undying',kind:'accessory',rarity:'Legendary',all:true,file:'ring-celestial-moon.glb',description:'Once per quest, survives otherwise fatal damage at 1 HP.'},
 mossAgate:{name:'Moss Agate Ring',kind:'accessory',rarity:'Uncommon',all:true,file:'ring-moss-agate.glb',description:'+1 HP from health potions.'},
 sevenColours:{name:'Ring of Seven Colours',kind:'accessory',rarity:'Epic',all:true,file:'ring-seven-gems.glb',description:'Once per quest, reduce incoming spell damage by 2.'},
 sunward:{name:'Sunward Ring',kind:'accessory',rarity:'Rare',all:true,file:'ring-celestial-sun.glb',description:'+1 damage against undead after a damaging melee hit.'},
 silverDiamond:{name:'Silver Diamond Ring',kind:'accessory',rarity:'Uncommon',all:true,file:'ring-diamond.glb',description:'+1 defence die on first incoming melee attack each enemy phase.'},
 amethystSignet:{name:'Amethyst Signet',kind:'accessory',rarity:'Epic',all:true,file:'ring-stylised.glb',description:'+1 maximum HP (non-Wizard) or +1 offensive spell die (Wizard).'},
 heartMountain:{name:'Heart of the Mountain',kind:'accessory',rarity:'Legendary',all:true,file:'amulet-in-gall.glb',description:'+2 maximum HP; equipping does not heal.'},
 arcaneTalisman:{name:'Arcane Talisman',kind:'accessory',rarity:'Rare',all:true,file:'amulet-pentagram.glb',description:'Once per quest, reduce incoming spell damage by 1.'},
 elowenPromise:{name:'Elowen’s Promise',kind:'accessory',rarity:'Legendary',all:true,file:'elowens-promise.glb',description:'Once per quest, primary action heals wearer 3 HP.'},
 windstriders:{name:'Windstriders',kind:'armour',rarity:'Epic',all:true,defence:0,description:'25% chance of two additional movement squares.'},
 gauntletsFury:{name:'Gauntlets of Fury',kind:'armour',rarity:'Epic',defence:0,file:'gauntlets-knight.glb',description:'+1 damage after a damaging melee hit.'},
 shadowweave:{name:'Shadowweave',kind:'armour',rarity:'Legendary',defence:1,file:'shadowweave.glb',description:'20% chance to evade a damaging attack.'},
 robe:{name:'Malachar’s Mantle',kind:'armour',rarity:'Epic',wizard:true,defence:1,file:'malachars-mantle.glb',description:'+1 use of learned limited spells except Soulcall and Wrath of the Ancients.'},
 forgemasterPlate:{name:'Forgemaster’s Plate',kind:'armour',rarity:'Legendary',heavy:true,defence:2,file:'armour-body-plate.glb',description:'+2 defence dice.'},
 nordicWarHelm:{name:'Nordic War Helm',kind:'helmet',rarity:'Uncommon',heavy:true,defence:1,file:'helmet-nordic.glb',description:'+1 defence die.'},
 azureHelm:{name:'Azure Helm',kind:'helmet',rarity:'Rare',defence:1,file:'helmet-persian-blue.glb',description:'+1 defence die; once per quest, reduce incoming spell damage by 1.'},
 knightsVisor:{name:'Knight’s Visor',kind:'helmet',rarity:'Epic',heavy:true,defence:1,file:'helmet-klapvisor.glb',description:'+1 defence die; once per quest, reduce a damaging melee hit by 1.'},
 guardSallet:{name:'Guard Sallet',kind:'helmet',rarity:'Uncommon',defence:1,file:'helmet-sallet.glb',description:'+1 defence die.'}
};
const spells={'Purging Flame':{range:3,dice:2,uses:2},'Stormweave':{range:3,dice:3,uses:2,splash:1},'Truthseeker':{range:0,uses:1,search:true},'Shadowstep':{range:3,uses:2,step:true},"Fortune’s Whisper":{range:3,uses:1,fortune:true},'Wrath of the Ancients':{range:3,dice:5,uses:1,splash:2}};
const maxBonus=(eq,i)=>eq?.accessory==='heartMountain'?2:eq?.accessory==='amethystSignet'&&i!==3?1:0;
const uses=(def,name,eq)=>def?.uses===Infinity?Infinity:(def?.uses||0)+(eq?.armour==='robe'&&def?.uses&&name!=='Soulcall'&&name!=='Wrath of the Ancients'?1:0);
const spellDice=(base,name,eq,undead=false)=>Math.min(8,base+(eq?.accessory==='amethystSignet'?1:0)+(name==='Purging Flame'&&undead?1:0));
const strike=(eq,undead,boss,chapter,spell)=>({ignore:eq?.weapon==='twoOathbreaker'?1:0,critical:eq?.weapon==='twoSilverbane'?.25:.10,extra:(eq?.armour==='gauntletsFury'&&!spell?1:0)+(eq?.accessory==='sunward'&&undead&&!spell?1:0)});
function mitigation(h,eq,damage,spell,random=Math.random){
 if(damage<=0)return 0;
 if(eq?.armour==='shadowweave'&&random()<.20)return 0;
 if(eq?.shield==='batch26ShieldofAshenreach'&&random()<.15)return 0;
 h.itemUsed??={};
 if(spell&&!h.itemUsed.spellWard&&['sevenColours','arcaneTalisman'].includes(eq?.accessory)){h.itemUsed.spellWard=true;damage=Math.max(0,damage-(eq.accessory==='sevenColours'?2:1));}
 if(damage>0&&spell&&eq?.helmet==='azureHelm'&&!h.itemUsed.azureWard){h.itemUsed.azureWard=true;damage=Math.max(0,damage-1);}
 if(damage>0&&!spell&&eq?.helmet==='knightsVisor'&&!h.itemUsed.visorGuard){h.itemUsed.visorGuard=true;damage=Math.max(0,damage-1);}
 return damage;
}
function fatal(h,eq,damage){h.itemUsed??={};if(damage>=h.hp&&h.hp>0&&eq?.accessory==='ringUndying'&&!h.itemUsed.undying){h.itemUsed.undying=true;return {damage:h.hp-1,saved:true}}return {damage,saved:false}}
g.EchoesBalance={release:"63.31",gear,spells,maxBonus,uses,spellDice,strike,mitigation,fatal};
})(globalThis);

// Board utility and preview containment (shared by all campaign pages).
if(typeof document!=='undefined'&&document.head){
 const style=document.createElement('style');
 style.textContent='#boardExtras:not([hidden]) #names:not([hidden]){display:inline-block!important}#boardExtras #names[hidden]{display:none!important}.inv-preview{position:relative!important;isolation:isolate;overflow:hidden!important;contain:paint;pointer-events:none}.inv-preview canvas{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;margin:0!important;pointer-events:none!important}';
 document.head.appendChild(style);
}
