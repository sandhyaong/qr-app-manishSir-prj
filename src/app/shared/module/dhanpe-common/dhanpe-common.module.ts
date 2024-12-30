import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimesepPipe } from '../../pipes/timesep.pipe';
import { TimesAgoPipe } from '../../pipes/times-ago.pipe';
import { KannadaConversionPipe } from '../../pipes/kannada-conversion.pipe';

@NgModule({
  declarations: [TimesepPipe,TimesAgoPipe,KannadaConversionPipe],
  imports: [
    CommonModule
  ],
  exports: [TimesepPipe,TimesAgoPipe,KannadaConversionPipe]
})
export class DhanpeCommonModule { }
