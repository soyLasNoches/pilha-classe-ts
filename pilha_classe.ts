// pilha_classe.ts

/**
    * classe genérica de pilha (stack)
    * usa generics para usar qualquer tipo de dados
**/

class Pilha<T> {
    private itens: T[] = [];

    /**
     * adiciona um elemento ao topo da lista
     * @param elemento - valor a ser adicionado
     */
    push(elemento: T): void {
        this.itens.push(elemento);
    }

    /**
     * remove e retorna o elemento do topo da pilha
     * @returns o elemento removido ou undefined se a pilha estiver vazia
     */
    pop(): T | undefined {
        return this.itens.pop();
    }

    /**
     * retorna o elemento do topo da pilha sem removê-lo
     * @returns o topo da pilha ou undefined se estiver vazia
     */
    top(): T | undefined {
        return this.itens[this.itens.length - 1];
    }

    /**
     * verifica se a pilha está vazia
     * @returns true se estiver vazia, false caso contrário
     */
    isEmpty(): boolean {
        return this.itens.length === 0;
    }

    /**
     * retorna a quantidade de elementos na pilha
     */
    size(): number {
        return this.itens.length;
    }

    /**
     * imprime os items da pilha no console
     */
    print(): void {
        console.log(this.itens.join(" -> "));
    }
}

// agora exemplos de uso da classe 
const minhaPilha = new Pilha<string>();

// adicionando elementos à pilha
minhaPilha.push("primeiro");
minhaPilha.push("segundo");
minhaPilha.push("terceiro");

// imprime os elementos da pilha no console
minhaPilha.print();

// mostra o elemento no topo da pilha ou seja, o último a ser adicionado (terceiro)
console.log("Topo:", minhaPilha.top());

minhaPilha.pop(); // remove "terceiro" da pilha, o último a ser adicionado

minhaPilha.print(); // primeiro -> segundo