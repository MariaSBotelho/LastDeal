export interface CepAddress { cep: string; logradouro: string; bairro: string; localidade: string; uf: string; complemento: string; }
export async function lookupCep(value: string): Promise<CepAddress> {
  const cep = value.replace(/\D/g, '');
  if (!/^\d{8}$/.test(cep)) throw new Error('Digite um CEP válido com 8 números.');
  const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  if (!response.ok) throw new Error('Não foi possível consultar o CEP.');
  const data = await response.json();
  if (data.erro) throw new Error('CEP não encontrado.');
  return data as CepAddress;
}
