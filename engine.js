function analyze(){
  const h=+document.getElementById("h").value;
  const cover=+document.getElementById("cover").value;
  const db=+document.getElementById("db").value;
  const fc=+document.getElementById("fc").value;
  const Wu=+document.getElementById("wu").value;
  const Lx=+document.getElementById("lx").value;
  const Ly=+document.getElementById("ly").value;
  const colType=document.getElementById("columnType").value;

  const d=h-cover-db/2;
  let bo;
  if(colType.includes("rect")){
    bo=colType==="rect_interior"?2*(0.4+0.4+4*d):
       colType==="rect_edge"?2*0.4+0.4+4*d:0.4+0.4+2*d;
  } else {
    bo=d*6; 
  }

  let Vu=colType.includes("interior")?Wu*(Lx*Ly):
         colType.includes("edge")?0.5*Wu*(Lx*Ly):
         0.25*Wu*(Lx*Ly);

  let Vc=0.33*Math.sqrt(fc)*bo*d;
  let phiVc=0.75*Vc;

  let status,reason,solution,color;
  if(Vu<=phiVc){
    status="SAFE"; reason="Shear capacity sufficient"; solution="No action"; color=0x2ecc71;
  }else{
    status="UNSAFE"; reason="Vu > φVc (Punching Shear)"; solution="Increase slab thickness or shear reinforcement"; color=0xe74c3c;
  }

  document.getElementById("result").innerHTML=`<b>Status:</b> ${status}<br>Vu=${Vu.toFixed(1)} | φVc=${phiVc.toFixed(1)}`;
  document.getElementById("warning").innerHTML=`<b>Reason:</b> ${reason}<br><b>Solution:</b> ${solution}`;

  slab.material.color.setHex(color);

  const ctx = document.getElementById('resultChart').getContext('2d');
  if(window.myChart) window.myChart.destroy();
  window.myChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Start','Mid','End'],
      datasets: [
        {label:'Vu (kN)',data:[Vu*0.5,Vu,Vu*1.2],borderColor:'red',fill:false},
        {label:'φVc (kN)',data:[phiVc*0.5,phiVc,phiVc*1.2],borderColor:'green',fill:false}
      ]
    },
    options:{responsive:true,plugins:{legend:{position:'top'}},scales:{y:{beginAtZero:true}}}
  });
}
