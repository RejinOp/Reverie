const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'panel.html'),'utf8'),index=fs.readFileSync(path.join(root,'reverie-engine.js'),'utf8'),preset=JSON.parse(fs.readFileSync(path.join(root,'Presets/Reverie-2.8.0-beta.json')));
const source=html.match(/<script>([\s\S]*)<\/script>/)[1];
const fake=new Proxy(function(){},{get:(t,k)=>k==='value'?'':k==='querySelectorAll'?()=>[]:k==='then'?undefined:fake,apply:()=>fake});
const tests=[];
function ok(name,fn){fn();tests.push(name);console.log('PASS '+name)}
const sandbox={console,structuredClone,crypto:require('node:crypto').webcrypto,document:fake,localStorage:{getItem:()=>null,setItem(){}},matchMedia:()=>({matches:true}),addEventListener(){},scrollTo(){},innerWidth:375,requestAnimationFrame(){},navigator:{},setTimeout(){},clearTimeout(){},assert,ok};
sandbox.window=sandbox.parent=sandbox;
vm.createContext(sandbox);
vm.runInContext(source.slice(0,source.lastIndexOf('if(host){'))+String.raw`
seed();
ok('all seven depths and four optional foundations',()=>{
 assert.equal(levels.length,7);s.layers={Chat:{0:['Simulation'],42:['Detailed'],1:['Natural']}};s.scope='Chat';
 const before=JSON.stringify(s.layers.Chat);basicStart(0);assert.equal(values(42)[0],'Detailed');assert.equal(values(1)[0],'Natural');assert.equal(src(24),'Foundation');basicStart(0);assert.equal(JSON.stringify(s.layers.Chat),before);
 for(let i=0;i<4;i++){s.layers={Chat:{}};basicStart(i);for(const d of levels){s.layers.Chat[42]=[d];assert.ok(compile('','').text.includes('English'))}}
});
ok('old studio selections migrate to merged settings',()=>{
 const data={54:['Butterfly effect'],70:['Simulation'],34:['Track Rumors'],63:['Frequent'],68:['Stock gestures']};convert12(data);assert.deepEqual(Array.from(data[2]),['Open Timeline']);assert.equal(data[6][0],'Simulation');assert.equal(data[11][0],'Track Rumors');assert.equal(data[38][0],'Open Thoughts');assert.equal(data[7][0],'Stock gestures');assert.ok(data.rvLegacyMerged['54']);assert.equal(usable(54),false);
});
ok('legacy character flags migrate to separate relationship conduct',()=>{
 const data={71:['Green flag','Morally gray','Black flag','Villainous']};migrateFlagTaxonomy(data);
 assert.deepEqual(Array.from(data[71]),['Morally gray','Villainous']);assert.deepEqual(Array.from(data[74]),['Green flag','Black flag']);
 assert.ok(rows[71].o.includes('Principled'));assert.ok(!rows[71].o.includes('Green flag'));assert.ok(rows[74].o.includes('Green flag'));
});
ok('legacy relationship prompt edits and custom choices migrate with their category',()=>{
 s.edits={'Gemini Pro:71:4:Green flag':{original:'old',text:'{choices} keep this custom rule'}};s.customOptions={71:{'Black flag':'Custom relationship rule','My moral choice':'Keep this'}};
 migrateFlagCustomizations();assert.ok(s.edits['Gemini Pro:74:4:Green flag']);assert.ok(!s.edits['Gemini Pro:71:4:Green flag']);assert.equal(s.customOptions[74]['Black flag'],'Custom relationship rule');assert.equal(s.customOptions[71]['My moral choice'],'Keep this');
});
ok('merged categories carry choices, custom options and prompt edits',()=>{
 const d={55:['Distant'],57:['Ensemble'],64:['Explicit']};convert12(d);assert.deepEqual(Array.from(d[17]),['Objective']);assert.deepEqual(Array.from(d[23]),['Ensemble Cast']);assert.deepEqual(Array.from(d[38]),['Open Thoughts']);
 const e={17:['Humorous'],55:['Balanced'],38:['Observable Only'],64:['Explicit']};convert12(e);assert.deepEqual(Array.from(e[17]),['Humorous']);assert.deepEqual(Array.from(e[38]),['Observable Only']);
 for(const i of [55,57,64])assert.ok(!usable(i));
 s.customOptions={57:{'My focus':'Watch the dog.'}};s.edits={'Universal:64:2:Implicit':{text:'mine'}};s.layers={Chat:{57:['My focus']}};migrate12();
 assert.equal(s.customOptions[23]['My focus'],'Watch the dog.');assert.deepEqual(Array.from(s.layers.Chat[23]),['My focus']);assert.equal(s.edits['Universal:38:2:Observable Only'].text,'mine');s.customOptions={};s.edits={};s.layers={Chat:{}};
});
ok('feelings move by degrees at every depth, as in Megumin',()=>{
 for(const level of levels){s.layers={Chat:{42:[level]}};const p=compile('','');assert.ok(/one apology or one kind act does not reset it/.test(p.text));assert.ok(!/forgives in a minute/.test(p.text));assert.ok(!/may stay calm|move slowly|stay calm/.test(p.text))}s.layers={Chat:{}};
});
ok('timeline choices carry no extra rule about source events, for or against',()=>{
 for(const x of ['Canon Timeline','Minor Divergence','Open Timeline'])for(const level of levels){s.layers={Chat:{0:['Character Driven'],2:[x],42:[level]}};const p=compile('','');assert.ok(!/running plot|Keep the next source events|Do not invent source events/.test(p.text))}
 s.layers={Chat:{}};
});
ok('merged blocks replace only the groups they cover, and only while they are on',()=>{
 s.layers={Chat:{}};s.blockPrefs={};for(const k of ['Cast','World','Continuity','Notebook'])s.blockPrefs[k]={mode:'Integrated'};
 const on=(...x)=>{host={merged:k=>x.includes(k)};const t=slots();host=null;return ['Cast','World','Continuity','Notebook'].filter(k=>t.includes('<RV_'+k+'>')).join()};
 assert.equal(on(),'Cast,World,Continuity,Notebook');assert.equal(on('World','Continuity'),'Cast,Notebook');assert.equal(on('Cast'),'World,Continuity,Notebook');assert.equal(on('Cast','World','Continuity'),'Notebook');
 assert.ok(mergeCard().includes('Bonds'));assert.equal(mergeWanted(),true);hostInfo={chat:true};s.blockPrefs.merge=false;assert.equal(mergeWanted(),false);s.blockPrefs={};hostInfo=null;
});
ok('saved copies of the old block defaults follow the new text; edited ones stay',()=>{
 s.blockPrefs={Cast:{mode:'Integrated',instruction:'My own rule',fields:[{name:'Mood',type:'Text'}]}};migrateBlockPrefs();assert.equal(s.blockPrefs.Cast.instruction,'My own rule');assert.equal(s.blockPrefs.Cast.fields.length,1);s.blockPrefs={};
});
ok('chat look is saved per chat or as the default',()=>{hostInfo={chat:true};s.blockPrefs={};setChatTheme('Novel');assert.equal(s.blockPrefs.chatTheme,'Novel');setChatTheme('RPG',true);assert.equal(themeNow(),'RPG');assert.equal(s.blockPrefs.chatTheme,undefined);setChatTheme('nope');assert.equal(themeNow(),'RPG');hostInfo=null;delete s.chatThemeDefault});
ok('priority removes only the losing side of a real disagreement',()=>{
 const base={26:['Quiet'],17:['Objective'],12:['Short'],4:['Natural']};
 const run=(owner,extra={})=>{s.layers={Chat:{...structuredClone(base),...extra}};s.blockPrefs={rvOwnership:owner};return compile('','')};
 let p=run('Auto');assert.deepEqual(Array.from(p.cuts),[]);assert.ok(p.text.includes('Event frequency'));assert.ok(p.decisions.some(x=>x.includes('no priority set')));
 p=run('Reverie');assert.deepEqual(Array.from(p.cuts),['curve','commentary']);assert.ok(p.text.includes('Event frequency — Quiet'));
 p=run('Megumin');assert.deepEqual(Array.from(p.cuts),[]);assert.ok(!p.text.includes('Event frequency —'));assert.ok(!p.text.includes('Narrator —'));assert.ok(p.text.includes('Prose Style — Natural'));assert.ok(p.text.includes('the engine rule wins'));
 assert.deepEqual(Array.from(s.layers.Chat[26]),['Quiet'],'saved choice is untouched');
 p=run('Megumin',{rvOwners:{26:'Reverie'}});assert.deepEqual(Array.from(p.cuts),['curve']);
 p=run('Reverie',{10:['Established Only']});assert.ok(p.cuts.includes('invent'));
 assert.ok(priorityCard().includes('disagreement'));s.layers={Chat:{}};s.blockPrefs={};
});
ok('the card is the hard rule by default; growth is sent; the player can put the story first',()=>{
 s.layers={Chat:{}};s.blockPrefs={};let p=compile('','');assert.ok(p.text.includes('The character sheet is a hard rule'));assert.ok(p.text.includes('time skip'));
 hostInfo={chat:true};setPriority('rvLead','Story');p=compile('','');assert.ok(p.text.includes('What happened in this chat comes first'));assert.ok(p.text.includes('time skip'));
 setPriority('rvOwnership','Megumin',true);assert.equal(ownership(),'Megumin');assert.equal(s.blockPrefs.rvOwnership,undefined);s.blockPrefs={};delete s.ownershipDefault;hostInfo=null;
});
ok('backup envelope contains portable Reverie settings only',()=>{
 s.layers={Global:{1:['Faithful']},Chat:{74:['Red flag']}};s.profiles=[{name:'Test',data:{1:['Faithful']}}];
 const backup=backupObject();assert.equal(backup.format,'reverie-suite-backup');assert.equal(backup.schema,1);assert.ok(backup.settings.layers.Chat);assert.ok(!Object.hasOwn(backup.settings,'bg'));
});
ok('model detection reports its evidence without claiming capability testing',()=>{
 host={modelInfo:()=>({model:'gemini-3.1-pro',provider:'Google'})};const d=modelEvidence();assert.equal(d.family,'Gemini Pro');assert.equal(d.confidence,'High');assert.ok(d.reason.includes('explicitly contains Gemini'));
 host={modelInfo:()=>({model:'unknown-custom-model',provider:'unknown'})};const u=modelEvidence();assert.equal(u.family,'Universal');assert.equal(u.confidence,'Low');host=null;
});
ok('per-character moral, conduct and attachment overrides compile independently',()=>{
 s.layers={Chat:{}};s.blockPrefs={lab:{characterOverrides:[{name:'Roman Petrov',moral:'Villainous',conduct:'Black flag',attachment:'Obsession',note:'Keeps his motives private.'}]}};
 const text=compile('','').text;assert.ok(text.includes('moralAlignment'));assert.ok(text.includes('relationshipConduct'));assert.ok(text.includes('attachmentPattern'));assert.ok(text.includes('Villainous'));assert.ok(text.includes('Black flag'));assert.ok(text.includes('Obsession'));assert.ok(placedStudio(1).includes('Character-specific characterization'));
});
ok('prompt health identifies exact repeated lines only',()=>{
 s.layers={Chat:{71:['Morally gray'],74:['Mixed']}};const h=promptHealth();assert.ok(Array.isArray(h.duplicates));assert.ok(h.tokens>0);assert.ok(h.blocks.length>=0);
});
ok('new dark guidance only selected as explicit themes',()=>{
 s.layers={Chat:{71:['Morally gray'],72:['Obsession','Yandere'],73:['Dead Dove'],74:['Black flag'],42:['Experimental']}};s.scope='Chat';let p=compile('','');assert.ok(p.text.includes('Dead Dove'));assert.ok(p.text.includes('Yandere'));assert.ok(p.text.includes('Black flag'));assert.ok(p.text.includes('Moral Alignment'));assert.ok(p.text.includes('Relationship Conduct'));assert.ok(!p.text.includes('Technique example only'));assert.equal(p.count,4);
 s.layers={Chat:{}};p=compile('','');assert.ok(!p.text.includes('Dark Fiction & Themes —'));assert.ok(p.text.includes('never imply consent'));
});
ok('custom group guidance independently active',()=>{s.layers={Chat:{rvGroupPrompts:{world:'UNIQUE_CUSTOM_GUIDANCE'}}};assert.ok(compile('','').text.includes('UNIQUE_CUSTOM_GUIDANCE'))});
ok('model classifier avoids hosted Llama=Local and all Kimi=reasoning',()=>{host={modelInfo:()=>({model:'meta-llama/llama-3.3-70b',provider:'openrouter'})};assert.equal(modelChoice(),'Big Open Models');host={modelInfo:()=>({model:'kimi-k2-instruct',provider:'openrouter'})};assert.equal(modelChoice(),'Big Open Models');host={modelInfo:()=>({model:'deepseek-r1',provider:'openrouter'})};assert.equal(modelChoice(),'Overthinkers');host=null});
ok('custom category definitions compile, export and import',()=>{
 s.layers={Chat:{}};s.scope='Chat';s.customOptions={};importCustom({1:{'Reserved tactician':'Speak carefully and protect personal motives.'}});s.layers.Chat[1]=['Reserved tactician'];assert.ok(rule(1,['Reserved tactician']).includes('protect personal motives'));assert.ok(compile('','').text.includes('Reserved tactician'));assert.equal(exportCustom(snapshot())[1]['Reserved tactician'],'Speak carefully and protect personal motives.');assert.ok(cardBody(1).includes('+ Custom choice'));assert.ok(cardBody(1).includes('Reserved tactician'))
});
ok('native tools cover all tabs',()=>{assert.equal(new Set(Object.values(nativeAreas).flat().map(a=>a[0])).size,16);assert.ok(sidebarMarkup().indexOf('Profiles')<sidebarMarkup().indexOf('Characters'));assert.ok(!controls09().includes('Choose a story foundation'))});
ok('depth levels increase selected relationship guidance',()=>{s.layers={Chat:{71:['Morally gray'],72:['Obsession']}};const sizes=levels.map(level=>detailedRule12(71,['Morally gray'],{42:[level]}).length);assert.ok(sizes.every((n,i)=>!i||n>sizes[i-1]))});
ok('all main pages and settings produce markup',()=>{for(let i=0;i<13;i++)go(i);for(let i=0;i<rows.length;i++)if(usable(i))assert.ok(cardBody(i).length);assert.ok(!sidebarMarkup().includes('>Studio<'))});
ok('no invalid foundation choices and no hidden row selected',()=>{for(const scene of scenes)for(const [i,vals] of Object.entries(scene[5]))if(Array.isArray(vals))for(const v of vals){assert.ok(rows[i].o.includes(v));assert.ok(usable(+i))}});
ok('no default budget omission',()=>{s.layers={Chat:{42:['Experimental'],71:['Green flag','Red flag','Black flag'],72:['Obsession','Jealousy'],73:['Dead Dove']}};assert.ok(!compile('','').decisions.some(x=>x.endsWith('→ budget')))});
ok('per-setting source wins through scopes; other preferences preserved',()=>{
 s.layers={Global:{rvOwners:{12:'Megumin'}},Chat:{12:['Short'],rvOwners:{12:'Reverie'}}};s.scope='Chat';
 assert.equal(ownerFor(12),'Reverie');
 const plan=resolveSettings({12:['Short']},'<config>\n- length: long\n- pace: steady\n</config>');
 assert.ok(!plan.config.includes('length:'));assert.ok(plan.config.includes('pace: steady'));assert.ok(!plan.rowsOff.has(12));
 s.layers.Chat.rvOwners[12]='Megumin';const native=resolveSettings({12:['Short']},'<config>\n- length: long\n</config>');assert.ok(native.rowsOff.has(12));assert.ok(native.config.includes('length: long'));
 s.layers.Chat={12:['Short'],rvOwners:{12:'Reverie'}};const multi=resolveSettings({12:['Short']},'<config>\n- length: custom\n second line\n</config>');assert.ok(multi.rowsOff.has(12));assert.ok(multi.config.includes('second line'));
});
ok('seven depths remain and psychology modes are individual choices',()=>{
 assert.equal(levels.length,7);assert.ok(rows[47].o.includes('Layered & Complex'));assert.ok(rows[47].o.includes('Dark Psychology'));const sizes=levels.map(level=>detailedRule12(47,['Dark Psychology'],{42:[level]}).length);assert.ok(sizes.every((n,i)=>!i||n>sizes[i-1]));assert.notEqual(optionGuide(47,'Natural'),optionGuide(47,'Dark Psychology'));
});
ok('effective preference audit retains settings selected in chat',()=>{
 s.layers={Chat:{71:['Morally gray'],72:['Obsession'],73:['Dead Dove'],74:['Green flag'],42:['Experimental']}};s.sceneAdaptive=false;const p=compile('','');assert.ok(p.usedInfo.some(x=>x.id===73&&x.scope==='Chat'&&x.values.includes('Dead Dove')));assert.ok(p.usedInfo.some(x=>x.id===74&&x.scope==='Chat'&&x.values.includes('Green flag')));
});
ok('engine tools not collapsible',()=>{
 host={};const markup=nativeTools(0);assert.ok(markup.includes('rv-engine-grid'));assert.ok(!markup.includes('<details'));host=null;
});
ok('captured text escaping preserves names in any script',()=>{assert.equal(esc('Location: الرياض <x>'),'Location: الرياض &lt;x&gt;')});
ok('block frequency instructions do not conflict',()=>{const d=configured().find(x=>x.key==='Cast');d.frequency='Every Reply';assert.ok(blockFormat(d).includes('Refresh relevant fields'));assert.ok(protocol().includes('Follow the update frequency'));});
`,sandbox);
vm.runInContext(String.raw`
s=structuredClone(initial);seed();
ok('backup validates freshly seeded settings and rejects malformed row arrays',()=>{
 const obj=backupObject();assert.ok(validateBackup(obj).profiles.length);obj.settings.layers.Chat={1:'broken'};assert.throws(()=>validateBackup(obj),/Invalid choice list/);
});
ok('backup rejects prototype keys and alias cycles',()=>{
 const obj=backupObject();obj.settings.aliases=JSON.parse('{"__proto__":"bad"}');assert.throws(()=>validateBackup(obj),/Unsafe property/);
 obj.settings.aliases={roman:'Roman Petrov','roman petrov':'Roman'};assert.throws(()=>validateBackup(obj),/Circular identity/);
});
ok('shared-only restore preserves chat, character and active-chat aliases',()=>{
 s.layers={Global:{1:['Faithful']},Character:{4:['Natural']},Chat:{74:['Red flag']},Scene:{},'Next Reply':{}};s.aliases={roman:'Roman Petrov'};
 let raw=validateBackup(backupObject());raw.layers.Global={1:['Strict']};raw.layers.Chat={74:['Black flag']};raw.aliases={different:'Other Person'};
 const next=selectBackup(raw,true,false,false);assert.equal(next.layers.Global[1][0],'Strict');assert.equal(next.layers.Chat[74][0],'Red flag');assert.equal(next.layers.Character[4][0],'Natural');assert.equal(next.aliases.roman,'Roman Petrov');
 const n2=selectBackup(raw,false,true,false);assert.equal(n2.layers.Global[1][0],'Faithful');assert.equal(n2.layers.Chat[74][0],'Black flag');assert.equal(n2.aliases.different,'Other Person');
});
ok('separate per-chat recovery history retains up to five checkpoints',()=>{
 const originalGet=localStorage.getItem,originalSet=localStorage.setItem,db=new Map();localStorage.getItem=k=>db.get(k)||null;localStorage.setItem=(k,v)=>db.set(k,v);
 hostInfo={id:'chat-A'};for(let j=0;j<7;j++)assert.equal(checkpoint('Before '+j),true);
 assert.equal(recoveryHistory().length,5);assert.equal(recoveryHistory()[0].reason,'Before 6');
 hostInfo={id:'chat-B'};assert.equal(recoveryHistory().length,0);assert.equal(checkpoint(),true);hostInfo={id:'chat-A'};assert.equal(recoveryHistory().length,5);
 localStorage.setItem=()=>{throw Error('Quota')};assert.equal(checkpoint(),false);
 localStorage.getItem=originalGet;localStorage.setItem=originalSet;hostInfo=null;
});
ok('profile comparison distinguishes unset, explicitly off, notes and owner',()=>{
 const a={data:{1:[],12:['Short']},notes:{12:'Keep it brief.'},owners:{12:'Megumin'}};
 const b={data:{12:['Short']},notes:{12:'Do not skip.'},owners:{12:'Reverie'}};
 const d=profileDifferences(a,b);assert.ok(d.some(x=>x.id===1&&x.left.length===0&&x.right===null));assert.ok(d.some(x=>x.id===12&&x.lo==='Megumin'&&x.ro==='Reverie'&&x.ln!==x.rn));
});
ok('next-reply conflict scan uses effective scope without mutating edited scope',()=>{
 s.layers={Global:{17:['Objective']},Chat:{38:['Open Thoughts']},'Next Reply':{}};s.scope='Global';
 assert.ok(nextConflicts().some(x=>x.i===17&&x.j===38&&x.first==='Global'&&x.second==='Chat'));assert.equal(s.scope,'Global');
});
ok('equal-scope conflicting independent categories remain and are reported',()=>{
 s.layers={Chat:{17:['Objective'],38:['Open Thoughts']}};s.scope='Chat';const plan=compile('','');
 assert.ok(plan.usedInfo.some(x=>x.id===17));assert.ok(plan.usedInfo.some(x=>x.id===38));assert.ok(plan.decisions.some(x=>x.includes('both retained at equal scope')));
});
ok('more-specific conflict wins without deleting saved lower-scope selections',()=>{
 s.layers={Global:{17:['Objective']},Chat:{38:['Open Thoughts']}};s.scope='Chat';const plan=compile('','');
 assert.ok(!plan.usedInfo.some(x=>x.id===17));assert.ok(plan.usedInfo.some(x=>x.id===38));assert.equal(s.layers.Global[17][0],'Objective');
});
ok('native directory finds all 16 authentic endpoints and filters by query',()=>{
 host={};assert.equal((nativeDirectory().match(/data-engine-tool=/g)||[]).length,16);assert.ok(nativeDirectory('NPC').includes('data-engine-tool="npc"'));assert.equal(nativeDirectory('zzzz-no-result'),'');host=null;
});
ok('depth comparison and continuity review produce separate panels',()=>{
 s.layers={Chat:{42:['Exhaustive'],71:['Morally gray']}};const before=portable();depthComparison();assert.equal(portable(),before);assert.ok(continuityPanel().includes('Continuity review'));
});
`,sandbox);

