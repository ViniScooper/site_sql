// oracle.js - Mini Simulado Interativo Oracle Database Expandido

// Dados do simulado
const perguntas = [
    {
        id: 1,
        tipo: "blocos",
        pergunta: "Monte uma consulta SQL para selecionar todos os funcionários ativos, ordenados por nome:",
        blocos: [
            "SELECT *",
            "SELECT nome, salario",
            "FROM funcionarios",
            "WHERE ativo = 'S'",
            "ORDER BY nome",
            "GROUP BY departamento",
            "HAVING COUNT(*) > 5",
            "INSERT INTO funcionarios",
            "UPDATE funcionarios SET ativo = 'N'"
        ],
        respostaCorreta: ["SELECT *", "FROM funcionarios", "WHERE ativo = 'S'", "ORDER BY nome"],
        explicacao: "A consulta correta seleciona todas as colunas (*) da tabela funcionários onde o campo ativo é 'S', ordenando pelo nome."
    },
    {
        id: 2,
        tipo: "blocos",
        pergunta: "Monte um bloco PL/SQL anônimo que exibe 'Olá, Oracle!' usando DBMS_OUTPUT:",
        blocos: [
            "BEGIN",
            "END;",
            "DBMS_OUTPUT.PUT_LINE('Olá, Oracle!');",
            "CREATE PROCEDURE saudacao IS",
            "EXEC saudacao;",
            "SELECT 'Olá, Oracle!' FROM dual;",
            "DECLARE x NUMBER;"
        ],
        respostaCorreta: ["BEGIN", "DBMS_OUTPUT.PUT_LINE('Olá, Oracle!');", "END;"],
        explicacao: "Um bloco anônimo PL/SQL inicia com BEGIN, contém o código executável e termina com END;"
    },
    {
        id: 3,
        tipo: "multipla-escolha",
        pergunta: "O que é uma Tablespace no Oracle Database?",
        opcoes: [
            "Uma tabela temporária para ordenação de dados",
            "Uma unidade lógica de armazenamento que agrupa segmentos de dados",
            "Um tipo especial de índice para melhor performance",
            "Um arquivo de backup do banco de dados"
        ],
        respostaCorreta: 1,
        explicacao: "Uma Tablespace é uma unidade lógica de armazenamento no Oracle Database que agrupa segmentos de dados (tabelas, índices, etc.)."
    },
    {
        id: 4,
        tipo: "multipla-escolha",
        pergunta: "Qual comando é usado para criar uma procedure no Oracle?",
        opcoes: [
            "CREATE FUNCTION",
            "CREATE PROCEDURE",
            "CREATE OR REPLACE PROCEDURE",
            "DECLARE PROCEDURE"
        ],
        respostaCorreta: 2,
        explicacao: "CREATE OR REPLACE PROCEDURE é o comando correto para criar ou substituir uma procedure no Oracle."
    },
    {
        id: 5,
        tipo: "blocos",
        pergunta: "Monte uma consulta para calcular a média de salários por departamento:",
        blocos: [
            "SELECT departamento, AVG(salario)",
            "SELECT COUNT(*), SUM(salario)",
            "FROM funcionarios",
            "WHERE salario > 5000",
            "GROUP BY departamento",
            "ORDER BY departamento",
            "HAVING AVG(salario) > 3000",
            "UPDATE funcionarios SET salario = salario * 1.1"
        ],
        respostaCorreta: ["SELECT departamento, AVG(salario)", "FROM funcionarios", "GROUP BY departamento"],
        explicacao: "Para calcular a média de salários por departamento, precisamos selecionar o departamento e a média dos salários, agrupando por departamento."
    },
    {
        id: 6,
        tipo: "multipla-escolha",
        pergunta: "Qual é a função do comando COMMIT no Oracle?",
        opcoes: [
            "Confirmar as alterações feitas na sessão atual",
            "Desfazer as alterações feitas na sessão atual",
            "Criar um ponto de restauração no banco de dados",
            "Fazer backup das tabelas modificadas"
        ],
        respostaCorreta: 0,
        explicacao: "O comando COMMIT confirma todas as alterações feitas na transação atual, tornando-as permanentes no banco de dados."
    },
    {
        id: 7,
        tipo: "multipla-escolha",
        pergunta: "O que é o Oracle Data Pump?",
        opcoes: [
            "Uma ferramenta para compactar dados no banco",
            "Uma utility para exportar e importar dados entre bancos Oracle",
            "Um tipo de tablespace temporário",
            "Um protocolo de rede para replicação de dados"
        ],
        respostaCorreta: 1,
        explicacao: "Oracle Data Pump é uma utility de alto desempenho para exportar e importar dados entre bancos Oracle, substituindo as ferramentas EXP/IMP tradicionais."
    },
    {
        id: 8,
        tipo: "blocos",
        pergunta: "Monte uma função PL/SQL que recebe dois números e retorna sua soma:",
        blocos: [
            "CREATE OR REPLACE FUNCTION soma",
            "CREATE PROCEDURE soma",
            "(a NUMBER, b NUMBER)",
            "(a IN NUMBER, b IN NUMBER)",
            "RETURN NUMBER IS",
            "AS BEGIN",
            "BEGIN",
            "RETURN a + b;",
            "END soma;",
            "END;",
            "DBMS_OUTPUT.PUT_LINE(a + b);"
        ],
        respostaCorreta: ["CREATE OR REPLACE FUNCTION soma", "(a NUMBER, b NUMBER)", "RETURN NUMBER IS", "BEGIN", "RETURN a + b;", "END soma;"],
        explicacao: "Uma função PL/SQL precisa ser criada com CREATE OR REPLACE FUNCTION, definir parâmetros, especificar o tipo de retorno, conter a lógica no bloco BEGIN/END e terminar com RETURN."
    },
    // NOVAS QUESTÕES ADICIONADAS
    {
        id: 9,
        tipo: "blocos",
        pergunta: "Monte uma consulta para inserir um novo funcionário na tabela:",
        blocos: [
            "INSERT INTO funcionarios",
            "UPDATE funcionarios SET",
            "(id, nome, salario, departamento_id)",
            "VALUES (1001, 'João Silva', 5000, 10);",
            "SELECT * FROM funcionarios;",
            "WHERE id = 1001;",
            "DELETE FROM funcionarios;"
        ],
        respostaCorreta: ["INSERT INTO funcionarios", "(id, nome, salario, departamento_id)", "VALUES (1001, 'João Silva', 5000, 10);"],
        explicacao: "O comando INSERT INTO precisa especificar a tabela, as colunas e os valores a serem inseridos."
    },
    {
        id: 10,
        tipo: "multipla-escolha",
        pergunta: "Qual é a diferença entre VARCHAR2 e CHAR no Oracle?",
        opcoes: [
            "VARCHAR2 é case-sensitive, CHAR não",
            "VARCHAR2 ocupa espaço variável, CHAR ocupa espaço fixo",
            "VARCHAR2 permite valores nulos, CHAR não",
            "Não há diferença, são sinônimos"
        ],
        respostaCorreta: 1,
        explicacao: "VARCHAR2 armazena strings de tamanho variável usando apenas o espaço necessário, enquanto CHAR sempre ocupa o tamanho definido, preenchendo com espaços se necessário."
    },
    {
        id: 11,
        tipo: "blocos",
        pergunta: "Monte um bloco PL/SQL que declara uma variável, atribui um valor e a exibe:",
        blocos: [
            "DECLARE",
            "BEGIN",
            "END;",
            "v_numero NUMBER := 10;",
            "DBMS_OUTPUT.PUT_LINE(v_numero);",
            "v_numero = 10;",
            "CREATE VARIABLE v_numero NUMBER;",
            "PRINT v_numero;"
        ],
        respostaCorreta: ["DECLARE", "v_numero NUMBER := 10;", "BEGIN", "DBMS_OUTPUT.PUT_LINE(v_numero);", "END;"],
        explicacao: "Um bloco PL/SQL completo tem seção DECLARE (opcional), BEGIN (obrigatória) e END;. A atribuição de variáveis usa :="
    },
    {
        id: 12,
        tipo: "multipla-escolha",
        pergunta: "O que é um índice no Oracle Database?",
        opcoes: [
            "Uma tabela de sistema que armazena metadados",
            "Uma estrutura que melhora a velocidade de recuperação de dados",
            "Um tipo de constraints para garantir integridade referencial",
            "Um arquivo de log para operações DML"
        ],
        respostaCorreta: 1,
        explicacao: "Índices são estruturas de dados que melhoram a velocidade de operações de recuperação de dados em tabelas, funcionando como um índice de livro."
    },
    {
        id: 13,
        tipo: "blocos",
        pergunta: "Monte uma consulta para atualizar o salário de um funcionário específico:",
        blocos: [
            "UPDATE funcionarios",
            "SELECT * FROM funcionarios",
            "SET salario = 6000",
            "WHERE id = 1001;",
            "INSERT INTO funcionarios (salario) VALUES (6000);",
            "VALUES (6000)",
            "MODIFY funcionarios SET salario = 6000"
        ],
        respostaCorreta: ["UPDATE funcionarios", "SET salario = 6000", "WHERE id = 1001;"],
        explicacao: "O comando UPDATE precisa especificar a tabela, a coluna a ser modificada e a condição WHERE para identificar o registro."
    },
    {
        id: 14,
        tipo: "multipla-escolha",
        pergunta: "Qual é a função da cláusula HAVING em uma consulta SQL?",
        opcoes: [
            "Filtrar linhas antes do agrupamento",
            "Filtrar grupos após o agrupamento",
            "Ordenar o resultado da consulta",
            "Agrupar linhas com base em valores de coluna"
        ],
        respostaCorreta: 1,
        explicacao: "HAVING é usado para filtrar grupos de resultados após a aplicação de GROUP BY, enquanto WHERE filtra linhas antes do agrupamento."
    },
    {
        id: 15,
        tipo: "blocos",
        pergunta: "Monte uma consulta que usa JOIN para relacionar funcionários com departamentos:",
        blocos: [
            "SELECT f.nome, d.nome_departamento",
            "FROM funcionarios f",
            "INNER JOIN departamentos d",
            "ON f.departamento_id = d.id;",
            "WHERE f.departamento_id = d.id",
            "JOIN funcionarios f, departamentos d",
            "GROUP BY d.nome_departamento",
            "ORDER BY f.nome"
        ],
        respostaCorreta: ["SELECT f.nome, d.nome_departamento", "FROM funcionarios f", "INNER JOIN departamentos d", "ON f.departamento_id = d.id;"],
        explicacao: "Um JOIN relaciona tabelas usando uma condição específica (ON). INNER JOIN retorna apenas os registros que têm correspondência em ambas as tabelas."
    },
    {
        id: 16,
        tipo: "multipla-escolha",
        pergunta: "O que significa a propriedade ACID em transações de banco de dados?",
        opcoes: [
            "Atomicidade, Consistência, Isolamento, Durabilidade",
            "Agregação, Consulta, Índice, Dados",
            "Autenticação, Criptografia, Integridade, Disponibilidade",
            "Análise, Controle, Implementação, Desempenho"
        ],
        respostaCorreta: 0,
        explicacao: "ACID é um acrônimo para Atomicidade (transações completas ou nenhuma alteração), Consistência (dados válidos antes e depois), Isolamento (transações não interferem) e Durabilidade (alterações permanentes)."
    },

        {
        id: 17,
        tipo: "multipla-escolha",
        pergunta: "Qual é a principal vantagem de usar stored procedures?",
        opcoes: [
            "Melhor desempenho devido à compilação e redução de tráfego de rede",
            "São mais fáceis de debuggar que queries SQL simples",
            "Não exigem permissões de banco de dados",
            "Podem ser executadas em qualquer banco de dados, independente do SGBD"
        ],
        respostaCorreta: 0,
        explicacao: "Stored procedures são compiladas e armazenadas no banco, o que pode melhorar o desempenho. Além disso, reduzem o tráfego de rede porque apenas a chamada da procedure é enviada, não todo o código SQL."
    },
    {
        id: 18,
        tipo: "multipla-escolha",
        pergunta: "O que é um trigger no Oracle?",
        opcoes: [
            "Um tipo de índice que acelera consultas",
            "Um procedimento armazenado que é executado automaticamente em resposta a um evento",
            "Uma ferramenta para importação e exportação de dados",
            "Um tipo de tabela temporária"
        ],
        respostaCorreta: 1,
        explicacao: "Triggers são procedimentos armazenados que são executados automaticamente quando um evento específico ocorre, como INSERT, UPDATE ou DELETE em uma tabela."
    },
    {
        id: 19,
        tipo: "multipla-escolha",
        pergunta: "Qual comando é usado para criar uma view no Oracle?",
        opcoes: [
            "CREATE VIEW",
            "CREATE OR REPLACE VIEW",
            "DEFINE VIEW",
            "CREATE VIRTUAL TABLE"
        ],
        respostaCorreta: 1,
        explicacao: "CREATE OR REPLACE VIEW é o comando usado para criar ou substituir uma view existente."
    },
    {
        id: 20,
        tipo: "multipla-escolha",
        pergunta: "Qual é a função do pacote DBMS_OUTPUT?",
        opcoes: [
            "Fazer backup do banco de dados",
            "Exibir mensagens e resultados de debug a partir de blocos PL/SQL",
            "Exportar dados para arquivos externos",
            "Gerenciar permissões de usuários"
        ],
        respostaCorreta: 1,
        explicacao: "O pacote DBMS_OUTPUT é usado para exibir mensagens e resultados a partir de blocos PL/SQL, sendo muito útil para debug."
    },

        {
        id: 21,
        tipo: "escrita",
        pergunta: "Escreva um comando para criar uma view chamada VW_FUNCIONARIOS_ATIVOS que mostre o nome, salário e departamento dos funcionários ativos (campo ATIVO = 'S'). A view deve ser criada a partir das tabelas FUNCIONARIOS e DEPARTAMENTOS, relacionadas pelo campo DEPARTAMENTO_ID.",
        respostaCorreta: "CREATE OR REPLACE VIEW vw_funcionarios_ativos AS\nSELECT f.nome, f.salario, d.nome_departamento\nFROM funcionarios f\nJOIN departamentos d ON f.departamento_id = d.id\nWHERE f.ativo = 'S';",
        explicacao: "A view deve ser criada com CREATE OR REPLACE VIEW, selecionar as colunas desejadas e fazer o JOIN entre as tabelas, filtrando os funcionários ativos.",
        palavrasChave: ["CREATE OR REPLACE VIEW", "vw_funcionarios_ativos", "SELECT", "FROM funcionarios", "JOIN departamentos", "ON f.departamento_id = d.id", "WHERE f.ativo = 'S'"]
    },
    {
        id: 22,
        tipo: "escrita",
        pergunta: "Crie uma função PL/SQL chamada CALCULAR_BONUS que recebe o salário e o percentual de bônus como parâmetros e retorna o valor do bônus. A função deve arredondar o resultado para 2 casas decimais.",
        respostaCorreta: "CREATE OR REPLACE FUNCTION calcular_bonus(salario NUMBER, percentual NUMBER) RETURN NUMBER IS\nBEGIN\n   RETURN ROUND(salario * (percentual / 100), 2);\nEND calcular_bonus;",
        explicacao: "A função deve ser criada com CREATE OR REPLACE FUNCTION, receber dois parâmetros (salario e percentual) e retornar o cálculo do bônus arredondado para 2 casas decimais.",
        palavrasChave: ["CREATE OR REPLACE FUNCTION", "calcular_bonus", "RETURN NUMBER", "ROUND", "salario * (percentual / 100)"]
    },
    {
        id: 23,
        tipo: "escrita",
        pergunta: "Crie uma procedure PL/SQL chamada AUMENTAR_SALARIO que recebe o ID do funcionário e o percentual de aumento. A procedure deve atualizar o salário do funcionário, aplicando o aumento. Caso o funcionário não seja encontrado, deve exibir a mensagem 'Funcionário não encontrado'.",
        respostaCorreta: "CREATE OR REPLACE PROCEDURE aumentar_salario(p_id IN NUMBER, p_percentual IN NUMBER) IS\n   v_linhas_afetadas NUMBER;\nBEGIN\n   UPDATE funcionarios SET salario = salario * (1 + (p_percentual / 100)) WHERE id = p_id;\n   v_linhas_afetadas := SQL%ROWCOUNT;\n   \n   IF v_linhas_afetadas = 0 THEN\n      DBMS_OUTPUT.PUT_LINE('Funcionário não encontrado');\n   ELSE\n      COMMIT;\n   END IF;\nEND aumentar_salario;",
        explicacao: "A procedure deve atualizar o salário do funcionário com base no ID e no percentual. Deve verificar se alguma linha foi afetada (SQL%ROWCOUNT) e, se não, exibir a mensagem.",
        palavrasChave: ["CREATE OR REPLACE PROCEDURE", "aumentar_salario", "UPDATE funcionarios", "SET salario", "WHERE id = p_id", "SQL%ROWCOUNT", "DBMS_OUTPUT.PUT_LINE"]
    },
    {
        id: 24,
        tipo: "escrita",
        pergunta: "Crie um bloco PL/SQL anônimo que declare uma variável do tipo NUMBER, atribua o valor 1000 a ela e exiba o valor usando DBMS_OUTPUT.",
        respostaCorreta: "DECLARE\n   v_valor NUMBER := 1000;\nBEGIN\n   DBMS_OUTPUT.PUT_LINE('O valor é: ' || v_valor);\nEND;",
        explicacao: "O bloco anônimo deve conter a seção DECLARE (com a variável e atribuição), a seção BEGIN (com a exibição) e END.",
        palavrasChave: ["DECLARE", "v_valor NUMBER := 1000", "BEGIN", "DBMS_OUTPUT.PUT_LINE", "END"]
    }
];



