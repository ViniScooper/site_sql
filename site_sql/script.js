let db;
let exercicios = [];
let exercicioAtual = 0;

// Variáveis do simulado
let questoesSimulado = [];
let questaoSimuladoAtual = 0;
let respostasSimulado = [];
let tempoSimulado = 900; // 15 minutos em segundos
let timerInterval = null;
let simuladoIniciado = false;

// Teoria básica expandida
const teoriaConteudo = `



<h2 style='margin-bottom:1.5rem;'>📚 Guia Completo de SQL</h2>

<!-- Constraints e Índices -->
<div class="teoria-secao">
    <h3 class="secao-titulo">🔒 Constraints e Índices</h3>

    <!-- Constraints -->
    <div class="sql-conceito-card">
        <div class="sql-conceito-titulo">Constraints (Restrições)</div>
        <div class="sql-conceito-explicacao">
            <p>As <b>constraints</b> são regras aplicadas às colunas de uma tabela para manter a <b>integridade e consistência</b> dos dados. Elas controlam o que pode ou não ser inserido, garantindo que as informações sigam um padrão válido.</p>
            <ul>
                <li><b>PRIMARY KEY</b>: identifica cada registro de forma única e não permite valores nulos nem repetidos.</li>
                <li><b>FOREIGN KEY</b>: cria uma relação entre tabelas, garantindo que o valor exista na tabela referenciada.</li>
                <li><b>UNIQUE</b>: impede que valores duplicados sejam inseridos na mesma coluna.</li>
                <li><b>NOT NULL</b>: obriga o preenchimento da coluna (não aceita valores nulos).</li>
                <li><b>CHECK</b>: define uma condição lógica que os valores devem obedecer (ex: <code>salario &gt; 0</code>).</li>
                <li><b>DEFAULT</b>: define um valor padrão quando nenhum é informado (ex: <code>status = 'ativo'</code>).</li>
            </ul>
            <p><b>Exemplo:</b></p>
            <pre><code>
CREATE TABLE funcionarios (
    id_funcionario INT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    salario DECIMAL(10,2) CHECK (salario > 0),
    status VARCHAR(20) DEFAULT 'ativo'
);
            </code></pre>
        </div>
    </div>

    <!-- FOREIGN KEY -->
    <div class="sql-conceito-card">
        <div class="sql-conceito-titulo">Exemplo com FOREIGN KEY</div>
        <div class="sql-conceito-explicacao">
            <p>Uma <b>FOREIGN KEY</b> cria uma relação entre duas tabelas. O valor na tabela dependente deve existir na tabela principal.</p>
            <pre><code>
CREATE TABLE departamentos (
    id_departamento INT PRIMARY KEY,
    nome_departamento VARCHAR(100) NOT NULL
);

CREATE TABLE funcionarios (
    id_funcionario INT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    id_departamento INT,
    FOREIGN KEY (id_departamento) REFERENCES departamentos(id_departamento)
);
            </code></pre>
        </div>
    </div>

    <!-- Índices -->
    <div class="sql-conceito-card">
        <div class="sql-conceito-titulo">Índices</div>
        <div class="sql-conceito-explicacao">
            <p><b>Índices</b> são estruturas que aceleram a busca e filtragem de dados em uma tabela — funcionam como o índice de um livro, ajudando o banco a encontrar registros mais rapidamente.</p>
            <p>Um índice pode ser criado em uma ou mais colunas, melhorando o desempenho de consultas (<code>SELECT</code>). Porém, como precisam ser atualizados a cada modificação, podem deixar operações de <code>INSERT</code>, <code>UPDATE</code> e <code>DELETE</code> um pouco mais lentas.</p>
            <p>O banco cria automaticamente um índice na coluna definida como <b>PRIMARY KEY</b>.</p>
            <p><b>Exemplo:</b></p>
            <pre><code>
CREATE INDEX idx_nome ON funcionarios (nome);
            </code></pre>
            <p>Esse índice acelera consultas como:</p>
            <pre><code>
SELECT * FROM funcionarios WHERE nome = 'João';
            </code></pre>
        </div>
    </div>
</div>











<!-- Chaves Compostas -->
<div class="teoria-secao">
  <h3 class="secao-titulo">🔗 Chaves Compostas</h3>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">O que são Chaves Compostas?</div>
    <div class="sql-conceito-explicacao">
      Uma <b>chave composta</b> é uma <b>chave primária formada por duas ou mais colunas</b>.  
      Ela é usada quando nenhuma coluna sozinha consegue identificar um registro de forma única, 
      mas a <b>combinação delas</b> sim.
    </div>
    <div class="sql-conceito-explicacao">
      Esse tipo de chave é comum em tabelas que representam relacionamentos entre outras tabelas, 
      como por exemplo: <b>matrículas de alunos em disciplinas</b>, <b>pedidos e produtos</b> ou <b>reservas de voos</b>.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Exemplo 1 — Criação de uma Chave Composta</div>
    <div class="sql-conceito-exemplo">
      CREATE TABLE matriculas (<br>
      &nbsp;&nbsp;id_aluno INTEGER,<br>
      &nbsp;&nbsp;id_disciplina INTEGER,<br>
      &nbsp;&nbsp;data_matricula DATE,<br>
      &nbsp;&nbsp;PRIMARY KEY (id_aluno, id_disciplina)<br>
      );
    </div>
    <div class="sql-conceito-explicacao">
      Neste exemplo, o par <b>(id_aluno, id_disciplina)</b> forma a chave primária composta.  
      Isso garante que um aluno não possa se matricular duas vezes na mesma disciplina.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Exemplo 2 — Chave Estrangeira Composta</div>
    <div class="sql-conceito-exemplo">
      CREATE TABLE notas (<br>
      &nbsp;&nbsp;id_aluno INTEGER,<br>
      &nbsp;&nbsp;id_disciplina INTEGER,<br>
      &nbsp;&nbsp;nota NUMERIC(5,2),<br>
      &nbsp;&nbsp;FOREIGN KEY (id_aluno, id_disciplina)<br>
      &nbsp;&nbsp;&nbsp;&nbsp;REFERENCES matriculas(id_aluno, id_disciplina)<br>
      );
    </div>
    <div class="sql-conceito-explicacao">
      A tabela <b>notas</b> usa uma chave estrangeira composta que faz referência 
      à chave composta da tabela <b>matriculas</b>.  
      Assim, garante-se que as notas só existam para matrículas válidas.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Exemplo 3 — Consulta com Chave Composta</div>
    <div class="sql-conceito-exemplo">
      SELECT n.id_aluno, n.id_disciplina, n.nota<br>
      FROM notas n<br>
      JOIN matriculas m<br>
      &nbsp;&nbsp;ON n.id_aluno = m.id_aluno AND n.id_disciplina = m.id_disciplina;<br>
    </div>
    <div class="sql-conceito-explicacao">
      Nesta consulta, as colunas <b>id_aluno</b> e <b>id_disciplina</b> 
      são usadas juntas para unir as tabelas corretamente, 
      pois formam a chave composta.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Dica</div>
    <div class="sql-conceito-explicacao">
      ✅ Use chaves compostas quando duas ou mais colunas juntas representam um registro único.<br>
      ⚙️ Se for possível usar um campo único com <b>ID autoincremento</b>, 
      pode simplificar o design e facilitar os relacionamentos.
    </div>
  </div>
</div>











<!-- UNION e UNION ALL -->
<div class="teoria-secao">
  <h3 class="secao-titulo">🔀 UNION e UNION ALL</h3>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">O que são?</div>
    <div class="sql-conceito-explicacao">
      Os comandos <b>UNION</b> e <b>UNION ALL</b> são usados para <b>combinar resultados de duas ou mais consultas SELECT</b>.  
      As consultas devem ter o <b>mesmo número de colunas</b> e tipos de dados compatíveis.
    </div>
    <div class="sql-conceito-explicacao">
      São muito úteis quando queremos unir informações que vêm de tabelas diferentes, mas com estrutura parecida.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">UNION</div>
    <div class="sql-conceito-explicacao">
      O comando <b>UNION</b> combina os resultados de duas consultas e <b>remove registros duplicados</b>.
    </div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">
      SELECT nome, email FROM clientes_novos<br>
      UNION<br>
      SELECT nome, email FROM clientes_antigos;
    </div>
    <div class="sql-conceito-explicacao">
      ✅ Retorna todos os nomes e e-mails de clientes novos e antigos,  
      mas se algum cliente aparecer nas duas tabelas, será mostrado apenas uma vez.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">UNION ALL</div>
    <div class="sql-conceito-explicacao">
      O comando <b>UNION ALL</b> também combina resultados de várias consultas,  
      mas <b>mantém os registros duplicados</b>.
    </div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">
      SELECT nome, email FROM clientes_novos<br>
      UNION ALL<br>
      SELECT nome, email FROM clientes_antigos;
    </div>
    <div class="sql-conceito-explicacao">
      ✅ Retorna todos os registros das duas tabelas, incluindo repetições.  
      ⚙️ É mais rápido que o <b>UNION</b> porque não precisa eliminar duplicatas.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Comparação entre UNION e UNION ALL</div>
    <div class="sql-conceito-exemplo">
      <table border="1" style="border-collapse: collapse; width: 100%; text-align: left;">
        <tr>
          <th style="padding: 5px;">Característica</th>
          <th style="padding: 5px;">UNION</th>
          <th style="padding: 5px;">UNION ALL</th>
        </tr>
        <tr>
          <td style="padding: 5px;">Remove duplicados</td>
          <td style="padding: 5px;">✅ Sim</td>
          <td style="padding: 5px;">❌ Não</td>
        </tr>
        <tr>
          <td style="padding: 5px;">Performance</td>
          <td style="padding: 5px;">Mais lenta (faz verificação)</td>
          <td style="padding: 5px;">Mais rápida</td>
        </tr>
        <tr>
          <td style="padding: 5px;">Quando usar</td>
          <td style="padding: 5px;">Quando não quer resultados repetidos</td>
          <td style="padding: 5px;">Quando quer ver todos os registros, mesmo duplicados</td>
        </tr>
      </table>
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Dica</div>
    <div class="sql-conceito-explicacao">
      ✅ Certifique-se de que ambas as consultas tenham o mesmo número de colunas e tipos compatíveis.<br>
      ⚠️ Para diferenciar a origem dos dados, você pode adicionar uma coluna extra com um rótulo, por exemplo:<br><br>
      <code>
      SELECT nome, 'Novo' AS origem FROM clientes_novos<br>
      UNION ALL<br>
      SELECT nome, 'Antigo' AS origem FROM clientes_antigos;
      </code>
    </div>
  </div>
</div>









<!-- Conceitos Avançados -->
<div class="teoria-secao">
  <h3 class="secao-titulo">🧩 Diferença entre DISTINCT e UNION</h3>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">DISTINCT</div>
    <div class="sql-conceito-explicacao">
      O comando <b>DISTINCT</b> é usado dentro de uma única consulta para <b>eliminar registros duplicados</b> no resultado.  
      Ele atua apenas sobre as linhas retornadas por um <b>SELECT</b>.
    </div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">
      SELECT DISTINCT nome<br>
      FROM funcionarios;
    </div>
    <div class="sql-conceito-explicacao">
      🔹 Remove nomes repetidos dentro da mesma tabela <b>funcionarios</b>.
    </div>

    <div class="sql-conceito-explicacao">
      <b>📋 Tabela funcionarios:</b><br>
      Ana, Bruno, Ana, Carlos<br><br>
      <b>📊 Resultado:</b><br>
      Ana, Bruno, Carlos
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">UNION</div>
    <div class="sql-conceito-explicacao">
      O comando <b>UNION</b> combina os resultados de <b>duas ou mais consultas</b> e <b>remove automaticamente os duplicados</b> entre elas.  
      É como aplicar um <b>DISTINCT</b> global ao conjunto combinado.
    </div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">
      SELECT nome FROM funcionarios_ativos<br>
      UNION<br>
      SELECT nome FROM funcionarios_inativos;
    </div>
    <div class="sql-conceito-explicacao">
      🔹 Junta os nomes de ambas as tabelas e mantém apenas <b>valores únicos</b>.
    </div>

    <div class="sql-conceito-explicacao">
      <b>📋 Tabela funcionarios_ativos:</b> Ana, Bruno, Carlos<br>
      <b>📋 Tabela funcionarios_inativos:</b> Bruno, Daniela<br><br>
      <b>📊 Resultado:</b><br>
      Ana, Bruno, Carlos, Daniela
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">🔎 Diferença prática</div>
    <div class="sql-conceito-explicacao">
      ✅ <b>DISTINCT</b> → Remove duplicados <b>dentro de uma tabela</b>.<br>
      ✅ <b>UNION</b> → Remove duplicados <b>entre várias consultas</b>.<br><br>

      💡 <b>Resumo visual:</b><br>
      <table border="1" style="border-collapse: collapse; width: 100%; text-align: center;">
        <tr style="background-color: #f3f3f3;">
          <th>Comando</th>
          <th>Origem dos dados</th>
          <th>Remove duplicados</th>
          <th>Combina consultas</th>
        </tr>
        <tr>
          <td><b>DISTINCT</b></td>
          <td>Uma única tabela</td>
          <td>✅ Sim</td>
          <td>❌ Não</td>
        </tr>
        <tr>
          <td><b>UNION</b></td>
          <td>Duas ou mais consultas</td>
          <td>✅ Sim</td>
          <td>✅ Sim</td>
        </tr>
      </table>
      <br>
      🚀 <b>DICA:</b> Se quiser juntar consultas e <b>manter duplicados</b>, use <b>UNION ALL</b>.
    </div>
  </div>
</div>













<!-- WITH / CTE -->
<div class="teoria-secao">
  <h3 class="secao-titulo">🧠 WITH (CTE - Common Table Expression)</h3>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">O que é o WITH?</div>
    <div class="sql-conceito-explicacao">
      O comando <b>WITH</b> é usado para criar uma subconsulta nomeada (também chamada de <b>CTE</b> – Common Table Expression).<br>
      Ele torna o código mais limpo e fácil de entender, especialmente quando há várias subqueries complexas.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Sintaxe Básica</div>
    <div class="sql-conceito-exemplo">
      WITH nome_da_cte AS (<br>
      &nbsp;&nbsp;-- Subquery aqui<br>
      &nbsp;&nbsp;SELECT ...<br>
      )<br>
      SELECT * FROM nome_da_cte;
    </div>
    <div class="sql-conceito-explicacao">
      A subquery é definida dentro do bloco <b>WITH</b> e pode ser usada várias vezes na consulta principal.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Exemplo 1 – CTE Simples</div>
    <div class="sql-conceito-exemplo">
      WITH vendas_2024 AS (<br>
      &nbsp;&nbsp;SELECT cliente_id, SUM(valor_total) AS total_vendas<br>
      &nbsp;&nbsp;FROM pedidos<br>
      &nbsp;&nbsp;WHERE EXTRACT(YEAR FROM data_pedido) = 2024<br>
      &nbsp;&nbsp;GROUP BY cliente_id<br>
      )<br>
      SELECT c.nome, v.total_vendas<br>
      FROM clientes c<br>
      JOIN vendas_2024 v ON v.cliente_id = c.id<br>
      ORDER BY v.total_vendas DESC;
    </div>
    <div class="sql-conceito-explicacao">
      A CTE <b>vendas_2024</b> calcula o total de vendas por cliente em 2024, e a consulta principal usa esse resultado para mostrar o nome do cliente e o total.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Exemplo 2 – Usando múltiplas CTEs</div>
    <div class="sql-conceito-exemplo">
      WITH funcionarios_por_departamento AS (<br>
      &nbsp;&nbsp;SELECT departamento_id, COUNT(*) AS qtd_func<br>
      &nbsp;&nbsp;FROM funcionarios<br>
      &nbsp;&nbsp;GROUP BY departamento_id<br>
      ),<br>
      salarios_por_departamento AS (<br>
      &nbsp;&nbsp;SELECT departamento_id, AVG(salario) AS media_salarial<br>
      &nbsp;&nbsp;FROM funcionarios<br>
      &nbsp;&nbsp;GROUP BY departamento_id<br>
      )<br>
      SELECT d.nome AS departamento,<br>
      &nbsp;&nbsp;f.qtd_func,<br>
      &nbsp;&nbsp;s.media_salarial<br>
      FROM departamentos d<br>
      JOIN funcionarios_por_departamento f ON f.departamento_id = d.id<br>
      JOIN salarios_por_departamento s ON s.departamento_id = d.id;
    </div>
    <div class="sql-conceito-explicacao">
      Aqui temos duas CTEs: uma conta os funcionários por departamento, e outra calcula a média salarial.  
      A consulta principal une ambas de forma limpa e organizada.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Vantagens do WITH</div>
    <div class="sql-conceito-explicacao">
      ✅ Torna o código mais legível e fácil de manter.<br>
      ✅ Evita repetição de subqueries.<br>
      ✅ Permite criar consultas complexas em partes menores e mais compreensíveis.<br>
      ⚙️ Algumas bases (como Oracle, PostgreSQL, SQL Server) permitem o uso de <b>WITH RECURSIVE</b> para consultas hierárquicas.
    </div>
  </div>
</div>



















<!-- Subquery -->
<div class="teoria-secao">
  <h3 class="secao-titulo">🧩 Subquery (Subconsulta)</h3>
  
  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">O que é uma Subquery?</div>
    <div class="sql-conceito-explicacao">
      Uma <b>subquery</b> (ou subconsulta) é uma consulta SQL dentro de outra consulta. 
      Ela é usada para retornar um valor ou conjunto de valores que serão usados 
      na consulta principal.
    </div>
    <div class="sql-conceito-explicacao">
      Pode aparecer em cláusulas como <b>WHERE</b>, <b>FROM</b>, <b>SELECT</b> ou até em comandos como <b>INSERT</b> e <b>UPDATE</b>.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Subquery no WHERE</div>
    <div class="sql-conceito-explicacao">
      Muito usada para filtrar resultados com base em dados de outra tabela.
    </div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">
      SELECT nome<br>
      FROM funcionarios<br>
      WHERE departamento_id = (<br>
      &nbsp;&nbsp;SELECT id<br>
      &nbsp;&nbsp;FROM departamentos<br>
      &nbsp;&nbsp;WHERE nome = 'Vendas'<br>
      );
    </div>
    <div class="sql-conceito-explicacao">
      A subquery retorna o <b>id</b> do departamento "Vendas", e a consulta principal 
      traz o nome dos funcionários que trabalham nesse departamento.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Subquery no SELECT</div>
    <div class="sql-conceito-explicacao">
      Pode ser usada para calcular ou trazer valores relacionados a cada linha da consulta principal.
    </div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">
      SELECT nome,<br>
      &nbsp;&nbsp;(SELECT COUNT(*) FROM pedidos p WHERE p.cliente_id = c.id) AS total_pedidos<br>
      FROM clientes c;
    </div>
    <div class="sql-conceito-explicacao">
      Para cada cliente, a subquery conta quantos pedidos ele fez.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Subquery no FROM</div>
    <div class="sql-conceito-explicacao">
      Aqui a subquery é tratada como uma tabela temporária.
    </div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">
      SELECT departamento, AVG(salario) AS media_salarial<br>
      FROM (<br>
      &nbsp;&nbsp;SELECT d.nome AS departamento, f.salario<br>
      &nbsp;&nbsp;FROM funcionarios f<br>
      &nbsp;&nbsp;JOIN departamentos d ON d.id = f.departamento_id<br>
      ) temp<br>
      GROUP BY departamento;
    </div>
    <div class="sql-conceito-explicacao">
      A subquery cria uma tabela temporária chamada <b>temp</b>, e a consulta principal calcula a média salarial por departamento.
    </div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">Dica</div>
    <div class="sql-conceito-explicacao">
      ✅ Sempre que uma subquery retornar mais de um valor, use operadores como 
      <b>IN</b>, <b>ANY</b> ou <b>EXISTS</b>.<br><br>
      ❌ Use “=” apenas quando a subquery retornar um único valor.
    </div>
  </div>
</div>

















<!-- Conceitos Básicos -->
<div class="teoria-secao">
  <h3 class="secao-titulo">🔍 Comandos Básicos</h3>
  
  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">SELECT</div>
    <div class="sql-conceito-explicacao">Usado para buscar dados de uma tabela. É o comando mais fundamental do SQL.</div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">SELECT * FROM usuarios;</div>
    <div class="sql-conceito-explicacao">Seleciona todos os campos e registros da tabela <b>usuarios</b>.</div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">WHERE</div>
    <div class="sql-conceito-explicacao">Filtra registros de acordo com uma condição específica.</div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">SELECT nome FROM usuarios WHERE usuario_id = 1;</div>
    <div class="sql-conceito-explicacao">Seleciona o nome do usuário cujo usuario_id é 1.</div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">ORDER BY</div>
    <div class="sql-conceito-explicacao">Ordena os resultados por uma ou mais colunas (ASC = crescente, DESC = decrescente).</div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">SELECT * FROM produtos ORDER BY preco DESC;</div>
    <div class="sql-conceito-explicacao">Mostra todos os produtos, do mais caro para o mais barato.</div>
  </div>
</div>






<!-- Funções de Agregação -->
<div class="teoria-secao">
  <h3 class="secao-titulo">📊 Funções de Agregação</h3>

  <!-- Tabela usada nos exemplos -->
  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">🧩 Tabela Exemplo: usuarios</div>
    <div class="sql-conceito-explicacao">
      Vamos supor a tabela <b>usuarios</b>:
    </div>
    <pre>
+----+-----------+--------+
| id | nome      | idade  |
+----+-----------+--------+
|  1 | Ana       | 25     |
|  2 | João      | 30     |
|  3 | Maria     | 22     |
|  4 | Pedro     | 30     |
|  5 | Luana     | 28     |
+----+-----------+--------+
    </pre>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">COUNT()</div>
    <div class="sql-conceito-explicacao">
      Conta o número de registros em uma tabela ou grupo.
    </div>
    <div class="sql-conceito-label">Exemplo:</div>
    <pre>SELECT COUNT(*) AS total_usuarios FROM usuarios;</pre>
    <div class="sql-conceito-explicacao">
      ✅ <b>Resultado:</b>
    </div>
    <pre>
+----------------+
| total_usuarios |
+----------------+
| 5              |
+----------------+
    </pre>
    <div class="sql-conceito-explicacao">
      Conta quantos usuários existem na tabela.
    </div>
  </div>

  <!-- SUM -->
  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">SUM()</div>
    <div class="sql-conceito-explicacao">
      Soma os valores de uma coluna numérica.
    </div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-explicacao">
      Suponha a tabela <b>produtos</b>:
    </div>
    <pre>
+----+--------------+--------+
| id | nome         | preco  |
+----+--------------+--------+
|  1 | Teclado      | 100.00 |
|  2 | Mouse        |  80.00 |
|  3 | Monitor      | 800.00 |
|  4 | Headset      | 150.00 |
+----+--------------+--------+
    </pre>
    <pre>SELECT SUM(preco) AS total_valor FROM produtos;</pre>
    <div class="sql-conceito-explicacao">
      ✅ <b>Resultado:</b>
    </div>
    <pre>
+-------------+
| total_valor |
+-------------+
| 1130.00     |
+-------------+
    </pre>
    <div class="sql-conceito-explicacao">
      Soma todos os preços dos produtos.
    </div>
  </div>

  <!-- AVG -->
  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">AVG()</div>
    <div class="sql-conceito-explicacao">
      Calcula a média dos valores de uma coluna numérica.
    </div>
    <div class="sql-conceito-label">Exemplo:</div>
    <pre>SELECT AVG(preco) AS media_preco FROM produtos;</pre>
    <div class="sql-conceito-explicacao">
      ✅ <b>Resultado:</b>
    </div>
    <pre>
+-------------+
| media_preco |
+-------------+
| 282.50      |
+-------------+
    </pre>
    <div class="sql-conceito-explicacao">
      A média dos preços é 282,50.
    </div>
  </div>

  <!-- GROUP BY -->
  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">GROUP BY</div>
    <div class="sql-conceito-explicacao">
      Agrupa resultados por uma coluna, geralmente usado com funções de agregação.
    </div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-explicacao">
      Suponha a tabela <b>pedidos</b>:
    </div>
    <pre>
+----+-------------+---------+
| id | usuario_id  | valor   |
+----+-------------+---------+
|  1 | 1           | 100.00  |
|  2 | 1           | 150.00  |
|  3 | 2           | 200.00  |
|  4 | 3           |  80.00  |
|  5 | 3           | 120.00  |
+----+-------------+---------+
    </pre>
    <pre>
SELECT usuario_id, COUNT(*) AS total_pedidos
FROM pedidos
GROUP BY usuario_id;
    </pre>
    <div class="sql-conceito-explicacao">
      ✅ <b>Resultado:</b>
    </div>
    <pre>
+-------------+---------------+
| usuario_id  | total_pedidos |
+-------------+---------------+
| 1           | 2             |
| 2           | 1             |
| 3           | 2             |
+-------------+---------------+
    </pre>
    <div class="sql-conceito-explicacao">
      Mostra quantos pedidos cada usuário fez.
    </div>
  </div>

  <!-- HAVING -->
  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">HAVING</div>
    <div class="sql-conceito-explicacao">
      Filtra resultados após o agrupamento feito pelo <b>GROUP BY</b>.  
      Use HAVING quando quiser filtrar <b>grupos</b>, não linhas individuais.
    </div>
    <div class="sql-conceito-label">Exemplo:</div>
    <pre>
SELECT usuario_id, COUNT(*) AS total_pedidos
FROM pedidos
GROUP BY usuario_id
HAVING COUNT(*) > 1;
    </pre>
    <div class="sql-conceito-explicacao">
      ✅ <b>Resultado:</b>
    </div>
    <pre>
+-------------+---------------+
| usuario_id  | total_pedidos |
+-------------+---------------+
| 1           | 2             |
| 3           | 2             |
+-------------+---------------+
    </pre>
    <div class="sql-conceito-explicacao">
      Mostra apenas os usuários que fizeram mais de 1 pedido.
    </div>
  </div>
</div>

<!-- GROUP BY vs ORDER BY -->
<div class="sql-conceito-card">
  <div class="sql-conceito-titulo">GROUP BY vs ORDER BY</div>
  
  <div class="sql-conceito-explicacao">
    Embora os dois comandos possam aparecer juntos, eles têm <b>finalidades bem diferentes</b>:
    <ul>
      <li><b>GROUP BY</b> agrupa registros para aplicar funções de agregação (como <code>SUM()</code>, <code>COUNT()</code>, etc.).</li>
      <li><b>ORDER BY</b> apenas <b>ordena</b> os resultados — não agrupa nem reduz linhas.</li>
    </ul>
  </div>

  <div class="sql-conceito-label">🧩 Tabela Exemplo:</div>
  <pre>
+----+-----------+--------+
| id | vendedor  | valor  |
+----+-----------+--------+
| 1  | Ana       | 500    |
| 2  | João      | 300    |
| 3  | Ana       | 200    |
| 4  | Pedro     | 400    |
| 5  | João      | 700    |
+----+-----------+--------+
  </pre>

  <div class="sql-conceito-label">🔹 Exemplo com GROUP BY:</div>
  <pre>
SELECT vendedor, SUM(valor) AS total_vendas
FROM vendas
GROUP BY vendedor;
  </pre>

  <div class="sql-conceito-explicacao">✅ <b>Resultado:</b></div>
  <pre>
+-----------+--------------+
| vendedor  | total_vendas |
+-----------+--------------+
| Ana       | 700          |
| João      | 1000         |
| Pedro     | 400          |
+-----------+--------------+
  </pre>
  <div class="sql-conceito-explicacao">
    O <b>GROUP BY</b> agrupou os registros por vendedor e somou os valores de cada grupo.
  </div>

  <div class="sql-conceito-label">🔹 Exemplo com ORDER BY:</div>
  <pre>
SELECT vendedor, valor
FROM vendas
ORDER BY valor DESC;
  </pre>

  <div class="sql-conceito-explicacao">✅ <b>Resultado:</b></div>
  <pre>
+-----------+--------+
| vendedor  | valor  |
+-----------+--------+
| João      | 700    |
| Ana       | 500    |
| Pedro     | 400    |
| João      | 300    |
| Ana       | 200    |
+-----------+--------+
  </pre>

  <div class="sql-conceito-explicacao">
    O <b>ORDER BY</b> apenas organizou os dados em ordem decrescente pelo valor — não agrupou nada.
  </div>

  <div class="sql-conceito-label">⚖️ Diferença resumida:</div>
  <div class="sql-conceito-explicacao">
    <ul>
      <li><code>GROUP BY</code> → Agrupa registros iguais e calcula valores agregados.</li>
      <li><code>ORDER BY</code> → Apenas ordena os resultados, sem alterar a quantidade de linhas.</li>
    </ul>
  </div>
</div>




















<!-- JOINs Detalhados -->
<div class="teoria-secao">
  <h3 class="secao-titulo">🔗 JOINs - Conectando Tabelas</h3>
  <p class="secao-intro">Os JOINs são fundamentais para combinar dados de múltiplas tabelas. Vamos explorar cada tipo com exemplos visuais:</p>

  <!-- INNER JOIN -->
  <div class="join-card">
    <div class="join-header">
      <h4 class="join-titulo">INNER JOIN</h4>
      <div class="join-descricao">Retorna apenas registros que têm correspondência em ambas as tabelas</div>
    </div>
    
    <div class="join-diagram">
      <div class="diagram-tabela">
        <div class="tabela-titulo">Tabela A</div>
        <div class="tabela-conteudo">
          <div>ID: 1, 2, 3</div>
          <div>Nome: Ana, Bruno, Carla</div>
        </div>
      </div>
      <div class="diagram-seta">⟷</div>
      <div class="diagram-tabela">
        <div class="tabela-titulo">Tabela B</div>
        <div class="tabela-conteudo">
          <div>ID: 1, 2, 4</div>
          <div>Pedido: P1, P2, P3</div>
        </div>
      </div>
    </div>
    
    <div class="join-exemplo">
      <div class="exemplo-sql">
        <strong>SQL:</strong><br>
        <code>SELECT A.nome, B.pedido<br>
        FROM tabelaA A<br>
        INNER JOIN tabelaB B ON A.id = B.id;</code>
      </div>
      <div class="exemplo-resultado">
        <strong>Resultado:</strong><br>
        Ana - P1<br>
        Bruno - P2<br>
        <em>(Carla e ID 4 não aparecem)</em>
      </div>
    </div>
  </div>

  <!-- LEFT JOIN -->
  <div class="join-card">
    <div class="join-header">
      <h4 class="join-titulo">LEFT JOIN (LEFT OUTER JOIN)</h4>
      <div class="join-descricao">Retorna todos os registros da tabela à esquerda e correspondências da direita</div>
    </div>
    
    <div class="join-diagram">
      <div class="diagram-tabela left-join">
        <div class="tabela-titulo">Tabela A (TODA)</div>
        <div class="tabela-conteudo">
          <div>ID: 1, 2, 3</div>
          <div>Nome: Ana, Bruno, Carla</div>
        </div>
      </div>
      <div class="diagram-seta">⟷</div>
      <div class="diagram-tabela">
        <div class="tabela-titulo">Tabela B</div>
        <div class="tabela-conteudo">
          <div>ID: 1, 2, 4</div>
          <div>Pedido: P1, P2, P3</div>
        </div>
      </div>
    </div>
    
    <div class="join-exemplo">
      <div class="exemplo-sql">
        <strong>SQL:</strong><br>
        <code>SELECT A.nome, B.pedido<br>
        FROM tabelaA A<br>
        LEFT JOIN tabelaB B ON A.id = B.id;</code>
      </div>
      <div class="exemplo-resultado">
        <strong>Resultado:</strong><br>
        Ana - P1<br>
        Bruno - P2<br>
        Carla - NULL
      </div>
    </div>
  </div>

  <!-- RIGHT JOIN -->
  <div class="join-card">
    <div class="join-header">
      <h4 class="join-titulo">RIGHT JOIN (RIGHT OUTER JOIN)</h4>
      <div class="join-descricao">Retorna todos os registros da tabela à direita e correspondências da esquerda</div>
    </div>
    
    <div class="join-diagram">
      <div class="diagram-tabela">
        <div class="tabela-titulo">Tabela A</div>
        <div class="tabela-conteudo">
          <div>ID: 1, 2, 3</div>
          <div>Nome: Ana, Bruno, Carla</div>
        </div>
      </div>
      <div class="diagram-seta">⟷</div>
      <div class="diagram-tabela right-join">
        <div class="tabela-titulo">Tabela B (TODA)</div>
        <div class="tabela-conteudo">
          <div>ID: 1, 2, 4</div>
          <div>Pedido: P1, P2, P3</div>
        </div>
      </div>
    </div>
    
    <div class="join-exemplo">
      <div class="exemplo-sql">
        <strong>SQL:</strong><br>
        <code>SELECT A.nome, B.pedido<br>
        FROM tabelaA A<br>
        RIGHT JOIN tabelaB B ON A.id = B.id;</code>
      </div>
      <div class="exemplo-resultado">
        <strong>Resultado:</strong><br>
        Ana - P1<br>
        Bruno - P2<br>
        NULL - P3
      </div>
    </div>
  </div>

  <!-- FULL JOIN -->
  <div class="join-card">
    <div class="join-header">
      <h4 class="join-titulo">FULL JOIN (FULL OUTER JOIN)</h4>
      <div class="join-descricao">Retorna todos os registros de ambas as tabelas, com NULL onde não há correspondência</div>
    </div>
    
    <div class="join-diagram">
      <div class="diagram-tabela full-join">
        <div class="tabela-titulo">Tabela A (TODA)</div>
        <div class="tabela-conteudo">
          <div>ID: 1, 2, 3</div>
          <div>Nome: Ana, Bruno, Carla</div>
        </div>
      </div>
      <div class="diagram-seta">⟷</div>
      <div class="diagram-tabela full-join">
        <div class="tabela-titulo">Tabela B (TODA)</div>
        <div class="tabela-conteudo">
          <div>ID: 1, 2, 4</div>
          <div>Pedido: P1, P2, P3</div>
        </div>
      </div>
    </div>
    
    <div class="join-exemplo">
      <div class="exemplo-sql">
        <strong>SQL:</strong><br>
        <code>SELECT A.nome, B.pedido<br>
        FROM tabelaA A<br>
        FULL JOIN tabelaB B ON A.id = B.id;</code>
      </div>
      <div class="exemplo-resultado">
        <strong>Resultado:</strong><br>
        Ana - P1<br>
        Bruno - P2<br>
        Carla - NULL<br>
        NULL - P3
      </div>
    </div>
  </div>

  <!-- CROSS JOIN -->
  <div class="join-card">
    <div class="join-header">
      <h4 class="join-titulo">CROSS JOIN</h4>
      <div class="join-descricao">Retorna o produto cartesiano - cada registro de uma tabela é combinado com todos os registros da outra</div>
    </div>
    
    <div class="join-diagram">
      <div class="diagram-tabela">
        <div class="tabela-titulo">Tabela A</div>
        <div class="tabela-conteudo">
          <div>ID: 1, 2</div>
          <div>Nome: Ana, Bruno</div>
        </div>
      </div>
      <div class="diagram-seta">×</div>
      <div class="diagram-tabela">
        <div class="tabela-titulo">Tabela B</div>
        <div class="tabela-conteudo">
          <div>ID: 1, 2</div>
          <div>Produto: P1, P2</div>
        </div>
      </div>
    </div>
    
    <div class="join-exemplo">
      <div class="exemplo-sql">
        <strong>SQL:</strong><br>
        <code>SELECT A.nome, B.produto<br>
        FROM tabelaA A<br>
        CROSS JOIN tabelaB B;</code>
      </div>
      <div class="exemplo-resultado">
        <strong>Resultado:</strong><br>
        Ana - P1<br>
        Ana - P2<br>
        Bruno - P1<br>
        Bruno - P2
      </div>
    </div>
  </div>
</div>

<!-- Relacionamentos -->
<div class="teoria-secao">
  <h3 class="secao-titulo">🔑 Relacionamentos entre Tabelas</h3>
  
  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">PRIMARY KEY</div>
    <div class="sql-conceito-explicacao">Chave primária - identifica unicamente cada registro em uma tabela.</div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">CREATE TABLE usuarios (\n  usuario_id INTEGER PRIMARY KEY,\n  nome TEXT\n);</div>
    <div class="sql-conceito-explicacao">O <b>usuario_id</b> é único para cada usuário.</div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">FOREIGN KEY</div>
    <div class="sql-conceito-explicacao">Chave estrangeira - cria relacionamento entre tabelas, referenciando uma PRIMARY KEY de outra tabela.</div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">CREATE TABLE pedidos (\n  pedido_id INTEGER PRIMARY KEY,\n  usuario_id INTEGER,\n  produto_id INTEGER,\n  quantidade INTEGER,\n  FOREIGN KEY(usuario_id) REFERENCES usuarios(usuario_id),\n  FOREIGN KEY(produto_id) REFERENCES produtos(produto_id)\n);</div>
    <div class="sql-conceito-explicacao">Aqui, <b>usuario_id</b> na tabela <b>pedidos</b> aponta para <b>usuario_id</b> na tabela <b>usuarios</b>.</div>
  </div>
</div>

<!-- Comandos DML -->
<div class="teoria-secao">
  <h3 class="secao-titulo">✏️ Manipulação de Dados (DML)</h3>
  
  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">INSERT</div>
    <div class="sql-conceito-explicacao">Insere novos registros em uma tabela.</div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">INSERT INTO usuarios (nome, email) VALUES ('João', 'joao@email.com');</div>
    <div class="sql-conceito-explicacao">Adiciona um novo usuário com nome e email.</div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">UPDATE</div>
    <div class="sql-conceito-explicacao">Modifica dados existentes em uma tabela.</div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">UPDATE usuarios SET email = 'novo@email.com' WHERE usuario_id = 1;</div>
    <div class="sql-conceito-explicacao">Atualiza o email do usuário com ID 1.</div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">DELETE</div>
    <div class="sql-conceito-explicacao">Remove registros de uma tabela.</div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">DELETE FROM usuarios WHERE usuario_id = 1;</div>
    <div class="sql-conceito-explicacao">Remove o usuário com ID 1 da tabela.</div>
  </div>
</div>

<!-- Comandos DDL -->
<div class="teoria-secao">
  <h3 class="secao-titulo">🏗️ Definição de Dados (DDL)</h3>
  
  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">CREATE TABLE</div>
    <div class="sql-conceito-explicacao">Cria uma nova tabela no banco de dados.</div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">CREATE TABLE produtos (\n  produto_id INTEGER PRIMARY KEY,\n  nome TEXT NOT NULL,\n  preco REAL\n);</div>
    <div class="sql-conceito-explicacao">Cria uma tabela de produtos com ID, nome obrigatório e preço.</div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">ALTER TABLE</div>
    <div class="sql-conceito-explicacao">Modifica a estrutura de uma tabela existente.</div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">ALTER TABLE produtos ADD COLUMN descricao TEXT;</div>
    <div class="sql-conceito-explicacao">Adiciona uma coluna de descrição na tabela produtos.</div>
  </div>

  <div class="sql-conceito-card">
    <div class="sql-conceito-titulo">DROP TABLE</div>
    <div class="sql-conceito-explicacao">Remove uma tabela completamente do banco de dados.</div>
    <div class="sql-conceito-label">Exemplo:</div>
    <div class="sql-conceito-exemplo">DROP TABLE produtos;</div>
    <div class="sql-conceito-explicacao">Remove a tabela produtos e todos os seus dados.</div>
  </div>
</div>








</div>
`;

