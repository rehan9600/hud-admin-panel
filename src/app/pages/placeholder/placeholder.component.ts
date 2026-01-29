import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-placeholder',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './placeholder.component.html',
  styleUrl: './placeholder.component.scss'
})
export class PlaceholderComponent {
  title = 'Page';
  subtitle = 'Description goes here...';

  constructor(private route: ActivatedRoute) {
    const data = this.route.snapshot.data as { title?: string; subtitle?: string };
    this.title = data.title ?? this.title;
    this.subtitle = data.subtitle ?? this.subtitle;
  }
}
