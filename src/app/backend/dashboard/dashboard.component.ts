import { Component } from '@angular/core';
import { DashboardCards } from '../../constant/cards';
import { CardComponent } from '../../shared/component/card/card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  cards = DashboardCards;
}
