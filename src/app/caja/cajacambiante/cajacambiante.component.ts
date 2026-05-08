import { Component } from '@angular/core';

@Component({
  selector: 'app-cajacambiante',
  templateUrl: './cajacambiante.component.html',
  styleUrls: ['./cajacambiante.component.scss']
})
export class CajacambianteComponent {

  colorActual: string = 'gray';

  textoActual: string = 'Caja Cambiante';

  recibirColor(color: string){

    this.colorActual = color;

    if(color === 'red'){
      this.textoActual = 'Rojo';
    }

    else if(color === 'blue'){
      this.textoActual = 'Azul';
    }

    else if(color === 'green'){
      this.textoActual = 'Verde';
    }

    else if(color === 'purple'){
      this.textoActual = 'Morado';
    }

    else if(color === 'gray' || color === 'grey'){
      this.textoActual = 'Colores';
    }

  }

}