import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {

  navClass='p-3'
  @HostListener('window:scroll')
  onResize(){
    if(scrollY > 50){
      this.navClass='p-2'
    }else{
      this.navClass='p-4'
    }
    
    
  }

}
