import { Component } from '@angular/core';
import { TreeTableComponent } from './treeTable/compoent/tree-table/tree-table.component';
import { NavbarComponent } from './navbar/navbar/navbar.component';
import { ChartComponent } from './chart/component/chart/chart.component';
import { AddComponent } from './add/add/add.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, TreeTableComponent, ChartComponent, AddComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  inputValue = '';

  ngOnInit(): void {}

  receiveValue(value: string) {
    console.log(value);
    this.inputValue = value;
  }
}
