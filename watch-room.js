// Render only built-in background and furniture assets. No screenshots, speech or user photos.
export async function makeBackdrop(api){
 const size=466,room=document.createElement('div');
 const {theme,accent,layers}=api.decor();
 room.className='room';room.dataset.theme=theme;room.dataset.accent=accent;room.dataset.light='day';
 room.style.cssText='position:fixed;left:-2000px;top:0;width:466px;height:466px;border:0;visibility:hidden;pointer-events:none';
 room.setAttribute('aria-hidden','true');
 room.innerHTML='<div class="room-art">'+layers+'</div>';
 document.body.append(room);
 try{
  const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d',{alpha:false});
  const base=new Image();base.src='assets/room-'+(theme==='lavender'?'':theme+'-')+'day.jpg';
  await Promise.all([base.decode(),api.colors(room,accent)]);
  const items=[...room.querySelectorAll('img[data-furniture]')];
  await Promise.all(items.map(x=>x.decode()));
  api.position(room);
  const rect=room.getBoundingClientRect();
  const h=size*base.naturalHeight/base.naturalWidth;
  ctx.drawImage(base,0,(size-h)/2,size,h);
  const z=el=>parseInt(getComputedStyle(el).zIndex)||0;
  for(const image of items.sort((a,b)=>z(a)-z(b))){
   const box=image.getBoundingClientRect(),style=getComputedStyle(image);
   ctx.save();ctx.filter=style.filter;
   ctx.translate(box.left-rect.left+box.width/2,box.top-rect.top);
   if(style.getPropertyValue('--layer-flip').trim()==='-1')ctx.scale(-1,1);
   ctx.drawImage(image,-box.width/2,0,box.width,box.height);ctx.restore();
  }
  for(const quality of [.8,.65,.5]){
   const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',quality));
   if(blob?.size&&blob.size<=48000)return {canvas,bytes:new Uint8Array(await blob.arrayBuffer())};
  }
  throw Error('部屋の画像を時計用に保存できません。');
 }finally{room.remove()}
}
