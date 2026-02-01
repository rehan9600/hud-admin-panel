    // ...existing code...
  // Removed invalid top-level property declarations. Chart options are declared inside the AnalyticsComponent class below.
import { Component, ViewChild, OnInit, OnDestroy } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexStroke,
  ApexGrid,
  ApexLegend,
  ApexTooltip,
  ApexFill,
  ApexPlotOptions,
  ApexYAxis,
  ChartComponent
} from 'ng-apexcharts';

import { NgApexchartsModule } from 'ng-apexcharts';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatNativeDateModule } from '@angular/material/core';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  dataLabels: ApexDataLabels;
  stroke: ApexStroke;
  grid: ApexGrid;
  legend: ApexLegend;
  tooltip: ApexTooltip;
  fill: ApexFill;
  plotOptions: ApexPlotOptions;
  yaxis: ApexYAxis;
};

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NgApexchartsModule,
    MatDatepickerModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatNativeDateModule
  ],
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.scss']
})
export class AnalyticsComponent implements OnInit, OnDestroy {
    selectDate(date: string) {
      this.selectedDate = new Date(date);
      this.showDateDropdown = false;
    }
  @ViewChild('chart') chart: ChartComponent | undefined;
  public salesChartOptions: Partial<ChartOptions>;
  public sessionsChartOptions: Partial<ChartOptions>;
  public selectedDate: Date = new Date();
  public showDateDropdown: boolean = false;
  public conversionChartOptions: Partial<ChartOptions>;
  public avgOrderChartOptions: Partial<ChartOptions>;
  public trafficChartOptions: any;
  public topProductsChartOptions: Partial<ChartOptions>;

  constructor() {
    // Mock data for charts
    this.salesChartOptions = {
      series: [
        {
          name: '31 Jan 2026',
          data: [0, 0, 0, 600, 300, 100, 0]
        },
        {
          name: '1 Feb 2026',
          data: [0, 0, 0, 700, 400, 120, 0]
        }
      ],
      chart: {
        type: 'line',
        height: 200,
        toolbar: { show: false },
        zoom: { enabled: false }
      },
      xaxis: {
        categories: ['4am', '8am', '12pm', '4pm', '8pm', '2 Feb'],
        labels: { style: { colors: '#7fa1c7', fontSize: '13px' } }
      },
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth', width: 2 },
      grid: { show: true, borderColor: '#2e3c4d' },
      legend: { show: true, position: 'bottom', labels: { colors: '#7fa1c7' } },
      tooltip: { enabled: true },
      fill: { type: 'solid' },
    };
    this.conversionChartOptions = {
      series: [{
        name: 'Conversion Rate',
        data: [3.2, 4.1, 5.29, 4.8, 5.0, 5.29]
      }],
      chart: { type: 'line', height: 160, toolbar: { show: false }, zoom: { enabled: false } },
      xaxis: { categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], labels: { style: { colors: '#7fa1c7', fontSize: '13px' } } },
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth', width: 2 },
      grid: { show: true, borderColor: '#2e3c4d' },
      legend: { show: false },
      tooltip: { enabled: true },
      fill: { type: 'solid' }
    };
    this.avgOrderChartOptions = {
      series: [{
        name: 'Avg Order Value',
        data: [18.5, 19.2, 20.1, 21.07, 20.8, 21.07]
      }],
      chart: { type: 'line', height: 160, toolbar: { show: false }, zoom: { enabled: false } },
      xaxis: { categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], labels: { style: { colors: '#7fa1c7', fontSize: '13px' } } },
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth', width: 2 },
      grid: { show: true, borderColor: '#2e3c4d' },
      legend: { show: false },
      tooltip: { enabled: true },
      fill: { type: 'solid' }
    };
    this.trafficChartOptions = {
      series: [44, 33, 23],
      chart: { type: 'donut', height: 180 },
      labels: ['Direct', 'Referral', 'Social'],
      legend: { show: true, position: 'bottom', labels: { colors: '#7fa1c7' } },
      tooltip: { enabled: true },
      fill: { type: 'solid' }
    };
    this.topProductsChartOptions = {
      series: [{
        name: 'Units Sold',
        data: [329, 219, 125, 92, 52]
      }],
      chart: { type: 'bar', height: 160, toolbar: { show: false } },
      xaxis: { categories: ['iPhone 11 Pro Max', 'iPad Pro', 'Macbook Pro', 'iPhone SE 2', 'Apple pencil'], labels: { style: { colors: '#7fa1c7', fontSize: '13px' } } },
      dataLabels: { enabled: false },
      grid: { show: true, borderColor: '#2e3c4d' },
      legend: { show: false },
      tooltip: { enabled: true },
      fill: { type: 'solid' }
    };
    this.sessionsChartOptions = {
      series: [
        {
          name: '31 Jan 2026',
          data: [10, 30, 60, 120, 80, 40, 60]
        },
        {
          name: '1 Feb 2026',
          data: [20, 40, 80, 140, 100, 60, 80]
        }
      ],
      chart: {
        type: 'line',
        height: 200,
        toolbar: { show: false },
        zoom: { enabled: false }
      },
      xaxis: {
        categories: ['4am', '8am', '12pm', '4pm', '8pm', '2 Feb'],
        labels: { style: { colors: '#7fa1c7', fontSize: '13px' } }
      },
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth', width: 2 },
      grid: { show: true, borderColor: '#2e3c4d' },
      legend: { show: true, position: 'bottom', labels: { colors: '#7fa1c7' } },
      tooltip: { enabled: true },
      fill: { type: 'solid' }
    };
  }

  toggleDateDropdown() {
    this.showDateDropdown = !this.showDateDropdown;
  }

  ngOnInit(): void {
    document.addEventListener('click', this.handleClickOutside.bind(this));
  }

  ngOnDestroy(): void {
    document.removeEventListener('click', this.handleClickOutside.bind(this));
  }

  handleClickOutside(event: MouseEvent) {
    if (!event) return;
    const target = event.target as HTMLElement;
    if (!target || !target.closest('.date-dropdown')) {
      this.showDateDropdown = false;
    }
  }
}
