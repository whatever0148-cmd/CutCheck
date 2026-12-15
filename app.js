const el=id=>document.getElementById(id)
const names=["Waist","Hips","Length"]
let scale=1,values
const inputs=[]
const round=n=>Number(n.toFixed(4))
const format=n=>Number((n/scale).toFixed(2))
names.forEach((name,i)=>{
  const label=document.createElement("span")
  label.textContent=name
  el("fields").append(label)
  for(let j=0;j<2;j++){
    const input=document.createElement("input")
    input.type="text"
    input.inputMode="decimal"
    input.setAttribute("aria-label",name+(j?" second":" first"))
    input.oninput=()=>{
      const str=input.value.trim()
      values[j][i]=/^(?:\d+\.?\d*|\.\d+)$/.test(str)?Number(str)*scale:NaN
      render()
    }
    el("fields").append(input)
    inputs.push({input,i,j})
  }
})
function fill(){
  for(const {input,i,j} of inputs){
    const v=values[j][i]
    input.value=Number.isFinite(v)?round(v/scale):""
  }
  render()
}
function units(s){
  scale=s
  el("cm").setAttribute("aria-pressed",s===1)
  el("inch").setAttribute("aria-pressed",s!==1)
  fill()
}
el("cm").onclick=()=>units(1)
el("inch").onclick=()=>units(2.54)
el("clear").onclick=()=>{values=sample.map(row=>row.map(()=>NaN));fill();inputs[0].input.focus()}
el("reset").onclick=()=>{values=sample.map(row=>row.slice());fill()}
el("reuse").oninput=render

function diagram(panels){
  const widths=panels.map(p=>Math.max(p.w,p.width))
  const top=Math.max(panels[0].h,panels[0].height)
  const width=Math.max(widths[0]*2+6,widths[2])
  const font=width/26
  const shapes=panels.map(({name,w,h,width:a,height:b},i)=>{
    const x=i===2?(width-widths[2])/2:(width-2*widths[0]-6)/2+i*(widths[0]+6)
    return `<g transform="translate(${x} ${i===2?top+6:0})">
    <rect width="${a}" height="${b}" fill="#ea8860"/>
    <rect width="${w}" height="${h}" fill="#9ac8b6" stroke="#397361" stroke-width=".35"/>
    <rect width="${a}" height="${b}" fill="none" stroke="#123f36" stroke-dasharray="2 1" stroke-width=".65"/>
    <text x="${widths[i]/2}" y="${i===2?5:top/2}" font-size="${i===2?Math.min(5,font):font}" text-anchor="middle" dominant-baseline="middle" fill="#123f36">${name}</text></g>`
  }).join("")
  return `<svg width="100%" role="img" aria-label="First and second panel rectangles at the same scale" viewBox="-7 -7 ${width+14} ${top+30}">${shapes}</svg>`
}
function render(){
  const unit=scale===1?"cm":"in"
  const reuse=Number(el("reuse").value)
  el("pct").textContent=reuse+"%"
  let error=""
  for(const {input,i,j} of inputs){
    const [min,max]=limits[i],v=values[j][i]
    const valid=v>=min&&v<=max
    input.setAttribute("aria-invalid",!valid&&input.value!=="")
    if(!valid&&!error)error="Enter "+names[i].toLowerCase()+" from "+Math.ceil(min/scale*100)/100+" to "+Math.floor(max/scale*100)/100+" "+unit+" in both columns."
  }
  let data
  if(!error){
    try{data=compare(...values)}catch(e){error=e.message}
  }
  el("error").textContent=error
  el("result").hidden=!!error
  el("count").textContent=""
  el("numbers").textContent=""
  if(error)return
  const {panels,retired,trim,fresh}=data
  const count=panels.filter(p=>p.status==="Recut").length
  el("count").textContent=count+" of 3 to recut"
  el("drawing").innerHTML=diagram(panels)
  el("list").innerHTML=panels.map(({name,w,h,width,height,status})=>
    `<div class="row"><div><b>${name}</b><small>${format(w)} × ${format(h)} → ${format(width)} × ${format(height)} ${unit}</small></div><span class="tag ${status}">${status}</span></div>`).join("")
  const area=n=>{
    const value=n/(scale===1?10000:30.48**2)
    return (value>0&&value<.001?"&lt;0.001":value.toFixed(3))+(scale===1?" m²":" ft²")
  }
  el("numbers").innerHTML=`<strong>${area((retired+trim)*(1-reuse/100))}</strong><p>Estimated discard after reuse</p>`+
    [["Replaced pieces",retired],["Trim strips",trim],["New fabric needed",fresh]].map(([label,n])=>`<div class="row">${label}<b>${area(n)}</b></div>`).join("")
}
el("reset").onclick()
