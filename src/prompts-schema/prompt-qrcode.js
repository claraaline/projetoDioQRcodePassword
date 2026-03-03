// serve para perguntar para usuario se ele quer em forma de imagem ou terminal

import chalk from "chalk";


//sseguindo schema 
const promptQRCode = [
  {
    name: "link",
    description: chalk.yellow("Digite o link para gerar o QR CODE"),
    required: true,
  },
  {
    name: "type",
    description: chalk.yellow(
      "Escolha entre o tipo de QRCODE (1- NORMAL OU 2- TERMINAL)"
    ),
    pattern: /^[1-2]+$/,
    message: chalk.red.italic("Escolha apenas entre 1 e 2"),
    required: true,
  },
];

export default promptQRCode;