import React from 'react';

import { LineChart, PieChart, BarChart, axisClasses } from '@mui/x-charts';

import { Box } from '@mui/material';


const ChartContainer = ({ data, chartType, colors }) => {

  let chartSetting;

  const renderChart = () => {
        switch (chartType) {

      case 'line':

        return <LineChart 
        
                  dataset={ data }
        
                  xAxis={[{ scaleType: 'band', dataKey: 'label', tickLabelPlacement: 'middle', tickPlacement: 'middle' }]}
        
                  series={[{ dataKey: 'value', label: 'count', area: true, curve: 'linear' }]}
        
                  width={900}
        
                  height={300}

                  margin={{ left: 30, right: 30, top: 30, bottom: 30 }}
        
                  slotProps={{ legend: { hidden: true } }} 

                  sx={{ 

                    strokeWidth: "0.5px",
                    pl: 10

                    }}
                  
                />;

      case 'pie':
        {
        
          chartSetting = {
        
            innerRadius: 40,
        
            outerRadius: 140,
        
            paddingAngle: 2,
        
            //cornerRadius: 5,
        
            startAngle: -45,
        
            endAngle: 315,
        
            cx: 200,
        
            cy: 200,
        
        }

        return <PieChart series={[{

            ...chartSetting,

            ...data,

          }]}

          width={900}
        
          height={400} 

          colors={colors}

          slotProps={{
            axisLabel: {lineHeight: 5},
            legend: {
              direction: 'column',
              position: {
                vertical: 'middle',
                horizontal: 'right',
                
                
              },
              itemMarkWidth: 20,
              itemMarkHeight: 5,
              markGap: -30,
              itemGap: 10,
              
              
            }
            
            
          }}
           
          />;
      
        }
        
      case 'bar':
          {

            chartSetting = {

              yAxis: [

                {
                  label: 'Requests(count)',
                },
              
              ],
              
              sx: {
              
                [`.${axisClasses.left} .${axisClasses.label}`]: 
              
                {
              
                  transform: 'translate(10px, 0)',
              
                },
            

              
              
              },
            }

            return <BarChart 
        
                      xAxis={[{ data: data.allDates, scaleType: 'band', tickLabelPlacement: 'tick', tickPlacement: 'middle'}]}
        
                      series={data.series}
        
                      {...chartSetting}
        
                      colors={colors}
        
                      slotProps={{
        
                        legend: {

                          hidden: true
          
                        }
        
                      }}
        
                      width={900}
        
                      height={300} 

                      sx={{pl: 10}}
                
                />;
                }
      default:

        return null;

    }

  };


  return (

    <Box sx={{ width: '100%', height: '400px', margin: '20px 0' }}>

      {renderChart()}

    </Box>

  );

};


export default ChartContainer;

