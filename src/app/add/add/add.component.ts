import { Component } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { TreeSelectModule } from 'primeng/treeselect';
import { FormsModule } from '@angular/forms';
import { ColorPickerModule } from 'primeng/colorpicker';
import {
  MatDialog,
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
    employees: 0,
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

  closeDialog() {
    this.dialog.close(this.department);
  }

  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action);
  }
}