function between(a,b){return index.slice(index.indexOf(a),index.indexOf(b,index.indexOf(a)))}
const statePrefix=`let c={chat:[],chatMetadata:{reverieV2:{aliases:{},identityDecisions:{}}}},ctx=()=>c,generated=new WeakMap(),stateBridge=null,merged=()=>false;function knownWorldCast(){return {}};`;
const stateSource=between('const legacyGroups=','function result(k)')+between('const signature=','function subjectNames(raw)')+between('function normalizeRecordValue','function saveLocal')+between('function memory(prefs','function cleanRVWords')+between('function auditContinuity','function inspectPresetData');
vm.runInNewContext(statePrefix+stateSource+String.raw`
let d={key:'Cast',tag:'RV_Cast',mode:'Integrated',frequency:'Changes Only'},m1={mes:'<RV_Cast>Roman Petrov | Mood=Calm | Goal=Work</RV_Cast>'},m2={mes:'The next scene.'};
c.chat=[m1,m2];
ok('legacy records read in consolidated group',()=>{assert.equal(read({mes:'<RV_Growth>Roman | Mood=Calm</RV_Growth>'},d),'Roman | Mood=Calm')});
ok('surname and first-name identity candidates',()=>{assert.equal(namePrefix('Petrov','Roman Petrov'),true);assert.equal(namePrefix('Roman','Roman Petrov'),true);assert.equal(namePrefix('Roman Cole','Roman Petrov'),false);assert.equal(identityMatch('Petrov Roman','Roman Petrov').score,99);assert.equal(identityMatch('R. Petrov','Roman Petrov').score,90);assert.equal(identityMatch('Nikolay Petrov','Nikolai Petrov').score,88);assert.equal(identityMatch('Roman Petrov','Roman Petrof').score,86);assert.equal(identityMatch('Roman','Dorian'),null)});
ok('unconfirmed names do not merge',()=>{assert.equal(canonicalName('Roman'),'Roman');c.chatMetadata.reverieV2.aliases.roman='Roman Petrov';assert.equal(canonicalName('Roman'),'Roman Petrov')});
ok('identity alias decisions are explicit and persisted by the host bridge',()=>{assert.ok(index.includes('aliases:structuredClone(aliases||c.chatMetadata.reverieV2?.aliases||{})'));assert.ok(index.includes('identityDecisions:structuredClone(identityDecisions||c.chatMetadata.reverieV2?.identityDecisions||{})'))});
ok('carried record snapshot edits remove deleted fields',()=>{m2.extra={rvLocal:{[signature(m2)]:{Cast:{text:'Roman Petrov | Mood=Angry',snapshot:true}}}};let r=ledger([d]).state.get('Cast').get('Roman Petrov');assert.equal(r.get('Mood'),'Angry');assert.equal(r.has('Goal'),false)});
ok('blank snapshot clears inherited record',()=>{m2.extra.rvLocal[signature(m2)].Cast.text='';assert.equal(ledger([d]).state.get('Cast').size,0)});
ok('revert returns preceding state',()=>{m2.extra.rvLocal[signature(m2)].Cast={skip:true};assert.equal(ledger([d]).state.get('Cast').get('Roman Petrov').get('Goal'),'Work')});
ok('notebook stripping and opt-in memory',()=>{let n={key:'Notebook',tag:'RV_Notebook',mode:'Integrated',frequency:'Changes Only',shareSecrets:false};c.chat.push({mes:'Story. <RV_Notebook>Secret | Fact=ULTRAPRIVATE</RV_Notebook>'});assert.equal(stripNotebook(c.chat.at(-1).mes),'Story. ');assert.ok(!memory([n]).includes('ULTRAPRIVATE'));n.shareSecrets=true;assert.ok(memory([n]).includes('ULTRAPRIVATE'));assert.ok(!stripNotebook('Story<RV_Secrets>private').includes('private'))});
ok('pins are included only when marked for context',()=>{c.chatMetadata.rvPins=[['Cast','PIN_PUBLIC',true],['Cast','PIN_LOCAL',false]];assert.ok(memory([]).includes('PIN_PUBLIC'));assert.ok(!memory([]).includes('PIN_LOCAL'))});

ok('continuity audit traces changes and excludes private notebook',()=>{
 const world={key:'World',tag:'RV_World',mode:'Integrated',frequency:'Changes Only'},cont={key:'Continuity',tag:'RV_Continuity',mode:'Integrated',frequency:'Changes Only'},notebook={key:'Notebook',tag:'RV_Notebook',mode:'Integrated',frequency:'Changes Only'};
 c.chat=[{mes:'<RV_World>Scene | Location=Garden</RV_World><RV_Continuity>Roman | Fact=?Unknown | Confidence=high</RV_Continuity><RV_Notebook>Secret | Fact=PRIVATE123</RV_Notebook>'},{mes:'<RV_World>Scene | Location=Hall</RV_World><RV_Continuity>Question | Status=Closed | Stake=Open</RV_Continuity>'}];
 const result=auditContinuity([world,cont,notebook]);assert.ok(result.records.some(x=>x.value==='Hall'&&x.reply===1));assert.ok(result.changes.some(x=>x.before==='Garden'&&x.value==='Hall'));assert.ok(result.warnings.length>=2);assert.ok(!JSON.stringify(result).includes('PRIVATE123'));
});

`,{assert,ok,console,index});
ok('paired preset slots and English defaults valid',()=>{
 const ids=new Set(preset.prompts.map(x=>x.identifier));for(const order of preset.prompt_order)for(const x of order.order)assert.ok(ids.has(x.identifier));assert.ok(preset.prompts.find(x=>x.identifier==='megumin-this-turn').content.includes('<rv10_write/>'));assert.ok(preset.prompts.find(x=>x.identifier==='megumin-this-turn').content.includes('Write in English only'));assert.equal(preset.prompts.filter(x=>x.identifier.startsWith('reverie07-')).length,1)
});
ok('regexes compile and handle truncated notes and notebooks',()=>{for(const x of preset.extensions.regex_scripts){const pos=x.findRegex.lastIndexOf('/'),r=new RegExp(x.findRegex.slice(1,pos),x.findRegex.slice(pos+1));if(x.scriptName.includes('Thinking · history'))assert.equal('Scene<think>unfinished'.replace(r,x.replaceString),'Scene');if(x.scriptName.includes('Private notebook'))assert.equal('Scene<RV_Notebook>secret'.replace(r,x.replaceString),'Scene')}});
const diag=vm.runInNewContext(between('const frameTurn=','const frameSettings=')+between('function inspectPresetData','function currentPresetData')+';inspectPresetData(preset)',{preset});
ok('installation diagnostics recognize the paired preset and bundled regex',()=>{assert.ok(diag.every(x=>x[2]));assert.ok(diag.some(x=>x[0]==='Preset structure'&&x[1].includes('paired')));});
ok('installation diagnostics handle disabled anchors and invalid duplicate regexes',()=>{
 const broken=structuredClone(preset);for(const x of broken.prompt_order.flatMap(x=>x.order))if(x.identifier==='megumin-this-turn')x.enabled=false;
 const a=broken.extensions.regex_scripts[0];a.findRegex='/[/g';broken.extensions.regex_scripts.push(structuredClone(a));
 const result=vm.runInNewContext(between('const frameTurn=','const frameSettings=')+between('function inspectPresetData','function currentPresetData')+';inspectPresetData(preset)',{preset:broken});assert.ok(result.some(x=>x[0]==='Preset structure'&&!x[2]));assert.ok(result.some(x=>x[0]==='Preset regex'&&!x[2]&&x[1].includes('2 invalid · 1 exact duplicate')));
});
console.log(tests.length+' regression checks passed');

