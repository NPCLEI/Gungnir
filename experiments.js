(() => {
  const buttons=$$('#bench-groups button');
  const clips=[9050,5050,4000], frames=[1962479,1251161,711318];
  let index=0;
  function render(){
    const rows=benchmark[index], ours=rows[rows.length-1];
    const commands={'Full body':'全身参考','Six poses':'六个位姿','Wrist pose':'腕部位姿','Fixed wrist rot.':'固定腕部朝向','One XYZ':'单个 XYZ','Wrist adapter':'腕部适配器','Ankle pose':'踝部位姿','Pelvis + feet':'骨盆与双足'};
    buttons.forEach((button,i)=>{
      button.classList.toggle('active',index===i);
      button.setAttribute('aria-pressed',String(index===i));
    });
    $('#bench-count').textContent=clips[index].toLocaleString('en')+tr(' clips · ',' 段 · ')+frames[index].toLocaleString('en')+tr(' scheduled frames',' 个计划帧');
    const metrics=[[ours[5]+' cm',tr('Mean world error','平均世界坐标误差')],[ours[6]+' cm',tr('95th percentile','第 95 百分位误差')],[ours[11]+'%',tr('All frames within 10 cm','全部计划帧中误差 ≤ 10 cm')]];
    $('.bench-summary').replaceChildren(...metrics.map(([value,label])=>{
      const line=document.createElement('div'), b=document.createElement('strong');
      b.textContent=value;line.append(b,label);return line;
    }));
    $('#bench-table tbody').replaceChildren(...rows.map(row=>{
      const r=document.createElement('tr');
      for(const col of [0,1,2,5,6,7,8,9,10,11]){
        const cell=r.insertCell(), value=row[col];
        cell.textContent=col===1&&zh?commands[value]||value:value+(col===2||col>=7?'%':'');
      }
      return r;
    }));
  }
  buttons.forEach((b,i)=>b.onclick=()=>{index=i;render()});
  document.addEventListener('translation',render);
  render();
})();
