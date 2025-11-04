import {
  Component,
  Input,
  OnInit,
  OnChanges,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  standalone: true,
  imports: [],
  templateUrl: './lifecycle.component.html',
  styleUrl: './lifecycle.component.css',
})
export class LifecycleComponent
  implements
    OnInit,
    OnChanges,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  @Input() text?: string;

  constructor() {
    console.log('CONSTRUCTOR'); // não é uma boa prática fazer inicializações complexas no construtor
    console.log(this.text)
  }

  ngOnInit() { // hook para inicialização do componente
    console.log('ngOnInit');
    console.log(this.text)
  }

  ngOnChanges(changes: SimpleChanges) { //executa sempre que o valor de entrada é alterado 
    console.log('ngOnChanges');         //pode ser usado para atualizar algum estado interno do componente
    console.log(changes);
  }

  ngDoCheck() { // Não é recomendado usar pois esse hook é invocado pelo Angular sempre que uma alteração
    console.log('ngDoCheck'); // de interface do usuario pode ser necessária, sempre que ele notar uma mudança
  } // em qualquer lugar do projeto, o angular vai invocar esse hook

  ngAfterContentInit() { //Inicializado sempre que um qualquer conteúdo projetado é inciializado
    console.log('ngAfterContentInit');//nesse aqui vc acessaria o conteúdo empegaria informações dele
  }

  ngAfterContentChecked() { //Executado quando o conteudo é verificado pelo mecanismo de detectação de
    console.log('ngAfterContentChecked'); //alteração do Angular
  }

  ngAfterViewInit() { //Executado quando o Angular termina de inicializar a exibição desse componente
    console.log('ngAfterViewInit');
  }

  ngAfterViewChecked() { //Executado quando o Angular roda a detecção de alterações pra exibição 
    console.log('ngAfterViewChecked'); //do componente
  }

  ngOnDestroy() { // Inicializado assim que a instancia do componente esta prestes a ser descartada
    console.log('ngOnDestroy');
  }
}
