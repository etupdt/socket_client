import { Component, OnInit } from '@angular/core';
import { Cube } from '../../interfaces/cube.interface';
import { Cubes } from '../../services/cubes';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-table',
  imports: [ReactiveFormsModule],
  templateUrl: './table.html',
  styleUrl: './table.scss'
})
export class Table implements OnInit {

  constructor(
    private cubesService: Cubes,
    private fb: FormBuilder
  ) {}

  col: number = 0;
  row: number = 0;

  form!: FormGroup
  
  ligne: number = -1;

  ngOnInit(): void {

    this.form = this.fb.group({
      cubes: this.fb.array([]) ,
    });

    this.cubesService.getCubes('Bouillon').subscribe({
      next: (res) => {
        for(let i = 0; i < res.length; i++) {
          this.addCube(this.fb.group(res[i]))
        }
      },
      error: (error: { error: { message: any; }; }) => {
        console.log('erreur : ', error.error.message)
      }

    })

    this.setFocus()

  }  

  select (col: number, row: number) {
    this.col = col;
    this.row = row;
  }

  newCube(): FormGroup {

    const cubeForm = this.fb.group( {
        id: this.cubes.length + 1,
        etage: 0,
        nom: '',
        x: 0,
        y: 0,
        z: 0,
        rx: 0,
        ry: 0,
        rz: 0,
      })

      return cubeForm
      
  }

  addCube(cube: FormGroup) {
    this.cubes.push(cube);
  }
  
  removeCube(index: number) {
    this.cubes.removeAt(index);
  }

  save() {

    this.cubesService.cubes = []

    this.form.value.cubes.forEach((cube: any) => {
      this.cubesService.cubes.push({
        id: parseInt(cube.id),
        etage: parseInt(cube.etage),
        nom: cube.nom,
        x: parseInt(cube.x),
        y: parseInt(cube.y),
        z: parseInt(cube.z),
        rx: parseInt(cube.rx),
        ry: parseInt(cube.ry),
        rz: parseInt(cube.rz),
      })
      
    });

    this.cubesService.postCubes('Bouillon')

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

  // get cubes() {return this.cubesService.cubes}

  get cubes() : FormArray {
    return this.form.controls["cubes"] as FormArray
  }
}
