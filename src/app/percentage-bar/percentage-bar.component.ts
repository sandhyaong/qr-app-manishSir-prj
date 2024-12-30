import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-percentage-bar',
  templateUrl: './percentage-bar.component.html',
  styleUrls: ['./percentage-bar.component.scss'],
})
export class PercentageBarComponent  implements OnInit {

  constructor() { }
  @Input() percentage = 0;

  ngOnInit() {}
  getBarColor() {
    if (this.percentage < 33) {
      return 'red';
    } else if (this.percentage < 66) {
      return 'yellow';
    } else {
      return 'green';
    }
  }
  

}
