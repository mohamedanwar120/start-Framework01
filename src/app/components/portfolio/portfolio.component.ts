import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  imports: [],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css',
})
export class PortfolioComponent {

  Images =[
    '/images/poert1.png',
    '/images/port2.png',
    '/images/port3.png',
    '/images/poert1.png',
    '/images/port2.png',
    '/images/port3.png',
  ]

  selectImage=''
  imglayer=false

  openImg(img :string){
    this.selectImage = img
    this.imglayer=true
  }

  closeImg(){
    this.imglayer=false

  }

}
