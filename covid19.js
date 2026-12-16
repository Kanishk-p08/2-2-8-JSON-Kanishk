/* JSON Demonstration Using COVID-19 Data
   Populate HTML by dynamically adding rows
 */

   async function getData()
   {
     const state = [];
     const positive = [];
     const hospitalized = [];
   
     let sumPositives = 0;
     let sumHospitialized = 0;
   
     const averages = document.querySelector('#averages'); // select element with id="averages"
   
     const data = await fetch('covid19.json')
     .then(data => data.json())
     .then(data => {
   
       for(let i = 0; i < data.length; i++)
       {
         state.push(data[i].state);
         positive.push(data[i].positive);
         hospitalized.push(data[i].hospitalizedCurrently);
   
         // increment the sum of positive cases and currently hospitalized cases
         sumPositives += data[i].positive;
         sumHospitialized += data[i].hospitalizedCurrently;
         console.log(state[i], positive[i], hospitalized[i]);
   
       }
     })
   
     const average = sumPositives / positive.length;
     console.log(`Average number of positive cases: ${Math.round(average)}`);
   
     const hospitalizedAverage = sumHospitialized / hospitalized.length;
     console.log(`Average number of currently hospitalized cases: ${Math.round(hospitalizedAverage)}`);
   
     averages.innerHTML = `
       <p>Average positive cases: ${Math.round(average)}</p>
       <p>Average number of currently hospitalized cases: ${Math.round(hospitalizedAverage)}</p>
     `;
   
     return {state, positive};
   }
   
   async function createChart()
   {
       const data = await getData()
       const lineChart = document.getElementById('lineChart');     // Get the html element that will hold the chart    
       
       const myChart = new Chart(lineChart, 
       {    
           type: 'line',
           data: 
           {                               // Define data
               labels: data.state,        // x-axis labels
               datasets: 
               [ 
                   {
                       label:    'Covid-19 Positive Cases',     // Dataset label for legend
                       data:     data.positive,    // Reference to array of y-values
                       fill:     true,           // Fill area under the linechart (true = yes, false = no)
                       backgroundColor:  'rgba(0, 0, 255, 0.2)',    // Color for data marker
                       borderColor:      'rgb(0, 0, 255)',      // Color for data marker border
                       borderWidth:      1,   // Data marker border width
                       tension:          0.3  // Curve the line between points
                   },
               ]
           },
           options: 
           {                        // Define display chart display options 
               responsive: true,             // Re-size based on screen size
               maintainAspectRatio: false,
               
               scales: 
               {                     // Display options for x & y axes
                   x: 
                   {                      // x-axis properties
                       title: 
                       {
                           display: true,
                           text: 'State',     // x-axis title
                           font: 
                           {                   // font properties
                               size: 18
                           },
                           color: 'black'
                       },
                       ticks: 
                       {
                           autoSkip: false,
                           color: 'black',
                           font: 
                           {
                               size: 9
                           }
                       },
                       grid: 
                       {                       // x-axis grid properties
                           color: '#6c767e'
                       }
                   },
                   y: 
                   {                              // y-axis properties
                       title: 
                       {
                           display: true,                          
                           text: 'COVID-19 Positive Cases',  // y-axis title
                           color: 'black',     
                           font: 
                           {
                               size: 18
                           },
                       },
                       ticks: 
                       {                  
                           //maxTicksLimit: data.positive.length / 10,    
                           font: 
                           {
                               size: 12
                           },
                           color: 'black'
                       },
                       grid: 
                       {                       // y-axis gridlines
                           color: '#6c767e'
                       }
                   }
               },
               plugins: 
               {                  // Display options for title and legend
                   title: 
                   {
                       display: true,
                       text: 'COVID-19 Positive Cases vs. State',
                       font: 
                       {
                           size: 24,
                       },
                       color: '#black',
                       padding: 
                       {
                           top: 10,
                           bottom: 30
                       }
                   }
               }
           }       
       });
   }
   
   createChart();