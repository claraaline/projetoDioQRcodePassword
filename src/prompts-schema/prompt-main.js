import chalk from "chalk";


const mainPrompt =  [ 
{// schema q esta la no sssite do npmjs.com no pacote prompt
name: "select",
description: chalk.yellow.bold( "Escolha a Ferramenta (1 - QRCODE ou 2 - PASSWORD))"),
pattern: /^[1-2]+$/,
message: chalk.red.italic("Escolha apenas entre 1 e 2"),
required: true,

},

];

export default mainPrompt;