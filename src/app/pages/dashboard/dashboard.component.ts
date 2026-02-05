interface StatCard {
  title: string;
  value: string;
  delta: string;
  meta: { icon: string; text: string; style?: 'solid' | 'brands' }[];
  icon: string;
  chartType: 'bar' | 'line' | 'donut';
}

interface CountryTraffic {
  country: string;
  visits: string;
  percent: string;
}

interface ProductRow {
  rank: number;
  sku: string;
  name: string;
  price: string;
  qty: number;
  revenue: string;
  profit: string;
  trend: string;
}
import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import ApexCharts, { type ApexOptions } from 'apexcharts';
import jsVectorMap from 'jsvectormap';
import 'jsvectormap/dist/maps/world.js';
import { Subscription, skip } from 'rxjs';
import { ThemeService } from '../../core/theme/theme.service';

interface StatCard {
  title: string;
  value: string;
  delta: string;
  meta: { icon: string; text: string; style?: 'solid' | 'brands' }[];
  icon: string;
  chartType: 'bar' | 'line' | 'donut';
}

interface CountryTraffic {
  country: string;
  visits: string;
  percent: string;
}

interface ProductRow {
  rank: number;
  sku: string;
  name: string;
  price: string;
  qty: number;
  revenue: string;
  profit: string;
  trend: string;
}

interface ActivityItem {
  icon: string;
  title: string;
  time: string;
}

interface UsageCard {
  title: string;
  chartId: string;
  value: number;
  metric: string;
  subtitle: string;
  details?: { label: string; value: string }[];
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements AfterViewInit, OnDestroy {
  // ...existing code...
  settingsPanelOpen = false;

  toggleSettingsPanel() {
    this.settingsPanelOpen = !this.settingsPanelOpen;
  }
  // Helper to get CSS variable with fallback
  private getCssVar(styles: CSSStyleDeclaration, name: string, fallback: string): string {
    const value = styles.getPropertyValue(name).trim();
    return value || fallback;
  }

  // Helper to convert color to rgb string
  private colorToRgb(value: string): string {
    const normalized = value.trim();
    if (normalized.startsWith('rgb')) {
      const match = normalized.match(/rgba?\(([^)]+)\)/i);
      if (match) {
        return match[1].split(',').slice(0, 3).map((val) => val.trim()).join(',');
      }
    }
    if (normalized.startsWith('#')) {
      const hex = normalized.replace('#', '');
      const fullHex = hex.length === 3 ? hex.split('').map((c) => `${c}${c}`).join('') : hex;
      const bigint = parseInt(fullHex, 16);
      const r = (bigint >> 16) & 255;
      const g = (bigint >> 8) & 255;
      const b = bigint & 255;
      return `${r},${g},${b}`;
    }
    return '255,255,255';
  }
  // HUD Settings Panel State
  currentTheme: 'dark' | 'light' = 'dark';
  direction: 'ltr' | 'rtl' = 'ltr';
  themeColors: string[] = [
    '#e573c0', '#ff6b6b', '#ffd93b', '#6bcf63',
    '#38bdf8', '#4f8cff', '#b197fc', '#ced4da'
  ];
  currentColor: string = this.themeColors[4];
  themeCovers: string[] = [
    '/assets/hud/images/cover/cover-thumb-1.jpg',
    '/assets/hud/images/cover/cover-thumb-2.jpg',
    '/assets/hud/images/cover/cover-thumb-3.jpg',
    '/assets/hud/images/cover/cover-thumb-4.jpg',
    '/assets/hud/images/cover/cover-thumb-5.jpg',
    '/assets/hud/images/cover/cover-thumb-6.jpg',
    '/assets/hud/images/cover/cover-thumb-7.jpg',
    '/assets/hud/images/cover/cover-thumb-8.jpg',
    '/assets/hud/images/cover/cover-thumb-9.jpg'
  ];
  currentCover: string = this.themeCovers[0];