// --- Mover mostrarSecao para fora do DOMContentLoaded ---
function mostrarSecao(sec) {
    ['teoria','modelo','tabelas','exercicios','lista-exercicios','simulado'].forEach(id => {
        document.getElementById(id).classList.remove('ativo');
        const btn = document.getElementById('btn-' + id);
        if (btn) btn.classList.remove('active');
    });
    document.getElementById(sec).classList.add('ativo');
    const btn = document.getElementById('btn-' + sec);
    if (btn) btn.classList.add('active');
    if(sec === 'tabelas') {
        document.getElementById('tabelas').innerHTML = gerarTabelasHTML();
    }
    if(sec === 'lista-exercicios') {
        document.getElementById('lista-exercicios').innerHTML = gerarListaExerciciosHTML();
    }
    if(sec === 'simulado') {
        mostrarTelaInicioSimulado();
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    // Alternar entre seções
    document.getElementById('btn-teoria').onclick = () => mostrarSecao('teoria');
    document.getElementById('btn-modelo').onclick = () => mostrarSecao('modelo');
    document.getElementById('btn-tabelas').onclick = () => mostrarSecao('tabelas');
    document.getElementById('btn-exercicios').onclick = () => {
        mostrarSecao('exercicios');
        // Não limpar o campo ao apenas voltar para a seção de exercícios
        mostrarExercicio(false);
    };
    document.getElementById('btn-lista-exercicios').onclick = () => mostrarSecao('lista-exercicios');
    document.getElementById('btn-simulado').onclick = () => mostrarSecao('simulado');

    document.getElementById('teoria').innerHTML = teoriaConteudo;
    document.getElementById('modelo').innerHTML = gerarModeloRelacional();
    // Remover chamada inicial de gerarListaExerciciosHTML aqui

    // Carregar sql.js
    const SQL = await initSqlJs({ locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}` });
    db = new SQL.Database();
    criarTabelasExemplo();
    definirExercicios();
    definirQuestoesSimulado();
    // Não chamar mostrarExercicio() aqui!
    document.getElementById('lista-exercicios').innerHTML = gerarListaExerciciosHTML();

    document.getElementById('executar-sql').onclick = executarExercicio;
    
    // Event listeners do simulado
    document.getElementById('btn-iniciar-simulado').onclick = iniciarSimulado;
    document.getElementById('btn-proxima-questao').onclick = proximaQuestaoSimulado;
    document.getElementById('btn-novo-simulado').onclick = reiniciarSimulado;
    document.getElementById('btn-voltar-inicio').onclick = () => mostrarSecao('teoria');
    document.getElementById('ver-resposta').onclick = mostrarRespostaCorreta;
    document.getElementById('proximo-exercicio').onclick = function() {
        if (exercicioAtual < exercicios.length - 1) {
            exercicioAtual++;
            // Ao trocar de exercício, limpar o campo e o resultado
            mostrarExercicio(true);
        }
    };
});

function criarTabelasExemplo() {
    db.run(`
        CREATE TABLE usuarios (
            usuario_id INTEGER PRIMARY KEY,
            nome TEXT,
            email TEXT,
            cidade TEXT,
            idade INTEGER,
            data_cadastro DATE
        );
        
        CREATE TABLE categorias (
            categoria_id INTEGER PRIMARY KEY,
            nome TEXT,
            descricao TEXT
        );
        
        CREATE TABLE produtos (
            produto_id INTEGER PRIMARY KEY,
            nome TEXT,
            preco REAL,
            categoria_id INTEGER,
            estoque INTEGER,
            ativo BOOLEAN,
            FOREIGN KEY(categoria_id) REFERENCES categorias(categoria_id)
        );
        
        CREATE TABLE pedidos (
            pedido_id INTEGER PRIMARY KEY,
            usuario_id INTEGER,
            produto_id INTEGER,
            quantidade INTEGER,
            data_pedido DATE,
            valor_total REAL,
            FOREIGN KEY(usuario_id) REFERENCES usuarios(usuario_id),
            FOREIGN KEY(produto_id) REFERENCES produtos(produto_id)
        );
        
        CREATE TABLE vendas (
            venda_id INTEGER PRIMARY KEY,
            produto_id INTEGER,
            quantidade_vendida INTEGER,
            data_venda DATE,
            valor_venda REAL,
            FOREIGN KEY(produto_id) REFERENCES produtos(produto_id)
        );
        
        -- Inserir categorias
        INSERT INTO categorias (nome, descricao) VALUES
            ('Eletrônicos', 'Dispositivos eletrônicos e acessórios'),
            ('Informática', 'Computadores, notebooks e periféricos'),
            ('Casa e Jardim', 'Produtos para casa e jardinagem'),
            ('Livros', 'Livros físicos e digitais'),
            ('Roupas', 'Vestuário e acessórios'),
            ('Esportes', 'Equipamentos e roupas esportivas'),
            ('Beleza', 'Produtos de beleza e higiene'),
            ('Alimentação', 'Alimentos e bebidas');
        
        -- Inserir usuários (20 usuários)
        INSERT INTO usuarios (nome, email, cidade, idade, data_cadastro) VALUES
            ('Ana Silva', 'ana@email.com', 'São Paulo', 28, '2023-01-15'),
            ('Bruno Santos', 'bruno@email.com', 'Rio de Janeiro', 32, '2023-02-20'),
            ('Carla Oliveira', 'carla@email.com', 'Belo Horizonte', 25, '2023-03-10'),
            ('Diego Costa', 'diego@email.com', 'São Paulo', 30, '2023-01-25'),
            ('Elena Ferreira', 'elena@email.com', 'Porto Alegre', 27, '2023-04-05'),
            ('Felipe Lima', 'felipe@email.com', 'Salvador', 35, '2023-02-14'),
            ('Gabriela Rocha', 'gabriela@email.com', 'Brasília', 29, '2023-03-22'),
            ('Henrique Alves', 'henrique@email.com', 'Fortaleza', 26, '2023-01-30'),
            ('Isabela Martins', 'isabela@email.com', 'São Paulo', 31, '2023-04-12'),
            ('João Pereira', 'joao@email.com', 'Recife', 33, '2023-02-28'),
            ('Karina Souza', 'karina@email.com', 'Manaus', 24, '2023-03-18'),
            ('Lucas Rodrigues', 'lucas@email.com', 'Curitiba', 28, '2023-01-08'),
            ('Marina Dias', 'marina@email.com', 'Goiânia', 30, '2023-04-02'),
            ('Nicolas Barbosa', 'nicolas@email.com', 'Belém', 27, '2023-02-16'),
            ('Olivia Campos', 'olivia@email.com', 'São Paulo', 26, '2023-03-25'),
            ('Pedro Nunes', 'pedro@email.com', 'Campinas', 34, '2023-01-12'),
            ('Quiteria Viana', 'quiteria@email.com', 'São Luís', 29, '2023-04-08'),
            ('Rafael Teixeira', 'rafael@email.com', 'Natal', 32, '2023-02-22'),
            ('Sofia Mendes', 'sofia@email.com', 'Vitória', 25, '2023-03-14'),
            ('Thiago Castro', 'thiago@email.com', 'João Pessoa', 31, '2023-01-20');
        
        -- Inserir produtos (30 produtos)
        INSERT INTO produtos (nome, preco, categoria_id, estoque, ativo) VALUES
            -- Eletrônicos
            ('Smartphone Samsung', 1200.00, 1, 50, 1),
            ('iPhone 14', 4500.00, 1, 25, 1),
            ('Tablet iPad', 2800.00, 1, 30, 1),
            ('Smartwatch', 800.00, 1, 40, 1),
            ('Fones Bluetooth', 200.00, 1, 100, 1),
            
            -- Informática
            ('Notebook Dell', 3500.00, 2, 20, 1),
            ('Desktop HP', 2200.00, 2, 15, 1),
            ('Mouse Logitech', 80.00, 2, 200, 1),
            ('Teclado Mecânico', 300.00, 2, 150, 1),
            ('Monitor 24"', 800.00, 2, 80, 1),
            ('Webcam HD', 150.00, 2, 120, 1),
            ('Impressora Laser', 600.00, 2, 30, 1),
            
            -- Casa e Jardim
            ('Aspirador de Pó', 400.00, 3, 60, 1),
            ('Cafeteira Elétrica', 250.00, 3, 90, 1),
            ('Ventilador', 120.00, 3, 150, 1),
            ('Luminária LED', 80.00, 3, 200, 1),
            ('Vaso Decorativo', 45.00, 3, 180, 1),
            
            -- Livros
            ('Livro: Python para Iniciantes', 89.90, 4, 100, 1),
            ('Livro: SQL Completo', 120.00, 4, 80, 1),
            ('Livro: JavaScript Moderno', 95.50, 4, 90, 1),
            ('E-book: Machine Learning', 45.00, 4, 500, 1),
            
            -- Roupas
            ('Camiseta Básica', 35.00, 5, 300, 1),
            ('Calça Jeans', 120.00, 5, 150, 1),
            ('Tênis Esportivo', 250.00, 5, 80, 1),
            ('Jaqueta', 180.00, 5, 60, 1),
            
            -- Esportes
            ('Bola de Futebol', 60.00, 6, 200, 1),
            ('Raquete de Tênis', 180.00, 6, 50, 1),
            ('Esteira Elétrica', 1200.00, 6, 15, 1),
            
            -- Beleza
            ('Shampoo', 25.00, 7, 400, 1),
            ('Perfume', 150.00, 7, 100, 1);
        
        -- Inserir pedidos (50 pedidos)
        INSERT INTO pedidos (usuario_id, produto_id, quantidade, data_pedido, valor_total) VALUES
            (1, 6, 1, '2023-05-15', 3500.00),
            (2, 1, 2, '2023-05-16', 2400.00),
            (3, 9, 1, '2023-05-17', 300.00),
            (1, 8, 1, '2023-05-18', 80.00),
            (4, 2, 1, '2023-05-19', 4500.00),
            (5, 18, 3, '2023-05-20', 269.70),
            (6, 22, 2, '2023-05-21', 240.00),
            (7, 3, 1, '2023-05-22', 2800.00),
            (8, 14, 1, '2023-05-23', 250.00),
            (9, 11, 2, '2023-05-24', 300.00),
            (10, 25, 1, '2023-05-25', 60.00),
            (11, 29, 2, '2023-05-26', 50.00),
            (12, 7, 1, '2023-05-27', 2200.00),
            (13, 4, 1, '2023-05-28', 800.00),
            (14, 19, 1, '2023-05-29', 120.00),
            (15, 23, 1, '2023-05-30', 250.00),
            (16, 10, 1, '2023-06-01', 800.00),
            (17, 5, 3, '2023-06-02', 600.00),
            (18, 20, 2, '2023-06-03', 191.00),
            (19, 12, 1, '2023-06-04', 600.00),
            (20, 15, 2, '2023-06-05', 240.00),
            (1, 16, 1, '2023-06-06', 80.00),
            (2, 21, 4, '2023-06-07', 140.00),
            (3, 26, 1, '2023-06-08', 180.00),
            (4, 17, 1, '2023-06-09', 45.00),
            (5, 30, 1, '2023-06-10', 150.00),
            (6, 6, 1, '2023-06-11', 3500.00),
            (7, 1, 1, '2023-06-12', 1200.00),
            (8, 9, 2, '2023-06-13', 600.00),
            (9, 13, 1, '2023-06-14', 400.00),
            (10, 24, 1, '2023-06-15', 180.00),
            (11, 18, 1, '2023-06-16', 89.90),
            (12, 27, 1, '2023-06-17', 1200.00),
            (13, 8, 5, '2023-06-18', 400.00),
            (14, 19, 2, '2023-06-19', 240.00),
            (15, 22, 1, '2023-06-20', 120.00),
            (16, 2, 1, '2023-06-21', 4500.00),
            (17, 28, 3, '2023-06-22', 75.00),
            (18, 10, 1, '2023-06-23', 800.00),
            (19, 21, 2, '2023-06-24', 70.00),
            (20, 3, 1, '2023-06-25', 2800.00),
            (1, 11, 1, '2023-06-26', 150.00),
            (2, 14, 2, '2023-06-27', 500.00),
            (3, 25, 3, '2023-06-28', 180.00),
            (4, 20, 1, '2023-06-29', 95.50),
            (5, 12, 1, '2023-06-30', 600.00),
            (6, 4, 1, '2023-07-01', 800.00),
            (7, 29, 4, '2023-07-02', 100.00),
            (8, 15, 1, '2023-07-03', 120.00),
            (9, 23, 1, '2023-07-04', 250.00);
        
        -- Inserir vendas (30 vendas)
        INSERT INTO vendas (produto_id, quantidade_vendida, data_venda, valor_venda) VALUES
            (1, 15, '2023-05-15', 18000.00),
            (6, 8, '2023-05-16', 28000.00),
            (8, 50, '2023-05-17', 4000.00),
            (2, 5, '2023-05-18', 22500.00),
            (9, 25, '2023-05-19', 7500.00),
            (18, 30, '2023-05-20', 2697.00),
            (22, 40, '2023-05-21', 4800.00),
            (3, 12, '2023-05-22', 33600.00),
            (14, 35, '2023-05-23', 8750.00),
            (11, 20, '2023-05-24', 3000.00),
            (25, 60, '2023-05-25', 3600.00),
            (29, 80, '2023-05-26', 2000.00),
            (7, 6, '2023-05-27', 13200.00),
            (4, 18, '2023-05-28', 14400.00),
            (19, 45, '2023-05-29', 5400.00),
            (23, 25, '2023-05-30', 6250.00),
            (10, 15, '2023-06-01', 12000.00),
            (5, 60, '2023-06-02', 12000.00),
            (20, 25, '2023-06-03', 2387.50),
            (12, 12, '2023-06-04', 7200.00),
            (15, 40, '2023-06-05', 4800.00),
            (16, 50, '2023-06-06', 4000.00),
            (21, 120, '2023-06-07', 4200.00),
            (26, 20, '2023-06-08', 3600.00),
            (17, 80, '2023-06-09', 3600.00),
            (30, 35, '2023-06-10', 5250.00),
            (27, 8, '2023-06-17', 9600.00),
            (28, 100, '2023-06-22', 2500.00),
            (24, 30, '2023-06-24', 5400.00),
            (13, 25, '2023-06-30', 10000.00);
    `);
}

function definirExercicios() {
    exercicios = [
        // ========== CATEGORIA 1: SELECT BÁSICO (10 exercícios) ==========
        {
            categoria: 'SELECT Básico',
            nivel: 'Iniciante',
            enunciado: '🎯 Selecione todos os usuários da tabela.',
            dica: '💡 Dica: use SELECT * FROM para selecionar todas as colunas.',
            resposta: 'SELECT * FROM usuarios;',
            explicacao: '✅ O comando SELECT * FROM usuarios seleciona todas as colunas (*) e todos os registros da tabela usuarios. É o comando mais básico do SQL!',
            conceitos: ['SELECT', 'SELECT *', 'FROM']
        },
        {
            categoria: 'SELECT Básico',
            nivel: 'Iniciante',
            enunciado: '📋 Selecione apenas o nome e email dos usuários.',
            dica: '💡 Dica: liste as colunas específicas após SELECT.',
            resposta: 'SELECT nome, email FROM usuarios;',
            explicacao: '✅ Ao invés de usar *, especificamos exatamente quais colunas queremos: nome e email. Isso é mais eficiente e claro!',
            conceitos: ['SELECT', 'Colunas específicas', 'FROM']
        },
        {
            categoria: 'SELECT Básico',
            nivel: 'Iniciante',
            enunciado: '🛍️ Selecione todos os produtos da tabela.',
            dica: '💡 Dica: use SELECT * FROM produtos.',
            resposta: 'SELECT * FROM produtos;',
            explicacao: '✅ SELECT * FROM produtos mostra todos os produtos com todas as suas informações: nome, preço, categoria, estoque, etc.',
            conceitos: ['SELECT', 'SELECT *', 'FROM']
        },
        {
            categoria: 'SELECT Básico',
            nivel: 'Iniciante',
            enunciado: '📦 Selecione todos os pedidos realizados.',
            dica: '💡 Dica: use SELECT * FROM pedidos.',
            resposta: 'SELECT * FROM pedidos;',
            explicacao: '✅ SELECT * FROM pedidos mostra todos os pedidos com informações como usuário, produto, quantidade, data e valor total.',
            conceitos: ['SELECT', 'SELECT *', 'FROM']
        },
        {
            categoria: 'SELECT Básico',
            nivel: 'Iniciante',
            enunciado: '🏷️ Selecione todas as categorias de produtos.',
            dica: '💡 Dica: use SELECT * FROM categorias.',
            resposta: 'SELECT * FROM categorias;',
            explicacao: '✅ SELECT * FROM categorias mostra todas as categorias disponíveis: Eletrônicos, Informática, Casa e Jardim, etc.',
            conceitos: ['SELECT', 'SELECT *', 'FROM']
        },
        {
            categoria: 'SELECT Básico',
            nivel: 'Iniciante',
            enunciado: '💰 Selecione apenas o nome e preço dos produtos.',
            dica: '💡 Dica: especifique as colunas nome e preco.',
            resposta: 'SELECT nome, preco FROM produtos;',
            explicacao: '✅ SELECT nome, preco FROM produtos mostra apenas o nome e preço de cada produto, omitindo outras informações.',
            conceitos: ['SELECT', 'Colunas específicas', 'FROM']
        },
        {
            categoria: 'SELECT Básico',
            nivel: 'Iniciante',
            enunciado: '👤 Selecione nome, cidade e idade dos usuários.',
            dica: '💡 Dica: liste as colunas nome, cidade, idade.',
            resposta: 'SELECT nome, cidade, idade FROM usuarios;',
            explicacao: '✅ SELECT nome, cidade, idade FROM usuarios mostra informações demográficas dos usuários de forma organizada.',
            conceitos: ['SELECT', 'Colunas específicas', 'FROM']
        },
        {
            categoria: 'SELECT Básico',
            nivel: 'Iniciante',
            enunciado: '📊 Selecione nome da categoria e descrição das categorias.',
            dica: '💡 Dica: especifique as colunas nome e descricao da tabela categorias.',
            resposta: 'SELECT nome, descricao FROM categorias;',
            explicacao: '✅ SELECT nome, descricao FROM categorias mostra o nome e descrição de cada categoria de produto.',
            conceitos: ['SELECT', 'Colunas específicas', 'FROM']
        },
        {
            categoria: 'SELECT Básico',
            nivel: 'Iniciante',
            enunciado: '📈 Selecione todas as vendas realizadas.',
            dica: '💡 Dica: use SELECT * FROM vendas.',
            resposta: 'SELECT * FROM vendas;',
            explicacao: '✅ SELECT * FROM vendas mostra o histórico completo de vendas com produto, quantidade vendida, data e valor.',
            conceitos: ['SELECT', 'SELECT *', 'FROM']
        },
        {
            categoria: 'SELECT Básico',
            nivel: 'Iniciante',
            enunciado: '🎯 Selecione apenas produto_id, quantidade e valor_total dos pedidos.',
            dica: '💡 Dica: especifique as colunas produto_id, quantidade, valor_total.',
            resposta: 'SELECT produto_id, quantidade, valor_total FROM pedidos;',
            explicacao: '✅ SELECT produto_id, quantidade, valor_total FROM pedidos mostra informações essenciais dos pedidos de forma resumida.',
            conceitos: ['SELECT', 'Colunas específicas', 'FROM']
        },
        // ========== CATEGORIA 2: FILTROS WHERE (10 exercícios) ==========
        {
            categoria: 'Filtros WHERE',
            nivel: 'Iniciante',
            enunciado: '🔍 Encontre o usuário com ID igual a 1.',
            dica: '💡 Dica: use WHERE para filtrar registros.',
            resposta: 'SELECT * FROM usuarios WHERE usuario_id = 1;',
            explicacao: '✅ WHERE filtra os registros que atendem à condição. Aqui mostramos apenas o usuário cujo ID é exatamente 1.',
            conceitos: ['WHERE', 'Filtros', 'Condições']
        },
        {
            categoria: 'Filtros WHERE',
            nivel: 'Iniciante',
            enunciado: '💰 Mostre produtos com preço maior que 100 reais.',
            dica: '💡 Dica: use WHERE com operador de comparação >.',
            resposta: 'SELECT * FROM produtos WHERE preco > 100;',
            explicacao: '✅ WHERE preco > 100 filtra apenas produtos com preço superior a 100. Operadores comuns: =, >, <, >=, <=, !=',
            conceitos: ['WHERE', 'Operadores', 'Comparação']
        },
        {
            categoria: 'Filtros WHERE',
            nivel: 'Iniciante',
            enunciado: '👥 Encontre usuários que moram em São Paulo.',
            dica: '💡 Dica: use WHERE cidade = "São Paulo".',
            resposta: "SELECT * FROM usuarios WHERE cidade = 'São Paulo';",
            explicacao: '✅ WHERE cidade = "São Paulo" filtra apenas usuários que moram em São Paulo. Use aspas simples para strings!',
            conceitos: ['WHERE', 'Strings', 'Filtros de texto']
        },
        {
            categoria: 'Filtros WHERE',
            nivel: 'Iniciante',
            enunciado: '🎂 Mostre usuários com idade maior ou igual a 30 anos.',
            dica: '💡 Dica: use WHERE idade >= 30.',
            resposta: 'SELECT * FROM usuarios WHERE idade >= 30;',
            explicacao: '✅ WHERE idade >= 30 mostra usuários com 30 anos ou mais. >= significa "maior ou igual a".',
            conceitos: ['WHERE', 'Operadores', '>=']
        },
        {
            categoria: 'Filtros WHERE',
            nivel: 'Iniciante',
            enunciado: '📦 Mostre pedidos com quantidade igual a 1.',
            dica: '💡 Dica: use WHERE quantidade = 1.',
            resposta: 'SELECT * FROM pedidos WHERE quantidade = 1;',
            explicacao: '✅ WHERE quantidade = 1 filtra apenas pedidos com exatamente 1 item. = compara valores exatos.',
            conceitos: ['WHERE', 'Operadores', 'Comparação exata']
        },
        {
            categoria: 'Filtros WHERE',
            nivel: 'Iniciante',
            enunciado: '🏷️ Encontre produtos da categoria de Informática (ID = 2).',
            dica: '💡 Dica: use WHERE categoria_id = 2.',
            resposta: 'SELECT * FROM produtos WHERE categoria_id = 2;',
            explicacao: '✅ WHERE categoria_id = 2 mostra apenas produtos da categoria Informática. Usamos o ID da categoria para filtrar.',
            conceitos: ['WHERE', 'Chaves estrangeiras', 'Filtros']
        },
        {
            categoria: 'Filtros WHERE',
            nivel: 'Iniciante',
            enunciado: '📅 Mostre pedidos feitos em 2023-06-01.',
            dica: '💡 Dica: use WHERE data_pedido = "2023-06-01".',
            resposta: "SELECT * FROM pedidos WHERE data_pedido = '2023-06-01';",
            explicacao: '✅ WHERE data_pedido = "2023-06-01" filtra pedidos de uma data específica. Datas são strings no formato YYYY-MM-DD.',
            conceitos: ['WHERE', 'Datas', 'Filtros temporais']
        },
        {
            categoria: 'Filtros WHERE',
            nivel: 'Iniciante',
            enunciado: '💰 Encontre produtos com preço entre 50 e 200 reais.',
            dica: '💡 Dica: use WHERE preco >= 50 AND preco <= 200.',
            resposta: 'SELECT * FROM produtos WHERE preco >= 50 AND preco <= 200;',
            explicacao: '✅ WHERE preco >= 50 AND preco <= 200 filtra produtos no intervalo de preços. AND combina condições.',
            conceitos: ['WHERE', 'AND', 'Intervalos']
        },
        {
            categoria: 'Filtros WHERE',
            nivel: 'Iniciante',
            enunciado: '📊 Mostre vendas com valor maior que 5000 reais.',
            dica: '💡 Dica: use WHERE valor_venda > 5000.',
            resposta: 'SELECT * FROM vendas WHERE valor_venda > 5000;',
            explicacao: '✅ WHERE valor_venda > 5000 filtra apenas vendas de alto valor, mostrando transações significativas.',
            conceitos: ['WHERE', 'Operadores', 'Valores monetários']
        },
        {
            categoria: 'Filtros WHERE',
            nivel: 'Iniciante',
            enunciado: '✅ Mostre apenas produtos ativos (ativo = 1).',
            dica: '💡 Dica: use WHERE ativo = 1.',
            resposta: 'SELECT * FROM produtos WHERE ativo = 1;',
            explicacao: '✅ WHERE ativo = 1 mostra apenas produtos ativos no catálogo. 1 = ativo, 0 = inativo (padrão em sistemas).',
            conceitos: ['WHERE', 'Booleanos', 'Estados']
        },
        // ========== CATEGORIA 3: ORDENAÇÃO ORDER BY (10 exercícios) ==========
        {
            categoria: 'Ordenação ORDER BY',
            nivel: 'Iniciante',
            enunciado: '📊 Liste todos os produtos ordenados do mais caro para o mais barato.',
            dica: '💡 Dica: use ORDER BY com DESC para ordem decrescente.',
            resposta: 'SELECT * FROM produtos ORDER BY preco DESC;',
            explicacao: '✅ ORDER BY ordena os resultados. DESC = decrescente (maior para menor), ASC = crescente (menor para maior)',
            conceitos: ['ORDER BY', 'DESC', 'Ordenação']
        },
        {
            categoria: 'Ordenação ORDER BY',
            nivel: 'Iniciante',
            enunciado: '📝 Liste os usuários em ordem alfabética pelo nome.',
            dica: '💡 Dica: use ORDER BY nome ASC para ordem alfabética.',
            resposta: 'SELECT * FROM usuarios ORDER BY nome ASC;',
            explicacao: '✅ ORDER BY nome ASC ordena alfabeticamente (A-Z). ASC é padrão, mas é bom ser explícito!',
            conceitos: ['ORDER BY', 'ASC', 'Ordenação alfabética']
        },
        {
            categoria: 'Ordenação ORDER BY',
            nivel: 'Iniciante',
            enunciado: '🎂 Ordene usuários por idade, do mais novo para o mais velho.',
            dica: '💡 Dica: use ORDER BY idade ASC.',
            resposta: 'SELECT * FROM usuarios ORDER BY idade ASC;',
            explicacao: '✅ ORDER BY idade ASC ordena por idade crescente (menor para maior). Mostra os usuários mais novos primeiro.',
            conceitos: ['ORDER BY', 'ASC', 'Ordenação numérica']
        },
        {
            categoria: 'Ordenação ORDER BY',
            nivel: 'Iniciante',
            enunciado: '📦 Ordene pedidos por data, do mais recente para o mais antigo.',
            dica: '💡 Dica: use ORDER BY data_pedido DESC.',
            resposta: 'SELECT * FROM pedidos ORDER BY data_pedido DESC;',
            explicacao: '✅ ORDER BY data_pedido DESC ordena por data decrescente. Mostra os pedidos mais recentes primeiro.',
            conceitos: ['ORDER BY', 'DESC', 'Ordenação temporal']
        },
        {
            categoria: 'Ordenação ORDER BY',
            nivel: 'Iniciante',
            enunciado: '🏷️ Ordene categorias por nome em ordem alfabética.',
            dica: '💡 Dica: use ORDER BY nome ASC.',
            resposta: 'SELECT * FROM categorias ORDER BY nome ASC;',
            explicacao: '✅ ORDER BY nome ASC ordena as categorias alfabeticamente. Facilita encontrar categorias específicas.',
            conceitos: ['ORDER BY', 'ASC', 'Ordenação alfabética']
        },
        {
            categoria: 'Ordenação ORDER BY',
            nivel: 'Iniciante',
            enunciado: '📈 Ordene vendas por valor, da maior para a menor.',
            dica: '💡 Dica: use ORDER BY valor_venda DESC.',
            resposta: 'SELECT * FROM vendas ORDER BY valor_venda DESC;',
            explicacao: '✅ ORDER BY valor_venda DESC mostra as vendas mais valiosas primeiro. Útil para identificar vendas importantes.',
            conceitos: ['ORDER BY', 'DESC', 'Ordenação monetária']
        },
        {
            categoria: 'Ordenação ORDER BY',
            nivel: 'Iniciante',
            enunciado: '👥 Ordene usuários por cidade e depois por nome.',
            dica: '💡 Dica: use ORDER BY cidade ASC, nome ASC.',
            resposta: 'SELECT * FROM usuarios ORDER BY cidade ASC, nome ASC;',
            explicacao: '✅ ORDER BY cidade ASC, nome ASC ordena primeiro por cidade, depois por nome. Ordenação múltipla!',
            conceitos: ['ORDER BY', 'Ordenação múltipla', 'ASC']
        },
        {
            categoria: 'Ordenação ORDER BY',
            nivel: 'Iniciante',
            enunciado: '🛍️ Ordene produtos por categoria e depois por preço.',
            dica: '💡 Dica: use ORDER BY categoria_id ASC, preco ASC.',
            resposta: 'SELECT * FROM produtos ORDER BY categoria_id ASC, preco ASC;',
            explicacao: '✅ ORDER BY categoria_id ASC, preco ASC agrupa por categoria e ordena por preço dentro de cada categoria.',
            conceitos: ['ORDER BY', 'Ordenação múltipla', 'Agrupamento visual']
        },
        {
            categoria: 'Ordenação ORDER BY',
            nivel: 'Iniciante',
            enunciado: '📊 Ordene pedidos por quantidade (decrescente) e depois por valor_total.',
            dica: '💡 Dica: use ORDER BY quantidade DESC, valor_total ASC.',
            resposta: 'SELECT * FROM pedidos ORDER BY quantidade DESC, valor_total ASC;',
            explicacao: '✅ ORDER BY quantidade DESC, valor_total ASC mostra pedidos com mais itens primeiro, ordenando por valor dentro de cada quantidade.',
            conceitos: ['ORDER BY', 'Ordenação múltipla', 'DESC/ASC']
        },
        {
            categoria: 'Ordenação ORDER BY',
            nivel: 'Iniciante',
            enunciado: '📅 Ordene pedidos por data (mais recente primeiro) e depois por valor_total (maior primeiro).',
            dica: '💡 Dica: use ORDER BY data_pedido DESC, valor_total DESC.',
            resposta: 'SELECT * FROM pedidos ORDER BY data_pedido DESC, valor_total DESC;',
            explicacao: '✅ ORDER BY data_pedido DESC, valor_total DESC mostra pedidos recentes primeiro, com valores maiores em destaque.',
            conceitos: ['ORDER BY', 'Ordenação múltipla', 'DESC']
        },
        // ========== CATEGORIA 4: INNER JOIN (10 exercícios) ==========
        {
            categoria: 'INNER JOIN',
            nivel: 'Intermediário',
            enunciado: '🔗 Para cada pedido, mostre o nome do usuário que fez o pedido.',
            dica: '💡 Dica: use INNER JOIN para conectar tabelas relacionadas.',
            resposta: 'SELECT usuarios.nome FROM pedidos INNER JOIN usuarios ON pedidos.usuario_id = usuarios.usuario_id;',
            explicacao: '✅ INNER JOIN conecta tabelas usando chaves relacionais. Mostra apenas pedidos que têm usuário correspondente.',
            conceitos: ['INNER JOIN', 'Relacionamentos', 'Chaves']
        },
        
        // ========== LEFT JOIN (5 exercícios) ==========
        {
            categoria: 'LEFT JOIN',
            nivel: 'Intermediário',
            enunciado: '👥 Mostre todos os usuários e seus pedidos, mesmo que não tenham feito nenhum pedido.',
            dica: '💡 Dica: Use LEFT JOIN para manter todos os usuários, mesmo sem pedidos.',
            resposta: 'SELECT usuarios.nome, pedidos.pedido_id FROM usuarios LEFT JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id;',
            explicacao: '✅ LEFT JOIN mantém todos os registros da tabela da esquerda (usuarios) mesmo que não tenham correspondência em pedidos.',
            conceitos: ['LEFT JOIN', 'Outer Joins', 'Registros nulos']
        },
        {
            categoria: 'LEFT JOIN',
            nivel: 'Intermediário',
            enunciado: '🏷️ Liste todas as categorias e seus produtos, incluindo categorias sem produtos.',
            dica: '💡 Dica: Use LEFT JOIN para mostrar todas as categorias.',
            resposta: 'SELECT categorias.nome, produtos.nome FROM categorias LEFT JOIN produtos ON categorias.categoria_id = produtos.categoria_id;',
            explicacao: '✅ LEFT JOIN mostra todas as categorias, mesmo que não tenham produtos cadastrados.',
            conceitos: ['LEFT JOIN', 'Outer Joins', 'Análise de catálogo']
        },
        {
            categoria: 'LEFT JOIN',
            nivel: 'Intermediário',
            enunciado: '📊 Mostre todos os produtos e suas vendas, incluindo produtos nunca vendidos.',
            dica: '💡 Dica: Use LEFT JOIN para manter todos os produtos no resultado.',
            resposta: 'SELECT produtos.nome, vendas.quantidade_vendida FROM produtos LEFT JOIN vendas ON produtos.produto_id = vendas.produto_id;',
            explicacao: '✅ LEFT JOIN mantém todos os produtos, ajudando a identificar produtos sem vendas (quantidade_vendida será NULL).',
            conceitos: ['LEFT JOIN', 'Outer Joins', 'Análise de vendas']
        },
        {
            categoria: 'LEFT JOIN',
            nivel: 'Intermediário',
            enunciado: '🛍️ Liste todos os produtos e seus pedidos, mostrando produtos sem pedidos.',
            dica: '💡 Dica: Use LEFT JOIN entre produtos e pedidos.',
            resposta: 'SELECT produtos.nome, pedidos.pedido_id FROM produtos LEFT JOIN pedidos ON produtos.produto_id = pedidos.produto_id;',
            explicacao: '✅ LEFT JOIN mostra todos os produtos, mesmo os que nunca foram pedidos (pedido_id será NULL).',
            conceitos: ['LEFT JOIN', 'Outer Joins', 'Análise de pedidos']
        },
        {
            categoria: 'LEFT JOIN',
            nivel: 'Intermediário',
            enunciado: '📈 Mostre todos os usuários e a quantidade total de seus pedidos.',
            dica: '💡 Dica: Use LEFT JOIN e COUNT com GROUP BY.',
            resposta: 'SELECT usuarios.nome, COUNT(pedidos.pedido_id) as total_pedidos FROM usuarios LEFT JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id GROUP BY usuarios.nome;',
            explicacao: '✅ Combinamos LEFT JOIN com agregação para mostrar todos os usuários e quantos pedidos cada um fez (0 para quem nunca pediu).',
            conceitos: ['LEFT JOIN', 'Agregação', 'GROUP BY']
        },
        
        // ========== RIGHT JOIN (5 exercícios) ==========
        {
            categoria: 'RIGHT JOIN',
            nivel: 'Intermediário',
            enunciado: '📦 Mostre todos os pedidos e os usuários que os fizeram (incluindo pedidos sem usuário).',
            dica: '💡 Dica: Use RIGHT JOIN para manter todos os pedidos no resultado.',
            resposta: 'SELECT pedidos.pedido_id, usuarios.nome FROM usuarios RIGHT JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id;',
            explicacao: '✅ RIGHT JOIN mantém todos os pedidos, mesmo que o usuário não exista mais no sistema.',
            conceitos: ['RIGHT JOIN', 'Outer Joins', 'Integridade referencial']
        },
        {
            categoria: 'RIGHT JOIN',
            nivel: 'Intermediário',
            enunciado: '🏷️ Liste todos os produtos e suas categorias (incluindo produtos sem categoria).',
            dica: '💡 Dica: Use RIGHT JOIN entre categorias e produtos.',
            resposta: 'SELECT produtos.nome, categorias.nome FROM categorias RIGHT JOIN produtos ON categorias.categoria_id = produtos.categoria_id;',
            explicacao: '✅ RIGHT JOIN mantém todos os produtos, mesmo que não tenham categoria associada.',
            conceitos: ['RIGHT JOIN', 'Outer Joins', 'Categorização']
        },
        {
            categoria: 'RIGHT JOIN',
            nivel: 'Intermediário',
            enunciado: '💰 Mostre todas as vendas e os produtos vendidos (incluindo vendas com produto excluído).',
            dica: '💡 Dica: Use RIGHT JOIN entre produtos e vendas.',
            resposta: 'SELECT vendas.venda_id, produtos.nome FROM produtos RIGHT JOIN vendas ON produtos.produto_id = vendas.produto_id;',
            explicacao: '✅ RIGHT JOIN mantém todas as vendas, útil para auditoria mesmo quando produtos foram removidos.',
            conceitos: ['RIGHT JOIN', 'Outer Joins', 'Auditoria']
        },
        {
            categoria: 'RIGHT JOIN',
            nivel: 'Intermediário',
            enunciado: '📊 Liste todas as vendas e as categorias dos produtos vendidos.',
            dica: '💡 Dica: Use RIGHT JOIN duplo com vendas, produtos e categorias.',
            resposta: 'SELECT vendas.venda_id, categorias.nome FROM categorias RIGHT JOIN produtos ON categorias.categoria_id = produtos.categoria_id RIGHT JOIN vendas ON produtos.produto_id = vendas.produto_id;',
            explicacao: '✅ Duplo RIGHT JOIN mantém todas as vendas e mostra a categoria de cada produto vendido.',
            conceitos: ['RIGHT JOIN', 'Join múltiplo', 'Análise de vendas']
        },
        {
            categoria: 'RIGHT JOIN',
            nivel: 'Intermediário',
            enunciado: '🛍️ Mostre todos os pedidos e os produtos pedidos (incluindo pedidos de produtos excluídos).',
            dica: '💡 Dica: Use RIGHT JOIN entre produtos e pedidos.',
            resposta: 'SELECT pedidos.pedido_id, produtos.nome FROM produtos RIGHT JOIN pedidos ON produtos.produto_id = pedidos.produto_id;',
            explicacao: '✅ RIGHT JOIN mantém histórico completo de pedidos, mesmo se produtos foram removidos.',
            conceitos: ['RIGHT JOIN', 'Outer Joins', 'Histórico de pedidos']
        },
        
        // ========== FULL JOIN (5 exercícios) ==========
        {
            categoria: 'FULL JOIN',
            nivel: 'Avançado',
            enunciado: '🤝 Mostre todos os usuários e pedidos, incluindo usuários sem pedidos e pedidos sem usuário.',
            dica: '💡 Dica: Use FULL JOIN para ver todos os dados de ambos os lados.',
            resposta: 'SELECT usuarios.nome, pedidos.pedido_id FROM usuarios FULL JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id;',
            explicacao: '✅ FULL JOIN mostra todos os registros de ambas as tabelas, útil para identificar inconsistências.',
            conceitos: ['FULL JOIN', 'Outer Joins', 'Análise completa']
        },
        {
            categoria: 'FULL JOIN',
            nivel: 'Avançado',
            enunciado: '🏷️ Liste todas as categorias e produtos, mostrando todas as combinações e ausências.',
            dica: '💡 Dica: Use FULL JOIN entre categorias e produtos.',
            resposta: 'SELECT categorias.nome, produtos.nome FROM categorias FULL JOIN produtos ON categorias.categoria_id = produtos.categoria_id;',
            explicacao: '✅ FULL JOIN mostra todas as categorias e produtos, identificando gaps no catálogo.',
            conceitos: ['FULL JOIN', 'Outer Joins', 'Análise de catálogo']
        },
        {
            categoria: 'FULL JOIN',
            nivel: 'Avançado',
            enunciado: '📊 Mostre todas as vendas e produtos, incluindo produtos sem vendas e vendas sem produto.',
            dica: '💡 Dica: Use FULL JOIN para análise completa de vendas e produtos.',
            resposta: 'SELECT produtos.nome, vendas.venda_id FROM produtos FULL JOIN vendas ON produtos.produto_id = vendas.produto_id;',
            explicacao: '✅ FULL JOIN permite análise completa do relacionamento entre produtos e vendas.',
            conceitos: ['FULL JOIN', 'Outer Joins', 'Análise de vendas']
        },
        {
            categoria: 'FULL JOIN',
            nivel: 'Avançado',
            enunciado: '🛍️ Liste todos os produtos e pedidos, incluindo todas as combinações possíveis.',
            dica: '💡 Dica: Use FULL JOIN entre produtos e pedidos.',
            resposta: 'SELECT produtos.nome, pedidos.pedido_id FROM produtos FULL JOIN pedidos ON produtos.produto_id = pedidos.produto_id;',
            explicacao: '✅ FULL JOIN mostra o panorama completo de produtos e pedidos no sistema.',
            conceitos: ['FULL JOIN', 'Outer Joins', 'Visão completa']
        },
        {
            categoria: 'FULL JOIN',
            nivel: 'Avançado',
            enunciado: '📈 Mostre a relação completa entre categorias, produtos e vendas.',
            dica: '💡 Dica: Use FULL JOIN duplo para conectar as três tabelas.',
            resposta: 'SELECT categorias.nome, produtos.nome, vendas.venda_id FROM categorias FULL JOIN produtos ON categorias.categoria_id = produtos.categoria_id FULL JOIN vendas ON produtos.produto_id = vendas.produto_id;',
            explicacao: '✅ Duplo FULL JOIN oferece visão completa do relacionamento entre categorias, produtos e vendas.',
            conceitos: ['FULL JOIN', 'Join múltiplo', 'Análise sistêmica']
        },
        
        // ========== CROSS JOIN (5 exercícios) ==========
        {
            categoria: 'CROSS JOIN',
            nivel: 'Avançado',
            enunciado: '🔄 Gere todas as combinações possíveis entre usuários e categorias.',
            dica: '💡 Dica: Use CROSS JOIN para produto cartesiano entre usuários e categorias.',
            resposta: 'SELECT usuarios.nome, categorias.nome FROM usuarios CROSS JOIN categorias;',
            explicacao: '✅ CROSS JOIN cria todas as combinações possíveis, útil para análise de possibilidades.',
            conceitos: ['CROSS JOIN', 'Produto cartesiano', 'Combinações']
        },
        {
            categoria: 'CROSS JOIN',
            nivel: 'Avançado',
            enunciado: '📊 Crie uma matriz de produtos por categorias.',
            dica: '💡 Dica: Use CROSS JOIN para ver todas as combinações possíveis.',
            resposta: 'SELECT produtos.nome as produto, categorias.nome as categoria FROM produtos CROSS JOIN categorias;',
            explicacao: '✅ CROSS JOIN gera matriz completa, útil para análise de possíveis recategorizações.',
            conceitos: ['CROSS JOIN', 'Matriz de dados', 'Análise de possibilidades']
        },
        {
            categoria: 'CROSS JOIN',
            nivel: 'Avançado',
            enunciado: '🎯 Gere todas as combinações de produtos e usuários para análise de mercado.',
            dica: '💡 Dica: Use CROSS JOIN entre produtos e usuários.',
            resposta: 'SELECT produtos.nome as produto, usuarios.nome as cliente_potencial FROM produtos CROSS JOIN usuarios;',
            explicacao: '✅ CROSS JOIN mostra todas as possíveis combinações produto-cliente para análise de mercado.',
            conceitos: ['CROSS JOIN', 'Análise de mercado', 'Combinações']
        },
        {
            categoria: 'CROSS JOIN',
            nivel: 'Avançado',
            enunciado: '📈 Crie uma tabela de preços com todas as combinações de produtos e categorias.',
            dica: '💡 Dica: Use CROSS JOIN e inclua o preço dos produtos.',
            resposta: 'SELECT produtos.nome, produtos.preco, categorias.nome as categoria FROM produtos CROSS JOIN categorias;',
            explicacao: '✅ CROSS JOIN gera tabela de preços expandida com todas as combinações possíveis.',
            conceitos: ['CROSS JOIN', 'Tabela de preços', 'Análise de produtos']
        },
        {
            categoria: 'CROSS JOIN',
            nivel: 'Avançado',
            enunciado: '🔄 Gere uma matriz de vendas possíveis entre produtos e cidades.',
            dica: '💡 Dica: Use CROSS JOIN entre produtos e cidades distintas dos usuários.',
            resposta: 'SELECT DISTINCT produtos.nome, usuarios.cidade FROM produtos CROSS JOIN usuarios;',
            explicacao: '✅ CROSS JOIN com DISTINCT cria matriz de possibilidades de vendas por localidade.',
            conceitos: ['CROSS JOIN', 'Análise geográfica', 'Oportunidades de venda']
        },
        {
            categoria: 'INNER JOIN',
            nivel: 'Intermediário',
            enunciado: '🛒 Para cada pedido, mostre o nome do produto comprado.',
            dica: '💡 Dica: conecte pedidos com produtos usando produto_id.',
            resposta: 'SELECT produtos.nome FROM pedidos INNER JOIN produtos ON pedidos.produto_id = produtos.produto_id;',
            explicacao: '✅ Conectamos pedidos e produtos através da chave produto_id. Cada pedido mostra qual produto foi comprado.',
            conceitos: ['INNER JOIN', 'Chaves estrangeiras', 'Relacionamentos']
        },
        {
            categoria: 'INNER JOIN',
            nivel: 'Intermediário',
            enunciado: '📧 Para cada pedido, mostre o email do usuário que fez o pedido.',
            dica: '💡 Dica: conecte pedidos com usuarios usando usuario_id.',
            resposta: 'SELECT usuarios.email FROM pedidos INNER JOIN usuarios ON pedidos.usuario_id = usuarios.usuario_id;',
            explicacao: '✅ Conectamos pedidos e usuarios através da chave usuario_id. Assim sabemos o email de quem fez cada pedido.',
            conceitos: ['INNER JOIN', 'Chaves estrangeiras', 'Relacionamentos']
        },
        {
            categoria: 'INNER JOIN',
            nivel: 'Intermediário',
            enunciado: '🏷️ Para cada produto, mostre o nome da categoria.',
            dica: '💡 Dica: conecte produtos com categorias usando categoria_id.',
            resposta: 'SELECT produtos.nome, categorias.nome FROM produtos INNER JOIN categorias ON produtos.categoria_id = categorias.categoria_id;',
            explicacao: '✅ Conectamos produtos e categorias através da chave categoria_id. Assim sabemos a categoria de cada produto.',
            conceitos: ['INNER JOIN', 'Chaves estrangeiras', 'Relacionamentos']
        },
        {
            categoria: 'INNER JOIN',
            nivel: 'Intermediário',
            enunciado: '📊 Para cada venda, mostre o nome do produto vendido.',
            dica: '💡 Dica: conecte vendas com produtos usando produto_id.',
            resposta: 'SELECT produtos.nome FROM vendas INNER JOIN produtos ON vendas.produto_id = produtos.produto_id;',
            explicacao: '✅ Conectamos vendas e produtos através da chave produto_id. Assim sabemos qual produto foi vendido em cada venda.',
            conceitos: ['INNER JOIN', 'Chaves estrangeiras', 'Relacionamentos']
        },
        {
            categoria: 'INNER JOIN',
            nivel: 'Intermediário',
            enunciado: '🎯 Para cada pedido, mostre o nome do usuário e o nome do produto comprado.',
            dica: '💡 Dica: faça JOIN com 3 tabelas: pedidos, usuarios e produtos.',
            resposta: 'SELECT usuarios.nome, produtos.nome FROM pedidos INNER JOIN usuarios ON pedidos.usuario_id = usuarios.usuario_id INNER JOIN produtos ON pedidos.produto_id = produtos.produto_id;',
            explicacao: '✅ Conectamos 3 tabelas! Primeiro pedidos com usuarios, depois com produtos. Resultado: quem comprou o quê.',
            conceitos: ['INNER JOIN', 'JOIN múltiplo', '3 tabelas']
        },
        {
            categoria: 'INNER JOIN',
            nivel: 'Intermediário',
            enunciado: '📈 Para cada venda, mostre o nome do produto e o valor da venda.',
            dica: '💡 Dica: conecte vendas com produtos e selecione nome e valor_venda.',
            resposta: 'SELECT produtos.nome, vendas.valor_venda FROM vendas INNER JOIN produtos ON vendas.produto_id = produtos.produto_id;',
            explicacao: '✅ Conectamos vendas e produtos para mostrar qual produto foi vendido e por quanto valor.',
            conceitos: ['INNER JOIN', 'Chaves estrangeiras', 'Relacionamentos']
        },
        {
            categoria: 'INNER JOIN',
            nivel: 'Intermediário',
            enunciado: '👥 Para cada pedido, mostre o nome do usuário e a cidade onde mora.',
            dica: '💡 Dica: conecte pedidos com usuarios e selecione nome e cidade.',
            resposta: 'SELECT usuarios.nome, usuarios.cidade FROM pedidos INNER JOIN usuarios ON pedidos.usuario_id = usuarios.usuario_id;',
            explicacao: '✅ Conectamos pedidos e usuarios para mostrar quem fez cada pedido e de qual cidade.',
            conceitos: ['INNER JOIN', 'Chaves estrangeiras', 'Relacionamentos']
        },
        {
            categoria: 'INNER JOIN',
            nivel: 'Intermediário',
            enunciado: '🛍️ Para cada produto, mostre o nome e a descrição da sua categoria.',
            dica: '💡 Dica: conecte produtos com categorias e selecione nome do produto e descrição da categoria.',
            resposta: 'SELECT produtos.nome, categorias.descricao FROM produtos INNER JOIN categorias ON produtos.categoria_id = categorias.categoria_id;',
            explicacao: '✅ Conectamos produtos e categorias para mostrar o nome do produto e a descrição detalhada da sua categoria.',
            conceitos: ['INNER JOIN', 'Chaves estrangeiras', 'Relacionamentos']
        },
        {
            categoria: 'INNER JOIN',
            nivel: 'Intermediário',
            enunciado: '💰 Para cada pedido, mostre o nome do produto, preço unitário e quantidade.',
            dica: '💡 Dica: conecte pedidos com produtos e selecione nome, preco e quantidade.',
            resposta: 'SELECT produtos.nome, produtos.preco, pedidos.quantidade FROM pedidos INNER JOIN produtos ON pedidos.produto_id = produtos.produto_id;',
            explicacao: '✅ Conectamos pedidos e produtos para mostrar detalhes completos: nome do produto, preço unitário e quantidade comprada.',
            conceitos: ['INNER JOIN', 'Chaves estrangeiras', 'Relacionamentos']
        },
        {
            categoria: 'INNER JOIN',
            nivel: 'Intermediário',
            enunciado: '📊 Para cada venda, mostre o nome do produto, categoria e quantidade vendida.',
            dica: '💡 Dica: faça JOIN com 3 tabelas: vendas, produtos e categorias.',
            resposta: 'SELECT produtos.nome, categorias.nome, vendas.quantidade_vendida FROM vendas INNER JOIN produtos ON vendas.produto_id = produtos.produto_id INNER JOIN categorias ON produtos.categoria_id = categorias.categoria_id;',
            explicacao: '✅ Conectamos 3 tabelas: vendas → produtos → categorias. Resultado: nome do produto, categoria e quantidade vendida.',
            conceitos: ['INNER JOIN', 'JOIN múltiplo', '3 tabelas']
        },
        // ========== CATEGORIA 5: FUNÇÕES AGREGAÇÃO (10 exercícios) ==========
        {
            categoria: 'Funções Agregadas',
            nivel: 'Intermediário',
            enunciado: '🔢 Conte quantos usuários existem na tabela.',
            dica: '💡 Dica: use COUNT(*) para contar todas as linhas.',
            resposta: 'SELECT COUNT(*) FROM usuarios;',
            explicacao: '✅ COUNT(*) conta quantas linhas existem na tabela. É uma das funções agregadas mais usadas!',
            conceitos: ['COUNT', 'Funções agregadas', 'Contagem']
        },
        {
            categoria: 'Funções Agregadas',
            nivel: 'Intermediário',
            enunciado: '💰 Calcule o preço médio dos produtos.',
            dica: '💡 Dica: use AVG() para calcular a média.',
            resposta: 'SELECT AVG(preco) FROM produtos;',
            explicacao: '✅ AVG(preco) calcula a média aritmética dos preços. Outras funções: SUM (soma), MIN (mínimo), MAX (máximo)',
            conceitos: ['AVG', 'Média', 'Funções agregadas']
        },
        {
            categoria: 'Funções Agregadas',
            nivel: 'Intermediário',
            enunciado: '📦 Conte quantos produtos existem na tabela.',
            dica: '💡 Dica: use COUNT(*) para contar todas as linhas.',
            resposta: 'SELECT COUNT(*) FROM produtos;',
            explicacao: '✅ COUNT(*) conta todas as linhas da tabela produtos. Diferente de COUNT(coluna) que ignora valores NULL.',
            conceitos: ['COUNT', 'Contagem total', 'Funções agregadas']
        },
        {
            categoria: 'Funções Agregadas',
            nivel: 'Intermediário',
            enunciado: '📊 Calcule a quantidade total de itens vendidos.',
            dica: '💡 Dica: use SUM para somar todos os valores de quantidade.',
            resposta: 'SELECT SUM(quantidade) FROM pedidos;',
            explicacao: '✅ SUM(quantidade) soma todos os valores da coluna quantidade. Resultado: total de itens vendidos em todos os pedidos.',
            conceitos: ['SUM', 'Soma total', 'Funções agregadas']
        },
        {
            categoria: 'Funções Agregadas',
            nivel: 'Intermediário',
            enunciado: '🏆 Mostre o menor preço entre todos os produtos.',
            dica: '💡 Dica: use MIN para encontrar o valor mínimo.',
            resposta: 'SELECT MIN(preco) FROM produtos;',
            explicacao: '✅ MIN encontra o menor valor, MAX encontra o maior. Funções muito úteis para estatísticas!',
            conceitos: ['MIN', 'Funções agregadas', 'Valores extremos']
        },
        {
            categoria: 'Funções Agregadas',
            nivel: 'Intermediário',
            enunciado: '📈 Calcule o valor total de todas as vendas.',
            dica: '💡 Dica: use SUM para somar todos os valores de vendas.',
            resposta: 'SELECT SUM(valor_venda) FROM vendas;',
            explicacao: '✅ SUM(valor_venda) soma todos os valores de vendas. Resultado: faturamento total da empresa.',
            conceitos: ['SUM', 'Soma total', 'Funções agregadas']
        },
        {
            categoria: 'Funções Agregadas',
            nivel: 'Intermediário',
            enunciado: '🎂 Calcule a idade média dos usuários.',
            dica: '💡 Dica: use AVG para calcular a média das idades.',
            resposta: 'SELECT AVG(idade) FROM usuarios;',
            explicacao: '✅ AVG(idade) calcula a idade média dos usuários. Útil para análise demográfica dos clientes.',
            conceitos: ['AVG', 'Média', 'Funções agregadas']
        },
        {
            categoria: 'Funções Agregadas',
            nivel: 'Intermediário',
            enunciado: '📊 Conte quantos pedidos foram realizados.',
            dica: '💡 Dica: use COUNT(*) para contar todos os pedidos.',
            resposta: 'SELECT COUNT(*) FROM pedidos;',
            explicacao: '✅ COUNT(*) conta quantos pedidos existem no total. Informação importante para análise de vendas.',
            conceitos: ['COUNT', 'Contagem total', 'Funções agregadas']
        },
        {
            categoria: 'Funções Agregadas',
            nivel: 'Intermediário',
            enunciado: '💰 Calcule o valor médio dos pedidos.',
            dica: '💡 Dica: use AVG para calcular a média dos valores dos pedidos.',
            resposta: 'SELECT AVG(valor_total) FROM pedidos;',
            explicacao: '✅ AVG(valor_total) calcula o valor médio dos pedidos. Útil para entender o ticket médio dos clientes.',
            conceitos: ['AVG', 'Média', 'Funções agregadas']
        },
        {
            categoria: 'Funções Agregadas',
            nivel: 'Intermediário',
            enunciado: '🏷️ Conte quantas categorias de produtos existem.',
            dica: '💡 Dica: use COUNT(*) para contar todas as categorias.',
            resposta: 'SELECT COUNT(*) FROM categorias;',
            explicacao: '✅ COUNT(*) conta quantas categorias existem no catálogo. Informação útil para análise de diversificação.',
            conceitos: ['COUNT', 'Contagem total', 'Funções agregadas']
        },
        // ========== CATEGORIA 6: GROUP BY (10 exercícios) ==========
        {
            categoria: 'GROUP BY',
            nivel: 'Intermediário',
            enunciado: '📊 Conte quantos pedidos cada usuário fez.',
            dica: '💡 Dica: use COUNT com GROUP BY para agrupar por usuário.',
            resposta: 'SELECT usuarios.nome, COUNT(pedidos.pedido_id) FROM usuarios INNER JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id GROUP BY usuarios.nome;',
            explicacao: '✅ GROUP BY agrupa registros similares. COUNT conta quantos pedidos cada usuário tem. Muito útil para estatísticas!',
            conceitos: ['GROUP BY', 'COUNT', 'Agrupamento']
        },
        {
            categoria: 'GROUP BY',
            nivel: 'Intermediário',
            enunciado: '👥 Mostre o total de itens comprados por cada usuário.',
            dica: '💡 Dica: combine SUM com GROUP BY após JOIN.',
            resposta: 'SELECT usuarios.nome, SUM(pedidos.quantidade) FROM usuarios INNER JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id GROUP BY usuarios.nome;',
            explicacao: '✅ JOIN + GROUP BY + SUM = estatísticas por grupo! Somamos quantidades agrupando por usuário.',
            conceitos: ['GROUP BY', 'SUM', 'JOIN + Agregação']
        },
        {
            categoria: 'GROUP BY',
            nivel: 'Intermediário',
            enunciado: '🏷️ Conte quantos produtos existem em cada categoria.',
            dica: '💡 Dica: use COUNT com GROUP BY categoria_id.',
            resposta: 'SELECT categoria_id, COUNT(*) FROM produtos GROUP BY categoria_id;',
            explicacao: '✅ GROUP BY categoria_id agrupa produtos por categoria. COUNT(*) conta quantos produtos cada categoria tem.',
            conceitos: ['GROUP BY', 'COUNT', 'Agrupamento']
        },
        {
            categoria: 'GROUP BY',
            nivel: 'Intermediário',
            enunciado: '💰 Calcule o valor total gasto por cada usuário.',
            dica: '💡 Dica: some valor_total agrupando por usuário.',
            resposta: 'SELECT usuarios.nome, SUM(pedidos.valor_total) FROM usuarios INNER JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id GROUP BY usuarios.nome;',
            explicacao: '✅ GROUP BY + SUM = relatório financeiro por usuário! Mostra quanto cada cliente gastou no total.',
            conceitos: ['GROUP BY', 'SUM', 'Relatórios financeiros']
        },
        {
            categoria: 'GROUP BY',
            nivel: 'Intermediário',
            enunciado: '📈 Calcule o valor médio dos pedidos por usuário.',
            dica: '💡 Dica: use AVG com GROUP BY para calcular média por usuário.',
            resposta: 'SELECT usuarios.nome, AVG(pedidos.valor_total) FROM usuarios INNER JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id GROUP BY usuarios.nome;',
            explicacao: '✅ GROUP BY + AVG = ticket médio por usuário! Mostra o valor médio que cada cliente gasta por pedido.',
            conceitos: ['GROUP BY', 'AVG', 'Médias por grupo']
        },
        {
            categoria: 'GROUP BY',
            nivel: 'Intermediário',
            enunciado: '🏆 Mostre o maior valor de pedido por usuário.',
            dica: '💡 Dica: use MAX com GROUP BY para encontrar o maior valor por usuário.',
            resposta: 'SELECT usuarios.nome, MAX(pedidos.valor_total) FROM usuarios INNER JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id GROUP BY usuarios.nome;',
            explicacao: '✅ GROUP BY + MAX = maior pedido por usuário! Identifica qual foi o pedido de maior valor de cada cliente.',
            conceitos: ['GROUP BY', 'MAX', 'Valores extremos']
        },
        {
            categoria: 'GROUP BY',
            nivel: 'Intermediário',
            enunciado: '📊 Conte quantas vendas foram feitas por produto.',
            dica: '💡 Dica: use COUNT com GROUP BY produto_id.',
            resposta: 'SELECT produto_id, COUNT(*) FROM vendas GROUP BY produto_id;',
            explicacao: '✅ GROUP BY produto_id agrupa vendas por produto. COUNT(*) conta quantas vendas cada produto teve.',
            conceitos: ['GROUP BY', 'COUNT', 'Agrupamento']
        },
        {
            categoria: 'GROUP BY',
            nivel: 'Intermediário',
            enunciado: '💰 Calcule o valor total de vendas por produto.',
            dica: '💡 Dica: some valor_venda agrupando por produto.',
            resposta: 'SELECT produto_id, SUM(valor_venda) FROM vendas GROUP BY produto_id;',
            explicacao: '✅ GROUP BY + SUM = faturamento por produto! Mostra quanto cada produto faturou no total.',
            conceitos: ['GROUP BY', 'SUM', 'Faturamento por produto']
        },
        {
            categoria: 'GROUP BY',
            nivel: 'Intermediário',
            enunciado: '👥 Conte quantos usuários existem por cidade.',
            dica: '💡 Dica: use COUNT com GROUP BY cidade.',
            resposta: 'SELECT cidade, COUNT(*) FROM usuarios GROUP BY cidade;',
            explicacao: '✅ GROUP BY cidade agrupa usuários por localização. COUNT(*) conta quantos usuários cada cidade tem.',
            conceitos: ['GROUP BY', 'COUNT', 'Agrupamento geográfico']
        },
        {
            categoria: 'GROUP BY',
            nivel: 'Intermediário',
            enunciado: '🎂 Calcule a idade média dos usuários por cidade.',
            dica: '💡 Dica: use AVG com GROUP BY cidade.',
            resposta: 'SELECT cidade, AVG(idade) FROM usuarios GROUP BY cidade;',
            explicacao: '✅ GROUP BY + AVG = idade média por cidade! Mostra o perfil demográfico de cada localização.',
            conceitos: ['GROUP BY', 'AVG', 'Demografia por região']
        },
        // ========== CATEGORIA 7: HAVING (10 exercícios) ==========
        {
            categoria: 'HAVING',
            nivel: 'Avançado',
            enunciado: '🎯 Liste usuários que fizeram pelo menos 2 pedidos.',
            dica: '💡 Dica: use HAVING para filtrar grupos após GROUP BY.',
            resposta: 'SELECT usuarios.nome FROM usuarios INNER JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id GROUP BY usuarios.nome HAVING COUNT(pedidos.pedido_id) >= 2;',
            explicacao: '✅ HAVING filtra GRUPOS (após GROUP BY), WHERE filtra LINHAS. HAVING COUNT >= 2 = grupos com 2+ pedidos.',
            conceitos: ['HAVING', 'GROUP BY', 'Filtros de grupo']
        },
        {
            categoria: 'HAVING',
            nivel: 'Avançado',
            enunciado: '💰 Mostre categorias que têm produtos com preço médio maior que 200.',
            dica: '💡 Dica: use GROUP BY categoria_id e HAVING AVG(preco) > 200.',
            resposta: 'SELECT categoria_id, AVG(preco) FROM produtos GROUP BY categoria_id HAVING AVG(preco) > 200;',
            explicacao: '✅ HAVING AVG(preco) > 200 filtra categorias com preço médio alto. HAVING permite filtrar por funções agregadas!',
            conceitos: ['HAVING', 'GROUP BY', 'Filtros agregados']
        },
        {
            categoria: 'HAVING',
            nivel: 'Avançado',
            enunciado: '👥 Encontre usuários que gastaram mais de 1000 reais no total.',
            dica: '💡 Dica: some valor_total e use HAVING SUM > 1000.',
            resposta: 'SELECT usuarios.nome FROM usuarios INNER JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id GROUP BY usuarios.nome HAVING SUM(pedidos.valor_total) > 1000;',
            explicacao: '✅ HAVING SUM(valor_total) > 1000 filtra usuários que gastaram mais de 1000 reais. Identifica clientes de alto valor!',
            conceitos: ['HAVING', 'GROUP BY', 'SUM']
        },
        {
            categoria: 'HAVING',
            nivel: 'Avançado',
            enunciado: '📊 Mostre produtos que foram vendidos mais de 10 vezes.',
            dica: '💡 Dica: conte vendas por produto e use HAVING COUNT > 10.',
            resposta: 'SELECT produto_id FROM vendas GROUP BY produto_id HAVING COUNT(*) > 10;',
            explicacao: '✅ HAVING COUNT(*) > 10 filtra produtos com mais de 10 vendas. Identifica produtos mais populares!',
            conceitos: ['HAVING', 'GROUP BY', 'COUNT']
        },
        {
            categoria: 'HAVING',
            nivel: 'Avançado',
            enunciado: '🏆 Encontre usuários que fizeram pedidos com valor médio maior que 500.',
            dica: '💡 Dica: calcule AVG(valor_total) por usuário e use HAVING.',
            resposta: 'SELECT usuarios.nome FROM usuarios INNER JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id GROUP BY usuarios.nome HAVING AVG(pedidos.valor_total) > 500;',
            explicacao: '✅ HAVING AVG(valor_total) > 500 filtra usuários com ticket médio alto. Identifica clientes premium!',
            conceitos: ['HAVING', 'GROUP BY', 'AVG']
        },
        {
            categoria: 'HAVING',
            nivel: 'Avançado',
            enunciado: '📈 Mostre categorias que têm mais de 3 produtos.',
            dica: '💡 Dica: conte produtos por categoria e use HAVING COUNT > 3.',
            resposta: 'SELECT categoria_id FROM produtos GROUP BY categoria_id HAVING COUNT(*) > 3;',
            explicacao: '✅ HAVING COUNT(*) > 3 filtra categorias com mais de 3 produtos. Identifica categorias bem abastecidas!',
            conceitos: ['HAVING', 'GROUP BY', 'COUNT']
        },
        {
            categoria: 'HAVING',
            nivel: 'Avançado',
            enunciado: '💰 Encontre produtos que faturaram mais de 5000 reais em vendas.',
            dica: '💡 Dica: some valor_venda por produto e use HAVING SUM > 5000.',
            resposta: 'SELECT produto_id FROM vendas GROUP BY produto_id HAVING SUM(valor_venda) > 5000;',
            explicacao: '✅ HAVING SUM(valor_venda) > 5000 filtra produtos de alto faturamento. Identifica produtos mais lucrativos!',
            conceitos: ['HAVING', 'GROUP BY', 'SUM']
        },
        {
            categoria: 'HAVING',
            nivel: 'Avançado',
            enunciado: '🎂 Mostre cidades com mais de 2 usuários.',
            dica: '💡 Dica: conte usuários por cidade e use HAVING COUNT > 2.',
            resposta: 'SELECT cidade FROM usuarios GROUP BY cidade HAVING COUNT(*) > 2;',
            explicacao: '✅ HAVING COUNT(*) > 2 filtra cidades com mais de 2 usuários. Identifica cidades com maior presença de clientes!',
            conceitos: ['HAVING', 'GROUP BY', 'COUNT']
        },
        {
            categoria: 'HAVING',
            nivel: 'Avançado',
            enunciado: '📊 Encontre usuários que compraram produtos de pelo menos 3 categorias diferentes.',
            dica: '💡 Dica: use COUNT(DISTINCT categoria_id) com HAVING.',
            resposta: 'SELECT usuarios.nome FROM usuarios INNER JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id INNER JOIN produtos ON pedidos.produto_id = produtos.produto_id GROUP BY usuarios.nome HAVING COUNT(DISTINCT produtos.categoria_id) >= 3;',
            explicacao: '✅ HAVING COUNT(DISTINCT categoria_id) >= 3 filtra usuários que compraram de 3+ categorias. Identifica clientes diversificados!',
            conceitos: ['HAVING', 'GROUP BY', 'COUNT DISTINCT']
        },
        {
            categoria: 'HAVING',
            nivel: 'Avançado',
            enunciado: '🏷️ Mostre categorias com preço máximo maior que 1000 reais.',
            dica: '💡 Dica: calcule MAX(preco) por categoria e use HAVING.',
            resposta: 'SELECT categoria_id FROM produtos GROUP BY categoria_id HAVING MAX(preco) > 1000;',
            explicacao: '✅ HAVING MAX(preco) > 1000 filtra categorias que têm pelo menos um produto caro (>1000). Identifica categorias premium!',
            conceitos: ['HAVING', 'GROUP BY', 'MAX']
        },
        // ========== CATEGORIA 8: LIMIT e TOP (10 exercícios) ==========
        {
            categoria: 'LIMIT e TOP',
            nivel: 'Intermediário',
            enunciado: '🏆 Mostre os 2 produtos mais caros.',
            dica: '💡 Dica: combine ORDER BY DESC com LIMIT.',
            resposta: 'SELECT * FROM produtos ORDER BY preco DESC LIMIT 2;',
            explicacao: '✅ LIMIT limita o número de resultados. Aqui pegamos apenas os 2 primeiros após ordenar por preço decrescente.',
            conceitos: ['LIMIT', 'ORDER BY', 'TOP N']
        },
        {
            categoria: 'LIMIT e TOP',
            nivel: 'Intermediário',
            enunciado: '📊 Mostre os 3 usuários mais novos (menor idade).',
            dica: '💡 Dica: ordene por idade ASC e use LIMIT 3.',
            resposta: 'SELECT * FROM usuarios ORDER BY idade ASC LIMIT 3;',
            explicacao: '✅ ORDER BY idade ASC + LIMIT 3 mostra os 3 usuários mais jovens. LIMIT é muito útil para rankings!',
            conceitos: ['LIMIT', 'ORDER BY', 'TOP N']
        },
        {
            categoria: 'LIMIT e TOP',
            nivel: 'Intermediário',
            enunciado: '💰 Mostre os 5 pedidos de maior valor.',
            dica: '💡 Dica: ordene por valor_total DESC e use LIMIT 5.',
            resposta: 'SELECT * FROM pedidos ORDER BY valor_total DESC LIMIT 5;',
            explicacao: '✅ ORDER BY valor_total DESC + LIMIT 5 mostra os 5 pedidos mais valiosos. Útil para identificar pedidos premium!',
            conceitos: ['LIMIT', 'ORDER BY', 'TOP N']
        },
        {
            categoria: 'LIMIT e TOP',
            nivel: 'Intermediário',
            enunciado: '📈 Mostre as 3 vendas de maior valor.',
            dica: '💡 Dica: ordene por valor_venda DESC e use LIMIT 3.',
            resposta: 'SELECT * FROM vendas ORDER BY valor_venda DESC LIMIT 3;',
            explicacao: '✅ ORDER BY valor_venda DESC + LIMIT 3 mostra as 3 vendas mais lucrativas. Identifica as melhores transações!',
            conceitos: ['LIMIT', 'ORDER BY', 'TOP N']
        },
        {
            categoria: 'LIMIT e TOP',
            nivel: 'Intermediário',
            enunciado: '👥 Mostre os 4 usuários mais velhos.',
            dica: '💡 Dica: ordene por idade DESC e use LIMIT 4.',
            resposta: 'SELECT * FROM usuarios ORDER BY idade DESC LIMIT 4;',
            explicacao: '✅ ORDER BY idade DESC + LIMIT 4 mostra os 4 usuários mais velhos. Útil para análise demográfica!',
            conceitos: ['LIMIT', 'ORDER BY', 'TOP N']
        },
        {
            categoria: 'LIMIT e TOP',
            nivel: 'Intermediário',
            enunciado: '📦 Mostre os 3 pedidos mais recentes.',
            dica: '💡 Dica: ordene por data_pedido DESC e use LIMIT 3.',
            resposta: 'SELECT * FROM pedidos ORDER BY data_pedido DESC LIMIT 3;',
            explicacao: '✅ ORDER BY data_pedido DESC + LIMIT 3 mostra os 3 pedidos mais recentes. Útil para acompanhar atividade recente!',
            conceitos: ['LIMIT', 'ORDER BY', 'TOP N']
        },
        {
            categoria: 'LIMIT e TOP',
            nivel: 'Intermediário',
            enunciado: '🛍️ Mostre os 5 produtos mais baratos.',
            dica: '💡 Dica: ordene por preco ASC e use LIMIT 5.',
            resposta: 'SELECT * FROM produtos ORDER BY preco ASC LIMIT 5;',
            explicacao: '✅ ORDER BY preco ASC + LIMIT 5 mostra os 5 produtos mais baratos. Útil para produtos de entrada!',
            conceitos: ['LIMIT', 'ORDER BY', 'TOP N']
        },
        {
            categoria: 'LIMIT e TOP',
            nivel: 'Intermediário',
            enunciado: '📊 Mostre o produto com maior estoque.',
            dica: '💡 Dica: ordene por estoque DESC e use LIMIT 1.',
            resposta: 'SELECT * FROM produtos ORDER BY estoque DESC LIMIT 1;',
            explicacao: '✅ ORDER BY estoque DESC + LIMIT 1 mostra o produto com maior estoque. Identifica produtos bem abastecidos!',
            conceitos: ['LIMIT', 'ORDER BY', 'TOP 1']
        },
        {
            categoria: 'LIMIT e TOP',
            nivel: 'Intermediário',
            enunciado: '🎂 Mostre os 2 usuários mais antigos (menor data_cadastro).',
            dica: '💡 Dica: ordene por data_cadastro ASC e use LIMIT 2.',
            resposta: 'SELECT * FROM usuarios ORDER BY data_cadastro ASC LIMIT 2;',
            explicacao: '✅ ORDER BY data_cadastro ASC + LIMIT 2 mostra os 2 usuários mais antigos. Identifica os primeiros clientes!',
            conceitos: ['LIMIT', 'ORDER BY', 'TOP N']
        },
        {
            categoria: 'LIMIT e TOP',
            nivel: 'Intermediário',
            enunciado: '📈 Mostre a venda de menor valor.',
            dica: '💡 Dica: ordene por valor_venda ASC e use LIMIT 1.',
            resposta: 'SELECT * FROM vendas ORDER BY valor_venda ASC LIMIT 1;',
            explicacao: '✅ ORDER BY valor_venda ASC + LIMIT 1 mostra a venda de menor valor. Útil para análise de vendas pequenas!',
            conceitos: ['LIMIT', 'ORDER BY', 'TOP 1']
        },
        // ========== CATEGORIA 9: DISTINCT (10 exercícios) ==========
        {
            categoria: 'DISTINCT',
            nivel: 'Intermediário',
            enunciado: '🔍 Mostre os diferentes valores de quantidade existentes em pedidos.',
            dica: '💡 Dica: use DISTINCT para eliminar duplicatas.',
            resposta: 'SELECT DISTINCT quantidade FROM pedidos;',
            explicacao: '✅ DISTINCT remove valores duplicados, mostrando apenas valores únicos. Muito útil para ver quais opções existem!',
            conceitos: ['DISTINCT', 'Valores únicos', 'Eliminar duplicatas']
        },
        {
            categoria: 'DISTINCT',
            nivel: 'Intermediário',
            enunciado: '👥 Mostre todas as cidades diferentes onde há usuários.',
            dica: '💡 Dica: use DISTINCT na coluna cidade.',
            resposta: 'SELECT DISTINCT cidade FROM usuarios;',
            explicacao: '✅ DISTINCT cidade mostra todas as cidades únicas onde há usuários. Útil para análise geográfica!',
            conceitos: ['DISTINCT', 'Valores únicos', 'Análise geográfica']
        },
        {
            categoria: 'DISTINCT',
            nivel: 'Intermediário',
            enunciado: '🏷️ Mostre todas as categorias diferentes de produtos.',
            dica: '💡 Dica: use DISTINCT na coluna categoria_id.',
            resposta: 'SELECT DISTINCT categoria_id FROM produtos;',
            explicacao: '✅ DISTINCT categoria_id mostra todas as categorias que têm produtos. Útil para verificar diversificação!',
            conceitos: ['DISTINCT', 'Valores únicos', 'Categorias']
        },
        {
            categoria: 'DISTINCT',
            nivel: 'Intermediário',
            enunciado: '📊 Mostre todos os usuários diferentes que fizeram pedidos.',
            dica: '💡 Dica: use DISTINCT na coluna usuario_id dos pedidos.',
            resposta: 'SELECT DISTINCT usuario_id FROM pedidos;',
            explicacao: '✅ DISTINCT usuario_id mostra todos os usuários únicos que fizeram pelo menos um pedido. Identifica clientes ativos!',
            conceitos: ['DISTINCT', 'Valores únicos', 'Clientes ativos']
        },
        {
            categoria: 'DISTINCT',
            nivel: 'Intermediário',
            enunciado: '🛍️ Mostre todos os produtos diferentes que foram pedidos.',
            dica: '💡 Dica: use DISTINCT na coluna produto_id dos pedidos.',
            resposta: 'SELECT DISTINCT produto_id FROM pedidos;',
            explicacao: '✅ DISTINCT produto_id mostra todos os produtos únicos que foram pedidos pelo menos uma vez. Identifica produtos vendidos!',
            conceitos: ['DISTINCT', 'Valores únicos', 'Produtos vendidos']
        },
        {
            categoria: 'DISTINCT',
            nivel: 'Intermediário',
            enunciado: '📈 Mostre todos os produtos diferentes que foram vendidos.',
            dica: '💡 Dica: use DISTINCT na coluna produto_id das vendas.',
            resposta: 'SELECT DISTINCT produto_id FROM vendas;',
            explicacao: '✅ DISTINCT produto_id mostra todos os produtos únicos que foram vendidos. Identifica produtos com histórico de vendas!',
            conceitos: ['DISTINCT', 'Valores únicos', 'Produtos vendidos']
        },
        {
            categoria: 'DISTINCT',
            nivel: 'Intermediário',
            enunciado: '🎂 Mostre todas as idades diferentes dos usuários.',
            dica: '💡 Dica: use DISTINCT na coluna idade.',
            resposta: 'SELECT DISTINCT idade FROM usuarios;',
            explicacao: '✅ DISTINCT idade mostra todas as idades únicas dos usuários. Útil para análise demográfica!',
            conceitos: ['DISTINCT', 'Valores únicos', 'Demografia']
        },
        {
            categoria: 'DISTINCT',
            nivel: 'Intermediário',
            enunciado: '📅 Mostre todas as datas diferentes de pedidos.',
            dica: '💡 Dica: use DISTINCT na coluna data_pedido.',
            resposta: 'SELECT DISTINCT data_pedido FROM pedidos;',
            explicacao: '✅ DISTINCT data_pedido mostra todas as datas únicas em que houve pedidos. Útil para análise temporal!',
            conceitos: ['DISTINCT', 'Valores únicos', 'Análise temporal']
        },
        {
            categoria: 'DISTINCT',
            nivel: 'Intermediário',
            enunciado: '💰 Mostre todos os valores diferentes de pedidos.',
            dica: '💡 Dica: use DISTINCT na coluna valor_total.',
            resposta: 'SELECT DISTINCT valor_total FROM pedidos;',
            explicacao: '✅ DISTINCT valor_total mostra todos os valores únicos de pedidos. Útil para análise de faixas de preço!',
            conceitos: ['DISTINCT', 'Valores únicos', 'Faixas de preço']
        },
        {
            categoria: 'DISTINCT',
            nivel: 'Intermediário',
            enunciado: '📊 Mostre todos os valores diferentes de vendas.',
            dica: '💡 Dica: use DISTINCT na coluna valor_venda.',
            resposta: 'SELECT DISTINCT valor_venda FROM vendas;',
            explicacao: '✅ DISTINCT valor_venda mostra todos os valores únicos de vendas. Útil para análise de transações!',
            conceitos: ['DISTINCT', 'Valores únicos', 'Transações']
        },
        // ========== CATEGORIA 10: CÁLCULOS AVANÇADOS (10 exercícios) ==========
        {
            categoria: 'Cálculos Avançados',
            nivel: 'Avançado',
            enunciado: '💵 Calcule o faturamento total por produto (quantidade × preço).',
            dica: '💡 Dica: multiplique quantidade × preço e some por produto.',
            resposta: 'SELECT produtos.nome, SUM(pedidos.quantidade * produtos.preco) AS total FROM pedidos INNER JOIN produtos ON pedidos.produto_id = produtos.produto_id GROUP BY produtos.nome;',
            explicacao: '✅ Fórmula: quantidade × preço = valor do pedido. SUM agrupa por produto. Resultado: quanto cada produto faturou!',
            conceitos: ['Cálculos', 'SUM', 'Multiplicação']
        },
        {
            categoria: 'Cálculos Avançados',
            nivel: 'Avançado',
            enunciado: '💳 Para cada usuário, calcule o valor total gasto.',
            dica: '💡 Dica: some quantidade × preço agrupando por usuário.',
            resposta: 'SELECT usuarios.nome, SUM(pedidos.quantidade * produtos.preco) AS total_gasto FROM usuarios INNER JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id INNER JOIN produtos ON pedidos.produto_id = produtos.produto_id GROUP BY usuarios.nome;',
            explicacao: '✅ Cálculo completo: usuário → pedidos → produtos → soma total gasto. Relatório financeiro por cliente!',
            conceitos: ['Relatórios', 'Cálculos financeiros', 'JOIN + Agregação']
        },
        {
            categoria: 'Cálculos Avançados',
            nivel: 'Avançado',
            enunciado: '🔢 Calcule o ticket médio por usuário (valor médio gasto por pedido).',
            dica: '💡 Dica: calcule AVG(valor_total) agrupando por usuário.',
            resposta: 'SELECT usuarios.nome, AVG(pedidos.valor_total) AS ticket_medio FROM usuarios INNER JOIN pedidos ON usuarios.usuario_id = pedidos.usuario_id GROUP BY usuarios.nome;',
            explicacao: '✅ AVG(valor_total) por usuário = ticket médio. Identifica clientes que gastam mais por pedido!',
            conceitos: ['AVG', 'Ticket médio', 'Análise de cliente']
        },
        {
            categoria: 'Cálculos Avançados',
            nivel: 'Avançado',
            enunciado: '📊 Calcule a margem de lucro por produto (venda - custo estimado).',
            dica: '💡 Dica: assuma custo = 70% do preço, calcule margem = preço - custo.',
            resposta: 'SELECT nome, preco, (preco - (preco * 0.7)) AS margem_lucro FROM produtos;',
            explicacao: '✅ Margem = preço - custo. Aqui assumimos custo = 70% do preço. Identifica produtos mais lucrativos!',
            conceitos: ['Cálculos', 'Margem de lucro', 'Percentuais']
        },
        {
            categoria: 'Cálculos Avançados',
            nivel: 'Avançado',
            enunciado: '💰 Calcule o valor total em estoque por categoria.',
            dica: '💡 Dica: some (estoque × preço) agrupando por categoria.',
            resposta: 'SELECT categorias.nome, SUM(produtos.estoque * produtos.preco) AS valor_estoque FROM produtos INNER JOIN categorias ON produtos.categoria_id = categorias.categoria_id GROUP BY categorias.nome;',
            explicacao: '✅ Valor em estoque = estoque × preço. Agrupamos por categoria para ver investimento por categoria!',
            conceitos: ['Cálculos', 'Valor em estoque', 'GROUP BY']
        },
        {
            categoria: 'Cálculos Avançados',
            nivel: 'Avançado',
            enunciado: '📈 Calcule o crescimento percentual de vendas (assuma crescimento de 20%).',
            dica: '💡 Dica: multiplique valor_venda por 1.2 para simular crescimento.',
            resposta: 'SELECT produto_id, valor_venda, (valor_venda * 1.2) AS valor_projetado FROM vendas;',
            explicacao: '✅ Crescimento de 20% = valor × 1.2. Simula projeções de vendas futuras!',
            conceitos: ['Cálculos', 'Projeções', 'Percentuais']
        },
        {
            categoria: 'Cálculos Avançados',
            nivel: 'Avançado',
            enunciado: '🎯 Calcule a idade em dias dos usuários (assuma data atual = 2023-12-31).',
            dica: '💡 Dica: use uma data fixa e calcule diferença em dias.',
            resposta: "SELECT nome, idade, ((julianday('2023-12-31') - julianday(data_cadastro))) AS dias_cadastro FROM usuarios;",
            explicacao: '✅ julianday() calcula dias desde uma data. Útil para análise de tempo de relacionamento com cliente!',
            conceitos: ['Datas', 'Cálculos temporais', 'julianday']
        },
        {
            categoria: 'Cálculos Avançados',
            nivel: 'Avançado',
            enunciado: '📊 Calcule a média ponderada de preços por categoria (preço × estoque).',
            dica: '💡 Dica: calcule (preço × estoque) / total_estoque por categoria.',
            resposta: 'SELECT categorias.nome, SUM(produtos.preco * produtos.estoque) / SUM(produtos.estoque) AS preco_medio_ponderado FROM produtos INNER JOIN categorias ON produtos.categoria_id = categorias.categoria_id GROUP BY categorias.nome;',
            explicacao: '✅ Preço médio ponderado considera a quantidade em estoque. Mais preciso que média simples!',
            conceitos: ['Média ponderada', 'Cálculos complexos', 'GROUP BY']
        },
        {
            categoria: 'Cálculos Avançados',
            nivel: 'Avançado',
            enunciado: '💎 Calcule o índice de rotatividade por produto (vendas / estoque).',
            dica: '💡 Dica: some quantidade_vendida / estoque por produto.',
            resposta: 'SELECT produtos.nome, SUM(vendas.quantidade_vendida) / produtos.estoque AS indice_rotatividade FROM produtos INNER JOIN vendas ON produtos.produto_id = vendas.produto_id GROUP BY produtos.produto_id;',
            explicacao: '✅ Índice de rotatividade = vendas / estoque. Valores altos = produtos que vendem bem!',
            conceitos: ['Índices', 'Rotatividade', 'Análise de performance']
        },
        {
            categoria: 'Cálculos Avançados',
            nivel: 'Avançado',
            enunciado: '🏆 Calcule o ranking de produtos por faturamento total.',
            dica: '💡 Dica: some valor_venda por produto e ordene por valor decrescente.',
            resposta: 'SELECT produtos.nome, SUM(vendas.valor_venda) AS faturamento_total FROM produtos INNER JOIN vendas ON produtos.produto_id = vendas.produto_id GROUP BY produtos.produto_id ORDER BY faturamento_total DESC;',
            explicacao: '✅ SUM(valor_venda) + ORDER BY DESC = ranking por faturamento. Identifica produtos top performers!',
            conceitos: ['Rankings', 'Faturamento', 'ORDER BY']
        }
    ];
}

function mostrarExercicio(resetInput = false) {
    const ex = exercicios[exercicioAtual];
    
    // Criar cabeçalho com categoria e nível
    let nivelColor = '#4caf50'; // Verde para iniciante
    if (ex.nivel === 'Intermediário') nivelColor = '#ff9800'; // Laranja
    if (ex.nivel === 'Avançado') nivelColor = '#f44336'; // Vermelho
    
    let categoriaIcon = '📚';
    if (ex.categoria === 'SELECT Básico') categoriaIcon = '🎯';
    else if (ex.categoria === 'Filtros WHERE') categoriaIcon = '🔍';
    else if (ex.categoria === 'Ordenação') categoriaIcon = '📊';
    else if (ex.categoria.includes('JOIN')) categoriaIcon = '🔗';
    else if (ex.categoria.includes('Agregadas')) categoriaIcon = '📈';
    else if (ex.categoria.includes('GROUP BY')) categoriaIcon = '👥';
    else if (ex.categoria.includes('LIKE')) categoriaIcon = '🔤';
    else if (ex.categoria.includes('BETWEEN')) categoriaIcon = '📏';
    else if (ex.categoria.includes('LIMIT')) categoriaIcon = '🏆';
    else if (ex.categoria.includes('DISTINCT')) categoriaIcon = '🔍';
    else if (ex.categoria.includes('MIN/MAX')) categoriaIcon = '💰';
    else if (ex.categoria.includes('HAVING')) categoriaIcon = '🎯';
    else if (ex.categoria.includes('Cálculos')) categoriaIcon = '💵';
    else if (ex.categoria.includes('Financeiros')) categoriaIcon = '💳';
    
    const headerHTML = `
        <div style="background: linear-gradient(135deg, #f8fafd, #e3f2fd); border-radius: 8px; padding: 1rem; margin-bottom: 1rem; border-left: 4px solid ${nivelColor};">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <span style="font-size: 0.9rem; color: #666; font-weight: 500;">
                    ${categoriaIcon} ${ex.categoria} • Exercício ${exercicioAtual+1} de ${exercicios.length}
                </span>
                <span style="background: ${nivelColor}; color: white; padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem; font-weight: bold;">
                    ${ex.nivel}
                </span>
            </div>
            <div style="font-size: 1.1rem; font-weight: 600; color: #2d3e50; line-height: 1.4;">
                ${ex.enunciado}
            </div>
        </div>
        <div id="dica-container" style="display: none; background: #fff3e0; border: 1px solid #ffb74d; border-radius: 6px; padding: 0.8rem; margin-bottom: 1rem;">
            <span style="color: #e65100; font-weight: bold; font-size: 0.95rem;">💡 Dica: ${ex.dica}</span>
        </div>
        <div style="text-align: center; margin-bottom: 1rem;">
            <button id="btn-mostrar-dica" style="background: #ff9800; color: white; border: none; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer; font-size: 0.9rem; font-weight: 500;">
                💡 Mostrar Dica
            </button>
        </div>
    `;
    
    document.getElementById('enunciado').innerHTML = headerHTML;
    
    // Adicionar evento ao botão de dica
    document.getElementById('btn-mostrar-dica').addEventListener('click', function() {
        const dicaContainer = document.getElementById('dica-container');
        const btnDica = document.getElementById('btn-mostrar-dica');
        
        if (dicaContainer.style.display === 'none') {
            dicaContainer.style.display = 'block';
            btnDica.innerHTML = '🙈 Ocultar Dica';
            btnDica.style.background = '#666';
        } else {
            dicaContainer.style.display = 'none';
            btnDica.innerHTML = '💡 Mostrar Dica';
            btnDica.style.background = '#ff9800';
        }
    });
    
    if (resetInput) {
        document.getElementById('sql-input').value = '';
        document.getElementById('resultado').innerText = '';
        document.getElementById('proximo-exercicio').style.display = 'none';
    }
}

function executarExercicio() {
    const ex = exercicios[exercicioAtual];
    const userSQL = document.getElementById('sql-input').value.trim();
    try {
        const userRes = db.exec(userSQL);
        const expectedRes = db.exec(ex.resposta);
        if (JSON.stringify(userRes) === JSON.stringify(expectedRes)) {
            // Feedback positivo com conceitos aprendidos
            let conceitosHTML = '';
            if (ex.conceitos && ex.conceitos.length > 0) {
                conceitosHTML = `
                    <div style="background: #e8f5e8; border: 1px solid #4caf50; border-radius: 6px; padding: 0.8rem; margin-top: 1rem;">
                        <div style="color: #2e7d32; font-weight: bold; margin-bottom: 0.5rem;">🎓 Conceitos praticados:</div>
                        <div style="display: flex; flex-wrap: wrap; gap: 0.3rem;">
                            ${ex.conceitos.map(conceito => 
                                `<span style="background: #4caf50; color: white; padding: 0.2rem 0.5rem; border-radius: 12px; font-size: 0.8rem; font-weight: 500;">${conceito}</span>`
                            ).join('')}
                        </div>
                    </div>
                `;
            }
            
            let html = `
                <div style="background: #e8f5e8; border: 2px solid #4caf50; border-radius: 8px; padding: 1rem;">
                    <div style="color: #2e7d32; font-weight: bold; font-size: 1.1rem; margin-bottom: 0.8rem;">
                        ✅ Parabéns! Exercício correto!
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <b>📊 Resultado da sua consulta:</b><br>
                        ${renderTabelaResultado(userRes)}
                    </div>
                    <div style="background: #f1f8e9; border-left: 4px solid #4caf50; padding: 0.8rem; border-radius: 4px;">
                        <b>💡 Explicação:</b><br>
                        ${ex.explicacao}
                    </div>
                    ${conceitosHTML}
                </div>
            `;
            document.getElementById('resultado').innerHTML = html;
            document.getElementById('proximo-exercicio').style.display = (exercicioAtual < exercicios.length - 1) ? 'inline-block' : 'none';
        } else {
            let html = `
                <div style="background: #ffebee; border: 2px solid #f44336; border-radius: 8px; padding: 1rem;">
                    <div style="color: #c62828; font-weight: bold; margin-bottom: 0.8rem;">
                        ❌ Resultado diferente do esperado
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                        <div style="background: #fff3e0; padding: 0.8rem; border-radius: 4px;">
                            <b>🔍 Sua resposta:</b><br>
                            ${renderTabelaResultado(userRes)}
                        </div>
                        <div style="background: #e8f5e8; padding: 0.8rem; border-radius: 4px;">
                            <b>✅ Resposta esperada:</b><br>
                            ${renderTabelaResultado(expectedRes)}
                        </div>
                    </div>
                    <div style="background: #fff3e0; border-left: 4px solid #ff9800; padding: 0.8rem; border-radius: 4px;">
                        <b>💡 Dica:</b><br>
                        ${ex.dica}
                    </div>
                </div>
            `;
            document.getElementById('resultado').innerHTML = html;
            document.getElementById('proximo-exercicio').style.display = 'none';
        }
    } catch (e) {
        let html = `
            <div style="background: #ffebee; border: 2px solid #f44336; border-radius: 8px; padding: 1rem;">
                <div style="color: #c62828; font-weight: bold; margin-bottom: 0.8rem;">
                    ⚠️ Erro de sintaxe SQL
                </div>
                <div style="background: #fff3e0; border-left: 4px solid #ff9800; padding: 0.8rem; border-radius: 4px; margin-bottom: 0.8rem;">
                    <b>🐛 Erro:</b> ${e.message}
                </div>
                <div style="background: #f1f8e9; border-left: 4px solid #4caf50; padding: 0.8rem; border-radius: 4px;">
                    <b>💡 Dica:</b><br>
                    ${ex.dica}
                </div>
            </div>
        `;
        document.getElementById('resultado').innerHTML = html;
        document.getElementById('proximo-exercicio').style.display = 'none';
    }
}

function renderTabelaResultado(res) {
    if (!res || res.length === 0) return '<i>Sem resultados</i>';
    const cols = res[0].columns;
    const values = res[0].values;
    let html = '<table style="border-collapse:collapse;margin-bottom:8px;">';
    html += '<tr>' + cols.map(c => `<th style="border:1px solid #ccc;padding:2px 8px;">${c}</th>`).join('') + '</tr>';
    values.forEach(row => {
        html += '<tr>' + row.map(val => `<td style="border:1px solid #ccc;padding:2px 8px;">${val}</td>`).join('') + '</tr>';
    });
    html += '</table>';
    return html;
}

function mostrarRespostaCorreta() {
    const ex = exercicios[exercicioAtual];
    document.getElementById('resultado').innerHTML = `<span style="color:blue;"><b>Resposta correta:</b><br><code>${ex.resposta.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</code><br><b>Explicação:</b> ${ex.explicacao}</span>`;
}

function gerarModeloRelacional() {
    return `
    <h2>🗄️ Modelo Relacional Expandido</h2>
    <div style="background: #f8fafd; border-radius: 8px; padding: 1.5rem; margin-bottom: 2rem; border-left: 4px solid #4caf50;">
        <div style="font-weight: bold; margin-bottom: 0.5rem;">📊 Estrutura do Banco de Dados:</div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; font-size: 0.9rem;">
            <div style="background: white; padding: 0.8rem; border-radius: 6px; text-align: center;">
                <div style="font-size: 1.2rem; font-weight: bold; color: #2196f3;">5</div>
                <div style="color: #666;">Tabelas</div>
            </div>
            <div style="background: white; padding: 0.8rem; border-radius: 6px; text-align: center;">
                <div style="font-size: 1.2rem; font-weight: bold; color: #4caf50;">20</div>
                <div style="color: #666;">Usuários</div>
            </div>
            <div style="background: white; padding: 0.8rem; border-radius: 6px; text-align: center;">
                <div style="font-size: 1.2rem; font-weight: bold; color: #ff9800;">30</div>
                <div style="color: #666;">Produtos</div>
            </div>
            <div style="background: white; padding: 0.8rem; border-radius: 6px; text-align: center;">
                <div style="font-size: 1.2rem; font-weight: bold; color: #f44336;">50</div>
                <div style="color: #666;">Pedidos</div>
            </div>
        </div>
    </div>
    
    <div class="rel-diagram" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin: 2rem 0;">
        <div class="rel-table" style="background: #f0f8ff; border: 2px solid #4caf50; border-radius: 8px; padding: 1rem; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <h3 style="color: #2d3e50; margin-top: 0; font-size: 1.1rem;">👥 usuarios</h3>
            <ul style="list-style: none; padding: 0; margin: 0; font-size: 0.95rem;">
                <li><b>usuario_id</b> (PK)</li>
                <li>nome</li>
                <li>email</li>
                <li>cidade</li>
                <li>idade</li>
                <li>data_cadastro</li>
            </ul>
        </div>
        
        <div class="rel-table" style="background: #f0f8ff; border: 2px solid #4caf50; border-radius: 8px; padding: 1rem; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <h3 style="color: #2d3e50; margin-top: 0; font-size: 1.1rem;">🏷️ categorias</h3>
            <ul style="list-style: none; padding: 0; margin: 0; font-size: 0.95rem;">
                <li><b>categoria_id</b> (PK)</li>
                <li>nome</li>
                <li>descricao</li>
            </ul>
        </div>
        
        <div class="rel-table" style="background: #f0f8ff; border: 2px solid #4caf50; border-radius: 8px; padding: 1rem; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <h3 style="color: #2d3e50; margin-top: 0; font-size: 1.1rem;">🛍️ produtos</h3>
            <ul style="list-style: none; padding: 0; margin: 0; font-size: 0.95rem;">
                <li><b>produto_id</b> (PK)</li>
                <li>nome</li>
                <li>preco</li>
                <li>categoria_id (FK)</li>
                <li>estoque</li>
                <li>ativo</li>
            </ul>
        </div>
        
        <div class="rel-table" style="background: #f0f8ff; border: 2px solid #4caf50; border-radius: 8px; padding: 1rem; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <h3 style="color: #2d3e50; margin-top: 0; font-size: 1.1rem;">📦 pedidos</h3>
            <ul style="list-style: none; padding: 0; margin: 0; font-size: 0.95rem;">
                <li><b>pedido_id</b> (PK)</li>
                <li>usuario_id (FK)</li>
                <li>produto_id (FK)</li>
                <li>quantidade</li>
                <li>data_pedido</li>
                <li>valor_total</li>
            </ul>
        </div>
        
        <div class="rel-table" style="background: #f0f8ff; border: 2px solid #4caf50; border-radius: 8px; padding: 1rem; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <h3 style="color: #2d3e50; margin-top: 0; font-size: 1.1rem;">💰 vendas</h3>
            <ul style="list-style: none; padding: 0; margin: 0; font-size: 0.95rem;">
                <li><b>venda_id</b> (PK)</li>
                <li>produto_id (FK)</li>
                <li>quantidade_vendida</li>
                <li>data_venda</li>
                <li>valor_venda</li>
            </ul>
        </div>
    </div>
    
    <div style="background: #e8f5e8; border-radius: 8px; padding: 1rem; margin-top: 2rem;">
        <p style="margin: 0 0 0.5rem 0;"><b>🔑 Legenda:</b></p>
        <p style="margin: 0 0 0.5rem 0;"><b>PK</b> = Primary Key (chave primária)</p>
        <p style="margin: 0;"><b>FK</b> = Foreign Key (chave estrangeira)</p>
    </div>
    
    <div style="background: #fff3e0; border-radius: 8px; padding: 1rem; margin-top: 1rem;">
        <p style="margin: 0 0 0.5rem 0; font-weight: bold;">🔗 Relacionamentos:</p>
        <ul style="margin: 0; padding-left: 1.5rem;">
            <li><b>pedidos.usuario_id</b> &rarr; <b>usuarios.usuario_id</b></li>
            <li><b>pedidos.produto_id</b> &rarr; <b>produtos.produto_id</b></li>
            <li><b>produtos.categoria_id</b> &rarr; <b>categorias.categoria_id</b></li>
            <li><b>vendas.produto_id</b> &rarr; <b>produtos.produto_id</b></li>
        </ul>
    </div>
    `;
}

function gerarTabelasHTML() {
    // Consulta os dados das tabelas e gera HTML
    let html = `
        <h2>📊 Dados das Tabelas</h2>
        <div style="background: #f8fafd; border-radius: 8px; padding: 1rem; margin-bottom: 2rem; border-left: 4px solid #4caf50;">
            <div style="font-weight: bold; margin-bottom: 0.5rem;">🗃️ Estrutura do Banco de Dados:</div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; font-size: 0.9rem;">
                <div style="background: white; padding: 0.8rem; border-radius: 6px; text-align: center;">
                    <div style="font-size: 1.2rem; font-weight: bold; color: #2196f3;">5</div>
                    <div style="color: #666;">Tabelas</div>
                </div>
                <div style="background: white; padding: 0.8rem; border-radius: 6px; text-align: center;">
                    <div style="font-size: 1.2rem; font-weight: bold; color: #4caf50;">20</div>
                    <div style="color: #666;">Usuários</div>
                </div>
                <div style="background: white; padding: 0.8rem; border-radius: 6px; text-align: center;">
                    <div style="font-size: 1.2rem; font-weight: bold; color: #ff9800;">30</div>
                    <div style="color: #666;">Produtos</div>
                </div>
                <div style="background: white; padding: 0.8rem; border-radius: 6px; text-align: center;">
                    <div style="font-size: 1.2rem; font-weight: bold; color: #f44336;">50</div>
                    <div style="color: #666;">Pedidos</div>
                </div>
            </div>
        </div>
    `;
    
    const tabelas = [
        {nome: 'categorias', titulo: '🏷️ Categorias', descricao: 'Categorias de produtos'},
        {nome: 'usuarios', titulo: '👥 Usuários', descricao: 'Dados dos clientes'},
        {nome: 'produtos', titulo: '🛍️ Produtos', descricao: 'Catálogo de produtos'},
        {nome: 'pedidos', titulo: '📦 Pedidos', descricao: 'Pedidos realizados'},
        {nome: 'vendas', titulo: '💰 Vendas', descricao: 'Histórico de vendas'}
    ];
    
    tabelas.forEach(tab => {
        const res = db.exec(`SELECT * FROM ${tab.nome} LIMIT 10`);
        if (res.length > 0) {
            const cols = res[0].columns;
            const values = res[0].values;
            const totalRegistros = db.exec(`SELECT COUNT(*) as total FROM ${tab.nome}`)[0].values[0][0];
            
            html += `
                <div style="background: white; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-bottom: 2rem; overflow: hidden;">
                    <div style="background: linear-gradient(135deg, #4caf50, #45a049); color: white; padding: 1rem;">
                        <h3 style="margin: 0; font-size: 1.2rem; display: flex; align-items: center; gap: 0.5rem;">
                            ${tab.titulo}
                            <span style="background: rgba(255,255,255,0.2); padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem;">
                                ${totalRegistros} registros
                            </span>
                        </h3>
                        <div style="font-size: 0.9rem; opacity: 0.9; margin-top: 0.3rem;">${tab.descricao}</div>
                    </div>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse;">
                            <thead>
                                <tr style="background: #f5f5f5;">
                                    ${cols.map(c => `<th style="border: 1px solid #ddd; padding: 0.8rem; text-align: left; font-weight: bold; color: #2d3e50;">${c}</th>`).join('')}
                                </tr>
                            </thead>
                            <tbody>
                                ${values.map(row => 
                                    `<tr style="border-bottom: 1px solid #eee;">${row.map(val => 
                                        `<td style="border: 1px solid #ddd; padding: 0.8rem; color: #555;">${val}</td>`
                                    ).join('')}</tr>`
                                ).join('')}
                            </tbody>
                        </table>
                        ${totalRegistros > 10 ? `<div style="padding: 0.8rem; text-align: center; background: #f8f9fa; color: #666; font-size: 0.9rem;">Mostrando 10 de ${totalRegistros} registros</div>` : ''}
                    </div>
                </div>
            `;
        }
    });
    return html;
}

function gerarListaExerciciosHTML() {
    // Agrupar exercícios por categoria
    const exerciciosPorCategoria = {};
    exercicios.forEach((ex, idx) => {
        if (!exerciciosPorCategoria[ex.categoria]) {
            exerciciosPorCategoria[ex.categoria] = [];
        }
        exerciciosPorCategoria[ex.categoria].push({...ex, indice: idx});
    });
    
    let html = `
        <div style="max-width: 800px; margin: 0 auto;">
            <h2 style="text-align: center; color: #2d3e50; margin-bottom: 2rem;">
                📚 Lista de Exercícios SQL
            </h2>
            <div style="background: #f8fafd; border-radius: 8px; padding: 1rem; margin-bottom: 2rem; border-left: 4px solid #4caf50;">
                <div style="font-weight: bold; margin-bottom: 0.5rem;">📊 Resumo dos Exercícios:</div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                    <div style="background: white; padding: 0.8rem; border-radius: 6px; text-align: center;">
                        <div style="font-size: 1.5rem; font-weight: bold; color: #4caf50;">${exercicios.length}</div>
                        <div style="font-size: 0.9rem; color: #666;">Total de Exercícios</div>
                    </div>
                    <div style="background: white; padding: 0.8rem; border-radius: 6px; text-align: center;">
                        <div style="font-size: 1.5rem; font-weight: bold; color: #2196f3;">${Object.keys(exerciciosPorCategoria).length}</div>
                        <div style="font-size: 0.9rem; color: #666;">Categorias</div>
                    </div>
                    <div style="background: white; padding: 0.8rem; border-radius: 6px; text-align: center;">
                        <div style="font-size: 1.5rem; font-weight: bold; color: #ff9800;">${exercicios.filter(ex => ex.nivel === 'Iniciante').length}</div>
                        <div style="font-size: 0.9rem; color: #666;">Iniciante</div>
                    </div>
                    <div style="background: white; padding: 0.8rem; border-radius: 6px; text-align: center;">
                        <div style="font-size: 1.5rem; font-weight: bold; color: #f44336;">${exercicios.filter(ex => ex.nivel === 'Avançado').length}</div>
                        <div style="font-size: 0.9rem; color: #666;">Avançado</div>
                    </div>
                </div>
            </div>
    `;
    
    // Renderizar cada categoria
    Object.keys(exerciciosPorCategoria).forEach(categoria => {
        const exerciciosCategoria = exerciciosPorCategoria[categoria];
        let categoriaIcon = '📚';
        if (categoria === 'SELECT Básico') categoriaIcon = '🎯';
        else if (categoria === 'Filtros WHERE') categoriaIcon = '🔍';
        else if (categoria === 'Ordenação') categoriaIcon = '📊';
        else if (categoria.includes('JOIN')) categoriaIcon = '🔗';
        else if (categoria.includes('Agregadas')) categoriaIcon = '📈';
        else if (categoria.includes('GROUP BY')) categoriaIcon = '👥';
        else if (categoria.includes('LIKE')) categoriaIcon = '🔤';
        else if (categoria.includes('BETWEEN')) categoriaIcon = '📏';
        else if (categoria.includes('LIMIT')) categoriaIcon = '🏆';
        else if (categoria.includes('DISTINCT')) categoriaIcon = '🔍';
        else if (categoria.includes('MIN/MAX')) categoriaIcon = '💰';
        else if (categoria.includes('HAVING')) categoriaIcon = '🎯';
        else if (categoria.includes('Cálculos')) categoriaIcon = '💵';
        else if (categoria.includes('Financeiros')) categoriaIcon = '💳';
        
        html += `
            <div style="background: white; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-bottom: 2rem; overflow: hidden;">
                <div style="background: linear-gradient(135deg, #4caf50, #45a049); color: white; padding: 1rem;">
                    <h3 style="margin: 0; font-size: 1.2rem; display: flex; align-items: center; gap: 0.5rem;">
                        ${categoriaIcon} ${categoria}
                        <span style="background: rgba(255,255,255,0.2); padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem;">
                            ${exerciciosCategoria.length} exercícios
                        </span>
                    </h3>
                </div>
                <div style="padding: 1rem;">
        `;
        
        exerciciosCategoria.forEach(ex => {
            let nivelColor = '#4caf50';
            if (ex.nivel === 'Intermediário') nivelColor = '#ff9800';
            if (ex.nivel === 'Avançado') nivelColor = '#f44336';
            
            html += `
                <div style="border: 1px solid #e0e0e0; border-radius: 8px; padding: 1rem; margin-bottom: 0.8rem; transition: all 0.3s ease;" 
                     onmouseover="this.style.borderColor='#4caf50'; this.style.backgroundColor='#f8fafd';" 
                     onmouseout="this.style.borderColor='#e0e0e0'; this.style.backgroundColor='white';">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem;">
                        <div style="flex: 1;">
                            <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                                <button class='btn-ir-exercicio' data-idx='${ex.indice}' 
                                        style='padding:0.4rem 1rem;border-radius:6px;border:1px solid #4caf50;background:#fff;color:#2d3e50;cursor:pointer;font-weight:bold;font-size:0.9rem;'>
                                    Exercício ${ex.indice+1}
                                </button>
                                <span style="background: ${nivelColor}; color: white; padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem; font-weight: bold;">
                                    ${ex.nivel}
                                </span>
                            </div>
                            <div style="font-weight: 500; color: #2d3e50; line-height: 1.4;">
                                ${ex.enunciado}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
        
        html += `
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    
    setTimeout(() => {
        document.querySelectorAll('.btn-ir-exercicio').forEach(btn => {
            btn.onclick = function() {
                exercicioAtual = parseInt(this.getAttribute('data-idx'));
                mostrarSecao('exercicios');
                mostrarExercicio(true);
            };
        });
    }, 50);
    
    return html;
}

// === FUNÇÕES DO SIMULADO ===

// Sistema de gamificação e pontuação
let pontosSimulado = 0;
let nivelAtual = 1;
let conquistas = [];
let questoesRespondidas = 0;
let questoesCorretas = 0;
let streakAtual = 0;
let melhorStreak = 0;

// Sistema de repetição espaçada
let questoesParaRevisao = [];
let dificuldadeQuestoes = {}; // 0=fácil, 1=médio, 2=difícil

function definirQuestoesSimulado() {
    questoesSimulado = [
        // ========== SELECT BÁSICO (Conceitos Fundamentais) ==========
        {
            categoria: 'SELECT Básico',
            dificuldade: 0,
            tipo: 'conceito',
            enunciado: "🎯 Qual comando SQL é usado para selecionar todos os registros de uma tabela?",
            opcoes: [
                "SELECT * FROM tabela",
                "GET * FROM tabela", 
                "FIND * FROM tabela",
                "CHOOSE * FROM tabela"
            ],
            correta: 0,
            explicacao: "✅ SELECT * FROM tabela seleciona todas as colunas (*) de uma tabela específica. O asterisco (*) é um wildcard que representa todas as colunas.",
            conceitos: ['SELECT', 'SELECT *', 'FROM'],
            pontos: 10
        },
        {
            categoria: 'SELECT Básico',
            dificuldade: 0,
            tipo: 'sintaxe',
            enunciado: "📋 Como selecionar apenas colunas específicas de uma tabela?",
            opcoes: [
                "SELECT (nome, idade) FROM tabela",
                "SELECT nome, idade FROM tabela",
                "CHOOSE nome, idade FROM tabela",
                "GET nome, idade FROM tabela"
            ],
            correta: 1,
            explicacao: "✅ SELECT seguido das colunas desejadas (separadas por vírgula) permite selecionar apenas as colunas específicas. Isso é mais eficiente que SELECT *.",
            conceitos: ['SELECT', 'Colunas específicas', 'Sintaxe SQL'],
            pontos: 10
        },
        {
            categoria: 'SELECT Básico',
            dificuldade: 1,
            tipo: 'caso-real',
            enunciado: "🏪 Em um e-commerce, você precisa listar apenas o nome e preço dos produtos. Qual query usar?",
            opcoes: [
                "SELECT * FROM produtos",
                "SELECT nome, preco FROM produtos",
                "SELECT (nome, preco) FROM produtos",
                "GET nome, preco FROM produtos"
            ],
            correta: 1,
            explicacao: "✅ SELECT nome, preco FROM produtos é mais eficiente que SELECT * pois busca apenas os dados necessários, economizando recursos.",
            conceitos: ['Performance', 'Colunas específicas', 'Caso real'],
            pontos: 15
        },
        // ========== FILTROS WHERE (Busca e Filtragem) ==========
        {
            categoria: 'Filtros WHERE',
            dificuldade: 0,
            tipo: 'conceito',
            enunciado: "🔍 Qual palavra-chave é usada para filtrar registros em SQL?",
            opcoes: [
                "FILTER",
                "WHERE", 
                "SEARCH",
                "FIND"
            ],
            correta: 1,
            explicacao: "✅ WHERE é usado para filtrar registros baseado em condições específicas. É uma das cláusulas mais importantes do SQL.",
            conceitos: ['WHERE', 'Filtros', 'Condições'],
            pontos: 10
        },
        {
            categoria: 'Filtros WHERE',
            dificuldade: 1,
            tipo: 'sintaxe',
            enunciado: "💰 Como filtrar produtos com preço maior que R$ 100?",
            opcoes: [
                "WHERE preco GREATER THAN 100",
                "WHERE preco > 100",
                "WHERE preco IS ABOVE 100",
                "WHERE preco BIGGER 100"
            ],
            correta: 1,
            explicacao: "✅ Usamos o operador > para comparar valores maiores que um número específico. Operadores comuns: =, >, <, >=, <=, !=, <>",
            conceitos: ['WHERE', 'Operadores', 'Comparação numérica'],
            pontos: 12
        },
        {
            categoria: 'Filtros WHERE',
            dificuldade: 1,
            tipo: 'caso-real',
            enunciado: "🏪 Em um sistema de vendas, como encontrar clientes de São Paulo?",
            opcoes: [
                "WHERE cidade LIKE São Paulo",
                "WHERE cidade = 'São Paulo'",
                "WHERE cidade CONTAINS São Paulo",
                "WHERE cidade IS São Paulo"
            ],
            correta: 1,
            explicacao: "✅ WHERE cidade = 'São Paulo' usa aspas simples para strings. Sempre use aspas para valores de texto!",
            conceitos: ['WHERE', 'Strings', 'Aspas'],
            pontos: 15
        },
        {
            categoria: 'Filtros WHERE',
            dificuldade: 2,
            tipo: 'caso-real',
            enunciado: "📊 Como encontrar usuários com idade entre 25 e 35 anos?",
            opcoes: [
                "WHERE idade BETWEEN 25 AND 35",
                "WHERE idade >= 25 AND idade <= 35",
                "Ambas as opções estão corretas",
                "WHERE idade FROM 25 TO 35"
            ],
            correta: 2,
            explicacao: "✅ Ambas estão corretas! BETWEEN é mais legível, mas AND é mais flexível para condições complexas.",
            conceitos: ['WHERE', 'BETWEEN', 'AND', 'Intervalos'],
            pontos: 20
        },
        // ========== FUNÇÕES DE AGREGAÇÃO (Análise de Dados) ==========
        {
            categoria: 'Funções Agregadas',
            dificuldade: 0,
            tipo: 'conceito',
            enunciado: "📊 Para contar o número de registros em uma tabela, qual função usamos?",
            opcoes: [
                "SUM()",
                "COUNT()", 
                "TOTAL()",
                "NUM()"
            ],
            correta: 1,
            explicacao: "✅ COUNT() conta o número de registros em uma tabela ou grupo. COUNT(*) conta todas as linhas, COUNT(coluna) ignora NULLs.",
            conceitos: ['COUNT', 'Funções agregadas', 'Contagem'],
            pontos: 10
        },
        {
            categoria: 'Funções Agregadas',
            dificuldade: 0,
            tipo: 'conceito',
            enunciado: "📈 Qual função calcula a média dos valores em uma coluna?",
            opcoes: [
                "AVERAGE()",
                "MEAN()",
                "AVG()",
                "MED()"
            ],
            correta: 2,
            explicacao: "✅ AVG() calcula a média aritmética dos valores em uma coluna numérica. Outras funções: SUM (soma), MIN (mínimo), MAX (máximo).",
            conceitos: ['AVG', 'Média', 'Funções agregadas'],
            pontos: 10
        },
        {
            categoria: 'Funções Agregadas',
            dificuldade: 1,
            tipo: 'caso-real',
            enunciado: "💰 Em um relatório financeiro, como calcular o faturamento total?",
            opcoes: [
                "COUNT(valor_venda) FROM vendas",
                "SUM(valor_venda) FROM vendas",
                "AVG(valor_venda) FROM vendas",
                "MAX(valor_venda) FROM vendas"
            ],
            correta: 1,
            explicacao: "✅ SUM(valor_venda) soma todos os valores de vendas para obter o faturamento total da empresa.",
            conceitos: ['SUM', 'Caso real', 'Faturamento'],
            pontos: 15
        },
        // ========== ORDENAÇÃO ORDER BY (Organização de Dados) ==========
        {
            categoria: 'Ordenação ORDER BY',
            dificuldade: 0,
            tipo: 'sintaxe',
            enunciado: "📊 Qual é a sintaxe correta para ordenar resultados em ordem decrescente?",
            opcoes: [
                "ORDER BY coluna ASC",
                "ORDER BY coluna DESC", 
                "SORT BY coluna HIGH",
                "ARRANGE BY coluna DOWN"
            ],
            correta: 1,
            explicacao: "✅ ORDER BY coluna DESC ordena os resultados em ordem decrescente (maior para menor). ASC = crescente, DESC = decrescente.",
            conceitos: ['ORDER BY', 'DESC', 'Ordenação'],
            pontos: 10
        },
        {
            categoria: 'Ordenação ORDER BY',
            dificuldade: 1,
            tipo: 'sintaxe',
            enunciado: "📋 Como ordenar por múltiplas colunas?",
            opcoes: [
                "ORDER BY coluna1, coluna2",
                "SORT BY coluna1 AND coluna2",
                "ORDER coluna1, ORDER coluna2",
                "ARRANGE BY coluna1 & coluna2"
            ],
            correta: 0,
            explicacao: "✅ Para ordenar por múltiplas colunas, listamos as colunas separadas por vírgula após ORDER BY. Ordenação múltipla!",
            conceitos: ['ORDER BY', 'Ordenação múltipla', 'Sintaxe'],
            pontos: 12
        },
        {
            categoria: 'Ordenação ORDER BY',
            dificuldade: 1,
            tipo: 'caso-real',
            enunciado: "🏪 Como listar produtos do mais caro para o mais barato?",
            opcoes: [
                "SELECT * FROM produtos ORDER BY preco ASC",
                "SELECT * FROM produtos ORDER BY preco DESC",
                "SELECT * FROM produtos SORT BY preco HIGH",
                "SELECT * FROM produtos ARRANGE BY preco DOWN"
            ],
            correta: 1,
            explicacao: "✅ ORDER BY preco DESC ordena do maior para o menor preço. DESC = decrescente (mais caro primeiro).",
            conceitos: ['ORDER BY', 'DESC', 'Caso real'],
            pontos: 15
        },
        // ========== JOINS (Relacionamentos entre Tabelas) ==========
        {
            categoria: 'INNER JOIN',
            dificuldade: 1,
            tipo: 'conceito',
            enunciado: "🔗 Qual tipo de JOIN retorna apenas registros que têm correspondência em ambas as tabelas?",
            opcoes: [
                "LEFT JOIN",
                "RIGHT JOIN", 
                "INNER JOIN",
                "OUTER JOIN"
            ],
            correta: 2,
            explicacao: "✅ INNER JOIN retorna apenas registros que têm correspondência em ambas as tabelas. É o JOIN mais comum.",
            conceitos: ['INNER JOIN', 'Relacionamentos', 'Correspondência'],
            pontos: 12
        },
        {
            categoria: 'INNER JOIN',
            dificuldade: 2,
            tipo: 'sintaxe',
            enunciado: "🔗 Como conectar três tabelas usando INNER JOIN?",
            opcoes: [
                "FROM tabela1 INNER JOIN tabela2 INNER JOIN tabela3",
                "FROM tabela1, tabela2, tabela3 INNER JOIN",
                "FROM tabela1 INNER JOIN tabela2 ON condição1 INNER JOIN tabela3 ON condição2",
                "INNER JOIN tabela1, tabela2, tabela3 WHERE condições"
            ],
            correta: 2,
            explicacao: "✅ Para juntar três tabelas, encadeamos os INNER JOINs com suas respectivas condições ON. Cada JOIN precisa de sua condição.",
            conceitos: ['INNER JOIN', 'JOIN múltiplo', '3 tabelas'],
            pontos: 18
        },
        {
            categoria: 'LEFT JOIN',
            dificuldade: 1,
            tipo: 'conceito',
            enunciado: "👥 O que o LEFT JOIN retorna quando não há correspondência na tabela da direita?",
            opcoes: [
                "Erro",
                "NULL",
                "Ignora o registro",
                "Zero"
            ],
            correta: 1,
            explicacao: "✅ LEFT JOIN retorna NULL para campos da tabela da direita quando não há correspondência. Mantém todos os registros da esquerda.",
            conceitos: ['LEFT JOIN', 'NULL', 'Outer JOINs'],
            pontos: 12
        },
        {
            categoria: 'LEFT JOIN',
            dificuldade: 1,
            tipo: 'conceito',
            enunciado: "🔍 Qual a principal diferença entre INNER JOIN e LEFT JOIN?",
            opcoes: [
                "LEFT JOIN é mais rápido",
                "INNER JOIN aceita mais condições",
                "LEFT JOIN mantém todos os registros da tabela da esquerda",
                "Não há diferença significativa"
            ],
            correta: 2,
            explicacao: "✅ LEFT JOIN mantém todos os registros da tabela da esquerda, mesmo sem correspondência na direita. INNER JOIN só mostra correspondências.",
            conceitos: ['LEFT JOIN', 'INNER JOIN', 'Diferenças'],
            pontos: 15
        },
        // ========== GROUP BY (Agrupamento de Dados) ==========
        {
            categoria: 'GROUP BY',
            dificuldade: 1,
            tipo: 'conceito',
            enunciado: "👥 Para agrupar registros por uma coluna, usamos:",
            opcoes: [
                "GROUP BY",
                "CLUSTER BY", 
                "CATEGORIZE BY",
                "CLASSIFY BY"
            ],
            correta: 0,
            explicacao: "✅ GROUP BY agrupa registros que têm o mesmo valor em uma ou mais colunas. Essencial para relatórios e estatísticas.",
            conceitos: ['GROUP BY', 'Agrupamento', 'Relatórios'],
            pontos: 12
        },
        {
            categoria: 'GROUP BY',
            dificuldade: 2,
            tipo: 'conceito',
            enunciado: "🎯 Qual cláusula deve ser usada com GROUP BY para filtrar grupos?",
            opcoes: [
                "WHERE",
                "HAVING",
                "FILTER",
                "IF"
            ],
            correta: 1,
            explicacao: "✅ HAVING é usado para filtrar grupos após o GROUP BY, enquanto WHERE filtra antes do agrupamento. HAVING funciona com funções agregadas.",
            conceitos: ['HAVING', 'GROUP BY', 'Filtros de grupo'],
            pontos: 15
        },
        {
            categoria: 'GROUP BY',
            dificuldade: 2,
            tipo: 'caso-real',
            enunciado: "📊 Como contar quantos pedidos cada cliente fez?",
            opcoes: [
                "SELECT cliente, COUNT(*) FROM pedidos",
                "SELECT cliente, COUNT(*) FROM pedidos GROUP BY cliente",
                "SELECT cliente, SUM(*) FROM pedidos GROUP BY cliente",
                "SELECT cliente, COUNT(*) FROM pedidos WHERE cliente"
            ],
            correta: 1,
            explicacao: "✅ GROUP BY cliente agrupa por cliente, COUNT(*) conta pedidos por grupo. Resultado: quantos pedidos cada cliente fez.",
            conceitos: ['GROUP BY', 'COUNT', 'Caso real'],
            pontos: 18
        },
        // ========== DISTINCT (Valores Únicos) ==========
        {
            categoria: 'DISTINCT',
            dificuldade: 0,
            tipo: 'conceito',
            enunciado: "🔍 Para retornar apenas valores únicos de uma coluna, usamos:",
            opcoes: [
                "UNIQUE",
                "DISTINCT",
                "DIFFERENT",
                "SINGLES"
            ],
            correta: 1,
            explicacao: "✅ DISTINCT elimina duplicatas e retorna apenas valores únicos de uma coluna. Muito útil para análise de dados.",
            conceitos: ['DISTINCT', 'Valores únicos', 'Eliminar duplicatas'],
            pontos: 10
        },
        {
            categoria: 'DISTINCT',
            dificuldade: 1,
            tipo: 'sintaxe',
            enunciado: "📊 Como contar valores únicos em uma coluna?",
            opcoes: [
                "COUNT(UNIQUE coluna)",
                "COUNT(DISTINCT coluna)",
                "DISTINCT COUNT(coluna)",
                "SUM(DISTINCT coluna)"
            ],
            correta: 1,
            explicacao: "✅ COUNT(DISTINCT coluna) conta quantos valores únicos existem na coluna. Combina contagem com eliminação de duplicatas.",
            conceitos: ['COUNT', 'DISTINCT', 'Sintaxe'],
            pontos: 12
        },
        {
            categoria: 'DISTINCT',
            dificuldade: 1,
            tipo: 'caso-real',
            enunciado: "🏪 Como listar todas as cidades diferentes onde há clientes?",
            opcoes: [
                "SELECT cidade FROM clientes",
                "SELECT DISTINCT cidade FROM clientes",
                "SELECT UNIQUE cidade FROM clientes",
                "SELECT DIFFERENT cidade FROM clientes"
            ],
            correta: 1,
            explicacao: "✅ SELECT DISTINCT cidade FROM clientes mostra apenas cidades únicas, eliminando repetições. Útil para análise geográfica.",
            conceitos: ['DISTINCT', 'Caso real', 'Análise geográfica'],
            pontos: 15
        },
        // ========== LIMIT e TOP (Limitação de Resultados) ==========
        {
            categoria: 'LIMIT e TOP',
            dificuldade: 1,
            tipo: 'conceito',
            enunciado: "🏆 Como mostrar apenas os 5 primeiros resultados?",
            opcoes: [
                "SELECT TOP 5 * FROM tabela",
                "SELECT * FROM tabela LIMIT 5",
                "SELECT * FROM tabela FIRST 5",
                "Ambas as duas primeiras opções estão corretas"
            ],
            correta: 3,
            explicacao: "✅ LIMIT (MySQL, PostgreSQL) e TOP (SQL Server) fazem a mesma coisa: limitam o número de resultados. Sintaxe varia por SGBD.",
            conceitos: ['LIMIT', 'TOP', 'Limitação'],
            pontos: 12
        },
        {
            categoria: 'LIMIT e TOP',
            dificuldade: 1,
            tipo: 'caso-real',
            enunciado: "📊 Como mostrar os 3 produtos mais caros?",
            opcoes: [
                "SELECT * FROM produtos ORDER BY preco DESC LIMIT 3",
                "SELECT * FROM produtos ORDER BY preco ASC LIMIT 3",
                "SELECT * FROM produtos LIMIT 3 ORDER BY preco DESC",
                "SELECT * FROM produtos SORT BY preco HIGH LIMIT 3"
            ],
            correta: 0,
            explicacao: "✅ ORDER BY preco DESC ordena do maior para menor, LIMIT 3 pega apenas os 3 primeiros. Ordem: primeiro ORDER BY, depois LIMIT.",
            conceitos: ['LIMIT', 'ORDER BY', 'Caso real'],
            pontos: 15
        },
        // ========== CÁLCULOS AVANÇADOS (Matemática e Análise) ==========
        {
            categoria: 'Cálculos Avançados',
            dificuldade: 2,
            tipo: 'caso-real',
            enunciado: "💰 Como calcular o valor total de um pedido (quantidade × preço)?",
            opcoes: [
                "SELECT quantidade + preco FROM pedidos",
                "SELECT quantidade * preco FROM pedidos",
                "SELECT quantidade / preco FROM pedidos",
                "SELECT quantidade - preco FROM pedidos"
            ],
            correta: 1,
            explicacao: "✅ quantidade * preco multiplica os valores. Para valor total: quantidade × preço unitário = valor total do item.",
            conceitos: ['Multiplicação', 'Cálculos', 'Caso real'],
            pontos: 18
        },
        {
            categoria: 'Cálculos Avançados',
            dificuldade: 2,
            tipo: 'caso-real',
            enunciado: "📈 Como calcular o ticket médio por cliente?",
            opcoes: [
                "SELECT AVG(valor_total) FROM pedidos",
                "SELECT cliente, AVG(valor_total) FROM pedidos GROUP BY cliente",
                "SELECT cliente, SUM(valor_total) FROM pedidos GROUP BY cliente",
                "SELECT cliente, COUNT(valor_total) FROM pedidos GROUP BY cliente"
            ],
            correta: 1,
            explicacao: "✅ GROUP BY cliente agrupa por cliente, AVG(valor_total) calcula a média de pedidos por cliente. Resultado: ticket médio por cliente.",
            conceitos: ['AVG', 'GROUP BY', 'Ticket médio'],
            pontos: 20
        },
        // ========== CONCEITOS AVANÇADOS ==========
        {
            categoria: 'Conceitos Avançados',
            dificuldade: 2,
            tipo: 'conceito',
            enunciado: "🔑 O que é uma PRIMARY KEY?",
            opcoes: [
                "Uma chave que pode ser duplicada",
                "Uma chave que identifica unicamente cada registro",
                "Uma chave que pode ser nula",
                "Uma chave temporária"
            ],
            correta: 1,
            explicacao: "✅ PRIMARY KEY identifica unicamente cada registro em uma tabela. Não pode ser nula nem duplicada. É a chave principal.",
            conceitos: ['PRIMARY KEY', 'Chaves', 'Identificação única'],
            pontos: 15
        },
        {
            categoria: 'Conceitos Avançados',
            dificuldade: 2,
            tipo: 'conceito',
            enunciado: "🔗 O que é uma FOREIGN KEY?",
            opcoes: [
                "Uma chave que não pode ser nula",
                "Uma chave que referencia uma PRIMARY KEY de outra tabela",
                "Uma chave temporária",
                "Uma chave que pode ser duplicada"
            ],
            correta: 1,
            explicacao: "✅ FOREIGN KEY cria relacionamento entre tabelas, referenciando uma PRIMARY KEY de outra tabela. Mantém integridade referencial.",
            conceitos: ['FOREIGN KEY', 'Relacionamentos', 'Integridade referencial'],
            pontos: 15
        },
        {
            categoria: 'Conceitos Avançados',
            dificuldade: 1,
            tipo: 'sintaxe',
            enunciado: "✏️ Para atualizar dados em uma tabela existente, usamos:",
            opcoes: [
                "CHANGE",
                "UPDATE", 
                "MODIFY",
                "EDIT"
            ],
            correta: 1,
            explicacao: "✅ UPDATE é usado para modificar dados existentes em uma tabela. Sintaxe: UPDATE tabela SET coluna = valor WHERE condição.",
            conceitos: ['UPDATE', 'DML', 'Modificação de dados'],
            pontos: 12
        }
    ];
}

function mostrarTelaInicioSimulado() {
    // Resetar estatísticas de gamificação
    pontosSimulado = 0;
    questoesRespondidas = 0;
    questoesCorretas = 0;
    streakAtual = 0;
    conquistas = [];
    
    document.getElementById('simulado-inicio').style.display = 'block';
    document.getElementById('simulado-questao').style.display = 'none';
    document.getElementById('simulado-resultado').style.display = 'none';
    
    // Atualizar informações do simulado
    atualizarInfoSimulado();
}

function atualizarInfoSimulado() {
    const infoHTML = `
        <div class="simulado-info">
            <div class="info-item">
                <div class="info-icon">📚</div>
                <div>
                    <strong>${questoesSimulado.length} Questões</strong>
                    <div>Cobrindo toda a teoria estudada</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-icon">⏱️</div>
                <div>
                    <strong>15 minutos</strong>
                    <div>Tempo para completar</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-icon">🎯</div>
                <div>
                    <strong>Múltiplas Categorias</strong>
                    <div>SELECT, WHERE, JOINs, GROUP BY, etc.</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-icon">🏆</div>
                <div>
                    <strong>Sistema de Pontos</strong>
                    <div>Gamificação para melhor aprendizado</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-icon">🧠</div>
                <div>
                    <strong>Técnicas de Aprendizagem</strong>
                    <div>Repetição espaçada e casos reais</div>
                </div>
            </div>
        </div>
    `;
    
    const infoContainer = document.querySelector('#simulado-inicio .simulado-info');
    if (infoContainer) {
        infoContainer.innerHTML = infoHTML;
    }
}

function iniciarSimulado() {
    // Resetar variáveis
    questaoSimuladoAtual = 0;
    respostasSimulado = [];
    tempoSimulado = 900; // 15 minutos
    simuladoIniciado = true;
    
    // Embaralhar questões
    questoesSimulado = embaralharArray([...questoesSimulado]);
    
    // Mostrar primeira questão
    document.getElementById('simulado-inicio').style.display = 'none';
    document.getElementById('simulado-questao').style.display = 'block';
    document.getElementById('simulado-resultado').style.display = 'none';
    
    mostrarQuestaoSimulado();
    iniciarTimer();
}

function embaralharArray(array) {
    const novoArray = [...array];
    for (let i = novoArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [novoArray[i], novoArray[j]] = [novoArray[j], novoArray[i]];
    }
    return novoArray;
}

function mostrarQuestaoSimulado() {
    const questao = questoesSimulado[questaoSimuladoAtual];
    
    // Atualizar header
    document.getElementById('questao-atual').textContent = questaoSimuladoAtual + 1;
    document.getElementById('total-questoes').textContent = questoesSimulado.length;
    
    // Atualizar barra de progresso
    const progresso = ((questaoSimuladoAtual + 1) / questoesSimulado.length) * 100;
    document.getElementById('progress-fill').style.width = progresso + '%';
    
    // Mostrar enunciado
    document.getElementById('questao-enunciado').textContent = questao.enunciado;
    
    // Mostrar opções
    const opcoesContainer = document.getElementById('questao-opcoes');
    opcoesContainer.innerHTML = '';
    
    questao.opcoes.forEach((opcao, index) => {
        const button = document.createElement('button');
        button.className = 'opcao';
        button.textContent = opcao;
        button.onclick = () => selecionarOpcao(index);
        opcoesContainer.appendChild(button);
    });
    
    // Configurar botão próxima questão
    const btnProxima = document.getElementById('btn-proxima-questao');
    if (questaoSimuladoAtual === questoesSimulado.length - 1) {
        btnProxima.textContent = 'Finalizar Simulado';
    } else {
        btnProxima.textContent = 'Próxima Questão';
    }
}

function selecionarOpcao(index) {
    // Remover seleção anterior
    document.querySelectorAll('.opcao').forEach(btn => btn.classList.remove('selected'));
    
    // Selecionar nova opção
    document.querySelectorAll('.opcao')[index].classList.add('selected');
    
    // Salvar resposta
    respostasSimulado[questaoSimuladoAtual] = index;
}

// Funções de gamificação
function calcularPontos(questao, acertou, tempoGasto = 0) {
    let pontos = acertou ? questao.pontos : 0;
    
    // Bônus por dificuldade
    if (acertou && questao.dificuldade === 2) {
        pontos = Math.floor(pontos * 1.5); // 50% mais pontos para questões difíceis
    }
    
    // Bônus por streak
    if (acertou && streakAtual > 0) {
        pontos += Math.floor(pontos * 0.1 * streakAtual); // 10% por streak
    }
    
    // Bônus por velocidade (se responder rápido)
    if (acertou && tempoGasto < 10) {
        pontos += Math.floor(pontos * 0.2); // 20% bônus por velocidade
    }
    
    return pontos;
}

function verificarConquistas() {
    const novasConquistas = [];
    
    // Conquista: Primeira resposta correta
    if (questoesCorretas === 1 && !conquistas.includes('primeira_acertou')) {
        novasConquistas.push({
            id: 'primeira_acertou',
            nome: '🎯 Primeiro Acerto',
            descricao: 'Parabéns! Você acertou sua primeira questão!'
        });
    }
    
    // Conquista: Streak de 3
    if (streakAtual === 3 && !conquistas.includes('streak_3')) {
        novasConquistas.push({
            id: 'streak_3',
            nome: '🔥 Sequência de 3',
            descricao: 'Você acertou 3 questões seguidas!'
        });
    }
    
    // Conquista: Streak de 5
    if (streakAtual === 5 && !conquistas.includes('streak_5')) {
        novasConquistas.push({
            id: 'streak_5',
            nome: '⚡ Sequência de 5',
            descricao: 'Incrível! 5 acertos consecutivos!'
        });
    }
    
    // Conquista: 50% de acertos
    if (questoesRespondidas >= 10 && questoesCorretas / questoesRespondidas >= 0.5 && !conquistas.includes('metade_acertou')) {
        novasConquistas.push({
            id: 'metade_acertou',
            nome: '📊 50% de Acertos',
            descricao: 'Você acertou pelo menos metade das questões!'
        });
    }
    
    // Conquista: 80% de acertos
    if (questoesRespondidas >= 10 && questoesCorretas / questoesRespondidas >= 0.8 && !conquistas.includes('oitenta_acertou')) {
        novasConquistas.push({
            id: 'oitenta_acertou',
            nome: '🏆 80% de Acertos',
            descricao: 'Excelente! Você está dominando SQL!'
        });
    }
    
    // Adicionar novas conquistas
    novasConquistas.forEach(conquista => {
        conquistas.push(conquista.id);
        mostrarConquista(conquista);
    });
    
    return novasConquistas;
}

function mostrarConquista(conquista) {
    // Criar notificação de conquista
    const notificacao = document.createElement('div');
    notificacao.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4caf50, #45a049);
        color: white;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideIn 0.5s ease-out;
        max-width: 300px;
    `;
    
    notificacao.innerHTML = `
        <div style="font-weight: bold; margin-bottom: 0.5rem;">${conquista.nome}</div>
        <div style="font-size: 0.9rem;">${conquista.descricao}</div>
    `;
    
    document.body.appendChild(notificacao);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notificacao.style.animation = 'slideOut 0.5s ease-out';
        setTimeout(() => {
            if (notificacao.parentNode) {
                notificacao.parentNode.removeChild(notificacao);
            }
        }, 500);
    }, 3000);
}

function proximaQuestaoSimulado() {
    const questao = questoesSimulado[questaoSimuladoAtual];
    const respostaSelecionada = respostasSimulado[questaoSimuladoAtual];
    
    // Verificar se há resposta selecionada
    if (respostaSelecionada === undefined) {
        alert('Por favor, selecione uma resposta antes de continuar.');
        return;
    }
    
    // Verificar se acertou
    const acertou = respostaSelecionada === questao.correta;
    const tempoGasto = 0; // Pode ser implementado com timestamp
    
    // Atualizar estatísticas
    questoesRespondidas++;
    if (acertou) {
        questoesCorretas++;
        streakAtual++;
        if (streakAtual > melhorStreak) {
            melhorStreak = streakAtual;
        }
    } else {
        streakAtual = 0;
    }
    
    // Calcular pontos
    const pontosGanhos = calcularPontos(questao, acertou, tempoGasto);
    pontosSimulado += pontosGanhos;
    
    // Verificar conquistas
    verificarConquistas();
    
    // Mostrar feedback imediato
    mostrarFeedbackQuestao(questao, acertou, pontosGanhos);
    
    questaoSimuladoAtual++;
    
    if (questaoSimuladoAtual >= questoesSimulado.length) {
        setTimeout(() => finalizarSimulado(), 2000);
    } else {
        setTimeout(() => mostrarQuestaoSimulado(), 2000);
    }
}

function mostrarFeedbackQuestao(questao, acertou, pontosGanhos) {
    // Criar overlay de feedback
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    `;
    
    const feedback = document.createElement('div');
    feedback.style.cssText = `
        background: ${acertou ? 'linear-gradient(135deg, #4caf50, #45a049)' : 'linear-gradient(135deg, #f44336, #d32f2f)'};
        color: white;
        padding: 2rem;
        border-radius: 12px;
        text-align: center;
        max-width: 500px;
        margin: 1rem;
    `;
    
    const icon = acertou ? '✅' : '❌';
    const titulo = acertou ? 'Parabéns!' : 'Ops!';
    const pontosTexto = acertou ? `+${pontosGanhos} pontos` : '0 pontos';
    
    feedback.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 1rem;">${icon}</div>
        <h3 style="margin: 0 0 1rem 0; font-size: 1.5rem;">${titulo}</h3>
        <div style="margin-bottom: 1rem; font-size: 1.1rem;">${pontosTexto}</div>
        <div style="background: rgba(255,255,255,0.2); padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
            <strong>Explicação:</strong><br>
            ${questao.explicacao}
        </div>
        <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
            <div style="background: rgba(255,255,255,0.2); padding: 0.5rem 1rem; border-radius: 6px;">
                <strong>Acertos:</strong> ${questoesCorretas}/${questoesRespondidas}
            </div>
            <div style="background: rgba(255,255,255,0.2); padding: 0.5rem 1rem; border-radius: 6px;">
                <strong>Streak:</strong> ${streakAtual}
            </div>
            <div style="background: rgba(255,255,255,0.2); padding: 0.5rem 1rem; border-radius: 6px;">
                <strong>Pontos:</strong> ${pontosSimulado}
            </div>
        </div>
    `;
    
    overlay.appendChild(feedback);
    document.body.appendChild(overlay);
    
    // Remover após 2 segundos
    setTimeout(() => {
        document.body.removeChild(overlay);
    }, 2000);
}

function iniciarTimer() {
    timerInterval = setInterval(() => {
        tempoSimulado--;
        atualizarTimer();
        
        if (tempoSimulado <= 0) {
            finalizarSimulado();
        }
    }, 1000);
}

function atualizarTimer() {
    const minutos = Math.floor(tempoSimulado / 60);
    const segundos = tempoSimulado % 60;
    const tempoFormatado = `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
    
    document.getElementById('timer').textContent = tempoFormatado;
    
    // Mudar cor quando tempo estiver acabando
    if (tempoSimulado <= 300) { // 5 minutos
        document.getElementById('timer').style.color = '#f44336';
    }
}

function finalizarSimulado() {
    clearInterval(timerInterval);
    simuladoIniciado = false;
    
    // Calcular resultados
    const resultados = calcularResultados();
    
    // Mostrar tela de resultados
    document.getElementById('simulado-questao').style.display = 'none';
    document.getElementById('simulado-resultado').style.display = 'block';
    
    mostrarResultados(resultados);
}

function calcularResultados() {
    let acertos = 0;
    const detalhes = [];
    
    questoesSimulado.forEach((questao, index) => {
        const respostaUsuario = respostasSimulado[index];
        const respostaCorreta = questao.correta;
        const acertou = respostaUsuario === respostaCorreta;
        
        if (acertou) acertos++;
        
        detalhes.push({
            numero: index + 1,
            acertou: acertou,
            respostaUsuario: respostaUsuario,
            respostaCorreta: respostaCorreta,
            explicacao: questao.explicacao
        });
    });
    
    const erros = questoesSimulado.length - acertos;
    const percentual = Math.round((acertos / questoesSimulado.length) * 100);
    
    return {
        acertos,
        erros,
        percentual,
        detalhes
    };
}

function mostrarResultados(resultados) {
    // Atualizar estatísticas básicas
    document.getElementById('total-acertos').textContent = resultados.acertos;
    document.getElementById('total-erros').textContent = resultados.erros;
    document.getElementById('percentual-acerto').textContent = resultados.percentual + '%';
    
    // Adicionar estatísticas de gamificação
    const statsContainer = document.querySelector('.resultado-stats');
    if (statsContainer) {
        const gamificacaoHTML = `
            <div class="stat-card pontos">
                <div class="stat-number">${pontosSimulado}</div>
                <div class="stat-label">Pontos Totais</div>
            </div>
            <div class="stat-card streak">
                <div class="stat-number">${melhorStreak}</div>
                <div class="stat-label">Melhor Streak</div>
            </div>
            <div class="stat-card conquistas">
                <div class="stat-number">${conquistas.length}</div>
                <div class="stat-label">Conquistas</div>
            </div>
        `;
        statsContainer.innerHTML += gamificacaoHTML;
    }
    
    // Mostrar conquistas obtidas
    if (conquistas.length > 0) {
        const conquistasHTML = `
            <div style="background: #f8fafd; border-radius: 8px; padding: 1rem; margin: 1rem 0;">
                <h4 style="color: #4caf50; margin: 0 0 1rem 0;">🏆 Conquistas Desbloqueadas:</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                    ${conquistas.map(id => {
                        const conquista = getConquistaById(id);
                        return `<span style="background: #4caf50; color: white; padding: 0.3rem 0.8rem; border-radius: 12px; font-size: 0.9rem;">${conquista.nome}</span>`;
                    }).join('')}
                </div>
            </div>
        `;
        
        const resultadoHeader = document.querySelector('.resultado-header');
        if (resultadoHeader) {
            resultadoHeader.insertAdjacentHTML('afterend', conquistasHTML);
        }
    }
    
    // Adicionar análise de performance
    const analiseHTML = `
        <div style="background: #e8f5e8; border-radius: 8px; padding: 1rem; margin: 1rem 0;">
            <h4 style="color: #2e7d32; margin: 0 0 1rem 0;">📊 Análise de Performance:</h4>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                <div style="background: white; padding: 1rem; border-radius: 6px; text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: bold; color: #4caf50;">${resultados.percentual}%</div>
                    <div style="color: #666; font-size: 0.9rem;">Taxa de Acerto</div>
                </div>
                <div style="background: white; padding: 1rem; border-radius: 6px; text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: bold; color: #2196f3;">${pontosSimulado}</div>
                    <div style="color: #666; font-size: 0.9rem;">Pontos Obtidos</div>
                </div>
                <div style="background: white; padding: 1rem; border-radius: 6px; text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: bold; color: #ff9800;">${melhorStreak}</div>
                    <div style="color: #666; font-size: 0.9rem;">Maior Sequência</div>
                </div>
            </div>
        </div>
    `;
    
    const resultadoHeader = document.querySelector('.resultado-header');
    if (resultadoHeader) {
        resultadoHeader.insertAdjacentHTML('afterend', analiseHTML);
    }
    
    // Mostrar detalhes das questões
    const listaResultados = document.getElementById('lista-resultados');
    listaResultados.innerHTML = '';
    
    resultados.detalhes.forEach((detalhe, index) => {
        const questao = questoesSimulado[index];
        const item = document.createElement('div');
        item.className = `resultado-item ${detalhe.acertou ? 'correct' : 'incorrect'}`;
        
        const status = detalhe.acertou ? '✅' : '❌';
        const questaoTexto = `Questão ${detalhe.numero}`;
        const categoria = questao ? questao.categoria : 'N/A';
        const dificuldade = questao ? getDificuldadeTexto(questao.dificuldade) : 'N/A';
        
        item.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <span class="resultado-questao">${questaoTexto} - ${categoria}</span>
                <div style="display: flex; gap: 0.5rem;">
                    <span style="background: ${getDificuldadeCor(questao.dificuldade)}; color: white; padding: 0.2rem 0.5rem; border-radius: 8px; font-size: 0.8rem;">${dificuldade}</span>
                    <span class="resultado-status">${status}</span>
                </div>
            </div>
            <span class="resultado-explicacao">${detalhe.explicacao}</span>
        `;
        
        listaResultados.appendChild(item);
    });
}

function getConquistaById(id) {
    const conquistasMap = {
        'primeira_acertou': { nome: '🎯 Primeiro Acerto', descricao: 'Parabéns! Você acertou sua primeira questão!' },
        'streak_3': { nome: '🔥 Sequência de 3', descricao: 'Você acertou 3 questões seguidas!' },
        'streak_5': { nome: '⚡ Sequência de 5', descricao: 'Incrível! 5 acertos consecutivos!' },
        'metade_acertou': { nome: '📊 50% de Acertos', descricao: 'Você acertou pelo menos metade das questões!' },
        'oitenta_acertou': { nome: '🏆 80% de Acertos', descricao: 'Excelente! Você está dominando SQL!' }
    };
    return conquistasMap[id] || { nome: 'Conquista', descricao: 'Parabéns!' };
}

function getDificuldadeTexto(dificuldade) {
    const map = { 0: 'Fácil', 1: 'Médio', 2: 'Difícil' };
    return map[dificuldade] || 'N/A';
}

function getDificuldadeCor(dificuldade) {
    const cores = { 0: '#4caf50', 1: '#ff9800', 2: '#f44336' };
    return cores[dificuldade] || '#666';
}

function reiniciarSimulado() {
    mostrarTelaInicioSimulado();
}
