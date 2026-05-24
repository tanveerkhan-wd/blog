import { Component } from '@angular/core';
import { SettingCards } from '../../constant/cards';
import { CardComponent } from '../../shared/component/card/card.component';

@Component({
  selector: 'app-setting',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './setting.component.html',
  styleUrl: './setting.component.scss'
})
export class SettingComponent {
  cards = SettingCards;
  public breadcrum = 'Dashboard / Settings';
  constructor() {}

}
