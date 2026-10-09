import { Component, signal, computed } from "@angular/core";
import { UpperCasePipe } from "@angular/common";

@Component({
    templateUrl: './hero-page.html',
    // styleUrls: ['./hero-page.css'],
    selector: 'hero-page',
    imports: [UpperCasePipe]
})
export class HeroPage {

    name = signal('FaQn2');
    age = signal(30);
    heroDescription = computed(() => {
        const description = `${this.name()} - ${this.age()}`;
        return description;
    });

    capitalizedName = computed(() => {
        return this.name().toUpperCase();
    });
    changeHero() {
        this.name.set('Spider-Man');
    }

    changeAge() {
        this.age.set(45);
    }
    
    resetHero() {
        this.name.set('John Doe');
        this.age.set(30);
    }
}