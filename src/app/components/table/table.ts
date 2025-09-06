import { Component, OnInit } from '@angular/core';
import { Cube } from '../../interfaces/cube.interface';

@Component({
  selector: 'app-table',
  imports: [],
  templateUrl: './table.html',
  styleUrl: './table.scss'
})
export class Table implements OnInit {

  col: number = 0;
  row: number = 0;
  
  ligne: number = -1;

  cubes: Cube[] = [
    {
      id: 0,
      etage: 1,
      nom: 'étage dalle',
      rx: 0,
      ry: 0,
      rz: 0,
    },
    {
      id: 1,
      etage: 1,
      nom: 'salon mur ouest chateau'
    },
    {
      id: 2,
      etage: 1,
      nom: 'salon mur sud terasse'
    },
    {
      id: 3,
      etage: 1,
      nom: 'salon nord entrée'
    },
    {
      id: 4,
      etage: 1,
      nom: 'salon mur est route'
    },
  ];
  
  ngOnInit(): void {
    this.setFocus()
  }  

  select (col: number, row: number) {
    this.col = col;
    this.row = row;
  }

  delete(index: number) {
    this.cubes.splice(index, 1)
  }

  add(index: number) {
    this.cubes.splice(index + 1, 0, {
      id: this.cubes.length + 1,
      nom: '',
      rx: 0,
      ry: 0,
      rz: 0,
    })
  }

  key(event: KeyboardEvent) {
    if (event.key === 'ArrowRight' && this.col <  8) {
      this.col++;
      this.setFocus();
    }
    if (event.key === 'ArrowLeft' && this.col > 1) {
      this.col--;
      this.setFocus();
    }
    if (event.key === 'ArrowUp' && this.row > 0) {
      this.row--;
      this.setFocus();
    }
    if (event.key === 'ArrowDown' && this.row < this.cubes.length - 1) {
      this.row++;
      this.setFocus();
    }

  }

  setFocus() {
    const input: HTMLElement | null = document.getElementById(`input_${this.col}_${this.row}`);
    if (input !== null) {
      input.focus();
    }
  }

}
