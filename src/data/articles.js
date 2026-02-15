const articles = [
  {
    id: '1',
    category: 'Nutricao',
    title: 'Dieta anti-inflamatoria: o que colocar no prato esta semana',
    excerpt: 'Um plano simples para reduzir ultraprocessados e priorizar alimentos que apoiam energia, digestao e saude cardiometabolica.',
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80',
    reviewedBy: 'Dra. Camila Araujo, nutricionista',
    readTime: 7,
    date: 'Atualizado em 14 fev 2026',
    content:
      'Uma rotina alimentar anti-inflamatoria nao precisa ser restritiva. O foco esta em combinacoes consistentes: verduras, frutas inteiras, leguminosas, azeite, sementes e fontes de proteina magra. Na pratica, ajuste primeiro as refeicoes principais e depois os lanches. Isso melhora adesao e resultados.',
    extra:
      'Para comecar, monte metade do prato com vegetais coloridos, um quarto com carboidratos integrais e um quarto com proteina. Em 2 a 3 semanas, voce tende a perceber menos oscilacao de energia e maior saciedade. O segredo nao e perfeicao; e repeticao sustentavel.'
  },
  {
    id: '2',
    category: 'Sono',
    title: 'Insomnia leve: 8 ajustes de higiene do sono com respaldo cientifico',
    excerpt: 'Horario regular, luz pela manha e rotina noturna consistente podem ter impacto relevante na qualidade do descanso.',
    image: 'https://images.unsplash.com/photo-1455642305367-68834a7f4f2f?auto=format&fit=crop&w=1200&q=80',
    reviewedBy: 'Dr. Felipe Nunes, neurologista',
    readTime: 6,
    date: 'Atualizado em 12 fev 2026',
    content:
      'Quando a insonia e leve, mudancas ambientais e comportamentais podem funcionar melhor do que solucoes imediatas. Evite cafeina no fim da tarde, reduza brilho de tela 90 minutos antes de dormir e preserve um ritual curto de desaceleracao.',
    extra:
      'Tambem vale observar temperatura do quarto, ruido e regularidade de horario no fim de semana. Pequenos desvios acumulados prejudicam o ritmo circadiano. Se os sintomas persistirem por semanas, procure avaliacao clinica.'
  },
  {
    id: '3',
    category: 'Fitness',
    title: 'Treino de forca para iniciantes: progressao segura em 4 semanas',
    excerpt: 'Como aumentar carga sem sacrificar tecnica e reduzir risco de lesao nas primeiras semanas de treino.',
    image: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&w=1200&q=80',
    reviewedBy: 'Prof. Lucas Prado, educador fisico',
    readTime: 5,
    date: 'Atualizado em 10 fev 2026',
    content:
      'Priorize movimentos basicos: agachar, empurrar, puxar e estabilizar o core. Use cargas que permitam finalizar a serie com boa forma. O progresso ideal ocorre quando voce aumenta gradualmente repeticoes ou peso, sem perda de controle.',
    extra:
      'Registre sessoes, sono e nivel de fadiga. Esses dados ajudam a evitar excesso. Em iniciantes, consistencia supera intensidade alta. Treinos curtos e frequentes costumam funcionar melhor do que sessoes longas e esporadicas.'
  },
  {
    id: '4',
    category: 'Saude Mental',
    title: 'Ansiedade funcional: sinais sutis e estrategias praticas para o dia',
    excerpt: 'Respiracao guiada, pausas de foco e organizacao de tarefas podem reduzir a sobrecarga mental em poucos minutos.',
    image: 'https://images.unsplash.com/photo-1493836512294-502baa1986e2?auto=format&fit=crop&w=1200&q=80',
    reviewedBy: 'Dra. Renata Lima, psicologa clinica',
    readTime: 8,
    date: 'Atualizado em 09 fev 2026',
    content:
      'A ansiedade funcional pode passar despercebida por quem mantem produtividade elevada. Ainda assim, sintomas como irritabilidade, tensao muscular e fadiga mental indicam necessidade de ajuste de rotina.',
    extra:
      'Tecnicas de ancoragem fisiologica, como expiracao mais longa que inspiracao, ajudam a baixar ativacao do sistema nervoso. Em paralelo, reduzir multitarefa e criar blocos de atencao melhora clareza cognitiva.'
  },
  {
    id: '5',
    category: 'Condicoes Cronicas',
    title: 'Pressao alta: como monitorar em casa e quando procurar ajuda',
    excerpt: 'Entenda intervalos recomendados, erros comuns na medicao e quais sinais exigem avaliacao imediata.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
    reviewedBy: 'Dr. Andre Matos, cardiologista',
    readTime: 6,
    date: 'Atualizado em 08 fev 2026',
    content:
      'Medir a pressao sempre no mesmo horario, com repouso previo e braco apoiado, aumenta confiabilidade. Leve os registros para consulta para que o profissional avalie tendencia, nao apenas valores isolados.',
    extra:
      'Associar monitoramento com rotina de atividade fisica e reducao de sodio potencializa controle. Se houver dor no peito, falta de ar intensa ou confusao mental, busque atendimento de urgencia.'
  },
  {
    id: '6',
    category: 'Saude da Mulher',
    title: 'Sintomas de perimenopausa: o que e esperado e o que investigar',
    excerpt: 'Ondas de calor, alteracoes de humor e sono fragmentado sao frequentes, mas o manejo pode ser individualizado.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
    reviewedBy: 'Dra. Paula Siqueira, ginecologista',
    readTime: 7,
    date: 'Atualizado em 06 fev 2026',
    content:
      'A transicao hormonal ocorre de forma gradual e varia entre pessoas. Diario de sintomas, exames direcionados e acompanhamento regular permitem decidir com seguranca entre opcoes nao hormonais e hormonais.',
    extra:
      'Sono, massa muscular e saude ossea merecem foco nessa fase. Estrategias nutricionais, treino de resistencia e rotina de estresse podem reduzir desconfortos e preservar qualidade de vida.'
  }
]

export default articles
