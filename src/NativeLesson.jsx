import React, {useLayoutEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {prepareNativeLesson} from './native-lesson.js';
import nativeCSS from './native-lesson.css?inline';
import {SandboxedLesson} from './SandboxedLesson.jsx';

function Widget({widget,path,onNavigate,onCopy}) {
  const [open,setOpen]=useState(!widget.lazy);
  return <>
    {widget.lazy&&<button type="button" className="exercise-toggle" aria-expanded={open} onClick={()=>setOpen(x=>!x)}>
      {open?'Hide interactive exercise':widget.title}
    </button>}
    {open&&<SandboxedLesson html={widget.html} title={widget.title} path={path} onNavigate={onNavigate} onCopy={onCopy} widget/>}
  </>;
}

export function NativeLesson({html,path,title,displayedTitle,onNavigate,onCopy}) {
  const host=useRef(null);
  const callbacks=useRef({onNavigate,onCopy});
  callbacks.current={onNavigate,onCopy};
  const [widgets,setWidgets]=useState([]);
  useLayoutEffect(()=>{
    const element=host.current;
    const root=element.shadowRoot||element.attachShadow({mode:'open'});
    const {article,widgets:mounts}=prepareNativeLesson(html,displayedTitle);
    const style=document.createElement('style');
    style.textContent=nativeCSS;
    root.replaceChildren(style,article);
    setWidgets(mounts);
    function click(event){
      const target=event.target;
      if(!(target instanceof Element))return;
      const copy=target.closest('.code-copy');
      if(copy){
        const code=copy.closest('.codeblock')?.querySelector('code');
        if(code)callbacks.current.onCopy(code.textContent);
        return;
      }
      const link=target.closest('a[href]');
      if(!link)return;
      const href=link.getAttribute('href');
      if(/^(https?:|mailto:|tel:)/i.test(href))return;
      event.preventDefault();
      if(href.startsWith('#')){
        try{
          const anchor=root.getElementById(decodeURIComponent(href.slice(1)));
          if(anchor){
            const bar=document.querySelector('.topbar')?.getBoundingClientRect().height||0;
            window.scrollTo({top:Math.max(0,window.scrollY+anchor.getBoundingClientRect().top-bar-12),behavior:'auto'});
          }
        }catch{}
      }else callbacks.current.onNavigate(path,href);
    }
    root.addEventListener('click',click);
    return ()=>root.removeEventListener('click',click);
  },[html,path,displayedTitle]);
  return <section className="native-lesson-wrap" aria-label={title}>
    <div className="native-lesson-host" ref={host}/>
    {widgets.map((widget,index)=>createPortal(<Widget widget={widget} path={path} onNavigate={onNavigate} onCopy={onCopy}/>,widget.mount,index))}
  </section>;
}