const hookPlan=vm.runInContext("s.layers={Chat:{71:['Morally gray'],72:['Obsession'],73:['Dead Dove']}};compile('','')",sandbox);
const hookSource=between('const frameTurn=','bus.on(E.MESSAGE_RECEIVED')+between('function stripNotebook','function rawTag');
const hookContext={console,assert,ok,hookPlan,window:{}};
vm.runInNewContext(hookSource+`
let nativeRegistry=null,kind='normal',cache='["card","chat"]',connected=true,seq=1,pending=null,auditText='',guide10='',captureId='',context={};
const estimateText=t=>Math.ceil(String(t||'').length/3.8),snapshotText=arr=>arr.map(x=>x.content).join(' ');const ctx=()=>context,key=()=>cache,megOn=()=>true,app={isActiveRV:()=>true,allowOtherPresets:()=>true,compile:(config)=>({...hookPlan,config,once:'{}',timer:'{}'}),slots:()=>'<RV_Cast>[record]</RV_Cast>',protocol:()=> 'Use canonical names.',keepContext(){}},ui=()=>app,liveBlocks=()=>[{key:'Cast',mode:'Integrated'}],memory=()=>'[["Cast","Roman",{"Goal":"Work"}]]',priorRecords=memory,merged=()=>false,reconcile10=t=>t.replace(/<rv10_engine>([\\s\\S]*?)<\\/rv10_engine>/g,'$1'),cleanRVWords=t=>t,keep10=()=>{},update=()=>{};
const fixture=()=>[{role:'system',content:'<rv10_engine>Base engine</rv10_engine> <rv10_cast/>'},{role:'system',content:'<rv10_config><config>length</config></rv10_config>'},{role:'assistant',content:'Previous prose <RV_Notebook>private</RV_Notebook>'},{role:'user',content:'<rv10_turn><turn_notes><Blocks><World_State>native</World_State></Blocks></turn_notes></rv10_turn><rv10_format>format</rv10_format><rv10_write/> Write in English only. Keep narration, dialogue and tracker values in English.'}];
ok('prompt hook sends selected dark guidance and one record envelope',()=>{const m=fixture();apply({messages:m},'normal');const t=m.map(x=>x.content).join(' ');assert.ok(t.includes('Dark Fiction & Themes — Dead Dove'));assert.ok(t.includes('Obsession'));assert.ok(t.includes('<RV_Cast>[record]</RV_Cast>'));assert.ok(t.includes('<World_State>native</World_State>'));assert.ok(!t.includes('<rv10_write/>'));assert.ok(!t.includes('private</RV_Notebook>'));assert.equal((t.match(/<Blocks>/g)||[]).length,1)});
ok('native fields have a single owning record',()=>{let t=nativeRecordOwnership('<World_State>state</World_State><Bonds>bond</Bonds>');assert.ok(t.includes('World State owns'));assert.ok(t.includes('Bonds owns'));assert.ok(t.includes('do not duplicate numeric scores'))});
ok('unframed V11 exact anchors become paired frames',()=>{let m=[{role:'system',content:'[[config]]'},{role:'user',content:'[[this_turn]]\\n\\n[[formatting]]'},{role:'user',content:'ordinary dialogue'}];prepareFrames(m,{messages:m},'normal');assert.ok(frameTurn.test(m[1].content));assert.ok(m[0].content.includes('<rv10_config>'));assert.equal(m[2].content,'ordinary dialogue')});
ok('non-Megumin preset receives one integrated record envelope',()=>{const m=[{role:'system',content:'Author rules'},{role:'user',content:'Hello'}];applyNative({messages:m},'normal');const text=m.map(x=>x.content).join(' ');assert.equal(m[0].content,'Author rules');assert.equal(m[1].content,'Hello');assert.ok(text.includes('<RV_Cast>'));assert.equal((text.match(/<Blocks>/g)||[]).length,1);assert.ok(!text.includes('<rv10_write/>'))});
ok('quiet and impersonate ignore story injection',()=>{for(const type of ['quiet','impersonate']){let m=fixture(),before=JSON.stringify(m);applyNative({messages:m},type);assert.equal(JSON.stringify(m),before)}});
ok('dry-run request unchanged',()=>{const m=fixture(),before=JSON.stringify(m);apply({messages:m,dryRun:true},'normal');assert.equal(JSON.stringify(m),before)});
`,hookContext);
// Use the actual bundled native builders and exact stock V11 header, not a
// hand-written envelope. The sole stub is Dev Mode's editable lookup.
const nativeRegistrySource=fs.readFileSync(path.join(root,'src/features/blocks/registry.js'),'utf8');
const nativeRulesSource=fs.readFileSync(path.join(root,'src/prompts/v11Rules.js'),'utf8');
const nativeSectionsSource=fs.readFileSync(path.join(root,'src/engine/presetSections.js'),'utf8');
const chunk=(src,a,b)=>{const start=src.indexOf(a),end=src.indexOf(b,start);assert.ok(start>=0&&end>start);return src.slice(start,end)};
const nativeBuilders='const editable=(key,value)=>value;\n'+nativeRulesSource.match(/export const BLOCKS_HEAD_SPLIT = .*;/)[0].replace('export ','')+'\n'+
 chunk(nativeRegistrySource,'export function blocksSkeletonSplit(','/** The output line').replace('export function','function')+
 nativeSectionsSource.match(/const filled = .*;/)[0]+'\n'+
 chunk(nativeSectionsSource,'export function thisTurnSection(','// What each section').replace('export function','function');
