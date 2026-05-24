import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BsModalService } from 'ngx-bootstrap/modal';
import { SharedModule } from '../../shared.module';
import { ModalNames } from '../../../constant/modal';
import { OwnerDetailsComponent } from '../../../backend/modals/owner-details/owner-details.component';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, RouterLink, SharedModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input() cards: any;

  constructor(private bsModalService: BsModalService) {}

  openModal(modalName: string) {
    if (ModalNames.owner === modalName) {
      this.bsModalService.show(OwnerDetailsComponent);
    }
  }

}
