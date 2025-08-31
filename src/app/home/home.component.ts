  import { Component, OnInit } from '@angular/core';
import { RouterModule,Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import {NgxEchartsModule,NGX_ECHARTS_CONFIG} from 'ngx-echarts'
import { EChartsOption } from 'echarts';
import * as echarts from 'echarts';
import { generate } from 'rxjs';
import { positionElement } from 'echarts/types/src/util/layout.js';


@Component({
  selector: 'app-home',
  standalone:true,
  imports: [
    RouterModule,
     NgxEchartsModule,
    CommonModule
  ],
  providers:[
    {
      provide:NGX_ECHARTS_CONFIG,
      useValue:{echarts}
    }
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
  title = 'dashboard_2';

  gaugeChartOption!: EChartsOption
  barChartOption!: EChartsOption
  lineChartOption!: EChartsOption
  energybarChartOption!: EChartsOption
  areaChartOption!: EChartsOption

 constructor(public router: Router){
}

ngOnInit(): void {
  this.generateGauge()
  this.generateBar()
  this.generateLine()
  this.generateenergyBar()
  this.generateArea()
}
generateArea(){
  this.areaChartOption = {
    backgroundColor: '#1F2B32',
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross',
      label: { backgroundColor: '#6a7985' }
    }
  },
 
  grid: { left: '14%', right: '5%', bottom: '20%', containLabel: false },
  xAxis: [
    {
      type: 'category',
      name:'Time',
      nameLocation:'middle',
      nameGap:30,
      boundaryGap: false,
      data: ['6:00 AM', '9:00 AM', '12:00 PM', '3:00 PM', '6:00 PM', '9:00 PM'],
      axisLine: { lineStyle: { color: '#aaa' } },
      axisLabel: { color: '#aaa' }
      
    }
  ],
  yAxis: [
    {
      type: 'value',
      name:'Load Percentage',
      nameLocation:'middle',
      nameGap:50,
      axisLine: { lineStyle: { color: '#aaa' } },
      axisLabel: { color: '#aaa', formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#444' } }
    }
  ],
  series: [
    {
      name: 'Load Amount',
      type: 'line',
      smooth: true,
      stack: '',
     
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
          { offset: 0.12, color: '#D75117' },
          { offset: 0.37, color: '#D7AC50' },
          { offset: 0.64, color: '#609A4A' }

        ])
      },
      data: [80, 85, 88, 82, 70, 75],
    },


  ] 
  }
}
generateenergyBar(){
  this.energybarChartOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '10%',
      right: '4%',
      bottom: '10%',
      top:'9%',
      // containLabel:true
    },
    xAxis: [
      {
        type: 'category',
        data: ['12:00 AM', '1:00 AM','2:00 AM','3:00 AM','4:00 AM','5:00AM','6:00 AM','7:00 AM','8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 AM', '2:00 PM ', '3:00 PM', '4:00 PM ', '5:00 PM', '6:00 PM','7:00 PM','8:00 PM'],
        axisTick: {
          alignWithLabel: true
        },
        axisLine:{
          show:true,
          lineStyle:{
            color:'#FFFFFF'
          }
        },
        axisLabel:{
          show:true,
            color:'#FFFFFF'
        },
        splitLine: {
          show: true,
          lineStyle: {
            type: 'dashed',
           color: '#FFFFFF'
          }
        }
      }
    ],
    yAxis: [
      {
        type: 'value',
        name: 'Energy (kWh)',
        nameLocation:'middle',
        nameGap:40,
        axisLine:{
          show:true,
          lineStyle:{
            color:'#FFFFFF'
          }
        },
        splitLine: {
          show: true,
          lineStyle: {
            type: 'dashed',
           color: '#FFFFFF'
          }
        }
      }
    ],
    series: [
      {
        name: 'Energy',
        type: 'bar',
        color:'#C38C00',
        barWidth: '60%',
        data: [56, 65, 69, 72, 67, 85, 39,45,50, 55,67,76,83, 87, 79, 60, 39,45,57, 55,75,13,19, 16, 67, 30, 39,45,50, 55,]
      }
    ]
  }
}
generateLine(){
  this.lineChartOption = {
    xAxis: {
      type: 'category',
      name:'Time',
      nameLocation:'middle',
      nameGap:30,
      data: ['12:00 AM', '','3:00 AM', ' ', '6:00 AM', ' ', '9:00 AM',' ', '10:00 AM', ' ',  '1:00 PM', ' ','3:00 PM'],
      axisLine: {
        show: true,
        lineStyle:{
          color:'#FFFFFF'
         },
      },
      axisLabel:{
        show:true,
          color:'#FFFFFF'
      },
      splitLine: {
        show: true,
        lineStyle: {
          type: 'dashed',

          color: '#FFFFFF'
        }
      }
    },
    yAxis: {
      type: 'value',
      name:'Power (kW)',
      nameLocation:'middle',
      nameGap:30,
      nameTextStyle:{
        color:'#FFFFFF'
      },
      position: 'left', // Optional: y-axis is left by default
      axisLine: {
        show: true,
        lineStyle:{
         color:'#FFFFFF'
        },
      
      },
      axisLabel: {
        show:true,
         color: '#FFFFFF'
      },
      splitLine: {
        show: true,
        lineStyle: {
          type: 'dashed',
          color: '#FFFFFF'
        }
      },
      
    },
    grid: {
      right: '2%',
      left: '7.5%',
      top:'10%',
      bottom:'20%',
    },
    series: [
      {
        data:[ 20,35, 60, 75, 30, 45, 71, 26, 82,65,35, 87, 45, 35, 42, 55, 35, 23, 21, 15,34, 55,69,53],
        type: 'line',
        smooth: true
      }
    ]
  }
}
generateBar(){
  const colors = ['#94C002', '#FF6666', '#D9D9D9'];
  this.barChartOption = {
    title:{
    text:'Total Consumptions',
    textStyle:{
      color:'white',
      fontSize:'16',
      fontWeight:'normal',
    }
    },
    color: colors,
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' }
    },
    grid: {
      right: '22%',
      left:'10%',
      top:'25%',
      bottom:'20%'
    },
    toolbox: {
      feature: {
        dataView: { show: false, readOnly: false },
        restore: { show: false },
        saveAsImage: { show: false }
      }
    },
    legend: {
      right:'0',
      textStyle:{
        color:'white'
         },
      data: ['Fuel', 'Power', 'Efficiency']
    },
    xAxis: [
      {
        type: 'category',
        name:'Time',
        nameLocation:'middle',
        nameGap:35,
        nameTextStyle:{
          color:'#FFFFFF'
        },
        axisTick: { alignWithLabel: true },
        axisLabel:{
          color:'white'
        },

        splitLine: {
          show: true,
          lineStyle: {
            type: 'dashed',
            color: '#ccc'
          }
        },
        data: ['6:00 AM', ' ', '9:00 AM', ' ', '12:00 PM', '', '3:00 PM', ' ', '6:00 PM', ' ', '9:00 PM', ' ', '12:00 AM']
        
      }
    ],
    yAxis: [
      {
        type: 'value',
        name: 'Fuel',
        position: 'right',
        alignTicks: true,
        nameTextStyle:{
        padding:[0,0,0,35]
        },
        axisLine: {
          show: true,
          lineStyle: { color: colors[0] }
        },
        axisLabel: {
          formatter: '{value}L'
        }
      },
      {
        type: 'value',
        name: 'Power',
        position: 'right',
        alignTicks: true,
        nameTextStyle:{
          padding:[0,0,0,35]
          },
        offset: 50,
        axisLine: {
          show: true,
          lineStyle: { color: colors[1] }
        },
        axisLabel: {
          formatter: '{value} kWh'
        }
      },
      {
        type: 'value',
        name: 'Efficiency',
        position: 'left',
        alignTicks: true,
        axisLine: {
          show: true,
          lineStyle: { color: colors[2] }
        },
        axisLabel: {
          formatter:'{value}%'
        }
      }
    ],
    series: [
      {
        name: 'Fuel',
        type: 'bar',
        data: [65, 71.3, 75.4, 79.9, 82.3, 66.4, 73.3, 75.4, 69.3, 76.7, 78.3, 69.9, 79.7]
      },
      {
        name: 'Power',
        type: 'bar',
        yAxisIndex: 1,
        data: [67, 72.3, 78.4, 81.2, 83.3, 67.4, 76.3, 76.4, 70.3, 77.7, 74.3, 70.9, 78.7]
      },
      {
        name: 'Efficiency',
        type: 'line',
        yAxisIndex: 2,
        data: [76.1, 74.5, 78, 79.8, 84.1, 80.3, 78, 79.6, 79.2, 81.2, 82, 83.7, 79.78, 83.2]
      }
    ]
  };
}
  
  
  
  generateGauge(){
    this.gaugeChartOption={
      series: [
        {
          type: 'gauge',
          center: ['40%', '38%'],
          startAngle: 240,
          endAngle: -60,
          min: 0,
          max: 200,
          splitNumber: 10,
          itemStyle: {
            color: '#A8C300'
          
          },
          progress: {
            show: true,
            width: 20
          },
    
          pointer: {
            show: false
          },
          axisLine: {
            lineStyle: {
              width: 20,
              color: [
                       [1, '#474E66'],
                     ]           //as [number, string][] this is  very important for change background color.
           }
          },
          axisTick: {
            show:false
            // distance: -45,
            // splitNumber: 5,
            // lineStyle: {
            //   width: 2,
            //   color: '#999'
            // }
          },
          splitLine: {
            show:false
            // distance: -52,
            // length: 14,
            // lineStyle: {
            //   width: 3,
    
    
            //   color: '#999'
            // }
          },
          axisLabel: {
            show:false
            // distance:-20,
            // color: '#999',
            // fontSize: 20
          },
          anchor: {
            show: false
          },
          title: {
            show: false
          },
          detail: {
            valueAnimation: true,
            width: '60%',
            lineHeight: 40,
            borderRadius: 8,
            offsetCenter: [0, '120%'],
            fontSize: 15,
            fontWeight: 'bolder',
            formatter: '{value} kW',
            color: '#fff'
          },
          data: [
            {
              value: 152.1
            }
          ]
        },
     
      ]
    }
  }

}

 
 
