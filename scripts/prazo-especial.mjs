/**
 * Documento cujo prazo NÃO é um número só. A plataforma guarda 12 meses para o SPDA (é o alerta,
 * conservador); a NBR 5419 pede inspeção a cada 1 ou 3 anos conforme o prédio. Aqui fica o que o
 * site ESCREVE; a calculadora continua avisando nos 12 meses e diz isso na tela.
 */
export const PRAZO_ESPECIAL = {
  '056': {
    curto: '1 a 3 anos',
    lista: 'inspeção a cada 1 a 3 anos',
    resposta: 'A NBR 5419 pede a inspeção do SPDA a cada 1 ou 3 anos, conforme o risco do prédio. A calculadora avisa em 12 meses, o prazo que seguradoras e o processo do AVCB costumam pedir.',
    nota: 'A calculadora avisa em 12 meses, o prazo que seguradoras e o processo do AVCB costumam pedir. Confirme o intervalo do seu prédio com o engenheiro responsável.',
  },
};
export const valePor = (codigo, texto) => PRAZO_ESPECIAL[codigo]?.lista ?? `vale ${texto}`;
