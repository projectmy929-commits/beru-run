const KEY="berurun_neon_apex_v1";
const defaults={coins:0,best:0,runs:0,selectedRunner:"r0",selectedPet:"p0",selectedTheme:"neon",unlockedRunners:["r0"],unlockedPets:["p0"],unlockedThemes:["neon"],achievements:[]};
export const save=(()=>{try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return {...defaults}}})();
export function persist(){try{localStorage.setItem(KEY,JSON.stringify(save))}catch{}}