  statCards: StatCard[] = [
    {
      title: 'STORE SALES',
      value: '4.2m',
      delta: '33.3% more than last week',
      meta: [
        { icon: 'fa-user', text: '45.5% new visitors' },
        { icon: 'fa-xmark', text: '3.25% bounce rate' }
      ],
      icon: 'fa-store',
      chartType: 'bar'
    },
    {
      title: 'NEW MEMBERS',
      value: '$35.2K',
      delta: '20.4% more than last week',
      meta: [
        { icon: 'fa-cart-shopping', text: '33.5% new orders' },
        { icon: 'fa-dollar-sign', text: '6.21% conversion rate' }
      ],
      icon: 'fa-user-plus',
      chartType: 'line'
    },
    {
      title: 'BANDWIDTH',
      value: '4,490',
      delta: '59.5% more than last week',
      meta: [
        { icon: 'fa-facebook', text: '45.5% from facebook', style: 'brands' },
        { icon: 'fa-youtube', text: '15.25% from youtube', style: 'brands' }
      ],
      icon: 'fa-wifi',
      chartType: 'donut'
    }
  ];

  serverStats = {
    title: 'SERVER STATS',
    value: '4.5TB',
    delta: '5.3% more than last week',
    meta: ['10.5% from total usage', '2MB per visit']
  };

  trafficByCountry: CountryTraffic[] = [
    { country: 'FRANCE', visits: '13,849', percent: '40.79%' },
    { country: 'SPAIN', visits: '3,216', percent: '9.79%' },
    { country: 'MEXICO', visits: '1,398', percent: '4.26%' },
    { country: 'UNITED STATES', visits: '1,090', percent: '3.32%' },
    { country: 'BELGIUM', visits: '1,045', percent: '3.18%' }
  ];

  topProducts: ProductRow[] = [
    {
      rank: 1,
      sku: 'SKU90400',
      name: 'Huawei Smart Watch',
      price: '$399.00',
      qty: 129,
      revenue: '$51,471',
      profit: '$15,441',
      trend: 'fa-caret-up'
    },
    {
      rank: 2,
      sku: 'SKU85999',
      name: 'Nike Shoes Black Version',
      price: '$99.00',
      qty: 108,
      revenue: '$10,692',
      profit: '$5,346',
      trend: 'fa-caret-up'
    },
    {
      rank: 3,
      sku: 'SKU20400',
      name: 'White Sony PS4',
      price: '$599',
      qty: 72,
      revenue: '$43,128',
      profit: '$4,312',
      trend: 'fa-caret-up'
    },
    {
      rank: 4,
      sku: 'SKU19299',
      name: 'Apple Watch Series 5',
      price: '$1,099',
      qty: 53,
      revenue: '$58,247',
      profit: '$2,912',
      trend: 'fa-caret-up'
    },
    {
      rank: 5,
      sku: 'SKU19299',
      name: 'Black Nikon DSLR',
      price: '$1,899',
      qty: 50,
      revenue: '$90,950',
      profit: '$2,848',
      trend: 'fa-caret-up'
    }
  ];

  activityLog: ActivityItem[] = [
    { icon: 'fa-box', title: 'You have sold an item - $1,299', time: 'just now' },
    { icon: 'fa-user-plus', title: 'New customer registered', time: '2 minutes ago' },
    { icon: 'fa-circle-info', title: 'System memory usage updated', time: '5 minutes ago' },
    { icon: 'fa-cloud-arrow-up', title: 'Server backup completed', time: '10 minutes ago' }
  ];

