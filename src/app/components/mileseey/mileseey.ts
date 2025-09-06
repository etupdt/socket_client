import { Component } from '@angular/core';
import { Table } from '../table/table';
import { Image } from '../image/image';

@Component({
  selector: 'app-mileseey',
  imports: [Table, Image],
  templateUrl: './mileseey.html',
  styleUrl: './mileseey.scss'
})
export class Mileseey {

  separateur: string = '';
  tableWidth = 1100;
  move: boolean = false;

  resize(e: MouseEvent) {
    console.log(this.tableWidth, e.clientX)
    if (!this.move && (e.clientX > this.tableWidth + 5 || e.clientX < this.tableWidth - 5))
      this.separateur = ''
    else
      this.separateur = 'ew-resize'
  }

  separateurMove(e: MouseEvent) {
    if (this.move) {
      this.tableWidth = e.clientX
    }
  }

}
