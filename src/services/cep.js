import axios from 'axios';

export async function buscarCep(cep) {
  const limpo = String(cep).replace(/\D/g, '');
  if (limpo.length !== 8) throw new Error('CEP inválido');
  const { data } = await axios.get(`https://viacep.com.br/ws/${limpo}/json/`, { timeout: 8000 });
  if (data.erro) throw new Error('CEP não encontrado');
  return {
    cep: data.cep,
    rua: data.logradouro || '',
    bairro: data.bairro || '',
    cidade: data.localidade || '',
    estado: data.uf || '',
  };
}
