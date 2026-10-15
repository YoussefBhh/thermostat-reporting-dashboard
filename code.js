
function typeN(id){
  let el=document.getElementById(id);
  el.contentEditable=true;
  el.focus();
  el.onblur = () => {
    let value=el.innerText;
    value=value.replace(/[^0-9]/g, "");
    el.innerText=value;
    el.contentEditable = false;
    el.onblur = null;  
    el.onkeypress = null; 
    el.oninput = null;      
  };
  el.onkeypress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();           
      el.blur();                     
    }
  };
}

//pourcentage
function typeP(id){
  let el=document.getElementById(id);
  el.contentEditable=true;
  el.focus();
  el.onblur = () => {
    let value=el.innerText;
    value=value.replace(/[^0-9]/g, "");
    if (Number(value)>100) value=100;
    el.innerText=value+"%";
    el.contentEditable = false;
    el.onblur = null;  
    el.onkeypress = null; 
    el.oninput = null;      
  };
  el.onkeypress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();           
      el.blur();                     
    }
  };
}
//semaine
function typeS(id){
  let el=document.getElementById(id);
  el.contentEditable=true;
  el.focus();
  el.onblur = () => {
    let value=el.innerText;
    value=value.replace(/[^0-9]/g, "");
    el.innerText="SEMAINE N°"+value;
    el.contentEditable = false;
    el.onblur = null;  
    el.onkeypress = null; 
    el.oninput = null;      
  };
  el.onkeypress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();           
      el.blur();                     
    }
  };
}

//dark mode
const toggle=document.getElementById("darkModeToggle");
toggle.addEventListener("change",()=> {
document.body.classList.toggle("dark",toggle.checked);})

const darkModeEnabled = localStorage.getItem("darkMode") === "true";
toggle.checked = darkModeEnabled;
document.body.classList.toggle("dark", darkModeEnabled);

toggle.addEventListener("change", () => {
  const isDark = toggle.checked;
  document.body.classList.toggle("dark", isDark);
  localStorage.setItem("darkMode", isDark); // Save preference
});


//dark mode courbe 





 //courbe code 
const canvas = document.getElementById('graphique');
const ctx=canvas.getContext("2d");
function isDarkModeActive() {
  return document.body.classList.contains("dark");
}

// Chart.js background plugin
const backgroundPlugin = {
  id: 'customCanvasBackgroundColor',
  beforeDraw: (chart) => {
    const ctx = chart.canvas.getContext('2d');
    ctx.save();
    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = isDarkModeActive() ? '#ffffff' : '#ffffff00'; // White in dark mode
    ctx.fillRect(0, 0, chart.width, chart.height);
    ctx.restore();
  }
};

Chart.defaults.color = '#000000';
let chart;
let chartData = [];
let point;
fetch("data.json")
  .then(res=> res.json())
  .then(data =>{
    const initialPositions = data.chartPosition;
    chartData = initialPositions.map(p => ({ x: p.x, y: p.y }));
    chart = new Chart(ctx, {
      type: 'line',
      data: {
        datasets: [{
          label: 'Date',
          data:chartData,
          backgroundColor: '#324f9e',
          borderColor:'#324f9e',
          pointRadius: 2,
          pointHoverRadius: 10,
          borderWidth:3,
          fill:false,
          tension:0.3
       }] 
     },
      options: {
        responsive: true,
        layout: {
          padding: {
            top: 20,
            bottom: 20
          }
        },  
        plugins: {
          legend:{
            display:false,
          },
          title: {
            display: true,
            text: 'Nombre d\'installation',
            font: {
              size: 20,
              weight: 'bold'
            },
            padding: {
              top: 10,
              bottom: 10
            }
          },
          tooltip: { 
            callbacks: {
              label: function(context) {
                const labels = ["JUIL","AOÛT","SEPT","OCT","NOV"];
                const index = Math.round(context.parsed.x / 30);
                const dateLabel = labels[index] || '';
                return `${dateLabel}: ${context.parsed.y.toFixed(2)}`;
             },
              // Remove the default afterBody that shows X value
              afterBody: function() {
                return null; // This removes the X value display
              }
            }
         }
       },
        scales: {
          y: {
            grid: {
            color: 'black',
            },
          min: 0,
          max: 260,
          beginAtZero: true,
            ticks: {
              stepSize: 20
            },
          title: {
            text: 'valeur',
            display: true,
            font: {
              size: 20,
              weight: 'bold'
            },
          }
          },
          x: {
            grid: {
            color: 'black',
            },
            type: 'linear',
            min: 0,
            max: 120,
            offset: true,
            ticks: {
              stepSize: 30,
              padding: 15,
              callback: function(value) {
                const labels = ["25-JUIL","25-AOÛT","25-SEPT","25-OCT","25-NOV"];
                const index = value / 30;
                return labels[index] || '';
              }
            },
            title: {
              text: 'Mois',
              display: true,
              font: {
                size: 20,
                weight: 'bold'
             },
            }  
          }
        }  
      },
      plugins: [backgroundPlugin]
    });
    animateChart(chart, initialPositions);
  })