// oracle.js - Simulado Oracle Database Completo

// Variáveis globais
let questaoAtual = 0;
let pontuacao = 0;
let respostasUsuario = [];

// Inicialização do simulado
document.addEventListener('DOMContentLoaded', function() {
    inicializarSimulado();
    document.getElementById('reiniciar-btn').addEventListener('click', reiniciarSimulado);
});

function inicializarSimulado() {
    document.getElementById('total-questoes').textContent = perguntas.length;
    atualizarProgresso();
    carregarQuestao(questaoAtual);
}

function carregarQuestao(indice) {
    const container = document.getElementById('simulado-container');
    container.innerHTML = '';
    
    if (indice >= perguntas.length) {
        mostrarResultadoFinal();
        return;
    }
    
    document.getElementById('questao-atual').textContent = indice + 1;
    
    const questao = perguntas[indice];
    
    const questaoElement = document.createElement('div');
    questaoElement.className = 'questao';
    
    if (questao.tipo === 'blocos') {
        questaoElement.innerHTML = `
            <h3>Questão ${indice + 1} - Montar com Blocos</h3>
            <p>${questao.pergunta}</p>
            <div class="blocos-container" id="blocos-disponiveis-${indice}">
                ${questao.blocos.map(bloco => 
                    `<div class="bloco" draggable="true" data-value="${bloco}">${bloco}</div>`
                ).join('')}
            </div>
            <p>Arraste os blocos para a área abaixo na ordem correta:</p>
            <div class="area-montagem" id="area-montagem-${indice}"></div>
            <button class="btn" id="verificar-${indice}">Verificar Resposta</button>
            <div class="resultado" id="resultado-${indice}"></div>
        `;
    } else if (questao.tipo === 'multipla-escolha') {
        questaoElement.innerHTML = `
            <h3>Questão ${indice + 1} - Múltipla Escolha</h3>
            <p>${questao.pergunta}</p>
            <div class="opcoes-container" id="opcoes-${indice}">
                ${questao.opcoes.map((opcao, i) => 
                    `<div class="opcao" data-value="${i}">${String.fromCharCode(65 + i)}) ${opcao}</div>`
                ).join('')}
            </div>
            <button class="btn" id="verificar-${indice}" disabled>Verificar Resposta</button>
            <div class="resultado" id="resultado-${indice}"></div>
        `;
    } else if (questao.tipo === 'escrita') {
        questaoElement.innerHTML = `
            <h3>Questão ${indice + 1} - Resposta Escrita</h3>
            <p>${questao.pergunta}</p>
            <textarea id="resposta-escrita-${indice}" rows="10" style="width: 100%; padding: 10px; font-family: monospace; margin: 10px 0;"></textarea>
            <button class="btn" id="verificar-${indice}" disabled>Verificar Resposta</button>
            <div class="resultado" id="resultado-${indice}"></div>
        `;
    }
    
    container.appendChild(questaoElement);
    
    // Configurar eventos baseados no tipo de questão
    if (questao.tipo === 'blocos') {
        configurarQuestaoBlocos(indice);
    } else if (questao.tipo === 'multipla-escolha') {
        configurarQuestaoMultiplaEscolha(indice);
    } else if (questao.tipo === 'escrita') {
        configurarQuestaoEscrita(indice);
    }
}

