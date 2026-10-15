
//mouving point code
function initDragging(){
  let isDragging=false;
  const point=chart.data.datasets[0].data[0];
  const pointRadius=10;
  canvas.addEventListener('mousedown',(e)=>{
    const pointPixelX = chart.scales.x.getPixelForValue(point.x);
    const pointPixelY=chart.scales.y.getPixelForValue(point.y);
    const dx= e.offsetX-pointPixelX;
    const dy=e.offsetY-pointPixelY;
    const distance=Math.sqrt(dx*dx+dy*dy);
    if (distance-(pointRadius+5)<0){
      isDragging=true;
    }
  });
  
  canvas.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    const newX = chart.scales.x.getValueForPixel(e.offsetX);
    const newY = chart.scales.y.getValueForPixel(e.offsetY);
    
    // Update point position
    point.x = newX;
    point.y = newY;
    
    chart.update('none');
  });

  canvas.addEventListener('mouseup', () => {
    isDragging = false;
  });

  canvas.addEventListener('mouseleave', () => {
    isDragging = false;
  });
}
//css
//-webkit-appearance: none;  /* Safari & Chrome */
//  -moz-appearance: none;     /* Firefox */
//  appearance: none;  //