toggle.addEventListener("change", () => {
  chart.update();
});  


// Simple animation function
function animateChart(chart, targetData) {
  let currentData = [];
  const duration = 1000; 
  const steps = 60; // 60 frames
  const delay = duration / steps;
  
  // Animate each point
  targetData.forEach((targetPoint, index) => {
    setTimeout(() => {
      currentData.push(targetPoint);
      chart.data.datasets[0].data = [...currentData];
      chart.update();
    }, index * (duration / targetData.length));
  });
}





  //table editable
function type(id){
  let ch = document.getElementById(id);
  ch.contentEditable = true;     
  ch.focus();                   

  ch.onblur = () => {
    ch.contentEditable = false;
    ch.onblur = null;  
    ch.onkeypress = null;       
  };

  ch.onkeypress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();           
      ch.blur();                     
    }
  };
}



// --- Helper functions ---
function saveToLocalStorage() {
  const updatedData = {
    semaine: document.getElementById("semaine").textContent,
    logEngagés: document.getElementById("logEngagés").textContent,
    logVisités: document.getElementById("logVisités").textContent,
    logAVisiter: document.getElementById("logAVisiter").textContent,
    logCompatibles: document.getElementById("logCompatibles").textContent,
    logEquipés: document.getElementById("logEquipés").textContent,
    logAEquiper: document.getElementById("logAEquiper").textContent,
    refusLocataire: document.getElementById("refusLocataire").textContent,
    PasDeConnexion: document.getElementById("PasDeConnexion").textContent,
    IncompIsolées: document.getElementById("IncompIsolées").textContent,
    avInstallations: document.getElementById("avInstallations").textContent,
    avVisitesTechniques: document.getElementById("avVisitesTechniques").textContent,
    tauxDePerte: document.getElementById("tauxDePerte").textContent,
    residence_en_cours: {}
  };

  for (let i = 1; i <= 17; i++) {
    updatedData.residence_en_cours["maison" + i] = document.getElementById("m" + i).textContent;
  }
  updatedData.chartPosition = chartData;
  localStorage.setItem("userData", JSON.stringify(updatedData));
}



// --- Page load ---
fetch("data.json")
  .then(res => res.json())
  .then(data => {
    // Fill table from JSON
    document.getElementById("semaine").textContent = data.semaine;
    document.getElementById("logEngagés").textContent = data.logEngagés;
    document.getElementById("logVisités").textContent = data.logVisités;
    document.getElementById("logAVisiter").textContent = data.logAVisiter;
    document.getElementById("logCompatibles").textContent = data.logCompatibles;
    document.getElementById("logEquipés").textContent = data.logEquipés;
    document.getElementById("logAEquiper").textContent = data.logAEquiper;
    document.getElementById("refusLocataire").textContent = data.refusLocataire;
    document.getElementById("PasDeConnexion").textContent = data.PasDeConnexion;
    document.getElementById("IncompIsolées").textContent = data.IncompIsolées;
    document.getElementById("avInstallations").textContent = data.avInstallations;
    document.getElementById("avVisitesTechniques").textContent = data.avVisitesTechniques;
    document.getElementById("tauxDePerte").textContent = data.tauxDePerte;

    for (let i = 1; i <= 17; i++) {
      document.getElementById("m" + i).textContent = data.residence_en_cours["maison" + i];
    }

    // Override with localStorage if exists
    loadFromLocalStorage();
  });

