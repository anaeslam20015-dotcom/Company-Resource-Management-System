import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TreeNode } from 'primeng/api';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ServiceService {
  constructor(
    private http: HttpClient,
    /* private treeDataSubject: BehaviorSubject<TreeNode[]>, */
  ) {}
  treeDataSubject = new BehaviorSubject<TreeNode[]>([]);
  treeData$ = this.treeDataSubject.asObservable();
  Url = 'assets/Company_Data.json';

  getData() {
    return this.http.get<TreeNode[]>(this.Url);
  }

  setTreeData(data: TreeNode[]) {
    this.treeDataSubject.next(data);
  }

  filterData(data: any[], search: string): any[] {
    if (!search.trim()) {
      return data;
    }

    return data
      .map((item) => {
        const isMatch =
          item.data.name.toLowerCase().includes(search.toLowerCase()) ||
          item.data.manager.toLowerCase().includes(search.toLowerCase());

        if (isMatch) {
          return {
            ...item,
            expanded: true,
          };
        }

        const filteredChildren = item.children
          ? this.filterData(item.children, search)
          : [];

        if (filteredChildren.length > 0) {
          return {
            ...item,
            children: filteredChildren,
            expanded: true,
          };
        }

        return null;
      })
      .filter((item) => item !== null);
  }

  addItem(data: any[], parentId: string, newItem: any): boolean {
    for (const item of data) {
      if (item.data.id === parentId) {
        item.children ??= [];
        item.children.push(newItem);
        item.expanded = false;

        return true;
      }

      if (item.children) {
        const added = this.addItem(item.children, parentId, newItem);

        if (added) {
          return true;
        }
      }
    }

    return false;
  }

  deleteItem(data: TreeNode[], id: string): TreeNode[] {
    return data
      .filter((item) => item.data?.['id'] !== id)
      .map((item) => ({
        ...item,
        children: item.children ? this.deleteItem(item.children, id) : [],
      }));
  }
}
