# 📋 Aplicação de Lista de Tarefas

Uma aplicação web simples e intuitiva para gerenciar suas tarefas do dia a dia. Desenvolvida com **Node.js** e **Express**, oferece uma interface limpa para adicionar e remover tarefas com facilidade.

---

## ✨ Funcionalidades

- ✅ **Adicionar Tarefas**: Insira novas tarefas através de um formulário simples
- 🗑️ **Remover Tarefas**: Delete tarefas com um clique no botão "X"
- 📱 **Interface Responsiva**: Design clean e amigável ao usuário
- 💾 **Armazenamento em Memória**: As tarefas são mantidas durante a sessão

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|-----------|--------|-----------|
| **Node.js** | - | Runtime JavaScript para o servidor |
| **Express** | ^5.2.1 | Framework web minimalista e flexível |
| **EJS** | ^6.0.1 | Template engine para renderização dinâmica de HTML |
| **Body-Parser** | ^2.2.2 | Middleware para parsear requisições HTTP |

---

## 📁 Estrutura do Projeto

```
projeto01node/
├── index.js                 # Arquivo principal do servidor
├── package.json             # Dependências e configurações do projeto
├── package-lock.json        # Versões exatas das dependências
├── views/
│   └── index.html          # Template EJS da página principal
└── public/
    └── style.css           # Estilos CSS da aplicação
```

### Descrição dos Arquivos

- **`index.js`**: Servidor Express que gerencia as rotas e lógica da aplicação
- **`views/index.html`**: Template HTML/EJS renderizado dinamicamente com a lista de tarefas
- **`public/style.css`**: Folha de estilos com design responsivo e atraente

---

## 🚀 Como Instalar e Usar

### Pré-requisitos
- Node.js instalado na sua máquina

### Instalação

1. **Clone ou navegue até o diretório do projeto**:
   ```bash
   cd projeto01node
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Inicie o servidor**:
   ```bash
   node index.js
   ```

4. **Acesse a aplicação**:
   - Abra seu navegador e acesse: `http://localhost:5000`

---

## 📡 Endpoints da API

### GET `/`
Retorna a página principal com a lista de tarefas.

**Resposta**: Página HTML renderizada com todas as tarefas

### POST `/`
Adiciona uma nova tarefa à lista.

**Parâmetros**:
```json
{
  "tarefa": "Nova tarefa"
}
```

**Resposta**: Página HTML atualizada com a nova tarefa

### GET `/deletar/:id`
Remove uma tarefa pelo índice.

**Parâmetros**:
- `id` (path parameter): Índice da tarefa a ser deletada

**Resposta**: Página HTML atualizada sem a tarefa removida

---

## 💡 Como Usar a Aplicação

1. **Adicionar uma tarefa**:
   - Digite o nome da tarefa no campo de entrada
   - Clique no botão "Inserir"
   - A tarefa aparecerá na lista abaixo

2. **Remover uma tarefa**:
   - Localize a tarefa que deseja deletar
   - Clique no botão "X" ao lado da tarefa
   - A tarefa será removida imediatamente

---

## 🎨 Design e Estilo

A aplicação possui um design minimalista e responsivo:
- **Fundo**: Cinza escuro (rgb(41, 40, 53))
- **Card de Tarefas**: Fundo branco com bordas arredondadas
- **Fonte**: 20px para melhor legibilidade
- **Layout**: Centralizado e adaptado para diferentes tamanhos de tela

---

## 📝 Tarefas Padrão

Ao iniciar a aplicação, ela já vem com duas tarefas de exemplo:
1. "Arrumar o quarto"
2. "Comprar no supermercado"

Você pode adicionar e remover tarefas livremente!

---

## 🔄 Fluxo da Aplicação

```
Cliente (Navegador)
    ↓
Requisição GET/POST/DELETE
    ↓
Express Server (index.js)
    ↓
Processa lógica (adiciona/remove tarefas)
    ↓
Renderiza template EJS
    ↓
Retorna HTML com lista atualizada
    ↓
Navegador exibe a página
```

---

## ⚙️ Configurações

- **Porta**: 5000
- **Armazenamento**: Em memória (não persiste após reiniciar)
- **Encoding**: UTF-8
- **View Engine**: EJS (renderizado como HTML)

---

## 🎯 Melhorias Futuras

Possíveis melhorias para versões futuras:
- 💾 Persistência de dados em banco de dados
- ✏️ Edição de tarefas existentes
- 🏆 Categorias ou prioridades de tarefas
- 🔐 Sistema de autenticação de usuários
- 📱 Aplicativo mobile
- 🌙 Modo escuro/claro

---

## 📄 Licença

ISC

---

## 👨‍💻 Autor

Desenvolvido por **Edualsena**

---

## 📞 Suporte

Para dúvidas ou sugestões sobre o projeto, sinta-se livre para contribuir ou abrir uma issue.

---

**Aproveite sua lista de tarefas! 📝✨**