function configurarQuestaoBlocos(indice) {
    const blocosDisponiveis = document.getElementById(`blocos-disponiveis-${indice}`);
    const areaMontagem = document.getElementById(`area-montagem-${indice}`);
    const btnVerificar = document.getElementById(`verificar-${indice}`);
    
    // Configurar arrastar e soltar
    const blocos = blocosDisponiveis.querySelectorAll('.bloco');
    blocos.forEach(bloco => {
        bloco.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('text/plain', e.target.getAttribute('data-value'));
            e.target.classList.add('dragging');
        });
        
        bloco.addEventListener('dragend', function(e) {
            e.target.classList.remove('dragging');
        });
    });
    
    areaMontagem.addEventListener('dragover', function(e) {
        e.preventDefault();
        areaMontagem.classList.add('active');
    });
    
    areaMontagem.addEventListener('dragleave', function() {
        areaMontagem.classList.remove('active');
    });
    
    areaMontagem.addEventListener('drop', function(e) {
        e.preventDefault();
        areaMontagem.classList.remove('active');
        
        const data = e.dataTransfer.getData('text/plain');
        const blocoOriginal = document.querySelector(`.bloco[data-value="${data}"]`);
        
        // Criar uma cópia do bloco para a área de montagem
        const novoBloco = document.createElement('div');
        novoBloco.className = 'bloco';
        novoBloco.textContent = data;
        novoBloco.setAttribute('data-value', data);
        
        // Permitir remover o bloco clicando nele
        novoBloco.addEventListener('click', function() {
            this.remove();
            btnVerificar.disabled = areaMontagem.children.length === 0;
        });
        
        areaMontagem.appendChild(novoBloco);
        btnVerificar.disabled = false;
    });
    
    btnVerificar.addEventListener('click', function() {
        verificarRespostaBlocos(indice);
    });
}

