import React from "react";
// Loading placeholder: calm pulse (no shimmer gradient). Reduced motion: static. Class and keyframes live in tokens/utilities.css.
export function Skeleton({lines=1,width,height,style,...rest}){
  const bar=(i)=><span key={i} className="qvl-skeleton" aria-hidden="true"
    style={{display:"block",height:height??"1em",width:width??(lines>1&&i===lines-1?"60%":"100%"),marginBottom:i<lines-1?"var(--space-2)":0,...style}}/>;
  return <span role="status" aria-busy="true" aria-live="polite" {...rest}>
    {Array.from({length:lines},(_,i)=>bar(i))}
  </span>;
}
