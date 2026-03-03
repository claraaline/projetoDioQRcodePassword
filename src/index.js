import prompt from "prompt";
import mainPrompt from "./prompts-schema/prompt-main.js";
import chalk from "chalk";
import createQRCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";

async function main() {}
// schema q esta la no site do npmjs.com no pacote prompt2
prompt.get(mainPrompt, async (err, choose) => {

    if(err) console.log(err);
    
    if (choose.select == 1) await createQRCode(); //console.log (chalk.blue  (" Escolheu o qrCODE "));
    if (choose.select == 2) await createPassword();

});
prompt.start();

main();




// console.log("  ")