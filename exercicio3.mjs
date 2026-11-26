import { Smartphone } from './smartphone.mjs';

const moto = new Smartphone('Moto G85', 'Android', ['acelerômetro', 'proximidade', 'luz ambiente']);
const redmi = new Smartphone('Redmi Note 13', 'Android', ['infravermelho', 'acelerômetro', 'giroscópio']);

console.log(moto.descricao());
console.log('Tem giroscópio?', moto.temSensor('giroscópio'));

console.log(redmi.descricao());
console.log('Tem infravermelho?', redmi.temSensor('infravermelho'));


export class Smartphone {
  constructor(modelo, so, sensores) {
    this.modelo = modelo;
    this.so = so;
    this.sensores = sensores;
  }

  temSensor(nome) {
    return this.sensores.includes(nome);
  }

  descricao() {
    return `${this.modelo} (${this.so}) — ${this.sensores.length} sensores`;
  }
}