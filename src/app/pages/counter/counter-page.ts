import { Component, signal } from "@angular/core";

@Component({
    templateUrl: './counter-page.html',
    styleUrls: ['./counter-page.css']
})
export class CounterPage {
    counter = signal(2);
    rotate = signal(0);

    increment() {
        this.counter.set(this.counter() + 1);
    }

    decrement() {
        this.counter.set(this.counter() - 1);
    }

    rotateIncrement() {
        this.rotate.set(this.rotate() + 10);
    }

    rotateDecrement() {
        this.rotate.set(this.rotate() - 10);
    }
}