function configurarQuestaoMultiplaEscolha(indice) {
    const opcoesContainer = document.getElementById(`opcoes-${indice}`);
    const btnVerificar = document.getElementById(`verificar-${indice}`);
    const opcoes = opcoesContainer.querySelectorAll('.opcao');
    
    opcoes.forEach(opcao => {
        opcao.addEventListener('click', function() {
            // Remover seleção anterior
            opcoes.forEach(o => o.classList.remove('selected'));
            
            // Selecionar opção atual
            this.classList.add('selected');
            btnVerificar.disabled = false;
        });
    });
    
    btnVerificar.addEventListener('click', function() {
        verificarRespostaMultiplaEscolha(indice);
    });
}

function configurarQuestaoEscrita(indice) {
    const btnVerificar = document.getElementById(`verificar-${indice}`);
    const areaEscrita = document.getElementById(`resposta-escrita-${indice}`);
    
    btnVerificar.addEventListener('click', function() {
        verificarRespostaEscrita(indice);
    });
    
    // Habilitar o botão quando o usuário começar a digitar
    areaEscrita.addEventListener('input', function() {
        btnVerificar.disabled = areaEscrita.value.trim().length === 0;
    });
}

function verificarRespostaBlocos(indice) {
    const questao = perguntas[indice];
    const areaMontagem = document.getElementById(`area-montagem-${indice}`);
    const resultado = document.getElementById(`resultado-${indice}`);
    const blocosMontados = Array.from(areaMontagem.querySelectorAll('.bloco')).map(bloco => bloco.getAttribute('data-value'));
    
    // Verificar se a resposta está correta
    const correta = JSON.stringify(blocosMontados) === JSON.stringify(questao.respostaCorreta);
    
    // Mostrar resultado
    if (correta) {
        resultado.className = 'resultado correto';
        resultado.innerHTML = `
            <div class="feedback">✓ Resposta Correta!</div>
            <div class="explicacao">${questao.explicacao}</div>
        `;
        pontuacao += 10;
    } else {
        resultado.className = 'resultado incorreto';
        resultado.innerHTML = `
            <div class="feedback">✗ Resposta Incorreta</div>
            <div class="explicacao">${questao.explicacao}</div>
            <div class="explicacao"><strong>Resposta correta:</strong> ${questao.respostaCorreta.join(' ')}</div>
        `;
        
        // Destacar blocos corretos e incorretos
        const blocosNaArea = areaMontagem.querySelectorAll('.bloco');
        blocosNaArea.forEach((bloco, i) => {
            if (i < questao.respostaCorreta.length && bloco.getAttribute('data-value') === questao.respostaCorreta[i]) {
                bloco.classList.add('bloco-correto');
            } else {
                bloco.classList.add('bloco-incorreto');
            }
        });
    }
    
    // Armazenar resposta do usuário
    respostasUsuario[indice] = {
        tipo: 'blocos',
        resposta: blocosMontados,
        correta: correta
    };
    
    // Atualizar pontuação e progresso
    document.getElementById('pontuacao').textContent = pontuacao;
    atualizarProgresso();
    
    // Preparar próxima questão após um breve delay
    setTimeout(() => {
        questaoAtual++;
        carregarQuestao(questaoAtual);
    }, 3000);
}

