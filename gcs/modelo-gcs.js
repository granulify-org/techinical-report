'use strict';

const GCS = (() => {
  const criteria = [
    {
      id: 'deployment', label: ['Unidade de implantação', 'Deployment unit'],
      hint: ['Como o código é empacotado e executado?', 'How is the code packaged and run?'],
      options: {
        single: ['Aplicação em unidade única', 'Single application deployment'],
        multiple: ['Múltiplas unidades coordenadas', 'Multiple coordinated units'],
        autonomous: ['Serviço autônomo', 'Autonomous service'],
        function: ['Função sob demanda', 'On-demand function']
      }
    },
    {
      id: 'modularity', label: ['Modularidade interna', 'Internal modularity'],
      hint: ['Os módulos têm interfaces explícitas?', 'Do modules have explicit interfaces?'],
      options: { implicit: ['Não explícita', 'Not explicit'], explicit: ['Explícita', 'Explicit'] }
    },
    {
      id: 'independence', label: ['Independência de implantação', 'Deployment independence'],
      hint: ['É possível implantar sem coordenar com outras unidades?', 'Can it be deployed without coordinating with other units?'],
      options: { none: ['Ausente', 'None'], partial: ['Parcial', 'Partial'], full: ['Plena', 'Full'] }
    },
    {
      id: 'data', label: ['Propriedade dos dados', 'Data ownership'],
      hint: ['Quem controla o acesso e as mudanças nos dados?', 'Who controls access to and changes in the data?'],
      options: {
        shared: ['Compartilhada', 'Shared'],
        owned: ['Própria', 'Owned'],
        minimal: ['Mínima ou ausente', 'Minimal or none']
      }
    },
    {
      id: 'coupling', label: ['Acoplamento', 'Coupling'],
      hint: ['Quanto uma alteração afeta outras unidades?', 'How much does a change affect other units?'],
      options: {
        strong: ['Forte', 'Strong'], medium: ['Médio', 'Medium'],
        low: ['Baixo', 'Low'], veryLow: ['Muito baixo', 'Very low']
      }
    },
    {
      id: 'scope', label: ['Escopo funcional', 'Functional scope'],
      hint: ['Qual parte do negócio esta unidade cobre?', 'What part of the business does this unit cover?'],
      options: {
        system: ['Sistema completo', 'Entire system'],
        multiple: ['Múltiplas capacidades', 'Multiple capabilities'],
        capability: ['Uma capacidade', 'One capability'],
        subdomain: ['Subcapacidade ou subdomínio', 'Sub-capability or subdomain'],
        operation: ['Uma função específica', 'One specific function'],
        event: ['Um evento atômico', 'One atomic event']
      }
    },
    {
      id: 'state', label: ['Gestão de estado', 'State management'],
      hint: ['O estado persiste entre execuções?', 'Does state persist across executions?'],
      options: {
        stateful: ['Persistente', 'Stateful'],
        mostlyStateful: ['Predominantemente persistente', 'Predominantly stateful'],
        mostlyStateless: ['Predominantemente sem estado', 'Predominantly stateless'],
        ephemeral: ['Sem estado ou efêmera', 'Stateless or ephemeral']
      }
    }
  ];

  // Profiles from dissertation Section 5.2 (Figure 11 and Tables 22–23),
  // supplemented by the architectural descriptions in the source article.
  // Structural requirements below are the simulator's interpretation of those profiles.
  const profiles = [
    {
      id: 'G0', name: ['Aplicação monolítica', 'Monolithic Application'],
      summary: ['O sistema é implantado como uma unidade, com escopo amplo e sem fronteiras internas explícitas.',
        'The system deploys as one unit, with broad scope and no explicit internal boundaries.'],
      required: ['deployment', 'modularity', 'independence', 'scope'],
      values: { deployment: ['single'], modularity: ['implicit'], independence: ['none'], data: ['shared'],
        coupling: ['strong'], scope: ['system'], state: ['stateful', 'mostlyStateful'] }
    },
    {
      id: 'G1', name: ['Monólito modular', 'Modular Monolith'],
      summary: ['A aplicação é implantada como uma unidade e mantém módulos internos com interfaces explícitas.',
        'The application deploys as one unit and maintains internal modules with explicit interfaces.'],
      required: ['deployment', 'modularity', 'independence'],
      values: { deployment: ['single'], modularity: ['explicit'], independence: ['none'], data: ['shared'],
        coupling: ['medium'], scope: ['system', 'multiple'], state: ['stateful', 'mostlyStateful'] }
    },
    {
      id: 'G2', name: ['Arquitetura baseada em serviços', 'Service-Based Architecture'],
      summary: ['Há múltiplas unidades com autonomia parcial. Coordenação e dados compartilhados são comuns.',
        'Multiple units have partial autonomy. Coordinated changes and shared data are common.'],
      required: ['deployment', 'independence'],
      values: { deployment: ['multiple'], independence: ['partial'], data: ['shared'],
        coupling: ['strong', 'medium'], scope: ['multiple'], state: ['stateful', 'mostlyStateful'] }
    },
    {
      id: 'G3', name: ['Microsserviço de capacidade', 'Extended Microservice'],
      summary: ['Um serviço com dados próprios e implantação independente cobre uma capacidade de negócio.',
        'An independently deployable service owns its data and covers one business capability.'],
      required: ['deployment', 'independence', 'data', 'scope'],
      values: { deployment: ['autonomous'], independence: ['full'], data: ['owned'],
        coupling: ['low'], scope: ['capability'], state: ['stateful', 'mostlyStateful'] }
    },
    {
      id: 'G4', name: ['Microsserviço de subcapacidade', 'Intermediate Microservice'],
      summary: ['Um serviço com dados próprios e implantação independente cobre parte de uma capacidade ou um subdomínio.',
        'An independently deployable service owns its data and covers a sub-capability or subdomain.'],
      required: ['deployment', 'independence', 'data', 'scope'],
      values: { deployment: ['autonomous'], independence: ['full'], data: ['owned'],
        coupling: ['low'], scope: ['subdomain'], state: ['stateful', 'mostlyStateful'] }
    },
    {
      id: 'G5', name: ['Microsserviço focalizado', 'Focused Microservice'],
      summary: ['Um serviço de execução contínua e implantação independente concentra uma função específica, tipicamente com pouco estado.',
        'An independently deployable, continuously running service handles one specific function, typically with little state.'],
      required: ['deployment', 'independence', 'scope'],
      values: { deployment: ['autonomous'], independence: ['full'], data: ['minimal'],
        coupling: ['veryLow'], scope: ['operation'], state: ['mostlyStateless'] }
    },
    {
      id: 'G6', name: ['Função como serviço (FaaS)', 'Function as a Service (FaaS)'],
      summary: ['Uma função independente é executada sob demanda, trata um evento atômico e encerra sem manter estado persistente próprio.',
        'An independent function runs on demand, handles an atomic event, and exits without keeping persistent state of its own.'],
      required: ['deployment', 'independence', 'data', 'scope', 'state'],
      values: { deployment: ['function'], independence: ['full'], data: ['minimal'],
        coupling: ['veryLow'], scope: ['event'], state: ['ephemeral'] }
    }
  ];

  function compare(values, profile) {
    const checks = criteria.map(criterion => {
      const key = criterion.id;
      const expected = profile.values[key];
      const value = values[key];
      let status = 'neutral';
      if (expected) {
        if (!value) status = 'missing';
        else status = expected.includes(value) ? 'match' : 'different';
      }
      return { criterion, expected, value, status, required: profile.required.includes(key) };
    });
    const conflicts = checks.filter(check => check.required && check.status === 'different');
    return { profile, checks, conflicts };
  }

  function classify(values) {
    const comparisons = profiles.map(profile => compare(values, profile));
    const compatible = comparisons.filter(comparison => comparison.conflicts.length === 0);
    const confirmed = compatible.find(comparison => comparison.checks.every(check => !check.required || check.status === 'match'));
    if (confirmed) return { status: 'suggested', ...confirmed };

    if (compatible.length) return { status: 'missing', candidates: compatible };

    const fewestConflicts = Math.min(...comparisons.map(comparison => comparison.conflicts.length));
    return { status: 'conflict', candidates: comparisons.filter(comparison => comparison.conflicts.length === fewestConflicts) };
  }

  const examples = [
    {
      id: 'demo-legacy', name: ['Faturamento legado', 'Legacy billing'],
      values: { deployment: 'multiple', modularity: 'explicit', independence: 'partial', data: 'shared',
        coupling: 'medium', scope: 'multiple', state: 'mostlyStateful' }
    },
    {
      id: 'demo-orders', name: ['Pedidos', 'Orders'],
      values: { deployment: 'autonomous', modularity: 'explicit', independence: 'full', data: 'owned',
        coupling: 'low', scope: 'capability', state: 'stateful' }
    },
    {
      id: 'demo-authorize', name: ['Autorização de pagamentos', 'Payment authorization'],
      values: { deployment: 'autonomous', modularity: 'explicit', independence: 'full', data: 'owned',
        coupling: 'low', scope: 'subdomain', state: 'stateful' }
    },
    {
      id: 'demo-notify', name: ['Notificar aprovação', 'Approval notification'],
      values: { deployment: 'function', independence: 'full', data: 'minimal',
        coupling: 'veryLow', scope: 'event', state: 'ephemeral' }
    }
  ];

  return { criteria, profiles, examples, classify };
})();
