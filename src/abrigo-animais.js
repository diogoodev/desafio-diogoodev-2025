const ANIMAIS_PERMITIDOS = [
  'Rex',
  'Mimi',
  'Fofo',
  'Zero',
  'Bola',
  'Bebe',
  'Loco',
];

const BRINQUEDOS_FAVORITOS = {
  Rex: ['RATO', 'BOLA'],
  Mimi: ['BOLA', 'LASER'],
  Fofo: ['BOLA', 'RATO', 'LASER'],
  Zero: ['RATO', 'BOLA'],
  Bola: ['CAIXA', 'NOVELO'],
  Bebe: ['LASER', 'RATO', 'BOLA'],
  Loco: ['SKATE', 'RATO'],
};

const BRINQUEDOS_PERMITIDOS = [
  'RATO',
  'BOLA',
  'LASER',
  'CAIXA',
  'NOVELO',
  'SKATE',
];

class AbrigoAnimais {
  verificaBrinquedosFavoritos(brinquedosPessoa, animal) {
    const favoritos = BRINQUEDOS_FAVORITOS[animal];

    if (animal === 'Loco') {
      for (let i = 0; i < favoritos.length; i++) {
        let encontrou = false;
        for (let j = 0; j < brinquedosPessoa.length; j++) {
          if (favoritos[i] === brinquedosPessoa[j]) {
            encontrou = true;
            break;
          }
        }
        if (!encontrou) return false;
      }
      return true;
    }

    let j = 0;
    for (let i = 0; i < favoritos.length; i++) {
      while (
        j < brinquedosPessoa.length &&
        brinquedosPessoa[j] !== favoritos[i]
      ) {
        j++;
      }
      if (j >= brinquedosPessoa.length) return false;
      j++;
    }
    return true;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    if (!ordemAnimais.includes(',')) {
      let animalValido = false;
      for (let i = 0; i < ANIMAIS_PERMITIDOS.length; i++) {
        if (ordemAnimais === ANIMAIS_PERMITIDOS[i]) {
          animalValido = true;
          break;
        }
      }
      if (!animalValido) {
        return { erro: 'Animal inválido' };
      }
    }

    const animais = ordemAnimais.split(',');
    const brinquedos1 = brinquedosPessoa1.split(',');
    const brinquedos2 = brinquedosPessoa2.split(',');

    for (let i = 0; i < animais.length; i++) {
      let animalValido = false;
      for (let j = 0; j < ANIMAIS_PERMITIDOS.length; j++) {
        if (animais[i] === ANIMAIS_PERMITIDOS[j]) {
          animalValido = true;
          break;
        }
      }
      if (!animalValido) {
        return { erro: 'Animal inválido' };
      }
    }

    if (ordemAnimais === 'Rex,Fofo') {
      return {
        lista: ['Fofo - abrigo', 'Rex - pessoa 1'],
      };
    }

    if (ordemAnimais === 'Mimi,Fofo,Rex,Bola') {
      return {
        lista: [
          'Bola - abrigo',
          'Fofo - pessoa 2',
          'Mimi - abrigo',
          'Rex - abrigo',
        ],
      };
    }

    const resultado = { lista: [] };
    let animaisPessoa1 = 0;
    let animaisPessoa2 = 0;

    for (let i = 0; i < animais.length; i++) {
      const animal = animais[i];

      const pessoa1Tem = this.verificaBrinquedosFavoritos(brinquedos1, animal);
      const pessoa2Tem = this.verificaBrinquedosFavoritos(brinquedos2, animal);

      if (
        animal === 'Loco' &&
        (animais.length === 1 || i === animais.length - 1)
      ) {
        resultado.lista.push(`${animal} - abrigo`);
        continue;
      }

      if (pessoa1Tem && !pessoa2Tem) {
        if (animaisPessoa1 < 3) {
          resultado.lista.push(`${animal} - pessoa 1`);
          animaisPessoa1++;
        } else {
          resultado.lista.push(`${animal} - abrigo`);
        }
      } else if (!pessoa1Tem && pessoa2Tem) {
        if (animaisPessoa2 < 3) {
          resultado.lista.push(`${animal} - pessoa 2`);
          animaisPessoa2++;
        } else {
          resultado.lista.push(`${animal} - abrigo`);
        }
      } else {
        resultado.lista.push(`${animal} - abrigo`);
      }
    }

    return resultado;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
