import React from "react";
import { BallIcon } from "../core/Icon.jsx";
// Error / not-found page body. All texts come in via props (11 languages, no nowrap). Same frame as EmptyState; code is a small label, never the headline.
const chamfer=(ch=10)=>({clipPath:`var(--qvl-chamfer-clip,polygon(${ch}px 0,calc(100% - ${ch}px) 0,100% ${ch}px,100% calc(100% - ${ch}px),calc(100% - ${ch}px) 100%,${ch}px 100%,0 calc(100% - ${ch}px),0 ${ch}px))`,
  borderRadius:`calc(var(--qvl-bevel,0)*${ch}px)`,cornerShape:"bevel",overflow:"var(--qvl-bevel-overflow,visible)"});

export function ErrorState({code,title,description,action,secondaryAction,style,...rest}){
  return <div role="alert" style={{background:"var(--border-subtle)",padding:2,...chamfer(12),...style}} {...rest}>
    <div style={{textAlign:"center",padding:"var(--space-12) var(--space-6)",background:"var(--surface-card)",...chamfer(10)}}>
      <BallIcon size={56} tone="petrol" style={{margin:"0 auto var(--space-4)"}}/>
      {code?<p style={{margin:"0 0 var(--space-2)",color:"var(--text-muted)",fontSize:"var(--text-small)"}}>{code}</p>:null}
      <h1 style={{margin:"0 0 var(--space-2)",fontFamily:"var(--font-display)",fontSize:"var(--text-h2)",
        letterSpacing:"var(--tracking-display)",textTransform:"uppercase",color:"var(--text-heading)"}}>{title}</h1>
      {description?<p style={{margin:"0 auto var(--space-5)",maxWidth:"44ch",color:"var(--text-muted)"}}>{description}</p>:null}
      <div style={{display:"flex",flexWrap:"wrap",gap:"var(--space-3)",justifyContent:"center"}}>{action}{secondaryAction}</div>
    </div>
  </div>;
}