  usageCards: UsageCard[] = [
    {
      title: 'MEMORY USAGE',
      chartId: 'chart-memory',
      value: 68,
      metric: '68%',
      subtitle: 'Last updated 1 min ago'
    },
    {
      title: 'CPU USAGE',
      chartId: 'chart-cpu',
      value: 42,
      metric: '42%',
      subtitle: 'Last updated 1 min ago'
    },
    {
      title: 'DISK USAGE',
      chartId: 'chart-disk',
      value: 78,
      metric: '20.04 / 256 GB',
      subtitle: 'Last updated 1 min ago',
      details: [
        { label: 'DISK C', value: '19.56GB' },
        { label: 'DISK D', value: '0.50GB' }
      ]
    },
    {
      title: 'BANDWIDTH',
      chartId: 'chart-bandwidth',
      value: 84,
      metric: '83.76GB / 10TB',
      subtitle: 'Last updated 1 min ago',
      details: [
        { label: 'HTTP', value: '35.47GB' },
        { label: 'FTP', value: '1.25GB' }
      ]
    }
  ];

  private charts: ApexCharts[] = [];
  private themeSub?: Subscription;
  private map: any;
  private subscriptions = new Subscription();

  constructor(private readonly themeService: ThemeService) {
    // Load from localStorage if available
    const savedTheme = localStorage.getItem('hud-theme-mode');
    if (savedTheme === 'light' || savedTheme === 'dark') this.currentTheme = savedTheme;
    const savedDir = localStorage.getItem('hud-theme-dir');
    if (savedDir === 'rtl' || savedDir === 'ltr') this.direction = savedDir;
    const savedColor = localStorage.getItem('hud-theme-color');
    if (savedColor && this.themeColors.includes(savedColor)) this.currentColor = savedColor;
    const savedCover = localStorage.getItem('hud-theme-cover');
    if (savedCover && this.themeCovers.includes(savedCover)) this.currentCover = savedCover;
    this.applyThemeSettings();
  }

  setTheme(theme: 'dark' | 'light') {
    this.currentTheme = theme;
    localStorage.setItem('hud-theme-mode', theme);
    this.applyThemeSettings();
  }

  setDirection(dir: 'ltr' | 'rtl') {
    this.direction = dir;
    localStorage.setItem('hud-theme-dir', dir);
    document.body.dir = dir;
  }

  setThemeColor(color: string) {
    this.currentColor = color;
    localStorage.setItem('hud-theme-color', color);
    document.documentElement.style.setProperty('--accent', color);
  }

  setThemeCover(cover: string) {
    this.currentCover = cover;
    localStorage.setItem('hud-theme-cover', cover);
    document.body.style.backgroundImage = `url('${cover}')`;
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundPosition = 'center';
  }

  private applyThemeSettings() {
    document.body.classList.toggle('theme-light', this.currentTheme === 'light');
    document.body.dir = this.direction;
    document.documentElement.style.setProperty('--accent', this.currentColor);
    document.body.style.backgroundImage = `url('${this.currentCover}')`;
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundPosition = 'center';
  }

