function lerSensor(nome) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(Math.random());
    }, 1000);
  });
}

async function executarLeituras() {
  const acelerometro = await lerSensor('acelerômetro');
  console.log('acelerômetro:', acelerometro);

  const giroscopio = await lerSensor('giroscópio');
  console.log('giroscópio:', giroscopio);

  const proximidade = await lerSensor('proximidade');
  console.log('proximidade:', proximidade);
}

executarLeituras();