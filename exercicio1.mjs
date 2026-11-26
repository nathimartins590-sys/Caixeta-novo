const aparelhos = [
  { modelo: 'Galaxy A55', so: 'Android', preco: 2299, sensores: ['acelerômetro', 'giroscópio', 'NFC', 'impressão digital'] },
  { modelo: 'iPhone 15', so: 'iOS', preco: 5999, sensores: ['acelerômetro', 'LiDAR', 'barômetro', 'Face ID'] },
  { modelo: 'Moto G85', so: 'Android', preco: 1499, sensores: ['acelerômetro', 'proximidade', 'luz ambiente'] },
  { modelo: 'Redmi Note 13', so: 'Android', preco: 1399, sensores: ['infravermelho', 'acelerômetro', 'giroscópio'] },
];

const androids = aparelhos.filter((aparelho) => aparelho.so === 'Android');
console.log('Aparelhos Android:', androids);

const modelos = aparelhos.map((aparelho) => aparelho.modelo);
console.log('Modelos:', modelos);

const comInfravermelho = aparelhos.find((aparelho) => aparelho.sensores.includes('infravermelho'));
console.log('Com infravermelho:', comInfravermelho);

const ateDoisMil = aparelhos.filter((aparelho) => aparelho.preco < 2000);
console.log('Abaixo de R$ 2.000:', ateDoisMil);