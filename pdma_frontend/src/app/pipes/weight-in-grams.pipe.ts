import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'weightInGrams',
  standalone: true
})
export class WeightInGramsPipe implements PipeTransform {
  transform(value: number): string {
    return `${value * 1000}g`;
  }
}