// --- Print button ---
document.getElementById("printBtn").addEventListener("click", function() {
  document.activeElement.blur(); // Commit edits

  chartData = chart.data.datasets[0].data.map(point => ({
    x: point.x,
    y: point.y
  }));
  saveToLocalStorage();          // Save latest values
  setTimeout(() => window.print(), 100); // Print after DOM update
});

window.addEventListener('resize',()=>{
  chart.resize();
  chart.update();
});


//edit points list
const editBtn = document.getElementById('editBtn');
const pointList = document.getElementById('pointList');

// Hide the list initially
pointList.style.display = 'none';

// Show/hide list when Edit button is clicked
editBtn.addEventListener('click', () => {
  pointList.style.display = pointList.style.display === 'none' ? 'block' : 'none';
});

// Function to select a point if you want additional logic
fetch("data.json")
  .then(res => res.json())
  .then(data => {
    const initialDays = [25,25,10,5,30,28];
    const initialMonths = [7,8,9,10,10,11];
    for (let i = 0; i < data.chartPosition.length; i++) {
      let pt = document.getElementById(`point${i+1}`);
      const xInput = pt.querySelector(".x");
      const yInput = pt.querySelector(".y");
      const mInput = pt.querySelector(".m");

      mInput.readOnly = true; // block typing
      let fullX = data.chartPosition[i].x;
      let month = 7;
      xInput.value = initialDays[i];
      mInput.value = initialMonths[i];
      yInput.value = data.chartPosition[i].y.toFixed(1);


      xInput.addEventListener('input', () => {
        let userX = parseFloat(xInput.value);
        if (isNaN(userX)) return;
        

        // Check for overflow/underflow
        while (userX > 30) {
          userX -= 30;
          month += 1;
          fullX += 30;
        }
        while (userX < 0) {
          userX += 30;
          month -= 1;
          fullX -= 30;
        }

        // Update inputs and chart
        fullX = (month - 7) * 30 + userX; // keep fullX in sync
        xInput.value = userX;
        mInput.value = month;
        chart.data.datasets[0].data[i].x = fullX;
        chartData[i].x = fullX;
        chart.update();
      });

      yInput.addEventListener('input', () => {
        const newY = parseFloat(yInput.value);
        if (!isNaN(newY)) {
          chart.data.datasets[0].data[i].y = newY;
          chartData[i].y = newY;
          chart.update();
        }
      });
    }
  });
// Optional: hide list if clicked outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.point-editor')) {
    pointList.style.display = 'none';
  }
});
document.getElementById("printBtn").addEventListener("click", () => {
    // 1. Prepare DATA object
    const DATA = {};
    const semaineEl = document.getElementById("semaine");
    if (semaineEl) DATA["semaine"] = semaineEl.textContent;

    document.querySelectorAll(".value").forEach(valEl => {
        const labelEl = valEl.previousElementSibling;
        const label = labelEl ? labelEl.textContent : valEl.id;
        DATA[label] = valEl.textContent;
    });

    // 2. Prepare TABLEAU object
    const TABLEAU = {};
    document.querySelectorAll("#tableau p").forEach(pEl => {
        TABLEAU[pEl.id] = pEl.textContent;
    });

    // 3. Prepare payload
    const payload = { DATA, TABLEAU };

    // 4. Send to backend
    fetch("http://localhost:3000/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) alert("Data saved successfully!");
        else console.error("Error saving data:", data);
    })
    .catch(err => console.error("Network error:", err));
});
fetch('http://localhost:3000/all')
  .then(res => res.json())
  .then(data => {
      // DATA table
      data.DATA.forEach(row => {
          const el = document.getElementById(row.NOM);
          if (el) el.textContent = row.VALUE;
      });

      // TABLEAU table
      data.TABLEAU.forEach(row => {
          const el = document.getElementById(row.NOM);
          if (el) el.textContent = row.VALUE;
      });
  })
  .catch(err => console.error(err));


