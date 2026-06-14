import qr from "qr-image";
import fs from "fs";
import inquirer from "inquirer";

inquirer
  .prompt([
    {
      message: "Enter the url to be qr-coded",
      name: "URL",
    },
  ])
  .then((answers) => {
    const url = answers.URL;
    var qr_svg = qr.image(url);
    qr_svg.pipe(fs.createWriteStream("qr-image.png"));
    
    fs.writeFile("URL.txt",answers.URL,(err)=>{
        if(err) throw err;
        console.log("The file has been saved.")
    })
  }).catch((error)=>{
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
})
