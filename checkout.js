// Arquivo gerado por um gerador privado. Não edite à mão.
// Cenários fictícios compartilhados pela apresentação executiva e pela trilha do cálculo.
// A página só lê estes valores: nenhuma operação do GSM é feita no navegador.
const Checkout = {
  "cases": {
    "favoravel": {
      "label": "Divisão · Sinais favoráveis",
      "title": "A entrega ganhou fôlego.",
      "story": "Pedidos e pagamentos passam a ser implantados separadamente. A entrega melhora, mas a equipe enfrenta mais trabalho para operar os dois serviços.",
      "count": [
        8,
        9
      ],
      "question": "O que melhorou na entrega e o que precisa mudar na operação antes da próxima divisão?",
      "changes": {
        "tarefa": {
          "id": "tarefa",
          "name": "Tempo para concluir uma tarefa",
          "unit": "h",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 18,
          "protectedReference": false,
          "rho": 0.1,
          "r": 0.1,
          "clipped": false
        },
        "coordenacao": {
          "id": "coordenacao",
          "name": "Horas de coordenação",
          "unit": "h",
          "before": 50,
          "polarity": -1,
          "previous": 50,
          "current": 47,
          "protectedReference": false,
          "rho": 0.06,
          "r": 0.06,
          "clipped": false
        },
        "falhas": {
          "id": "falhas",
          "name": "Taxa de falha de implantação",
          "unit": "%",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 15,
          "protectedReference": false,
          "rho": 0.25,
          "r": 0.25,
          "clipped": false
        },
        "implantacao": {
          "id": "implantacao",
          "name": "Tempo para implantar uma mudança",
          "unit": "h",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 17,
          "protectedReference": false,
          "rho": 0.15,
          "r": 0.15,
          "clipped": false
        },
        "cobertura": {
          "id": "cobertura",
          "name": "Cobertura de testes",
          "unit": "%",
          "before": 75,
          "polarity": 1,
          "previous": 75,
          "current": 84,
          "protectedReference": false,
          "rho": 0.12,
          "r": 0.12,
          "clipped": false
        },
        "problemas": {
          "id": "problemas",
          "name": "Problemas de código",
          "unit": "por mil linhas",
          "before": 25,
          "polarity": -1,
          "previous": 25,
          "current": 21,
          "protectedReference": false,
          "rho": 0.16,
          "r": 0.16,
          "clipped": false
        },
        "complexidade": {
          "id": "complexidade",
          "name": "Complexidade do código",
          "unit": "pontos por mil linhas",
          "before": 10,
          "polarity": -1,
          "previous": 10,
          "current": 9.5,
          "protectedReference": false,
          "rho": 0.05,
          "r": 0.05,
          "clipped": false
        },
        "custo": {
          "id": "custo",
          "name": "Custo de infraestrutura",
          "unit": "mil reais",
          "before": 100,
          "polarity": -1,
          "previous": 100,
          "current": 108,
          "protectedReference": false,
          "rho": -0.08,
          "r": -0.08,
          "clipped": false
        },
        "ocorrencias": {
          "id": "ocorrencias",
          "name": "Ocorrências operacionais",
          "unit": "ocorrências",
          "before": 50,
          "polarity": -1,
          "previous": 50,
          "current": 51,
          "protectedReference": false,
          "rho": -0.02,
          "r": -0.02,
          "clipped": false
        }
      },
      "dimensions": [
        {
          "id": "I1",
          "name": "Eficiência da equipe",
          "components": [
            {
              "id": "tarefa",
              "name": "Tempo para concluir uma tarefa",
              "unit": "h",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 18,
              "protectedReference": false,
              "rho": 0.1,
              "r": 0.1,
              "clipped": false
            },
            {
              "id": "coordenacao",
              "name": "Horas de coordenação",
              "unit": "h",
              "before": 50,
              "polarity": -1,
              "previous": 50,
              "current": 47,
              "protectedReference": false,
              "rho": 0.06,
              "r": 0.06,
              "clipped": false
            }
          ],
          "value": 0.08
        },
        {
          "id": "I2",
          "name": "Qualidade da entrega",
          "components": [
            {
              "id": "falhas",
              "name": "Taxa de falha de implantação",
              "unit": "%",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 15,
              "protectedReference": false,
              "rho": 0.25,
              "r": 0.25,
              "clipped": false
            },
            {
              "id": "implantacao",
              "name": "Tempo para implantar uma mudança",
              "unit": "h",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 17,
              "protectedReference": false,
              "rho": 0.15,
              "r": 0.15,
              "clipped": false
            }
          ],
          "value": 0.2
        },
        {
          "id": "I3",
          "name": "Saúde técnica do código",
          "components": [
            {
              "id": "cobertura",
              "name": "Cobertura de testes",
              "unit": "%",
              "before": 75,
              "polarity": 1,
              "previous": 75,
              "current": 84,
              "protectedReference": false,
              "rho": 0.12,
              "r": 0.12,
              "clipped": false
            },
            {
              "id": "problemas",
              "name": "Problemas de código",
              "unit": "por mil linhas",
              "before": 25,
              "polarity": -1,
              "previous": 25,
              "current": 21,
              "protectedReference": false,
              "rho": 0.16,
              "r": 0.16,
              "clipped": false
            },
            {
              "id": "complexidade",
              "name": "Complexidade do código",
              "unit": "pontos por mil linhas",
              "before": 10,
              "polarity": -1,
              "previous": 10,
              "current": 9.5,
              "protectedReference": false,
              "rho": 0.05,
              "r": 0.05,
              "clipped": false
            }
          ],
          "value": 0.12
        },
        {
          "id": "I4",
          "name": "Risco operacional",
          "components": [
            {
              "id": "custo",
              "name": "Custo de infraestrutura",
              "unit": "mil reais",
              "before": 100,
              "polarity": -1,
              "previous": 100,
              "current": 108,
              "protectedReference": false,
              "rho": -0.08,
              "r": -0.08,
              "clipped": false
            },
            {
              "id": "ocorrencias",
              "name": "Ocorrências operacionais",
              "unit": "ocorrências",
              "before": 50,
              "polarity": -1,
              "previous": 50,
              "current": 51,
              "protectedReference": false,
              "rho": -0.02,
              "r": -0.02,
              "clipped": false
            }
          ],
          "value": -0.05
        }
      ],
      "values": [
        0.08,
        0.2,
        0.12,
        -0.05
      ],
      "NB": 0.1,
      "TV": 0.1,
      "E": 0.99,
      "SS": 0.995,
      "ratio": 1,
      "protectedMagnitude": false,
      "clipped": true,
      "delta": 1,
      "regime": "DE",
      "band": "Faixa alta"
    },
    "adverso": {
      "label": "Divisão · Sinais adversos",
      "title": "A divisão trouxe atrito.",
      "story": "O código de pagamentos fica mais fácil de manter, mas a entrega perde ritmo e coordenar os dois serviços exige mais trabalho.",
      "count": [
        8,
        9
      ],
      "question": "A nova fronteira criou dependências que valeria investigar antes de dividir outro serviço?",
      "changes": {
        "tarefa": {
          "id": "tarefa",
          "name": "Tempo para concluir uma tarefa",
          "unit": "h",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 22,
          "protectedReference": false,
          "rho": -0.1,
          "r": -0.1,
          "clipped": false
        },
        "coordenacao": {
          "id": "coordenacao",
          "name": "Horas de coordenação",
          "unit": "h",
          "before": 50,
          "polarity": -1,
          "previous": 50,
          "current": 57,
          "protectedReference": false,
          "rho": -0.14,
          "r": -0.14,
          "clipped": false
        },
        "falhas": {
          "id": "falhas",
          "name": "Taxa de falha de implantação",
          "unit": "%",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 23,
          "protectedReference": false,
          "rho": -0.15,
          "r": -0.15,
          "clipped": false
        },
        "implantacao": {
          "id": "implantacao",
          "name": "Tempo para implantar uma mudança",
          "unit": "h",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 24.2,
          "protectedReference": false,
          "rho": -0.20999999999999996,
          "r": -0.20999999999999996,
          "clipped": false
        },
        "cobertura": {
          "id": "cobertura",
          "name": "Cobertura de testes",
          "unit": "%",
          "before": 75,
          "polarity": 1,
          "previous": 75,
          "current": 80.25,
          "protectedReference": false,
          "rho": 0.07,
          "r": 0.07,
          "clipped": false
        },
        "problemas": {
          "id": "problemas",
          "name": "Problemas de código",
          "unit": "por mil linhas",
          "before": 25,
          "polarity": -1,
          "previous": 25,
          "current": 22,
          "protectedReference": false,
          "rho": 0.12,
          "r": 0.12,
          "clipped": false
        },
        "complexidade": {
          "id": "complexidade",
          "name": "Complexidade do código",
          "unit": "pontos por mil linhas",
          "before": 10,
          "polarity": -1,
          "previous": 10,
          "current": 9.6,
          "protectedReference": false,
          "rho": 0.040000000000000036,
          "r": 0.040000000000000036,
          "clipped": false
        },
        "custo": {
          "id": "custo",
          "name": "Custo de infraestrutura",
          "unit": "mil reais",
          "before": 100,
          "polarity": -1,
          "previous": 100,
          "current": 120,
          "protectedReference": false,
          "rho": -0.2,
          "r": -0.2,
          "clipped": false
        },
        "ocorrencias": {
          "id": "ocorrencias",
          "name": "Ocorrências operacionais",
          "unit": "ocorrências",
          "before": 50,
          "polarity": -1,
          "previous": 50,
          "current": 56,
          "protectedReference": false,
          "rho": -0.12,
          "r": -0.12,
          "clipped": false
        }
      },
      "dimensions": [
        {
          "id": "I1",
          "name": "Eficiência da equipe",
          "components": [
            {
              "id": "tarefa",
              "name": "Tempo para concluir uma tarefa",
              "unit": "h",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 22,
              "protectedReference": false,
              "rho": -0.1,
              "r": -0.1,
              "clipped": false
            },
            {
              "id": "coordenacao",
              "name": "Horas de coordenação",
              "unit": "h",
              "before": 50,
              "polarity": -1,
              "previous": 50,
              "current": 57,
              "protectedReference": false,
              "rho": -0.14,
              "r": -0.14,
              "clipped": false
            }
          ],
          "value": -0.12000000000000001
        },
        {
          "id": "I2",
          "name": "Qualidade da entrega",
          "components": [
            {
              "id": "falhas",
              "name": "Taxa de falha de implantação",
              "unit": "%",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 23,
              "protectedReference": false,
              "rho": -0.15,
              "r": -0.15,
              "clipped": false
            },
            {
              "id": "implantacao",
              "name": "Tempo para implantar uma mudança",
              "unit": "h",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 24.2,
              "protectedReference": false,
              "rho": -0.20999999999999996,
              "r": -0.20999999999999996,
              "clipped": false
            }
          ],
          "value": -0.18
        },
        {
          "id": "I3",
          "name": "Saúde técnica do código",
          "components": [
            {
              "id": "cobertura",
              "name": "Cobertura de testes",
              "unit": "%",
              "before": 75,
              "polarity": 1,
              "previous": 75,
              "current": 80.25,
              "protectedReference": false,
              "rho": 0.07,
              "r": 0.07,
              "clipped": false
            },
            {
              "id": "problemas",
              "name": "Problemas de código",
              "unit": "por mil linhas",
              "before": 25,
              "polarity": -1,
              "previous": 25,
              "current": 22,
              "protectedReference": false,
              "rho": 0.12,
              "r": 0.12,
              "clipped": false
            },
            {
              "id": "complexidade",
              "name": "Complexidade do código",
              "unit": "pontos por mil linhas",
              "before": 10,
              "polarity": -1,
              "previous": 10,
              "current": 9.6,
              "protectedReference": false,
              "rho": 0.040000000000000036,
              "r": 0.040000000000000036,
              "clipped": false
            }
          ],
          "value": 0.07
        },
        {
          "id": "I4",
          "name": "Risco operacional",
          "components": [
            {
              "id": "custo",
              "name": "Custo de infraestrutura",
              "unit": "mil reais",
              "before": 100,
              "polarity": -1,
              "previous": 100,
              "current": 120,
              "protectedReference": false,
              "rho": -0.2,
              "r": -0.2,
              "clipped": false
            },
            {
              "id": "ocorrencias",
              "name": "Ocorrências operacionais",
              "unit": "ocorrências",
              "before": 50,
              "polarity": -1,
              "previous": 50,
              "current": 56,
              "protectedReference": false,
              "rho": -0.12,
              "r": -0.12,
              "clipped": false
            }
          ],
          "value": -0.16
        }
      ],
      "values": [
        -0.12000000000000001,
        -0.18,
        0.07,
        -0.16
      ],
      "NB": -0.14,
      "TV": 0.14,
      "E": -0.99,
      "SS": 0.0050000000000000044,
      "ratio": -1,
      "protectedMagnitude": false,
      "clipped": true,
      "delta": 1,
      "regime": "SD",
      "band": "Faixa baixa"
    },
    "misto": {
      "label": "Divisão · Resultado misto",
      "title": "Os sinais apontam para lados diferentes.",
      "story": "A equipe ganha autonomia e entrega melhor. Ao mesmo tempo, aumentam os problemas de código e o esforço de operação.",
      "count": [
        8,
        9
      ],
      "question": "Quais ganhos queremos preservar e quais perdas precisamos entender antes de repetir a divisão?",
      "changes": {
        "tarefa": {
          "id": "tarefa",
          "name": "Tempo para concluir uma tarefa",
          "unit": "h",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 18,
          "protectedReference": false,
          "rho": 0.1,
          "r": 0.1,
          "clipped": false
        },
        "coordenacao": {
          "id": "coordenacao",
          "name": "Horas de coordenação",
          "unit": "h",
          "before": 50,
          "polarity": -1,
          "previous": 50,
          "current": 43,
          "protectedReference": false,
          "rho": 0.14,
          "r": 0.14,
          "clipped": false
        },
        "falhas": {
          "id": "falhas",
          "name": "Taxa de falha de implantação",
          "unit": "%",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 17,
          "protectedReference": false,
          "rho": 0.15,
          "r": 0.15,
          "clipped": false
        },
        "implantacao": {
          "id": "implantacao",
          "name": "Tempo para implantar uma mudança",
          "unit": "h",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 19,
          "protectedReference": false,
          "rho": 0.05,
          "r": 0.05,
          "clipped": false
        },
        "cobertura": {
          "id": "cobertura",
          "name": "Cobertura de testes",
          "unit": "%",
          "before": 75,
          "polarity": 1,
          "previous": 75,
          "current": 64.5,
          "protectedReference": false,
          "rho": -0.14,
          "r": -0.14,
          "clipped": false
        },
        "problemas": {
          "id": "problemas",
          "name": "Problemas de código",
          "unit": "por mil linhas",
          "before": 25,
          "polarity": -1,
          "previous": 25,
          "current": 29,
          "protectedReference": false,
          "rho": -0.16,
          "r": -0.16,
          "clipped": false
        },
        "complexidade": {
          "id": "complexidade",
          "name": "Complexidade do código",
          "unit": "pontos por mil linhas",
          "before": 10,
          "polarity": -1,
          "previous": 10,
          "current": 10.9,
          "protectedReference": false,
          "rho": -0.09000000000000004,
          "r": -0.09000000000000004,
          "clipped": false
        },
        "custo": {
          "id": "custo",
          "name": "Custo de infraestrutura",
          "unit": "mil reais",
          "before": 100,
          "polarity": -1,
          "previous": 100,
          "current": 110,
          "protectedReference": false,
          "rho": -0.1,
          "r": -0.1,
          "clipped": false
        },
        "ocorrencias": {
          "id": "ocorrencias",
          "name": "Ocorrências operacionais",
          "unit": "ocorrências",
          "before": 50,
          "polarity": -1,
          "previous": 50,
          "current": 53,
          "protectedReference": false,
          "rho": -0.06,
          "r": -0.06,
          "clipped": false
        }
      },
      "dimensions": [
        {
          "id": "I1",
          "name": "Eficiência da equipe",
          "components": [
            {
              "id": "tarefa",
              "name": "Tempo para concluir uma tarefa",
              "unit": "h",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 18,
              "protectedReference": false,
              "rho": 0.1,
              "r": 0.1,
              "clipped": false
            },
            {
              "id": "coordenacao",
              "name": "Horas de coordenação",
              "unit": "h",
              "before": 50,
              "polarity": -1,
              "previous": 50,
              "current": 43,
              "protectedReference": false,
              "rho": 0.14,
              "r": 0.14,
              "clipped": false
            }
          ],
          "value": 0.12000000000000001
        },
        {
          "id": "I2",
          "name": "Qualidade da entrega",
          "components": [
            {
              "id": "falhas",
              "name": "Taxa de falha de implantação",
              "unit": "%",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 17,
              "protectedReference": false,
              "rho": 0.15,
              "r": 0.15,
              "clipped": false
            },
            {
              "id": "implantacao",
              "name": "Tempo para implantar uma mudança",
              "unit": "h",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 19,
              "protectedReference": false,
              "rho": 0.05,
              "r": 0.05,
              "clipped": false
            }
          ],
          "value": 0.1
        },
        {
          "id": "I3",
          "name": "Saúde técnica do código",
          "components": [
            {
              "id": "cobertura",
              "name": "Cobertura de testes",
              "unit": "%",
              "before": 75,
              "polarity": 1,
              "previous": 75,
              "current": 64.5,
              "protectedReference": false,
              "rho": -0.14,
              "r": -0.14,
              "clipped": false
            },
            {
              "id": "problemas",
              "name": "Problemas de código",
              "unit": "por mil linhas",
              "before": 25,
              "polarity": -1,
              "previous": 25,
              "current": 29,
              "protectedReference": false,
              "rho": -0.16,
              "r": -0.16,
              "clipped": false
            },
            {
              "id": "complexidade",
              "name": "Complexidade do código",
              "unit": "pontos por mil linhas",
              "before": 10,
              "polarity": -1,
              "previous": 10,
              "current": 10.9,
              "protectedReference": false,
              "rho": -0.09000000000000004,
              "r": -0.09000000000000004,
              "clipped": false
            }
          ],
          "value": -0.14
        },
        {
          "id": "I4",
          "name": "Risco operacional",
          "components": [
            {
              "id": "custo",
              "name": "Custo de infraestrutura",
              "unit": "mil reais",
              "before": 100,
              "polarity": -1,
              "previous": 100,
              "current": 110,
              "protectedReference": false,
              "rho": -0.1,
              "r": -0.1,
              "clipped": false
            },
            {
              "id": "ocorrencias",
              "name": "Ocorrências operacionais",
              "unit": "ocorrências",
              "before": 50,
              "polarity": -1,
              "previous": 50,
              "current": 53,
              "protectedReference": false,
              "rho": -0.06,
              "r": -0.06,
              "clipped": false
            }
          ],
          "value": -0.08
        }
      ],
      "values": [
        0.12000000000000001,
        0.1,
        -0.14,
        -0.08
      ],
      "NB": 0.010000000000000002,
      "TV": 0.11000000000000001,
      "E": 0.09090909090909091,
      "SS": 0.5454545454545454,
      "ratio": 0.09090909090909091,
      "protectedMagnitude": false,
      "clipped": false,
      "delta": 1,
      "regime": "SAT",
      "band": "Faixa intermediária"
    },
    "pequeno": {
      "label": "Divisão · Pouca variação",
      "title": "A divisão saiu. Pouca coisa mudou nas métricas.",
      "story": "As medidas se movem levemente na direção favorável. Ainda assim, a intensidade fica abaixo do que o histórico exige para classificar o ajuste.",
      "count": [
        8,
        9
      ],
      "question": "Em que prazo esperamos observar efeitos e quais medidas precisamos continuar acompanhando?",
      "changes": {
        "tarefa": {
          "id": "tarefa",
          "name": "Tempo para concluir uma tarefa",
          "unit": "h",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 19.8,
          "protectedReference": false,
          "rho": 0.009999999999999964,
          "r": 0.009999999999999964,
          "clipped": false
        },
        "coordenacao": {
          "id": "coordenacao",
          "name": "Horas de coordenação",
          "unit": "h",
          "before": 50,
          "polarity": -1,
          "previous": 50,
          "current": 49.3,
          "protectedReference": false,
          "rho": 0.014000000000000058,
          "r": 0.014000000000000058,
          "clipped": false
        },
        "falhas": {
          "id": "falhas",
          "name": "Taxa de falha de implantação",
          "unit": "%",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 19.6,
          "protectedReference": false,
          "rho": 0.019999999999999928,
          "r": 0.019999999999999928,
          "clipped": false
        },
        "implantacao": {
          "id": "implantacao",
          "name": "Tempo para implantar uma mudança",
          "unit": "h",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 19.2,
          "protectedReference": false,
          "rho": 0.040000000000000036,
          "r": 0.040000000000000036,
          "clipped": false
        },
        "cobertura": {
          "id": "cobertura",
          "name": "Cobertura de testes",
          "unit": "%",
          "before": 75,
          "polarity": 1,
          "previous": 75,
          "current": 76.2,
          "protectedReference": false,
          "rho": 0.01600000000000004,
          "r": 0.01600000000000004,
          "clipped": false
        },
        "problemas": {
          "id": "problemas",
          "name": "Problemas de código",
          "unit": "por mil linhas",
          "before": 25,
          "polarity": -1,
          "previous": 25,
          "current": 24.5,
          "protectedReference": false,
          "rho": 0.02,
          "r": 0.02,
          "clipped": false
        },
        "complexidade": {
          "id": "complexidade",
          "name": "Complexidade do código",
          "unit": "pontos por mil linhas",
          "before": 10,
          "polarity": -1,
          "previous": 10,
          "current": 9.9,
          "protectedReference": false,
          "rho": 0.009999999999999964,
          "r": 0.009999999999999964,
          "clipped": false
        },
        "custo": {
          "id": "custo",
          "name": "Custo de infraestrutura",
          "unit": "mil reais",
          "before": 100,
          "polarity": -1,
          "previous": 100,
          "current": 102,
          "protectedReference": false,
          "rho": -0.02,
          "r": -0.02,
          "clipped": false
        },
        "ocorrencias": {
          "id": "ocorrencias",
          "name": "Ocorrências operacionais",
          "unit": "ocorrências",
          "before": 50,
          "polarity": -1,
          "previous": 50,
          "current": 50,
          "protectedReference": false,
          "rho": 0,
          "r": 0,
          "clipped": false
        }
      },
      "dimensions": [
        {
          "id": "I1",
          "name": "Eficiência da equipe",
          "components": [
            {
              "id": "tarefa",
              "name": "Tempo para concluir uma tarefa",
              "unit": "h",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 19.8,
              "protectedReference": false,
              "rho": 0.009999999999999964,
              "r": 0.009999999999999964,
              "clipped": false
            },
            {
              "id": "coordenacao",
              "name": "Horas de coordenação",
              "unit": "h",
              "before": 50,
              "polarity": -1,
              "previous": 50,
              "current": 49.3,
              "protectedReference": false,
              "rho": 0.014000000000000058,
              "r": 0.014000000000000058,
              "clipped": false
            }
          ],
          "value": 0.01200000000000001
        },
        {
          "id": "I2",
          "name": "Qualidade da entrega",
          "components": [
            {
              "id": "falhas",
              "name": "Taxa de falha de implantação",
              "unit": "%",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 19.6,
              "protectedReference": false,
              "rho": 0.019999999999999928,
              "r": 0.019999999999999928,
              "clipped": false
            },
            {
              "id": "implantacao",
              "name": "Tempo para implantar uma mudança",
              "unit": "h",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 19.2,
              "protectedReference": false,
              "rho": 0.040000000000000036,
              "r": 0.040000000000000036,
              "clipped": false
            }
          ],
          "value": 0.02999999999999998
        },
        {
          "id": "I3",
          "name": "Saúde técnica do código",
          "components": [
            {
              "id": "cobertura",
              "name": "Cobertura de testes",
              "unit": "%",
              "before": 75,
              "polarity": 1,
              "previous": 75,
              "current": 76.2,
              "protectedReference": false,
              "rho": 0.01600000000000004,
              "r": 0.01600000000000004,
              "clipped": false
            },
            {
              "id": "problemas",
              "name": "Problemas de código",
              "unit": "por mil linhas",
              "before": 25,
              "polarity": -1,
              "previous": 25,
              "current": 24.5,
              "protectedReference": false,
              "rho": 0.02,
              "r": 0.02,
              "clipped": false
            },
            {
              "id": "complexidade",
              "name": "Complexidade do código",
              "unit": "pontos por mil linhas",
              "before": 10,
              "polarity": -1,
              "previous": 10,
              "current": 9.9,
              "protectedReference": false,
              "rho": 0.009999999999999964,
              "r": 0.009999999999999964,
              "clipped": false
            }
          ],
          "value": 0.01600000000000004
        },
        {
          "id": "I4",
          "name": "Risco operacional",
          "components": [
            {
              "id": "custo",
              "name": "Custo de infraestrutura",
              "unit": "mil reais",
              "before": 100,
              "polarity": -1,
              "previous": 100,
              "current": 102,
              "protectedReference": false,
              "rho": -0.02,
              "r": -0.02,
              "clipped": false
            },
            {
              "id": "ocorrencias",
              "name": "Ocorrências operacionais",
              "unit": "ocorrências",
              "before": 50,
              "polarity": -1,
              "previous": 50,
              "current": 50,
              "protectedReference": false,
              "rho": 0,
              "r": 0,
              "clipped": false
            }
          ],
          "value": -0.01
        }
      ],
      "values": [
        0.01200000000000001,
        0.02999999999999998,
        0.01600000000000004,
        -0.01
      ],
      "NB": 0.014000000000000025,
      "TV": 0.014000000000000025,
      "E": 0.99,
      "SS": 0.995,
      "ratio": 1,
      "protectedMagnitude": false,
      "clipped": true,
      "delta": 1,
      "regime": "BE",
      "band": "Faixa alta"
    },
    "consolidacao": {
      "label": "União · Sinais favoráveis",
      "title": "Desta vez, a equipe uniu serviços.",
      "story": "A equipe segue outro plano e une dois serviços existentes. As métricas exibem os mesmos sinais do primeiro cenário, mas a contagem de serviços diminui.",
      "count": [
        8,
        7
      ],
      "question": "Que coordenação a união simplificou e quais riscos operacionais ainda pedem atenção?",
      "changes": {
        "tarefa": {
          "id": "tarefa",
          "name": "Tempo para concluir uma tarefa",
          "unit": "h",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 18,
          "protectedReference": false,
          "rho": 0.1,
          "r": 0.1,
          "clipped": false
        },
        "coordenacao": {
          "id": "coordenacao",
          "name": "Horas de coordenação",
          "unit": "h",
          "before": 50,
          "polarity": -1,
          "previous": 50,
          "current": 47,
          "protectedReference": false,
          "rho": 0.06,
          "r": 0.06,
          "clipped": false
        },
        "falhas": {
          "id": "falhas",
          "name": "Taxa de falha de implantação",
          "unit": "%",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 15,
          "protectedReference": false,
          "rho": 0.25,
          "r": 0.25,
          "clipped": false
        },
        "implantacao": {
          "id": "implantacao",
          "name": "Tempo para implantar uma mudança",
          "unit": "h",
          "before": 20,
          "polarity": -1,
          "previous": 20,
          "current": 17,
          "protectedReference": false,
          "rho": 0.15,
          "r": 0.15,
          "clipped": false
        },
        "cobertura": {
          "id": "cobertura",
          "name": "Cobertura de testes",
          "unit": "%",
          "before": 75,
          "polarity": 1,
          "previous": 75,
          "current": 84,
          "protectedReference": false,
          "rho": 0.12,
          "r": 0.12,
          "clipped": false
        },
        "problemas": {
          "id": "problemas",
          "name": "Problemas de código",
          "unit": "por mil linhas",
          "before": 25,
          "polarity": -1,
          "previous": 25,
          "current": 21,
          "protectedReference": false,
          "rho": 0.16,
          "r": 0.16,
          "clipped": false
        },
        "complexidade": {
          "id": "complexidade",
          "name": "Complexidade do código",
          "unit": "pontos por mil linhas",
          "before": 10,
          "polarity": -1,
          "previous": 10,
          "current": 9.5,
          "protectedReference": false,
          "rho": 0.05,
          "r": 0.05,
          "clipped": false
        },
        "custo": {
          "id": "custo",
          "name": "Custo de infraestrutura",
          "unit": "mil reais",
          "before": 100,
          "polarity": -1,
          "previous": 100,
          "current": 108,
          "protectedReference": false,
          "rho": -0.08,
          "r": -0.08,
          "clipped": false
        },
        "ocorrencias": {
          "id": "ocorrencias",
          "name": "Ocorrências operacionais",
          "unit": "ocorrências",
          "before": 50,
          "polarity": -1,
          "previous": 50,
          "current": 51,
          "protectedReference": false,
          "rho": -0.02,
          "r": -0.02,
          "clipped": false
        }
      },
      "dimensions": [
        {
          "id": "I1",
          "name": "Eficiência da equipe",
          "components": [
            {
              "id": "tarefa",
              "name": "Tempo para concluir uma tarefa",
              "unit": "h",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 18,
              "protectedReference": false,
              "rho": 0.1,
              "r": 0.1,
              "clipped": false
            },
            {
              "id": "coordenacao",
              "name": "Horas de coordenação",
              "unit": "h",
              "before": 50,
              "polarity": -1,
              "previous": 50,
              "current": 47,
              "protectedReference": false,
              "rho": 0.06,
              "r": 0.06,
              "clipped": false
            }
          ],
          "value": 0.08
        },
        {
          "id": "I2",
          "name": "Qualidade da entrega",
          "components": [
            {
              "id": "falhas",
              "name": "Taxa de falha de implantação",
              "unit": "%",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 15,
              "protectedReference": false,
              "rho": 0.25,
              "r": 0.25,
              "clipped": false
            },
            {
              "id": "implantacao",
              "name": "Tempo para implantar uma mudança",
              "unit": "h",
              "before": 20,
              "polarity": -1,
              "previous": 20,
              "current": 17,
              "protectedReference": false,
              "rho": 0.15,
              "r": 0.15,
              "clipped": false
            }
          ],
          "value": 0.2
        },
        {
          "id": "I3",
          "name": "Saúde técnica do código",
          "components": [
            {
              "id": "cobertura",
              "name": "Cobertura de testes",
              "unit": "%",
              "before": 75,
              "polarity": 1,
              "previous": 75,
              "current": 84,
              "protectedReference": false,
              "rho": 0.12,
              "r": 0.12,
              "clipped": false
            },
            {
              "id": "problemas",
              "name": "Problemas de código",
              "unit": "por mil linhas",
              "before": 25,
              "polarity": -1,
              "previous": 25,
              "current": 21,
              "protectedReference": false,
              "rho": 0.16,
              "r": 0.16,
              "clipped": false
            },
            {
              "id": "complexidade",
              "name": "Complexidade do código",
              "unit": "pontos por mil linhas",
              "before": 10,
              "polarity": -1,
              "previous": 10,
              "current": 9.5,
              "protectedReference": false,
              "rho": 0.05,
              "r": 0.05,
              "clipped": false
            }
          ],
          "value": 0.12
        },
        {
          "id": "I4",
          "name": "Risco operacional",
          "components": [
            {
              "id": "custo",
              "name": "Custo de infraestrutura",
              "unit": "mil reais",
              "before": 100,
              "polarity": -1,
              "previous": 100,
              "current": 108,
              "protectedReference": false,
              "rho": -0.08,
              "r": -0.08,
              "clipped": false
            },
            {
              "id": "ocorrencias",
              "name": "Ocorrências operacionais",
              "unit": "ocorrências",
              "before": 50,
              "polarity": -1,
              "previous": 50,
              "current": 51,
              "protectedReference": false,
              "rho": -0.02,
              "r": -0.02,
              "clipped": false
            }
          ],
          "value": -0.05
        }
      ],
      "values": [
        0.08,
        0.2,
        0.12,
        -0.05
      ],
      "NB": 0.1,
      "TV": 0.1,
      "E": 0.99,
      "SS": 0.995,
      "ratio": 1,
      "protectedMagnitude": false,
      "clipped": true,
      "delta": -1,
      "regime": "CE",
      "band": "Faixa alta"
    }
  },
  "history": [
    {
      "period": 1,
      "NB": -0.020000000000000004,
      "TV": 0.11,
      "E": -0.18181818181818185,
      "SS": 0.40909090909090906,
      "ratio": -0.18181818181818185,
      "protectedMagnitude": false,
      "clipped": false
    },
    {
      "period": 2,
      "NB": 0.015,
      "TV": 0.02,
      "E": 0.75,
      "SS": 0.875,
      "ratio": 0.75,
      "protectedMagnitude": false,
      "clipped": false
    },
    {
      "period": 3,
      "NB": -0.09,
      "TV": 0.09,
      "E": -0.99,
      "SS": 0.0050000000000000044,
      "ratio": -1,
      "protectedMagnitude": false,
      "clipped": true
    },
    {
      "period": 4,
      "NB": 0.09,
      "TV": 0.09,
      "E": 0.99,
      "SS": 0.995,
      "ratio": 1,
      "protectedMagnitude": false,
      "clipped": true
    },
    {
      "period": 5,
      "NB": 0.02,
      "TV": 0.10500000000000001,
      "E": 0.19047619047619047,
      "SS": 0.5952380952380952,
      "ratio": 0.19047619047619047,
      "protectedMagnitude": false,
      "clipped": false
    }
  ],
  "eligible": [
    {
      "period": 1,
      "NB": -0.020000000000000004,
      "TV": 0.11,
      "E": -0.18181818181818185,
      "SS": 0.40909090909090906,
      "ratio": -0.18181818181818185,
      "protectedMagnitude": false,
      "clipped": false
    },
    {
      "period": 3,
      "NB": -0.09,
      "TV": 0.09,
      "E": -0.99,
      "SS": 0.0050000000000000044,
      "ratio": -1,
      "protectedMagnitude": false,
      "clipped": true
    },
    {
      "period": 4,
      "NB": 0.09,
      "TV": 0.09,
      "E": 0.99,
      "SS": 0.995,
      "ratio": 1,
      "protectedMagnitude": false,
      "clipped": true
    },
    {
      "period": 5,
      "NB": 0.02,
      "TV": 0.10500000000000001,
      "E": 0.19047619047619047,
      "SS": 0.5952380952380952,
      "ratio": 0.19047619047619047,
      "protectedMagnitude": false,
      "clipped": false
    }
  ],
  "tau": 0.09,
  "q25": 0.3080681818181818,
  "q75": 0.6951785714285714,
  "config": {
    "zero_threshold": 0.001,
    "clipping_limit": 1.5,
    "variation_threshold": 0.001,
    "efficiency_limit": 0.99,
    "calibration_window": 12,
    "minimum_calibration_periods": 3
  }
};
