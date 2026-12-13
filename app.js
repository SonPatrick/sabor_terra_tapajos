 const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const uploadDir = path.join(__dirname, '/uploads'); //3. Definir pasta: /sabor/uploads
//Verifica se a pasta de arquivos não existe no servidor
if(!fs.existsSync(uploadDir)){
     fs.mkdir(uploadDir);//5... se não existir ele cria ela.
}

//Importa as rotas a serem usadas
const rotasVendedor = require("./routes/vendedor.route.js");
const rotasProduto = require("./routes/product.route.js");
const rotasCooperativa = require("./routes/cooperativa.route.js");
const rotasCooperativaVendedor = require("./routes/cooperativa_vendedor.route.js");

const app = express();//Inicializa o servidor express
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors());
app.use(morgan('dev'));

//Protege o cabeçalho das request (um único helmet, antes das rotas e dos arquivos estáticos)
app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: [ "'self'" ],
                //As páginas usam CDNs (Materialize, Google Fonts, Unsplash) e scripts/estilos inline
                scriptSrc: [ "'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com" ],
                scriptSrcAttr: [ "'unsafe-inline'" ],
                styleSrc: [ "'self'", "'unsafe-inline'", "https:" ],
                fontSrc: [ "'self'", "data:", "https:" ],
                imgSrc: [ "'self'", "data:", "blob:", "https:" ],
                connectSrc: [ "'self'" ],
                baseUri: [ "'self'" ],
                formAction: [ "'self'" ],
                frameAncestors: [ "'self'" ],
                //Padrão do helmet que força http -> https e quebra CSS/JS ao acessar por http://IP
                upgradeInsecureRequests: null
            }
        }
    })
);

//Cria um ponto para uso das Rotas
app.use("/api", rotasVendedor);
app.use("/api", rotasProduto);
app.use("/api", rotasCooperativa);
app.use("/api", rotasCooperativaVendedor);
app.get("/status", async (req, res)=>{
    res.json({mensagem: "Funcionando", status: 200});
});

//9. Faz o express usar o diretório de uploads
app.use('/uploads', express.static(uploadDir));

app.listen(3000, ()=> console.log('OK'));

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, "public")));