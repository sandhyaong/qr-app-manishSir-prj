import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-confirmation-modal',
  templateUrl: './confirmation-modal.component.html',
  styleUrls: ['./confirmation-modal.component.scss'],
})
export class ConfirmationModalComponent {
  @Input() message: string='';
  input1: string = '';
  input2: string = '';
  input3: string = '';
  dropdownSelection: string = '';
  constructor(private modalController: ModalController) {}

  dismiss() {
    this.modalController.dismiss();
  }

  confirm() {
    this.modalController.dismiss({
      input1: this.dropdownSelection,
      input2: this.input2,
      input3: this.input3,

    });
  }
}
