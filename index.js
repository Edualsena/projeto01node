const express = require('express');
var bodyParser = require('body-parser');
const path = require('path');

const app = express();

app.use( bodyParser.json() );
app.use(bodyParser.urlencoded({
    extended: true
}));

app.engine('html', require('ejs').renderFile);
app.set('view engine', 'html');
app.use('/public', express.static(path.join(__dirname, 'public')));
app.set('views', path.join(__dirname, '/views'));

var tarefas = ['Arrumar o quarto','Comprar no supermercado'];

app.post('/',(req,res)=>{
    const tarefa = req.body.tarefa?.trim();

    if(tarefa && tarefa.length > 0) {
        tarefas.push(tarefa);
    }
    res.render('index',{tarefasList:tarefas});
})

app.get('/',(req,res)=>{

    res.render('index',{tarefasList:tarefas});
});

app.post('/deletar/:id',(req,res)=>{
    const id = parseInt(req.params.id);

    if(id >= 0 && id < tarefas.length) {
        tarefas.splice(id, 1);
    }
    res.redirect('/');
})

app.listen(5000,()=>{
    console.log('server rodando!');
})