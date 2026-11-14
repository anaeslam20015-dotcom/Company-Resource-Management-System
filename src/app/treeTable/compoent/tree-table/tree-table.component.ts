import { Component, Input } from '@angular/core';
import { TreeTableModule } from 'primeng/treetable';
import { ServiceService } from '../../../service/service.service';
import {
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { AddComponent } from '../../../add/add/add.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-tree-table',
  standalone: true,
  imports: [TreeTableModule, MatDialogModule, MatButtonModule],
  templateUrl: './tree-table.component.html',
  styleUrl: './tree-table.component.css',
})
export class TreeTableComponent {
  constructor(
    private service: ServiceService,
    private dialog: MatDialog,
    private snackbar: MatSnackBar,
  ) {}

  Data: any[] = [];
  copyData: any[] = [];
  @Input() receivedValue = '';
  department: any;

  ngOnInit(): void {
    this.service.getData().subscribe({
      next: (data) => {
        this.copyData = data;
        this.service.setTreeData(data);
        this.Data = this.service.filterData(this.copyData, this.receivedValue);
      },
      error: (error) => {
        console.error('errorMessage', error);
      },
    });
  }
  ngOnChanges() {
    this.Data = this.service.filterData(this.copyData, this.receivedValue);
  }

  openAddDialog(id: string) {
    const dialogRef = this.dialog.open(AddComponent, {
      width: '650px',
      maxWidth: '95vw',
      disableClose: false,
    });

    dialogRef.afterClosed().subscribe((data) => {
      if (!data) return;

      const newItem = {
        data: {
          ...data,
          id: crypto.randomUUID(),
        },
        children: [],
      };

      const added = this.service.addItem(this.copyData, id, newItem);

      if (added) {
        this.service.setTreeData(this.copyData);
        this.Data = this.service.filterData(this.copyData, this.receivedValue);
      } else {
        console.error('Parent not found');
      }
    });
  }

  deleteDepartment(id: string) {
    this.copyData = this.service.deleteItem(this.copyData, id);

    this.service.setTreeData(this.copyData);

    this.Data = this.service.filterData(this.copyData, this.receivedValue);
  }

  openSnackBar(message: any, action: string) {
    this.snackbar.open(message, action);
  }
}
