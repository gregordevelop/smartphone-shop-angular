import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from "@angular/router";
import { DataService } from "../../services/data.service";
import { AuthService } from "../../services/auth.service";

@Component({
  selector: 'shop-item-details',
  templateUrl: './shop-item-details.component.html',
  styleUrls: ['./shop-item-details.component.css']
})
export class ShopItemDetailsComponent implements OnInit {
  public image: string = '';
  public title: string= '';
  public text: string = '';
  public details: string = '';
  public price: number = 0; // Zmieniamy na number dla formatowania waluty

  constructor(
    private service: DataService,
    private route: ActivatedRoute,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.service.getById(id).subscribe((res: any) => {
          this.image = res.image;
          this.title = res.title;
          this.details = res.details;
          this.text = res.text;
          // Konwersja na liczbę, by uniknąć problemów z Pipe
          this.price = typeof res.price === 'string' ? parseFloat(res.price) : res.price;
        });
      }
    });
  }

  deletePost() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.service.deleteById(id).subscribe();
    }
  }

  isAuthenticated(): boolean {
    return this.authService.isLoggedIn(); //
  }
}
