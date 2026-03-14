import { Component, Input, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import {Post} from '../../models/post';

@Component({
  selector: 'shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css']
})
export class ShopComponent implements OnInit {
  @Input() filterText: string = '';

  // Zmieniamy typ na tablicę Postów i usuwamy $ (bo to nie jest już Observable)
  public items: Post[] = [];

  constructor(private service: DataService) {}

  ngOnInit() {
    this.getAll();
  }

  getAll() {
    this.service.getAll().subscribe((response: Post[]) => {
      console.log('Dane z serwera:', response);
      this.items = response; // Przypisujemy tablicę
    });
  }
}
