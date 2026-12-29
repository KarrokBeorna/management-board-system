import React, {useState,useEffect} from 'react';
import {request} from './ShopDirectory';
import './DpuShops.css';

const h=React.createElement;
const labels={AS:'Сборка',PS:'Окраска',BS:'Сварка',LS:'Логистика',UNKNOWN:'Без привязки'};
const colors={AS:'#275dda',PS:'#099384',BS:'#8657c9',LS:'#e59a26',UNKNOWN:'#8796ab'};
const models=['ALL','JELAND J7','JELAND J6','JELAND J8','ESTEO MX','TENET A8'];
const modes={share:'Доля, %',dpu:'Вклад в DPU',n:'Дефекты'};
const names='Янв Фев Мар Апр Май Июн Июл Авг Сен Окт Ноя Дек'.split(' ');
const month=m=>names[Number(m.slice(5))-1]+' '+m.slice(0,4);
const number=n=>n.toLocaleString('ru-RU');
const fmt=(n,key='dpu')=>n==null?'—':key==='n'?number(n):key==='share'?
  (100*n).toFixed(2).replace('.',',')+'%':n.toFixed(3).replace('.',',');
const modelName=m=>m==='ALL'?'Все модели':m;
const div=(className,...children)=>h('div',{className},...children);
const btn=(name,action,pressed)=>h('button',{type:'button',key:name,onClick:action,'aria-pressed':pressed},name);
const dot=c=>h('i',{style:{background:colors[c]}});
function presets(){
  const now=new Date(Date.now()-470*60000);
  const y=now.getFullYear(),m=now.getMonth();
  const shift=i=>new Date(Date.UTC(y,m+i,1)).toISOString().slice(0,7);
  return {
    '12 полных месяцев':[shift(-12),shift(-1)],
    '3 полных месяца':[shift(-3),shift(-1)],
    'Текущий месяц':[shift(0),shift(0)],
    'С начала года':[y+'-01',shift(0)],
    'Прошлый год':[(y-1)+'-01',(y-1)+'-12']
  };
}
function table(head,rows){
  const line=(cells,i,tag)=>h('tr',{key:i},...cells.map((v,j)=>h(tag,{key:j},v)));
  return div('ds-scroll',h('table',null,h('thead',null,line(head,0,'th')),h('tbody',null,...rows.map((r,i)=>line(r,i,'td')))));
}
function Results({data,current}){
  const [mode,setMode]=useState('share');
  const [shop,setShop]=useState('ALL');
  const t=data.total;
  const title=modelName(data.model)+' · '+month(data.start)+(data.end===data.start?'':' — '+month(data.end));
  if(!t.units)return div('ds-card',h('strong',null,title),h('p',null,'Нет автомобилей с CPFinal за этот период.'));
  const peak=Math.max(0,...data.monthly.map(m=>shop==='ALL'?m[mode]:m.shops.find(s=>s.code===shop)[mode]))||1;
  const metric=(label,value)=>div('ds-metric',label,h('b',null,value));
  const history=data.monthly.map(m=>{
    const active=m.shops.filter(s=>shop==='ALL'||s.code===shop);
    const value=shop==='ALL'?m[mode]:active[0][mode];
    const hint=active.map(s=>labels[s.code]+' · '+fmt(s.share,'share')+' · '+fmt(s.dpu)+' DPU · '+number(s.n)+' деф.').join('\n');
    return h('div',{className:'ds-row',key:m.period,title:hint},
      h('span',null,month(m.period)+(current===m.period?' *':'')),
      div('ds-track',...active.map(s=>h('span',{key:s.code,style:{background:colors[s.code],width:(100*s[mode]/peak)+'%'}}))),
      h('strong',null,!m.units?'—':mode==='share'&&shop==='ALL'?fmt(m.dpu)+' DPU':fmt(value,mode)));
  });
  return h(React.Fragment,null,
    div('ds-card',
      div('ds-line',h('h3',null,title),data.end===current&&h('small',null,'* Текущий месяц ещё не завершён')),
      div('ds-stats',metric('DPU OFF',fmt(t.dpu)),metric('Автомобили',number(t.units)),metric('Дефекты',number(t.defects))),
      table(['Цех','Дефекты','Вклад в DPU','Доля дефектов','Распределение'],[...t.shops].sort((a,b)=>b.n-a.n).map(s=>[
        h('strong',null,dot(s.code),labels[s.code]),number(s.n),fmt(s.dpu),h('strong',null,fmt(s.share,'share')),
        div('ds-track',h('span',{style:{width:(100*s.share)+'%',background:colors[s.code]}}))])),
      h('small',null,'Вклад в DPU = дефекты цеха / все автомобили. Доля = дефекты цеха / все дефекты. Без привязки учитываются в итоге.')),
    div('ds-card',
      div('ds-line',h('h3',null,'Динамика по месяцам'),div('ds-actions',...Object.keys(modes).map(k=>btn(modes[k],()=>setMode(k),mode===k)))),
      div('ds-actions ds-legend',btn('Все цеха',()=>setShop('ALL'),shop==='ALL'),...Object.keys(labels).map(c=>
        h('button',{key:c,type:'button','aria-pressed':shop===c,onClick:()=>setShop(shop===c?'ALL':c)},dot(c),labels[c]))),
      div('ds-line ds-note',h('span',null,shop==='ALL'?'Выберите цех, чтобы проследить его динамику':labels[shop]+' · '+modes[mode]),
        h('span',null,mode==='share'&&shop==='ALL'?'Общий DPU':modes[mode])),
      ...history,
      h('small',null,'Прочерк означает отсутствие данных для расчёта. Наведите курсор на месяц для подробностей.')),
    div('ds-card',h('h3',null,'По месяцам · '+modes[mode]),
      table(['Месяц','Авто','Дефекты','DPU',...Object.values(labels)],data.monthly.map(m=>[
        month(m.period)+(m.period===current?' *':''),number(m.units),number(m.defects),fmt(m.dpu),...m.shops.map(s=>m.units?fmt(s[mode],mode):'—')])) ,
      h('small',null,'Месяц определяется по первому CPFinal с началом суток в 07:50. История пересчитывается по действующему справочнику.')));
}
export default function DpuShops(){
  const ranges=presets(),current=ranges['Текущий месяц'][0];
  const [draft,setDraft]=useState(()=>({start:ranges['12 полных месяцев'][0],end:ranges['12 полных месяцев'][1],model:'ALL'}));
  const [query,setQuery]=useState(draft);
  const [data,setData]=useState(null);
  const [error,setError]=useState('');
  const pending=!data&&!error;
  const changed=Object.keys(query).some(k=>draft[k]!==query[k]);
  useEffect(()=>{
    const controller=new AbortController();
    request('/api/dpu-by-shop?'+new URLSearchParams(query),{signal:controller.signal,cache:'no-store'})
      .then(result=>{if(!controller.signal.aborted)setData(result);})
      .catch(e=>{if(!controller.signal.aborted)setError(e.message);});
    return ()=>controller.abort();
  },[query]);
  function apply(next){
    setDraft(next);setError('');setData(null);setQuery({...next});
  }
  const input=(key,label)=>h('label',null,label,h('input',{type:'month',required:true,value:draft[key],min:'2000-01',max:current,
    onChange:e=>setDraft({...draft,[key]:e.target.value})}));
  return div('ds',
    div('ds-card',
      div('ds-actions',...Object.entries(ranges).map(([name,[start,end]])=>
        btn(name,()=>apply({...draft,start,end}),draft.start===start&&draft.end===end))),
      h('form',{onSubmit:e=>{e.preventDefault();apply(draft);}},
        input('start','С'),input('end','По'),
        h('label',null,'Модель',h('select',{value:draft.model,onChange:e=>setDraft({...draft,model:e.target.value})},
          ...models.map(m=>h('option',{key:m,value:m},modelName(m))))),
        h('button',{className:'ds-go',type:'submit',disabled:pending&&!changed},changed?'Применить':'Обновить')),
      changed&&h('small',null,'Фильтры изменены. Нажмите «Применить» для пересчёта.')),
    pending&&div('ds-card','Загружаем данные CPFinal и дефекты…'),
    error&&h('p',{role:'alert'},error),
    data&&h(Results,{data,current}));
}
