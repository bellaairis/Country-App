import { Component, effect, input, Input, linkedSignal, output, signal } from '@angular/core';
import { timeout } from 'rxjs';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './search-input.html',
})
export class SearchInput {
  placeholder=input('search')
  value= output<string>();
  // inputValue= signal<string>('')
  initialValue=input<string>('')

  inputValue=linkedSignal<string>(()=> this.initialValue() ?? '');

  debounceEffect= effect((onCleanup)=>{
    const value= this.inputValue()


  const time =setTimeout(() => {
    this.value.emit(value)
  }, 1000);

    onCleanup(()=>{
      clearTimeout(time);
    })

  })
 }
