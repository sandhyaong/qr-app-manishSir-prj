import { Component } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-barcode-options-modal',
  templateUrl: './options-modal.component.html', 
  styleUrls: ['./options-modal.component.scss'],
})
export class OptionsModalComponent {
  public selectedOption: string = '';
  public remark: string = '';

  constructor(private modalController: ModalController) {}

  public closeModal(): void {
    this.modalController.dismiss({
      selectedOption: this.selectedOption,
      remark: this.remark,
    });
  }
}
