const limits = [[40,200],[50,220],[20,140]]
const sample = [[76,98,72],[74,102,70]]
function pattern([waist,hips,length]){
  return [["Front",hips*.65+3,length+5],["Back",hips*.65+3,length+5],["Waistband",waist+6,10]]
}
function compare(first,second){
  for(const set of [first,second]){
    if(set.length!==3 || limits.some(([min,max],i)=>!Number.isFinite(set[i]) || set[i]<min || set[i]>max))
      throw Error("Check the measurement limits.")
    if(set[0]>set[1]*1.3) throw Error("The skirt top must fit the waist. Check waist and hip readings.")
  }
  const target=pattern(second)
  let retired=0,trim=0,fresh=0
  const panels=pattern(first).map(([name,w,h],i)=>{
    const [,width,height]=target[i]
    const recut=width>w+1e-8 || height>h+1e-8
    const status=recut?"Recut":width<w-1e-8 || height<h-1e-8?"Trim":"Keep"
    if(recut){retired+=w*h;fresh+=width*height}
    if(status==="Trim")trim+=w*h-width*height
    return {name,w,h,width,height,status}
  })
  return {panels,retired,trim,fresh}
}
if(typeof module!=="undefined") module.exports={compare,sample}
