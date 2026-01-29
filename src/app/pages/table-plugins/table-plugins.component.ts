import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { datatableRows, basicTableRows } from '../../core/data/table-data';

declare const $: any;

@Component({
  selector: 'app-table-plugins',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table-plugins.component.html',
  styleUrl: './table-plugins.component.scss'
})
export class TablePluginsComponent implements AfterViewInit, OnDestroy {
  rows = datatableRows;
  basicRows = basicTableRows;
  private dataTableInstance: any;

  ngAfterViewInit(): void {
    if ($.fn.DataTable.isDataTable('#datatableDefault')) {
      $('#datatableDefault').DataTable().destroy(true);
    }

    this.dataTableInstance = $('#datatableDefault').DataTable({
      dom: "<'row mb-3'<'col-sm-4'l><'col-sm-8 text-end'<'d-flex justify-content-end'fB>>>t<'d-flex align-items-center mt-3'<'me-auto'i><'mb-0'p>>",
      lengthMenu: [10, 20, 30, 40, 50],
      responsive: true,
      buttons: [
        { extend: 'print', className: 'btn btn-default' },
        { extend: 'csv', className: 'btn btn-default' }
      ]
    });

    try {
      $('#basicTable').bootstrapTable('destroy');
    } catch {
      // ignore if not initialized
    }

    $('#basicTable').bootstrapTable({
      iconsPrefix: 'fa',
      icons: {
        refresh: 'fa-rotate',
        columns: 'fa-columns',
        fullscreen: 'fa-expand'
      }
    });
  }

  ngOnDestroy(): void {
    if (this.dataTableInstance) {
      this.dataTableInstance.destroy(true);
    }
    try {
      $('#basicTable').bootstrapTable('destroy');
    } catch {
      // ignore
    }
  }
}
