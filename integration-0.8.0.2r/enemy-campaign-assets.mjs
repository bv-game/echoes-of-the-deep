// Staged only; do not spawn these entries in production until combat tests pass.
import {enemyAssets as batch1,equipmentCandidates,prepareEnemy} from './enemy-assets-batch01.mjs';
const entry=(name,quest,file,height,stats,clips,missing)=>Object.freeze({name,quest,url:new URL('./enemy-models/'+file,import.meta.url).href,height,stats,clips,missing,combatReady:false,licence:'Source licence not supplied'});
export const enemyAssets=Object.freeze({
 malrik:entry('Malrik the Restless',3,'malrik-candidate.glb',2.10,{hp:10,attack:3,defence:3,movement:3},[],['idle','walk','run','attack','hit','death']),
 arcaneSentinel:entry('The Arcane Sentinel',4,'arcane-sentinel-candidate.glb',2.05,{hp:11,attack:4,defence:3,movement:2},['idle','walk','run'],['attack','hit','death']),
 aldric:Object.freeze({...entry('Aldric the Hollow',12,'aldric-the-hollow.glb',2.35,{hp:22,attack:5,defence:4,movement:3},['idle','walk','run','sneak'],['attack','hit','death','soulWave']),facingOffset:Math.PI,licence:'CC Attribution — Calviking073 (Armored King); retain attribution'}),
 ...batch1
});
export {equipmentCandidates,prepareEnemy};
export {preferredStaffModels} from './enemy-equipment-batch02.mjs';
