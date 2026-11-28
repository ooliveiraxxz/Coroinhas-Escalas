'use client';
import {useEffect,useState} from 'react';

const DEADLINE='2026-12-28T20:24:00.000Z';
const end=new Date(DEADLINE).getTime();
function remaining(){
 const seconds=Math.max(0,Math.floor((end-Date.now())/1000));
 return {days:Math.floor(seconds/86400),hours:Math.floor((seconds%86400)/3600),minutes:Math.floor((seconds%3600)/60),seconds:seconds%60,ended:seconds===0};
}
const two=(n:number)=>String(n).padStart(2,'0');

export default function OfficialShutdown(){
 const [time,setTime]=useState<ReturnType<typeof remaining>|null>(null);
 useEffect(()=>{
  setTime(remaining());
  const id=window.setInterval(()=>setTime(remaining()),1000);
  return ()=>window.clearInterval(id);
 },[]);
 return <main style={{minHeight:'100dvh',background:'linear-gradient(145deg,#310d1b,#651a33 55%,#1b1217)',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif',padding:'28px 18px'}}>
  <section role="status" aria-label="Encerramento do Escalas São Bento" style={{width:'100%',maxWidth:560,background:'rgba(255,255,255,.085)',border:'1px solid rgba(255,255,255,.22)',borderRadius:24,padding:'32px 22px',boxShadow:'0 20px 80px rgba(0,0,0,.22)',textAlign:'center'}}>
   <div style={{fontSize:40,marginBottom:10}} aria-hidden="true">🔒</div>
   <p style={{fontSize:13,letterSpacing:2,fontWeight:750,margin:'0 0 14px',color:'#f4bacc'}}>ESCALAS SÃO BENTO · COMUNICADO OFICIAL</p>
   <h1 style={{fontSize:'clamp(27px,6vw,37px)',lineHeight:1.12,margin:'0 0 18px'}}>Sistema desativado</h1>
   <p style={{fontSize:17,lineHeight:1.6,margin:'0 0 26px',color:'#f8e8ee'}}>O Escalas São Bento encerrou suas atividades. O acesso às funcionalidades, aos cadastros e às escalas foi desativado.</p>
   <div style={{background:'rgba(0,0,0,.2)',padding:'22px 12px',borderRadius:18,border:'1px solid rgba(255,255,255,.13)'}}>
    <p style={{fontSize:14,margin:'0 0 16px',fontWeight:650}}>Contagem para a limpeza dos dados do aplicativo</p>
    <div aria-live="off" aria-label="Contagem regressiva" style={{display:'grid',gridTemplateColumns:'repeat(4,minmax(0,1fr))',gap:8}}>
     {([['Dias',time?.days],['Horas',time?.hours],['Min.',time?.minutes],['Seg.',time?.seconds]] as const).map(([label,value])=><div key={label} style={{padding:'12px 2px',background:'rgba(255,255,255,.09)',borderRadius:12}}>
       <strong style={{fontVariantNumeric:'tabular-nums',fontSize:'clamp(23px,5vw,34px)',display:'block'}}>{time?two(value??0):'--'}</strong>
       <span style={{fontSize:12,color:'#eac8d5'}}>{label}</span>
     </div>)}
    </div>
    <p style={{margin:'16px 0 0',fontSize:13}}>28/12/2026 às 17h24 · horário de Brasília</p>
    {time?.ended&&<p style={{marginTop:12,fontWeight:700}}>O prazo de exclusão chegou ao fim. A confirmação da limpeza depende da verificação técnica.</p>}
   </div>
   <p style={{fontSize:13,lineHeight:1.6,color:'#ebd0d9',margin:'22px 0 0'}}>Uma tarefa de exclusão foi agendada para essa data. Ela deverá apagar contas e informações do projeto, preservando apenas a estrutura para eventual reutilização. A conclusão depende das verificações de segurança e será confirmada após a execução; o contador, sozinho, não elimina dados.</p>
   <p style={{fontSize:12,margin:'20px 0 0',opacity:.75}}>Obrigado a todos que participaram do Escalas São Bento.</p>
  </section>
 </main>
}