function verificarRespostaMultiplaEscolha(indice) {
    const questao = perguntas[indice];
    const opcoesContainer = document.getElementById(`opcoes-${indice}`);
    const resultado = document.getElementById(`resultado-${indice}`);
    const opcaoSelecionada = opcoesContainer.querySelector('.opcao.selected');
    
    if (!opcaoSelecionada) return;
    
    const respostaUsuario = parseInt(opcaoSelecionada.getAttribute('data-value'));
    const correta = respostaUsuario === questao.respostaCorreta;
    
    // Mostrar resultado
    if (correta) {
        resultado.className = 'resultado correto';
        resultado.innerHTML = `
            <div class="feedback">✓ Resposta Correta!</div>
            <div class="explicacao">${questao.explicacao}</div>
        `;
        pontuacao += 10;
        opcaoSelecionada.classList.add('bloco-correto');
    } else {
        resultado.className = 'resultado incorreto';
        resultado.innerHTML = `
            <div class="feedback">✗ Resposta Incorreta</div>
            <div class="explicacao">${questao.explicacao}</div>
            <div class="explicacao"><strong>Resposta correta:</strong> ${String.fromCharCode(65 + questao.respostaCorreta)}) ${questao.opcoes[questao.respostaCorreta]}</div>
        `;
        
        // Destacar opções
        opcaoSelecionada.classList.add('bloco-incorreto');
        const opcaoCorreta = opcoesContainer.querySelector(`.opcao[data-value="${questao.respostaCorreta}"]`);
        opcaoCorreta.classList.add('bloco-correto');
    }
    
    // Armazenar resposta do usuário
    respostasUsuario[indice] = {
        tipo: 'multipla-escolha',
        resposta: respostaUsuario,
        correta: correta
    };
    
    // Atualizar pontuação e progresso
    document.getElementById('pontuacao').textContent = pontuacao;
    atualizarProgresso();
    
    // Preparar próxima questão após um breve delay
    setTimeout(() => {
        questaoAtual++;
        carregarQuestao(questaoAtual);
    }, 3000);
}