  ngAfterViewInit(): void {
    // Prevent right-click context menu on settings images and swatches
    const selectors = [
      '.hud-settings-mode img',
      '.hud-settings-color',
      '.hud-settings-cover',
      '.hud-settings-cover img'
    ];
    selectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        el.addEventListener('contextmenu', (e) => e.preventDefault());
      });
    });
    // Dashboard logic
    this.renderDashboard();
    this.subscriptions.add(
      this.themeService.theme$.pipe(skip(1)).subscribe(() => {
        requestAnimationFrame(() => this.renderDashboard());
      })
    );
    this.themeSub = this.themeService.theme$.subscribe(theme => {
      this.destroyMap();
      this.renderTrafficByCountryMap();
    });
    this.renderTrafficByCountryMap();
  }

  ngOnDestroy(): void {
    this.destroyCharts();
    this.destroyMap();
    this.subscriptions.unsubscribe();
    if (this.themeSub) {
      this.themeSub.unsubscribe();
    }
  }

  private destroyCharts(): void {
    this.charts.forEach((chart) => chart.destroy());
    this.charts = [];
  }

  private renderDashboard(): void {
    this.destroyCharts();
    this.destroyMap();
    this.configureApexTheme();
    this.renderStatCharts();
    this.renderServerChart();
    this.renderTrafficAnalyticsChart();
    this.renderUsageCharts();
    this.renderTrafficSourceChart();
    this.renderWorldMap();
  }

  private configureApexTheme(): void {
    const bodyStyles = getComputedStyle(document.body);
    const bodyColor = this.getCssVar(bodyStyles, '--text', '#e2e8f0');
    const theme = this.getCssVar(bodyStyles, '--accent', '#38bdf8');
    const bodyColorRgb = this.colorToRgb(bodyColor);
    const themeRgb = this.colorToRgb(theme);
    const bodyFontfamily = bodyStyles.fontFamily || 'Inter, sans-serif';

    (window as any).Apex = {
      title: {
        style: {
          fontSize: '14px',
          fontWeight: 'bold',
          fontFamily: bodyFontfamily,
          color: bodyColor
        }
      },
      legend: {
        fontFamily: bodyFontfamily,
        labels: {
          colors: bodyColor
        }
      },
      tooltip: {
        style: {
          fontSize: '12px',
          fontFamily: bodyFontfamily
        }
      },
      grid: {
        borderColor: `rgba(${bodyColorRgb}, .25)`
      },
      dataLabels: {
        style: {
          fontSize: '12px',
          fontFamily: bodyFontfamily,
          fontWeight: 'bold',
          colors: undefined
        }
      },
      xaxis: {
        axisBorder: {
          show: true,
          color: `rgba(${bodyColorRgb}, .25)`,
          height: 1,
          width: '100%',
          offsetX: 0,
          offsetY: -1
        },
        axisTicks: {
          show: true,
          borderType: 'solid',
          color: `rgba(${bodyColorRgb}, .25)`,
          height: 6,
          offsetX: 0,
          offsetY: 0
        },
        labels: {
          style: {
            colors: bodyColor,
            fontSize: '12px',
            fontFamily: bodyFontfamily,
            fontWeight: 400,
            cssClass: 'apexcharts-xaxis-label'
          }
        }
      },
      yaxis: {
        labels: {
          style: {
            colors: bodyColor,
            fontSize: '12px',
            fontFamily: bodyFontfamily,
            fontWeight: 400,
            cssClass: 'apexcharts-xaxis-label'
          }
        }
      },
      colors: [theme]
    };
  }

  private renderStatCharts(): void {
    const bodyStyles = getComputedStyle(document.body);
    const theme = this.getCssVar(bodyStyles, '--accent', '#38bdf8');
    const themeRgb = this.colorToRgb(theme);
    const bodyColorRgb = this.colorToRgb(this.getCssVar(bodyStyles, '--text', '#e2e8f0'));
    const elements = Array.from(document.querySelectorAll('[data-render="apexchart"]'));

    elements.forEach((elm) => {
      const chartType = elm.getAttribute('data-type') || 'line';
      const chartHeight = parseInt(elm.getAttribute('data-height') || '60', 10);
      const chartTitle = elm.getAttribute('data-title') || '';
      let chartColors: string[] = [];
      let chartPlotOptions: ApexOptions['plotOptions'] = {};
      let chartData: ApexOptions['series'] = [];
      let chartStroke: ApexOptions['stroke'] = { show: false };

      if (chartType === 'bar') {
        chartColors = [theme];
        chartPlotOptions = {
          bar: {
            horizontal: false,
            columnWidth: '65%',
            endingShape: 'rounded'
          } as any
        };
        chartData = [
          {
            name: chartTitle,
            data: this.buildRandomSeries(13)
          }
        ];
      } else if (chartType === 'donut') {
        chartColors = [
          `rgba(${themeRgb}, .15)`,
          `rgba(${themeRgb}, .35)`,
          `rgba(${themeRgb}, .55)`,
          `rgba(${themeRgb}, .75)`,
          `rgba(${themeRgb}, .95)`
        ];
        chartData = this.buildRandomSeries(5) as number[];
        chartStroke = {
          show: false,
          curve: 'smooth',
          lineCap: 'butt',
          colors: [`rgba(${bodyColorRgb}, .25)`],
          width: 2,
          dashArray: 0
        };
        chartPlotOptions = {
          pie: {
            donut: {
              background: 'transparent'
            }
          }
        };
      } else {
        chartColors = [theme];
        chartData = [
          {
            name: chartTitle,
            data: this.buildRandomSeries(13)
          }
        ];
        chartStroke = {
          curve: 'straight',
          width: 2
        };
      }

      const chartOptions: ApexOptions = {
        chart: {
          height: chartHeight,
          type: chartType as any,
          toolbar: { show: false },
          sparkline: { enabled: true }
        },
        dataLabels: { enabled: false },
        colors: chartColors,
        stroke: chartStroke,
        plotOptions: chartPlotOptions,
        series: chartData,
        grid: { show: false },
        tooltip: {
          theme: 'dark',
          x: { show: false },
          y: {
            title: { formatter: () => '' },
            formatter: (value) => `${value}`
          }
        },
        xaxis: { labels: { show: false } },
        yaxis: { labels: { show: false } }
      };

      const chart = new ApexCharts(elm as HTMLElement, chartOptions);
      chart.render();
      this.charts.push(chart);
    });
  }

  private renderServerChart(): void {
    const bodyStyles = getComputedStyle(document.body);
    const theme = this.getCssVar(bodyStyles, '--accent', '#38bdf8');
    const bodyColorRgb = this.colorToRgb(this.getCssVar(bodyStyles, '--text', '#e2e8f0'));
    const serverEl = document.querySelector('#chart-server');

    if (!serverEl) {
      return;
    }

    const serverChartOptions: ApexOptions = {
      chart: {
        height: '100%',
        type: 'bar',
        toolbar: { show: false }
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '55%',
          endingShape: 'rounded'
        } as any
      },
      dataLabels: { enabled: false },
      grid: {
        show: true,
        borderColor: `rgba(${bodyColorRgb}, .15)`
      },
      stroke: { show: false },
      colors: [`rgba(${bodyColorRgb}, .25)`, theme],
      series: [
        {
          name: 'MEMORY USAGE',
          data: this.buildRandomSeries(24)
        },
        {
          name: 'CPU USAGE',
          data: this.buildRandomSeries(24)
        }
      ],
      xaxis: {
        categories: [
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec',
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec'
        ],
        labels: { show: false }
      },
      fill: { opacity: 0.65 },
      tooltip: {
        y: {
          formatter: (val) => `$ ${val} thousands`
        }
      }
    };

    const chart = new ApexCharts(serverEl as HTMLElement, serverChartOptions);
    chart.render();
    this.charts.push(chart);
  }

  private renderTrafficAnalyticsChart(): void {
    const element = document.querySelector('#chart-analytics');
    if (!element) {
      return;
    }

    const bodyStyles = getComputedStyle(document.body);
    const theme = this.getCssVar(bodyStyles, '--accent', '#38bdf8');
    const bodyColorRgb = this.colorToRgb(this.getCssVar(bodyStyles, '--text', '#e2e8f0'));

    const options: ApexOptions = {
      chart: {
        height: '100%',
        type: 'area',
        toolbar: { show: false }
      },
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth', width: 2 },
      colors: [theme],
      series: [
        {
          name: 'TRAFFIC',
          data: [32, 44, 38, 52, 48, 62, 55, 68, 60, 72, 66, 78]
        }
      ],
      xaxis: {
        categories: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'],
        labels: { show: false }
      },
      grid: {
        borderColor: `rgba(${bodyColorRgb}, .15)`
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 0.45,
          opacityFrom: 0.5,
          opacityTo: 0.05,
          stops: [0, 90, 100]
        }
      },
      tooltip: {
        theme: 'dark'
      }
    };

    const chart = new ApexCharts(element as HTMLElement, options);
    chart.render();
    this.charts.push(chart);
  }

  private renderUsageCharts(): void {
    const bodyStyles = getComputedStyle(document.body);
    const theme = this.getCssVar(bodyStyles, '--accent', '#38bdf8');
    const bodyColor = this.getCssVar(bodyStyles, '--text', '#e2e8f0');

    this.usageCards.forEach((card) => {
      const element = document.querySelector(`#${card.chartId}`);
      if (!element) {
        return;
      }

      const options: ApexOptions = {
        chart: {
          height: 170,
          type: 'radialBar',
          sparkline: { enabled: true }
        },
        colors: [theme],
        series: [card.value],
        plotOptions: {
          radialBar: {
            hollow: { size: '70%' },
            track: { background: `rgba(255,255,255,.08)` },
            dataLabels: {
              show: true,
              name: { show: false },
              value: {
                fontSize: '20px',
                fontFamily: bodyStyles.fontFamily,
                fontWeight: 600,
                color: bodyColor,
                offsetY: 6
              }
            }
          }
        }
      };

      const chart = new ApexCharts(element as HTMLElement, options);
      chart.render();
      this.charts.push(chart);
    });
  }

  private renderTrafficSourceChart(): void {
    const element = document.querySelector('#chart-source');
    if (!element) {
      return;
    }

    const bodyStyles = getComputedStyle(document.body);
    const theme = this.getCssVar(bodyStyles, '--accent', '#38bdf8');
    const themeRgb = this.colorToRgb(theme);

    const options: ApexOptions = {
      chart: {
        type: 'donut',
        height: 260
      },
      series: [25.7, 24.3, 23.05, 14.85, 7.35],
      labels: ['Feed', 'Organic', 'Referral', 'Direct', 'Email'],
      colors: [
        `rgba(${themeRgb}, 1)`,
        `rgba(${themeRgb}, .75)`,
        `rgba(${themeRgb}, .55)`,
        `rgba(${themeRgb}, .35)`,
        `rgba(${themeRgb}, .15)`
      ],
      dataLabels: { enabled: false },
      stroke: { width: 0 },
      legend: { show: false },
      plotOptions: {
        pie: {
          donut: {
            size: '72%'
          }
        }
      }
    };

    const chart = new ApexCharts(element as HTMLElement, options);
    chart.render();
    this.charts.push(chart);
  }

  private renderWorldMap(): void {
    const element = document.querySelector('#world-map') as HTMLElement | null;
    if (!element) {
      return;
    }

    const bodyStyles = getComputedStyle(document.body);
    const theme = this.getCssVar(bodyStyles, '--accent', '#38bdf8');
    const bodyColor = this.getCssVar(bodyStyles, '--text', '#e2e8f0');

    this.map = new jsVectorMap({
      selector: '#world-map',
      map: 'world',
      zoomButtons: true,
      zoomOnScroll: false,
      backgroundColor: 'transparent',
      markersSelectable: false,
      regionStyle: {
        initial: {
          fill: bodyColor,
          fillOpacity: 0.35,
          stroke: 'none'
        },
        hover: {
          fillOpacity: 0.5
        }
      },
      markerStyle: {
        initial: {
          fill: theme,
          stroke: 'none'
        }
      }
    });
  }

  private destroyMap(): void {
    if (this.map) {
      this.map.destroy();
      this.map = null;
    }
  }

  private buildRandomSeries(length: number): number[] {
    return Array.from({ length }, () => Math.floor(Math.random() * 60) + 30);
  }

  private renderTrafficByCountryMap(): void {
    const bodyStyles = getComputedStyle(document.body);
    const theme = this.getCssVar(bodyStyles, '--accent', '#38bdf8');
    const bodyColor = this.getCssVar(bodyStyles, '--text', '#e2e8f0');

    this.map = new jsVectorMap({
      selector: '#world-map',
      map: 'world',
      zoomButtons: true,
      zoomOnScroll: false,
      backgroundColor: 'transparent',
      markersSelectable: false,
      regionStyle: {
        initial: {
          fill: bodyColor,
          fillOpacity: 0.35,
          stroke: 'none'
        },
        hover: {
          fillOpacity: 0.5
        }
      },
      markerStyle: {
        initial: {
          fill: theme,
          stroke: 'none'
        }
      }
    });
  }
}
