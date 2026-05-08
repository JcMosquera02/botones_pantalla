import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-botoncambiante',
  templateUrl: './botoncambiante.component.html',
  styleUrls: ['./botoncambiante.component.scss']
})
export class BotoncambianteComponent {

  @Output() sendColor = new EventEmitter<string>();

  cambiarColor(color: string){
    this.sendColor.emit(color);
    console.log('Color enviado: ' + color);
  }

}