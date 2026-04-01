import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-table-elements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table-elements.component.html',
  styleUrl: './table-elements.component.scss'
})
export class TableElementsComponent {
  sectionIds = [
    'basicTable', 'tableHeadOptions', 'stripedRows', 'borderedTable', 'borderlessTable',
    'hoverableRows', 'smallTable', 'contextualClasses', 'captions', 'responsiveTables'
  ];
  activeSection = this.sectionIds[0];

  showSection(id: string) {
    this.activeSection = id;
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => {
        window.scrollTo({
          top: el.getBoundingClientRect().top + window.pageYOffset - 60,
          behavior: 'smooth'
        });
      }, 0);
    }
  }
}
