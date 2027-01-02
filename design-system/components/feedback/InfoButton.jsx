import React from "react";
import { Icon } from "../core/Icon.jsx";

// Toggletip: a small info glyph with a 44 px tap area; the explanation appears on click, Enter or Space.
// The panel is a native popover: it sits in the top layer, so chamfered cards and dialogs cannot clip it,
// and a click outside closes it. Styles: .qvl-info in tokens/utilities.css.
export function InfoButton({children,label="Mehr Infos",onClick,style,...rest}){
  const [open,setOpen]=React.useState(false);
  const button=React.useRef(null);
  const panel=React.useRef(null);
  const id=React.useId();
  const close=()=>{if(panel.current.hidePopover) panel.current.hidePopover(); else setOpen(false);};

  React.useEffect(()=>{
    const p=panel.current;
    if(!p.showPopover) return;
    button.current.setAttribute("popovertarget",p.id);
    const sync=(e)=>setOpen(e.newState==="open");
    p.addEventListener("toggle",sync);
    return ()=>p.removeEventListener("toggle",sync);
  },[]);

  React.useLayoutEffect(()=>{
    if(!open) return;
    const place=()=>{
      const g=button.current.firstChild.getBoundingClientRect(), p=panel.current;
      const edge=16, gap=8, w=p.offsetWidth, h=p.offsetHeight;
      const below=g.bottom+gap, above=g.top-gap-h;
      p.style.left=Math.max(edge,Math.min(g.left+g.width/2-w/2,document.documentElement.clientWidth-edge-w))+"px";
      p.style.top=(below+h>window.innerHeight-edge&&above>=edge?above:below)+"px";
    };
    // Escape closes only this panel, not a dialog around it (dialog libraries listen on document).
    const escape=(e)=>{
      if(e.key!=="Escape") return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if(panel.current.contains(document.activeElement)) button.current.focus();
      close();
    };
    place();
    window.addEventListener("resize",place);
    window.addEventListener("scroll",place,true);
    window.addEventListener("keydown",escape,true);
    return ()=>{
      window.removeEventListener("resize",place);
      window.removeEventListener("scroll",place,true);
      window.removeEventListener("keydown",escape,true);
    };
  },[open]);

  return <>
    <button ref={button} type="button" className="qvl-info" aria-label={label} aria-expanded={open} aria-controls={id}
      onClick={(e)=>{if(!panel.current.showPopover) setOpen(!open); onClick?.(e);}} style={style} {...rest}>
      <span><Icon name="info" size={18}/></span>
    </button>
    <span ref={panel} id={id} popover="auto" role="status" className="qvl-info-panel">
      {open?<span className="qvl-chamfer-4 qvl-info-edge qvl-fade-enter">
        <span className="qvl-chamfer-4 qvl-info-face"><span>{children}</span></span>
      </span>:null}
    </span>
  </>;
}