function verificarRespostaEscrita(indice) {
    const questao = perguntas[indice];
    const respostaUsuario = document.getElementById(`resposta-escrita-${indice}`).value.trim();
    const resultado = document.getElementById(`resultado-${indice}`);
    
    // Verificação simplificada - na prática você pode querer uma verificação mais sofisticada
    const respostaNormalizada = respostaUsuario.toUpperCase().replace(/\s+/g, ' ');
    const respostaCorretaNormalizada = questao.respostaCorreta.toUpperCase().replace(/\s+/g, ' ');
    
    // Verifica se a resposta contém elementos chave (aproximação)
    const elementosChave = [
        "CREATE", "PROCEDURE", "FUNCTION", "VIEW", "BEGIN", "END",
        "SELECT", "FROM", "WHERE", "UPDATE", "INSERT", "DELETE",
        "RETURN", "IS", "AS", "DECLARE", "TABLE", "VALUES",
        "INTO", "SET", "GROUP BY", "ORDER BY", "HAVING", "JOIN"
    ];
    
    let pontuacaoParcial = 0;
    elementosChave.forEach(elemento => {
        if (respostaNormalizada.includes(elemento)) {
            pontuacaoParcial++;
        }
    });
    
    const correta = pontuacaoParcial >= 5; // Aproximação - ajuste conforme necessário
    
    // Mostrar resultado
    if (correta) {
        resultado.className = 'resultado correto';
        resultado.innerHTML = `
            <div class="feedback">✓ Resposta Aceita!</div>
            <div class="explicacao">${questao.explicacao}</div>
            <div class="explicacao"><strong>Sua resposta contém os elementos principais.</strong></div>
            <div class="explicacao"><strong>Exemplo de resposta completa:</strong></div>
            <pre style="background: #f5f5f5; padding: 10px; border-radius: 4px; margin-top: 10px;">${questao.respostaCorreta}</pre>
        `;
        pontuacao += 10;
    } else {
        resultado.className = 'resultado incorreto';
        resultado.innerHTML = `
            <div class="feedback">✗ Resposta precisa de ajustes</div>
            <div class="explicacao">${questao.explicacao}</div>
            <div class="explicacao"><strong>Sua resposta está incompleta ou contém erros.</strong></div>
            <div class="explicacao"><strong>Exemplo de resposta correta:</strong></div>
            <pre style="background: #f5f5f5; padding: 10px; border-radius: 4px; margin-top: 10px;">${questao.respostaCorreta}</pre>
        `;
    }
    
    // Armazenar resposta do usuário
    respostasUsuario[indice] = {
        tipo: 'escrita',
        resposta: respostaUsuario,
        correta: correta
    };
    
    // Atualizar pontuação e progresso
    document.getElementById('pontuacao').textContent = pontuacao;
    atualizarProgresso();
    
    // Preparar próxima questão após um breve delay
    setTimeout(() => {
        questaoAtual++;
        carregarQuestao(questaoAtual);
    }, 5000);
}

