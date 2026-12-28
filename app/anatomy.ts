export type SystemId = 'skeletal'|'muscular'|'arterial'|'venous'|'nervous'|'digestive'|'respiratory'|'urinary'|'reproductive'|'lymphatic'|'endocrine'|'integumentary'|'connective'|'sensory'|'cardiac';
export const SYSTEMS: {id:SystemId;name:string;color:string;description:string}[] = [
 {id:'skeletal',name:'骨骼系统',color:'#e2d9ba',description:'骨骼构成身体的支撑框架，保护内脏，并为肌肉提供附着点。骨组织还能储存矿物质并生成血细胞。'},
 {id:'muscular',name:'肌肉系统',color:'#a85b50',description:'骨骼肌通过牵拉附着点产生运动，并与肌腱共同活动关节、稳定姿势和产生热量。'},
 {id:'cardiac',name:'心脏',color:'#b96760',description:'心脏是一个有四个腔室的肌性泵，心脏瓣膜引导血液沿肺循环和体循环向前流动。'},
 {id:'sensory',name:'感觉器官',color:'#b0c8ce',description:'这些结构参与视觉、听觉和平衡等特殊感觉，其特化组织感知刺激，并与神经系统共同传递信息。'},
 {id:'arterial',name:'动脉',color:'#c05245',description:'心脏推动血液循环。动脉把血液从心脏输送到各组织，或在肺循环中输送到肺。'},
 {id:'venous',name:'静脉',color:'#527c9f',description:'静脉把血液送回心脏。浅层和深层静脉网络收集组织中的血液，肺静脉则把含氧血液从肺带回心脏。'},
 {id:'nervous',name:'神经系统',color:'#d8b565',description:'脑、脊髓和周围神经传递并处理信号，支持感觉、运动、协调以及身体功能的自动调节。'},
 {id:'respiratory',name:'呼吸系统',color:'#b98991',description:'气道把空气送入肺部，氧气和二氧化碳在空气与血液之间交换。呼吸依赖呼吸肌产生的压力变化。'},
 {id:'digestive',name:'消化系统',color:'#b8916b',description:'消化道分解食物、吸收营养和水分，并把废物向前输送。附属器官提供胆汁和消化酶。'},
 {id:'urinary',name:'泌尿系统',color:'#b47961',description:'肾脏过滤血液，并调节体液、电解质和酸碱平衡。尿液经输尿管进入膀胱，再经尿道排出。'},
 {id:'lymphatic',name:'淋巴系统',color:'#879f7c',description:'淋巴管把多余的组织液送回血液循环。淋巴结和其他淋巴器官参与免疫监测与免疫反应。'},
 {id:'endocrine',name:'内分泌系统',color:'#c5a09a',description:'内分泌器官把激素释放到血液中，协调代谢、生长、应激反应和生殖等过程。'},
 {id:'reproductive',name:'生殖系统',color:'#bda098',description:'这里呈现的男性生殖结构参与精子的生成、成熟和输送，以及性激素的产生。'},
 {id:'integumentary',name:'体表',color:'#ba9b7d',description:'体表提供人体外部的解剖参照。皮肤系统形成保护屏障，并参与感觉和体温调节。'},
 {id:'connective',name:'结缔组织',color:'#aec3bb',description:'软骨、韧带和其他结缔组织起支撑、连接和分隔结构的作用，也有助于稳定关节和分散机械负荷。'},
];
export interface Part {id:string;name:string;conceptId:string;system:SystemId;chunk:number;positions:number;normals:number;indices:number;vertexCount:number;indexCount:number;bounds:[number[],number[]]}
export interface Concept {id:string;name:string;elements:string[]}
export interface Atlas {version:string;sex?:'male';source?:string;scope?:string;parts:Part[];concepts:Concept[];chunks:{url:string;bytes:number;gzip?:string;gzipBytes?:number}[];triangles:number}
export type View = 'three-quarter'|'front'|'back'|'side';
export interface SceneState {inspectorOpen?:boolean;explode:number;visible:SystemId[];selected:string[];isolate:boolean;view:View;rotate:boolean;reset:number}
export const DEFAULT_VISIBLE:SystemId[] = ['cardiac','sensory','skeletal','muscular','arterial','venous','nervous','respiratory','digestive','urinary','lymphatic','endocrine','reproductive','connective'];
export const EXPLANATIONS:Record<string,string> = {
 'heart':'位于胸腔内的肌性泵。右心把血液送往肺部，左心把血液送入体循环。',
 'liver':'位于膈肌右下方的大型器官。它处理吸收的营养物质、产生胆汁，并合成许多血液中的蛋白质。',
 'brain':'神经系统的中枢器官。脑内相互连接的区域支持感知、运动、记忆、语言和身体功能调节。',
 'stomach':'位于食管和小肠之间的肌性腔室。它储存食物，并将其与胃酸和酶混合，再送入十二指肠。',
 'spleen':'位于左上腹的淋巴器官。它过滤血液、清除衰老的血细胞，并参与免疫反应。',
 'pancreas':'兼具消化和内分泌功能的腹腔器官。它向小肠提供消化酶，并释放胰岛素、胰高血糖素等激素。',
 'urinary bladder':'位于盆腔内的肌性储尿器官，储存经输尿管从肾脏输送来的尿液。',
 'trachea':'连接喉与支气管的主要气道。其软骨支撑使气道在呼吸时保持开放。',
 'diaphragm':'分隔胸腔和腹腔的宽阔肌肉。它收缩时扩大胸腔容积，帮助空气进入肺部。',
};
export function explanation(name:string,system:SystemId){return EXPLANATIONS[name.toLowerCase()] ?? SYSTEMS.find(s=>s.id===system)?.description ?? '';}