const integratedSlots=vm.runInContext("s.on=true;s.blockPrefs={Cast:{mode:'Integrated'},World:{mode:'Integrated'},Continuity:{mode:'Integrated'},Notebook:{mode:'Integrated'}};slots()",sandbox);
const actualTurnTemplate=preset.prompts.find(x=>x.identifier==='megumin-this-turn').content;
vm.runInNewContext(hookSource+nativeBuilders+String.raw`
let nativeRegistry=null,kind='normal',cache='["card","chat"]',seq=1,pending=null,auditText='',guide10='',captureId='',context={},lastStatus='',selectedSlots=integratedSlots;
const estimateText=t=>Math.ceil(String(t||'').length/3.8),snapshotText=arr=>arr.map(x=>x.content).join(' ');
const ctx=()=>context,key=()=>cache,megOn=()=>true,app={isActiveRV:()=>true,allowOtherPresets:()=>true,compile:config=>({...hookPlan,config,once:'{}',timer:'{}'}),slots:()=>selectedSlots,protocol:()=> 'Use canonical names.',keepContext(){}},ui=()=>app;
const liveBlocks=()=>[{key:'Cast',mode:'Integrated'},{key:'World',mode:'Integrated'},{key:'Continuity',mode:'Integrated'},{key:'Notebook',mode:'Integrated'}];
const priorRecords=()=>'',merged=()=>false,memory=()=>'',reconcile10=t=>t,cleanRVWords=t=>t,keep10=()=>{},update=t=>{lastStatus=t};
const actualTags=['RV_Cast','RV_World','RV_Continuity','RV_Notebook'];
const nativeParts=['<Scene>\nPresent: Roman\n</Scene>','<World_State>\nLocation: Garden\n</World_State>','<Bonds>\nRoman: neutral\n</Bonds>','<Character_Sheet>\nRoman: healthy\n</Character_Sheet>','<Story_Tracker>\nCurrent goal: travel\n</Story_Tracker>','<Notebook>\nPrivate native record\n</Notebook>'];
const nativeNotes=thisTurnSection({blocks:blocksSkeletonSplit({splitParts:nativeParts})});
const finalFixture=notes=>[{role:'system',content:'<rv10_config><config>length</config></rv10_config>'},{role:'user',content:actualTurnTemplate.replace('[[this_turn]]',()=>notes).replace('[[formatting]]','<formatting>format</formatting>').replace('[[reminder]]','<final_check>The response ends with the <Blocks> section.</final_check>').replace('[[Language]]','').replace('[[MVU]]','')}];
const actualNotesFrom=t=>t.match(/<turn_notes>[\s\S]*?<\/turn_notes>/)?.[0]||'';
ok('stock Megumin V11 header contains a prose Blocks mention and a structural delimiter',()=>{assert.ok(nativeNotes.includes(BLOCKS_HEAD_SPLIT));assert.equal((nativeNotes.match(/<Blocks>/g)||[]).length,2);const env=locateBlockEnvelope(nativeNotes);assert.equal(env.ok,true);assert.equal(env.found,true);assert.equal(env.body.trim(),nativeParts.join('\n'));});
ok('actual panel generates four distinct requested record templates',()=>{assert.deepEqual(Array.from(recordSlotTags(integratedSlots)),actualTags);});
ok('native V11 skeleton plus real panel slots merges safely, retaining all native blocks',()=>{const r=addRecords(nativeNotes,integratedSlots);assert.equal(r.ok,true,r.reason);assert.equal(r.mode,'shared');assert.deepEqual(Array.from(r.tags),actualTags);assert.ok(r.notes.includes(BLOCKS_HEAD_SPLIT));assert.ok(r.notes.includes(nativeParts.join('\n')));assert.ok(verifyRecordEnvelope(r.notes,actualTags));assert.equal((r.notes.match(/^<Blocks>$/gm)||[]).length,1);assert.equal((r.notes.match(/^<\/Blocks>$/gm)||[]).length,1);});
ok('actual paired preset prompt hook sends all four Reverie tags and native blocks together',()=>{const m=finalFixture(nativeNotes);applyNative({messages:m},'normal');const t=m.at(-1).content,n=actualNotesFrom(t);assert.ok(verifyRecordEnvelope(n,actualTags));assert.ok(t.includes(integratedSlots));assert.ok(t.includes(nativeParts.join('\n')));assert.ok(t.includes('<rv_records>'));assert.ok(!t.includes('<rv10_write/>'));assert.ok(lastStatus.includes('Integrated · 4 records verified · shared Megumin envelope'));assert.ok(auditText.includes('Verified output tags: '+actualTags.join(', ')));assert.ok(t.includes('<final_check>The response ends with the <Blocks> section.</final_check>'));});
ok('native delta World State and native Notebook tags retain their record ownership',()=>{const rules=nativeRecordOwnership('<World_Update>delta</World_Update><Notebook_Update>update</Notebook_Update>');assert.ok(rules.includes('World State owns'));assert.ok(rules.includes('Author Notebook owns'));assert.ok(nativeRecordOwnership(nativeNotes).includes('Author Notebook owns'));});
ok('native no-blocks case creates exactly one standalone record envelope',()=>{const notes=thisTurnSection({dice:'Roll: 12',image:'Image guidance'});const m=finalFixture(notes);applyNative({messages:m},'normal');const t=m.at(-1).content;assert.ok(t.includes('Roll: 12'));assert.ok(t.includes('Image guidance'));assert.ok(verifyRecordEnvelope(actualNotesFrom(t),actualTags));assert.ok(lastStatus.includes('standalone envelope'));});
ok('empty native notes generates a single turn_notes wrapper',()=>{const r=addRecords(thisTurnSection({}),integratedSlots);assert.ok(r.ok);assert.ok(verifyRecordEnvelope(r.notes,actualTags));assert.equal((r.notes.match(/<turn_notes>/g)||[]).length,1);});
ok('disabled record generation preserves the exact native skeleton',()=>{const r=addRecords(nativeNotes,'');assert.equal(r.notes,nativeNotes);assert.equal(r.mode,'disabled');});
ok('selected subset of real slots is injected exactly once',()=>{const subset=integratedSlots.match(/<RV_World>[\s\S]*?<\/RV_World>/)[0];const r=addRecords(nativeNotes,subset);assert.ok(r.ok,r.reason);assert.ok(verifyRecordEnvelope(r.notes,['RV_World']));assert.ok(!r.notes.includes('<RV_Cast>'));});
ok('standard skeleton permits CRLF and whitespace around actual delimiters',()=>{const notes=nativeNotes.replace('\n<Blocks>\n','\r\n  <Blocks>  \r\n').replace('\n</Blocks>\n','\r\n  </Blocks> \r\n');const r=addRecords(notes,integratedSlots);assert.ok(r.ok,r.reason);assert.ok(verifyRecordEnvelope(r.notes,actualTags));});
ok('custom instructions may refer to both tags in prose before the real native envelope',()=>{const n=nativeNotes.replace(BLOCKS_HEAD_SPLIT,'Write <Blocks> after the story and use </Blocks> to close.');const r=addRecords(n,integratedSlots);assert.ok(r.ok,r.reason);assert.ok(r.notes.includes('Write <Blocks> after the story and use </Blocks> to close.'));});
ok('genuinely nested, multiple, unsupported and unclosed envelopes are rejected unchanged',()=>{for(const n of [nativeNotes.replace('<Scene>','<Blocks>\n<Scene>').replace('</Scene>','</Scene>\n</Blocks>'),nativeNotes.replace('</turn_notes>','<Blocks>\n<Scene>extra</Scene>\n</Blocks>\n</turn_notes>'),nativeNotes.replace('\n<Blocks>','\n<Blocks id="x">'),nativeNotes.replace('\n</Blocks>',''),'<turn_notes>\n</Blocks>\n</turn_notes>','<turn_notes><Blocks><Blocks><Scene>x</Scene></Blocks></Blocks></turn_notes>']){const r=addRecords(n,integratedSlots);assert.equal(r.ok,false,n);assert.equal(r.notes,n);assert.ok(r.reason);}});
ok('reference without a real envelope and malformed turn_notes fail safely',()=>{for(const n of ['<turn_notes>Write one <Blocks> section after the story.</turn_notes>','<turn_notes>Unclosed turn notes']){const r=addRecords(n,integratedSlots);assert.equal(r.ok,false);assert.equal(r.notes,n);}});
ok('existing or duplicate Reverie slots are never appended a second time',()=>{const first=addRecords(nativeNotes,integratedSlots);assert.ok(first.ok);const second=addRecords(first.notes,integratedSlots);assert.equal(second.ok,false);assert.equal(second.notes,first.notes);const malformed=[integratedSlots+'\n'+integratedSlots,'<RV_Cast>missing close','<RV_Invalid>bad</RV_Invalid>'];for(const v of malformed){const r=addRecords(nativeNotes,v);assert.equal(r.ok,false);assert.equal(r.notes,nativeNotes);}});
ok('invalid native envelope exposes specific failure and leaves original native prompt intact',()=>{const notes=nativeNotes.replace('\n</Blocks>','');const m=finalFixture(notes);applyNative({messages:m},'normal');assert.ok(m.at(-1).content.includes(notes));assert.ok(!m.at(-1).content.includes('<RV_Cast>'));assert.ok(lastStatus.includes('Records paused · Unclosed or unmatched Blocks delimiter'));assert.ok(auditText.includes('Unclosed or unmatched Blocks delimiter'));});
ok('final payload verifier ignores history and detects lost record tags in the actual assembled turn',()=>{const m=finalFixture(nativeNotes);applyNative({messages:m},'normal');assert.ok(verifyPromptRecords(m,actualTags));const copy=JSON.parse(JSON.stringify(m));copy.at(-1).content=copy.at(-1).content.replace(/<RV_World>[\s\S]*?<\/RV_World>/,'');copy.splice(1,0,{role:'assistant',content:actualNotesFrom(m.at(-1).content)});assert.equal(verifyPromptRecords(copy,actualTags),false);});
ok('final verifier rejects missing, reordered or duplicate output tags',()=>{const r=addRecords(nativeNotes,integratedSlots);assert.ok(r.ok);assert.equal(verifyRecordEnvelope(r.notes.replace('<RV_Cast>','<RV_World>'),actualTags),false);assert.equal(verifyRecordEnvelope(r.notes.replace('</RV_Cast>',''),actualTags),false);assert.equal(verifyRecordEnvelope(r.notes,actualTags.slice().reverse()),false);});
`,{console,assert,ok,hookPlan,integratedSlots,actualTurnTemplate,window:{}});
const nativeSource=fs.readFileSync(path.join(root,'index.js'),'utf8');
const nativeFields=nativeSource.slice(nativeSource.indexOf('            storyField(id) {'),nativeSource.indexOf('            open(id) {'));
vm.runInNewContext('let key="active",_loadedProfileKey="active",isDevEngineDirty=false,saves=0,localProfile={storyConfig:{length:"existing",pov:"original"}},storyConfigFields=[{key:"length",label:"Length",options:[{label:"short",value:"short native instruction"}]},{key:"pov",label:"POV"}];const getCharacterKey=()=>key,isStandingConfigField=k=>k==="length",applyStoryConfigDefaults=c=>{if(!c.length)c.length="native default"},saveProfileToMemory=o=>{assert.equal(o.skipRuleBoxRead,true);saves++};const api={'+nativeFields+'};'+String.raw`
ok('inline native editor uses actual Story Config definition and save pipeline',()=>{
 assert.equal(api.storyField('length').options[0].value,'short native instruction');
 assert.equal(api.setStoryField('length','short native instruction'),true);assert.equal(localProfile.storyConfig.length,'short native instruction');assert.equal(localProfile.storyConfig.pov,'original');assert.equal(saves,1);
 assert.equal(api.setStoryField('length',''),true);assert.equal(localProfile.storyConfig.length,'native default');
});
ok('inline native editor refuses stale profile, unsupported field and dirty editor',()=>{
 key='new-chat';assert.equal(api.setStoryField('length','changed'),false);key='active';
 assert.equal(api.setStoryField('notes','unmapped'),false);isDevEngineDirty=true;assert.equal(api.setStoryField('length','changed'),false);
 assert.equal(localProfile.storyConfig.length,'native default');assert.equal(saves,2);
});
`,{assert,ok});
// Execute real history selection, renderer, grouping and ledger in a simulated chat DOM.
const mobileSource=stateSource+between('function el(tag','const css=el')+between('function shouldRepaint','Object.assign(window.ReverieHost,{blockInfo');
vm.runInNewContext(statePrefix+mobileSource+String.raw`
class Node {
 constructor(tag='div',cls='',text=''){this.tagName=tag.toUpperCase();this.className=cls;this.textContent=text;this.children=[];this.dataset={};this.attrs={};this.style={};this.nodeType=1;this.open=false}
 append(...nodes){for(const n of nodes){n.parentElement=this;this.children.push(n)}}
 remove(){if(this.parentElement){this.parentElement.children=this.parentElement.children.filter(x=>x!==this);this.parentElement=null}}
 replaceChildren(...nodes){for(const n of this.children)n.parentElement=null;this.children=[];this.append(...nodes)}
 get childElementCount(){return this.children.length}
 getAttribute(n){return this.attrs[n]??null}
 matches(s){return s.split(',').some(sel=>{sel=sel.trim();if(sel.includes(' '))return false;if(sel.includes(':not(')){const [base,not]=sel.split(':not(');return this.matches(base)&&!this.matches(not.slice(0,-1))}const tag=sel.match(/^[a-z]+/i)?.[0];if(tag&&this.tagName!==tag.toUpperCase())return false;const id=sel.match(/#([\w-]+)/)?.[1];if(id&&this.attrs.id!==id)return false;for(const m of sel.matchAll(/\.([\w-]+)/g))if(!this.className.split(' ').includes(m[1]))return false;for(const m of sel.matchAll(/\[([\w-]+)(?:="([^"]+)")?\]/g)){const k=m[1];let v=k==='open'?this.open?true:undefined:k.startsWith('data-')?this.dataset[k.slice(5).replace(/-([a-z])/g,(_,x)=>x.toUpperCase())]:this.attrs[k];if(v==null||(m[2]&&v!==m[2]))return false}return true})}
 closest(s){return this.matches(s)?this:this.parentElement?.closest(s)||null}
 querySelectorAll(s){return this.children.flatMap(n=>[...(s.split(',').some(q=>{const parts=q.trim().split(/\s+/);return n.matches(parts.pop())&&(!parts.length||n.parentElement?.closest(parts.join(' ')))})?[n]:[]),...n.querySelectorAll(s)])}
 querySelector(s){return this.querySelectorAll(s)[0]||null}
 addEventListener(k,f){(this.on??={})[k]=f}
 contains(n){for(let x=n;x;x=x.parentElement)if(x===this)return true;return false}
 get isConnected(){let x=this;while(x.parentElement)x=x.parentElement;return x===body}
 show(){this.open=true;this.on?.toggle?.()}
}
let body=new Node('body'),rootNode=null,lastObserver=null,observations=0,scheduled=0,innerWidth=390,coarse=true;
const window={visualViewport:{width:390},matchMedia:()=>({matches:coarse})},key=()=>JSON.stringify(['card','mobile-chat']),cache='',ui=()=>undefined,megOn=()=>true;
const document={body,createElement:t=>new Node(t),querySelector:s=>body.querySelector(s),querySelectorAll:s=>body.querySelectorAll(s)};
const getComputedStyle=n=>({display:n.style.display||'block',visibility:'visible'});
class MutationObserver{constructor(fn){this.fn=fn;lastObserver=this}disconnect(){}observe(target){assert.equal(target,body);observations++}}
let observer,bridge={meguminRefreshBlocksInChat(){throw Error('mobile should not refresh native cards')}},makeCard=null,status='Ready',paintTimer;
let replying=false;const schedulePaint=()=>scheduled++,setTimeout=()=>0,reviewDuplicateNames=()=>{},nativeTabs=()=>{throw Error('mobile should not attach native tabs')};
function detailView(d,t){return el('div','rv-rendered',t)}
function row(i){const m=new Node('div','mes');m.attrs.mesid=String(i);const b=new Node('div','mes_block'),t=new Node('div','mes_text');m.append(b);b.append(t);return [m,t]}
function mount(){rootNode?.remove();rootNode=new Node('div','');rootNode.attrs.id='chat';body.append(rootNode);return rootNode}
c.chat=[{mes:'Story. <RV_Cast>Roman | Mood=Calm</RV_Cast><RV_Notebook>Secret | Fact=HIDDEN_DATA</RV_Notebook>'},{mes:'<RV_Timeline>Scene | Time=Morning</RV_Timeline>'},{is_user:true,mes:'<RV_Cast>Not a record</RV_Cast>'}];
c.chatMetadata={reverieV2:{blockPrefs:{Cast:{mode:'Integrated',place:'Megumin'},Notebook:{mode:'Integrated'},Timeline:{mode:'Integrated',place:'World State'}}}};
ok('mobile display loads saved groups without iframe, including legacy settings',()=>{const prefs=historyPreferences();assert.equal(prefs.find(d=>d.key==='Cast').mode,'Integrated');assert.equal(prefs.find(d=>d.key==='World').place,'World State');assert.equal(prefs.find(d=>d.key==='Notebook').place,'Reverie Card');assert.equal(prefs.length,3)});
ok('mobile paint starts before #chat exists and observes document for later chat creation',()=>{paint();assert.ok(observations>0);const root=mount();lastObserver.fn([{target:body,addedNodes:[root],removedNodes:[]}]);assert.equal(scheduled,1)});
let first,second,user;
ok('mobile renders actual saved records as a grouped standalone card in the message body',()=>{[first,second,user]=[row(0),row(1),row(2)];rootNode.append(first[0],second[0],user[0]);paint();assert.ok(first[1].querySelector('.rv-card'));assert.ok(second[1].querySelector('.rv-card'));assert.equal(user[1].querySelector('.rv-card'),null);assert.equal(first[1].querySelectorAll('.rv-card').length,1);assert.equal(first[1].querySelector('.rv-rendered'),null);first[1].querySelector('details[data-rv-group]').show();assert.ok(first[1].querySelector('.rv-rendered').textContent.includes('Mood=Calm'));assert.ok(!first[1].querySelectorAll('.rv-rendered').some(n=>n.textContent.includes('HIDDEN_DATA')))});
ok('mobile repaint rebuilds removed card without duplication',()=>{first[1].querySelector('.rv-card').remove();lastObserver.fn([{target:first[1],addedNodes:[],removedNodes:[new Node('div','rv-card')]}]);assert.ok(scheduled>1);paint();paint();assert.equal(first[1].querySelectorAll('.rv-card').length,1)});
ok('mobile rebuild retains expanded non-private groups',()=>{const old=first[1].querySelector('.rv-card').querySelector('details[data-rv-group]');old.open=true;paint();const next=first[1].querySelector('.rv-card').querySelector('details[data-rv-group]');assert.equal(next.open,true)});
ok('unchanged replies keep their card; a changed one is redrawn alone',()=>{paint();const a=first[1].querySelector('.rv-card'),b=second[1].querySelector('.rv-card');c.chat[1].mes=c.chat[1].mes.replace('Morning','Evening');paint();assert.ok(first[1].querySelector('.rv-card')===a);assert.ok(second[1].querySelector('.rv-card')!==b)});
ok('streaming text does not trigger repaints',()=>{const n=scheduled,t=first[1];replying=true;lastObserver.fn([{target:t,addedNodes:[],removedNodes:[]}]);assert.equal(scheduled,n);replying=false;lastObserver.fn([{target:t,addedNodes:[],removedNodes:[]}]);assert.equal(scheduled,n+1)});
ok('names written as Field=value are read as names, and one place keeps one record',()=>{
 const old=c.chat;c.chat=[{mes:'<RV_Continuity>Subject=Shoto Todoroki | Fact=Late</RV_Continuity><RV_World>Location=Todoroki garden courtyard, adjoining wall | Time=Autumn</RV_World>'},{mes:'<RV_World>Todoroki Garden | Event=A top broke</RV_World>'}];
 const prefs=['World','Continuity'].map(k=>({...displayDefs.find(d=>d.key===k),mode:'Integrated'})),st=ledger(prefs).state;
 assert.deepEqual([...st.get('Continuity').keys()],['Shoto Todoroki']);const w=[...st.get('World')];assert.equal(w.length,1);assert.equal(w[0][1].get('Event'),'A top broke');assert.ok(w[0][1].get('Location').startsWith('Todoroki garden'));c.chat=old;
});
ok('chip hints never expose notebook contents',()=>{const v=ledger(historyPreferences()).by.get(c.chat[0]);assert.equal(chipHint({key:'Notebook'},v),'hidden');assert.equal(chipHint({key:'Cast'},v),'1 changed')});
ok('mobile paint follows replacement of entire chat DOM',()=>{mount();let [r,b]=row(0);rootNode.append(r);paint();assert.ok(b.querySelector('.rv-card'))});
ok('coarse pointer uses standalone even with wide landscape viewport',()=>{window.visualViewport.width=1200;assert.equal(mobileCards(),true);coarse=false;assert.equal(mobileCards(),false);coarse=true});
ok('Off keeps tagged history readable, Bubble stays intentionally inline-hidden, and no records are fabricated',()=>{c.chatMetadata.reverieV2.blockPrefs.Cast={mode:'Off',place:'Bubble'};assert.equal(historyPreferences().find(d=>d.key==='Cast').mode,'Display Only');c.chat=[{mes:'Prose only'}];assert.equal(historyPreferences().some(d=>d.key==='Cast'),false);assert.equal(displayPreferences(c).some(d=>d.record),false)});
ok('saved On Demand local data remains readable after Off',()=>{const m={mes:'Prose'};m.extra={rvLocal:{[signature(m)]:{Cast:{text:'Roman | Goal=Learn'}}}};c.chat=[m];c.chatMetadata.reverieV2.blockPrefs.Cast={mode:'Off'};assert.equal(historyPreferences().find(d=>d.key==='Cast').record,true)});
`,{assert,ok,console,index});
ok('native text tail scanner skips independent Reverie cards',()=>{const render=fs.readFileSync(path.join(root,'src/blocks/render.js'),'utf8');assert.ok(render.includes('node.classList.contains("rv-card")'));});
ok('mobile diagnostics expose tagged reply counts and independent settings without raw content',()=>{assert.ok(index.includes('count:rawCount(d),saved:d.record'));assert.ok(html.includes('Rebuild chat cards'));assert.ok(html.includes('No saved records. Set the groups you want to Integrated'));});
ok('leaked sound CSS is removed; other styles and prose stay',()=>{
 const x=preset.extensions.regex_scripts.find(s=>s.scriptName.includes('Leaked CSS · display')),k=x.findRegex.lastIndexOf('/'),re=()=>new RegExp(x.findRegex.slice(1,k),x.findRegex.slice(k+1));
 const css='@keyframes spark_flicker {\n0% { opacity: 0.7; transform: scale(0.98); }\n50% { opacity: 1; }\n}\n.sound-spark {\ndisplay: inline-block;\ncolor: #E25822;\n}';
 assert.equal(('It snapped.\n\n'+css+'<span class="sound-spark">fzz-pop</span> went the top.').replace(re(),''),'It snapped.\n\n<span class="sound-spark">fzz-pop</span> went the top.');
 assert.equal(('A <style>'+css+'</style>fzz').replace(re(),''),'A <style>'+css+'</style>fzz');
 const api=vm.runInNewContext(between('const soundProps=','let soundSeq=0')+';({soundCss})',{}),out=api.soundCss(css+'.sound-spark{position:fixed;background:url(http://x);animation: spark_flicker .15s infinite}','#s','t1');
 assert.ok(out.includes('@keyframes t1-spark_flicker'));assert.ok(out.includes('animation:t1-spark_flicker .15s infinite'));assert.ok(!/position|url|http/.test(out));assert.equal(api.soundCss('no css','#s','t2'),'');
 for(const keep of ['<style>body{color:red} '+css+' .card{margin:0}</style><div class="card">x</div>','He said { nothing } at all. It cost .50 { maybe }.'])assert.equal(keep.replace(re(),''),keep);
});
ok('Megumin engine text is never removed or swapped',()=>{
 const f=vm.runInNewContext(between('const engineCuts=','\n\n\ncss.textContent')+';reconcile10',{}),dir=path.join(root,'data/modes');
 for(const file of ['v11.js','v11taina.js']){const src=fs.readFileSync(path.join(dir,file),'utf8');assert.equal(f('<rv10_engine>\n'+src.trim()+'\n</rv10_engine>'),src.trim())}
 const line='Keep subtext. Characters rarely state intent and never announce what they are hiding. Intent comes out, or a question that is not a real question. Stay.',log=[];assert.equal(f('<rv10_engine>'+line+'</rv10_engine>',['subtext'],log),'Stay.');assert.equal(log.length,0);f('<rv10_engine>My own engine</rv10_engine>',['skip'],log);assert.equal(log.length,1);
 const own=JSON.parse(fs.readFileSync(path.join(root,'Presets/Megumin Suite V11 Universal.json'))),text=preset.prompts.map(p=>p.content||'').join('\n');
 assert.ok(text.includes(own.prompts.find(p=>p.name==='USER').content.trim()));assert.ok(text.includes('answer inside the story'));
});
ok('sound and ban texts are Megumin’s own, and preset numbers match',()=>{
 const own=JSON.parse(fs.readFileSync(path.join(root,'Presets/Megumin Suite V11 Universal.json')));
 for(const k of ['temperature','top_p','openai_max_context','openai_max_tokens','reasoning_effort','show_thoughts'])assert.equal(preset[k],own[k],k);
 assert.equal(preset.prompt_order.find(x=>x.character_id===100001).order.find(x=>x.identifier==='megumin-thinking').enabled,true);
 assert.ok(fs.readFileSync(path.join(root,'src/prompts/v11Rules.js'),'utf8').includes('coloured and animated with HTML and CSS'));
});
// ---- Heavy lorebooks
const lore=vm.runInNewContext(fs.readFileSync(path.join(root,'src/features/lore/smartLore.js'),'utf8').replace(/^export /gm,'')+';({planLore,applyLore,shorten,sceneCast})',{});
const page=(name,extra='')=>name+' is a student of Class One. '+'They walk the same road home every day and say little. '.repeat(12)+'\nPersonality\n'+(name+' is stubborn and careful with strangers. ').repeat(20)+'\nHistory\n'+'A long account of one battle after another. '.repeat(700)+extra;
const loreBooks=(n=60)=>{const chatLore=[];for(let i=0;i<n;i++)chatLore.push({uid:i,world:'Big',comment:'Aaron Filler'+String.fromCharCode(65+i%26)+i,key:['school'],keysecondary:[],content:page('Aaron Filler'+i),order:10});
 chatLore.push({uid:900,world:'Big',comment:'Zoe Winter',key:['zoe'],keysecondary:[],content:page('Zoe Winter').replace('They walk','Years later she becomes a famous captain. They walk'),order:10});
 chatLore.push({uid:901,world:'Big',comment:'Karl Winter',key:['winter'],keysecondary:[],content:page('Karl Winter').slice(0,9000),order:10});
 return {chatLore,personaLore:[{uid:1,world:'Mine',comment:'The locket',key:['school'],keysecondary:[],content:'The locket was a gift. '.repeat(60),order:100}],characterLore:[{uid:2,world:'Other',comment:'Zoë Winter',key:['zoe winter'],keysecondary:[],content:page('Zoe Winter'),order:10},{uid:3,world:'Other',comment:'Bell',key:['school'],keysecondary:[],content:'The bell rings.',sticky:3,order:10},{uid:4,world:'Other',comment:'Harbour',key:['harbour'],keysecondary:[],content:page('Harbour'),order:10}],globalLore:[]}};