function atualizarProgresso() {
    const progressoFill = document.getElementById('progresso-fill');
    const progresso = ((questaoAtual) / perguntas.length) * 100;
    progressoFill.style.width = `${progresso}%`;
}

function mostrarResultadoFinal() {
    document.getElementById('simulado-container').style.display = 'none';
    document.getElementById('score-final').style.display = 'block';
    document.getElementById('pontuacao-final').textContent = pontuacao;
    document.getElementById('pontuacao-maxima').textContent = perguntas.length * 10;
}

function reiniciarSimulado() {
    questaoAtual = 0;
    pontuacao = 0;
    respostasUsuario = [];
    document.getElementById('simulado-container').style.display = 'grid';
    document.getElementById('score-final').style.display = 'none';
    document.getElementById('pontuacao').textContent = '0';
    inicializarSimulado();
}



// Adicionar navegação entre questões
document.getElementById('btn-anterior').addEventListener('click', function() {
    if (questaoAtual > 0) {
        questaoAtual--;
        carregarQuestao(questaoAtual);
    }
});

document.getElementById('btn-proximo').addEventListener('click', function() {
    if (questaoAtual < perguntas.length - 1) {
        questaoAtual++;
        carregarQuestao(questaoAtual);
    }
});

// Atualizar estado dos botões de navegação
function atualizarNavegacao() {
    document.getElementById('btn-anterior').disabled = questaoAtual === 0;
    document.getElementById('btn-proximo').disabled = questaoAtual === perguntas.length - 1;
}

// Modificar a função carregarQuestao para atualizar os botões
const carregarQuestaoOriginal = carregarQuestao;
carregarQuestao = function(indice) {
    carregarQuestaoOriginal(indice);
    atualizarNavegacao();
};