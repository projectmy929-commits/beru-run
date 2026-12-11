export const THEMES=[
 {id:"neon",name:"Neon District",sky:0x07152d,road:0x111a2c,glow:0x00eaff},
 {id:"dusk",name:"Crimson Dusk",sky:0x24102b,road:0x211525,glow:0xff7a9b},
 {id:"jungle",name:"Cyber Jungle",sky:0x08251d,road:0x10251e,glow:0x55ff9a},
 {id:"ice",name:"Frost Circuit",sky:0x102b42,road:0x183447,glow:0x9beaff},
 {id:"desert",name:"Solar Wastes",sky:0x38251b,road:0x39291f,glow:0xffc36b},
 {id:"void",name:"Void Metro",sky:0x100d2b,road:0x19152f,glow:0xb18cff}
];
export const RUNNERS=[
 ["Riom","🧑‍🚀",0x36d6b0],["Nova","🦾",0x5bc0ff],["Vex","🥷",0xb58cff],
 ["Astra","👩‍🚀",0xff8bd1],["Blaze","🔥",0xffa34d],["Phantom","👤",0xc8d4e8]
].map((x,i)=>({id:"r"+i,name:x[0],icon:x[1],color:x[2],cost:i?i*700:0}));
export const PETS=[
 ["Byte","🤖","Collects nearby bonus coins"],["Ember","🐉","Starts with a short shield"],
 ["Volt","🦊","Boosts coin value"],["Frost","🐺","Slows the chase briefly"],
 ["Orbit","🪐","Adds a second revive chance"],["Bloom","🦋","Attracts power-ups"]
].map((x,i)=>({id:"p"+i,name:x[0],icon:x[1],power:x[2],cost:i?1200*i:0}));
export const ACHIEVEMENTS=[
 ["First Run", "Complete a run"],["Coin Rookie","Collect 50 coins"],["Distance Runner","Reach 1000 metres"],
 ["City Surfer","Run through 3 city themes"],["Boss Breaker","Survive a boss encounter"]
];
