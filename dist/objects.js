// Size is the longest displayed dimension. Positions are fractions of the pool.
const item = (id,size,mass,x,y,rotation,clickAction=null) => ({
  id,asset:'./art/'+id+'.png',size,mass,position:{x,y},rotation,url:'',clickAction
});
export const objects=[
  item('duck',136,1,.45,.43,-12,'credit'),
  item('keyboard',194,1.9,.24,.23,-16),
  item('phone',150,2.1,.77,.28,16),
  item('paper',164,.85,.24,.72,13),
  item('saturn',151,1.2,.64,.76,-19),
  item('plane',118,.55,.84,.58,12)
];
