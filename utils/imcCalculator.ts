/**
 * Calcula o Índice de Massa Corporal (IMC)
 * Fórmula: IMC = peso / (altura/100)²
 */
export const calcularIMC = (peso: number, altura: number): number | null => {
  // Validar dados
  if (!peso || !altura || peso <= 0 || altura <= 0) {
    return null;
  }

  // Converter altura de cm para metros
  const alturaMetros = altura / 100;

  // Calcular IMC
  const imc = peso / (alturaMetros * alturaMetros);

  // Retornar com 2 casas decimais
  return parseFloat(imc.toFixed(2));
};

/**
 * Classifica o IMC de acordo com a OMS
 */
export const getClassificacaoIMC = (imc: number): string => {
  if (imc < 18.5) return 'Abaixo do peso';
  if (imc >= 18.5 && imc < 25) return 'Peso normal';
  if (imc >= 25 && imc < 30) return 'Sobrepeso';
  if (imc >= 30 && imc < 35) return 'Obesidade grau I';
  if (imc >= 35 && imc < 40) return 'Obesidade grau II';
  if (imc >= 40) return 'Obesidade grau III';
  return '';
};

/**
 * Valida os dados de entrada
 */
export const validarDados = (
  peso: string,
  altura: string
): { valido: boolean; mensagem?: string } => {
  // Campos vazios
  if (!peso || !altura) {
    return { valido: false, mensagem: 'Preencha todos os campos' };
  }

  // Converter para número
  const pesoNum = parseFloat(peso);
  const alturaNum = parseFloat(altura);

  // Verificar se é número válido
  if (isNaN(pesoNum) || isNaN(alturaNum)) {
    return { valido: false, mensagem: 'Digite números válidos' };
  }

  // Valores positivos
  if (pesoNum <= 0 || alturaNum <= 0) {
    return { valido: false, mensagem: 'Valores devem ser maiores que zero' };
  }

  // Limites razoáveis
  if (pesoNum > 500) {
    return { valido: false, mensagem: 'Peso muito alto (máx: 500kg)' };
  }

  if (alturaNum > 300) {
    return { valido: false, mensagem: 'Altura muito alta (máx: 300cm)' };
  }

  return { valido: true };
};