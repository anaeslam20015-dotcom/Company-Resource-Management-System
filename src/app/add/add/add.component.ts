import { Component } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { TreeSelectModule } from 'primeng/treeselect';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ColorPickerModule } from 'primeng/colorpicker';
import {
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-add',
  standalone: true,
  imports: [
    InputTextModule,
    TreeSelectModule,
    FormsModule,
    ColorPickerModule,
    MatDialogModule,
    MatButtonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './add.component.html',
  styleUrl: './add.component.css',
})
export class AddComponent {
  constructor(
    private dialog: MatDialogRef<AddComponent>,
    private _snackBar: MatSnackBar,
  ) {}

  department = {
    name: '',
    manager: '',
    employees: 1,
    start: '',
    end: '',
    color: '',
  };

  months: string[] = [
    'Apr 2025',
    'May 2025',
    'Jun 2025',
    'Jul 2025',
    'Aug 2025',
    'Sep 2025',
    'Oct 2025',
    'Nov 2025',
    'Dec 2025',
  ];

  vaild(): boolean {
    if (
      this.department.name === '' ||
      this.department.manager === '' ||
      this.department.employees === 0 ||
      this.department.start === '' ||
      this.department.end === '' ||
      this.department.color === ''
    ) {
      return false;
    }
    return true;
  }

  closeDialog() {
    this.dialog.close(this.department);
  }

  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action);
  }
}