const loreChat=[{name:'Narrator',is_user:false,mes:'The school gate is open.\n<Blocks>\n<Scene>\nHere: Zoe Winter, Sam\nRemote:\n</Scene>\n</Blocks>'},{name:'Sam',is_user:true,mes:'I wave at Winter near the school.'}];
const loreOpts={chat:loreChat,budget:20000,user:'Sam',char:'Narrator',depth:6};
ok('heavy lorebooks is off until the player turns it on',()=>{
 assert.ok(index.includes("(meta?.blockPrefs?.rvLore??db?.loreDefault)==='On'")&&index.includes('if(!loreOn())return;'));
 assert.equal(vm.runInContext("s.blockPrefs={};delete s.loreDefault;loreMode()",sandbox),'Off');assert.equal(vm.runInContext("s.blockPrefs={};s.loreDefault='junk';loreMode()",sandbox),'Off');
 assert.equal(vm.runInContext("hostInfo={chat:true};s.blockPrefs={};delete s.loreDefault;setPriority('rvLore','On');[loreMode(),s.loreDefault,loreCard().includes('Heavy lorebooks')].join()",sandbox),'On,,true');
 assert.equal(vm.runInContext("setPriority('rvLore','Off');const off=loreMode();hostInfo=null;s.blockPrefs={};off",sandbox),'Off');
});
ok('lore that fits the budget is left exactly as it is',()=>{
 const books=loreBooks(0),before=JSON.stringify(books),plan=lore.planLore(books,{...loreOpts,budget:200000});assert.equal(plan.changes,null);assert.equal(plan.status.acted,false);assert.equal(JSON.stringify(books),before);
 assert.equal(lore.planLore(books,{...loreOpts,budget:0}).changes,null);
});
ok('over budget, people in the scene are sent first and stay inside the budget',()=>{
 const books=loreBooks(),before=JSON.stringify(books),plan=lore.planLore(books,loreOpts);assert.equal(JSON.stringify(books),before);assert.equal(plan.status.acted,true);assert.ok(plan.status.sentTokens<=12000);
 lore.applyLore(plan.changes);const zoe=books.chatLore.find(e=>e.uid===900),karl=books.chatLore.find(e=>e.uid===901);
 assert.ok(zoe.constant&&!zoe.disable&&zoe.content.length<5000);assert.ok(zoe.content.includes('stubborn')&&!zoe.content.includes('one battle after another'));assert.ok(!zoe.content.includes('famous captain'));
 assert.ok(!karl.constant);assert.ok(books.chatLore.filter(e=>!e.disable).every(e=>e.constant));assert.ok(books.characterLore[0].disable,'same person, second spelling');
});
ok('own small books stay whole and timed entries stay with SillyTavern',()=>{
 const books=loreBooks(),mine=books.personaLore[0].content,bell=JSON.stringify(books.characterLore[1]);lore.applyLore(lore.planLore(books,loreOpts).changes);
 assert.equal(books.personaLore[0].content,mine);assert.ok(!books.personaLore[0].disable);assert.equal(JSON.stringify(books.characterLore[1]),bell);
 const twice=loreBooks(),plan=lore.planLore(twice,{...loreOpts,persona:'About me. '+mine});assert.ok(plan.status.duplicates>0);lore.applyLore(plan.changes);assert.ok(twice.personaLore[0].disable);
});
ok('later events can be kept, and a short entry is never cut',()=>{
 const long=page('Zoe Winter').replace('They walk','Years later she becomes a famous captain. They walk');assert.ok(lore.shorten(long,900,{skipLater:false}).includes('famous captain'));assert.ok(!lore.shorten(long,900).includes('famous captain'));
 assert.equal(lore.shorten('Years later she returns.',900),'Years later she returns.');assert.deepEqual(Array.from(lore.sceneCast(loreChat[0].mes)),['Zoe Winter','Sam']);
});
// The relationship meters are plain modules, so these checks run them as they are.
const meters=(name,code)=>ok(name,()=>{
 const url=f=>JSON.stringify(require('node:url').pathToFileURL(path.join(root,'src/state',f)).href);
 const head=`import assert from 'node:assert/strict';const {parseBonds,parseSheet,parseStatValue}=await import(${url('modules/stats/parse.js')});const {applyBonds,emptyBonds}=await import(${url('modules/stats/model.js')});const {bondsCardText}=await import(${url('modules/stats/render.js')});const {bondsModule}=await import(${url('modules/stats/index.js')});const {createStateStore}=await import(${url('store.js')});`
  +"const line=(v,n)=>`<Bonds>\\nMira Vale: Mood: warm | Affection: ${v}/100 ${n} | Trust: 96/100 (=)\\n</Bonds>`;const from=v=>applyBonds(emptyBonds(),parseBonds(line(v,'(=)')),{seq:1}).state;const saved=s=>s.people['mira vale'].fields.affection.text;const next=(v,n)=>saved(applyBonds(from(99),parseBonds(line(v,n)),{seq:2}).state);";
 require('node:child_process').execFileSync(process.execPath,['--input-type=module','-e',head+code],{stdio:'pipe'});
});
meters('a made-up number beside "no change" does not replace the saved one',String.raw`
 assert.equal(next(52,'(=)'),'99/100');assert.equal(next(40,'(-6 felt ignored)'),'93/100');assert.equal(next(52,'(+2 shared lunch)'),'100/100');assert.equal(next(98,'(-1 tired)'),'98/100');
 assert.equal(next(60,''),'60/100');assert.equal(next(60,'(after a year apart)'),'60/100');
 const fresh=applyBonds(emptyBonds(),parseBonds(line(20,'(+20 first meeting)')),{seq:1}).state;assert.equal(saved(fresh),'20/100');
`);
meters('square brackets and brackets inside a reason are read as the change they are',String.raw`
 assert.equal(next(99,'[=]'),'99/100');assert.equal(next(99,'[(=)]'),'99/100');assert.equal(next(97,'(-2 she (finally) sulked)'),'97/100');
 assert.equal(parseStatValue('45 coins').delta,undefined);assert.equal(parseStatValue('45 coins').text,'45 coins');assert.equal(parseStatValue('+5 kind words').delta,5);
 assert.equal(parseStatValue('50/100 (after the fight)').value,50);assert.equal(parseSheet('<Character_Sheet>\nGold: 120 (+20 reward)\n</Character_Sheet>').fields[0].value,120);
`);
meters('the card shows the saved number and leaves the words alone',String.raw`
 const body='Mira Vale: Mood: warm, 2 days on | Affection: 52/100 (=) | Trust: 96/100 (=) | Feels: glad\nSomeone New: Affection: 20/100 (=)';
 const card=bondsCardText(body,from(99));assert.equal(card,body.replace('52/100','99/100'));assert.equal(bondsCardText(body,{people:{}}),body);
`);
meters('earlier replies are read again once, so a chat already hit gets its numbers back',String.raw`
 const msg=(mes,i)=>({is_user:false,mes,extra:{megumin_uid:'m'+i,megumin_seq:i}}),chat=[msg(line(97,'(=)'),1),msg(line(99,'(+2 kind)'),2),msg(line(52,'(=)'),3)],meta={};chat[2].is_system=true;
 const make=version=>createStateStore({adapter:{getChat:()=>chat,getMeta:()=>meta,saveMeta(){}},modules:{bonds:{...bondsModule,version,apply:version===1?(s,p,c)=>applyBonds(s,{...p,people:p.people.map(x=>({...x,fields:x.fields.map(({delta,...f})=>f)}))},c):bondsModule.apply}}});
 const old=make(1);for(let i=0;i<3;i++)old.recordMessage(i,{moduleIds:['bonds']});assert.equal(saved(old.getState('bonds')),'52/100');
 for(const e of meta.megumin_state.journal)for(const p of e.parsed.people)for(const f of p.fields)delete f.delta;
 const now=make(bondsModule.version);assert.equal(saved(now.getState('bonds')),'52/100');assert.equal(now.reparseStale('bonds'),3);assert.equal(saved(now.getState('bonds')),'99/100');assert.equal(now.reparseStale('bonds'),0);
`);
console.log('Total checks: '+tests.length)
