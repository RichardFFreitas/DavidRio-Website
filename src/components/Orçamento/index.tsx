import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const OrcamentoForm: React.FC = () => {
  const { translations } = useLanguage();
  const [tipoServico, setTipoServico] = useState('');
  const [pontosTuristicos, setPontosTuristicos] = useState<string[]>([]);
  const [nome, setNome] = useState('');
  const [origem, setOrigem] = useState('');
  const [destino, setDestino] = useState('');
  const [data, setData] = useState('');
  const [descricao, setDescricao] = useState('');

  const pontosTuristicosOptions = [
    "Mirante dona Marta", "Cristo redentor", "Escadaria selaron", "Arcos da lapa",
    "Pão de Açúcar", "Parque lage", "Jardim botânico", "Mirante do Leblon",
    "Praias", "Maracanã", "Museu do amanhã", "Roda gigante", "Aquário"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Olá, gostaria de fazer um orçamento para:
Tipo de Serviço: ${tipoServico}
${tipoServico === 'City Tour' ? `Pontos Turísticos: ${pontosTuristicos.join(', ')}` : ''}
Nome: ${nome},
Origem: ${origem},
Destino: ${destino},
Data: ${data},
Descrição: ${descricao}`;

    const whatsappUrl = `https://wa.me/5521964347749?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
    <h2 className="text-3xl font-antoniah font-bold text-center mb-8">{translations.orcamento.title}</h2>
    <div id='contato' className='w-full mb-4 border border-black/60 '/>
    <Card className="max-w-4xl mx-auto mt-8">
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="my-4">
            <Select onValueChange={setTipoServico}>
              <SelectTrigger>
                <SelectValue placeholder={translations.orcamento.tipoServico} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="City Tour">City Tour</SelectItem>
                <SelectItem value="Transfer">Transfer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {tipoServico === 'City Tour' && (
            <div className="mb-4">
              <h3 className="mb-2">{translations.orcamento.pontosTuristicos}</h3>
              <div className="grid grid-cols-2 gap-2">
                {pontosTuristicosOptions.map((ponto) => (
                  <div key={ponto} className="flex items-center">
                    <div
                      className={cn(
                        'w-5 h-5 rounded-full border-2 border-gray-300 mr-2 cursor-pointer',
                        'flex items-center justify-center',
                        pontosTuristicos.includes(ponto) ? 'bg-green-500 border-green-500' : 'bg-white'
                      )}
                      onClick={() => {
                        if (pontosTuristicos.includes(ponto)) {
                          setPontosTuristicos(pontosTuristicos.filter(p => p !== ponto));
                        } else {
                          setPontosTuristicos([...pontosTuristicos, ponto]);
                        }
                      }}
                    >
                      {pontosTuristicos.includes(ponto) && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                    <label className="cursor-pointer" onClick={() => {
                      if (pontosTuristicos.includes(ponto)) {
                        setPontosTuristicos(pontosTuristicos.filter(p => p !== ponto));
                      } else {
                        setPontosTuristicos([...pontosTuristicos, ponto]);
                      }
                    }}>{ponto}</label>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Input
            className="mb-4"
            placeholder={translations.orcamento.nome}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <Input
            className="mb-4"
            placeholder={translations.orcamento.origem}
            value={origem}
            onChange={(e) => setOrigem(e.target.value)}
          />
          {tipoServico !== 'City Tour' && (
            <Input
              className="mb-4"
              placeholder={translations.orcamento.destino}
              value={destino}
              onChange={(e) => setDestino(e.target.value)}
            />
          )}
          <Input
            className="mb-4"
            type="date"
            placeholder={translations.orcamento.data}
            value={data}
            onChange={(e) => setData(e.target.value)}
          />
          <Textarea
            className="mb-4"
            placeholder={translations.orcamento.descricao}
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
          <Button type="submit"  className="w-full bg-green-500 hover:bg-green-600 ">
            {translations.orcamento.submitButton}
          </Button>
        </form>
      </CardContent>
    </Card>
    </>
  );
};

export default OrcamentoForm;
