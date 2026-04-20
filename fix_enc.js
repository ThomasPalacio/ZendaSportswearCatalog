const fs = require('fs');
let html = fs.readFileSync('zenda_sportswear_catalog_single_page.html', 'utf8');

const repl = {
  'Ã¡': 'á', 'Ã©': 'é', 'Ã­': 'í', 'Ã³': 'ó', 'Ãº': 'ú', 'Ã±': 'ñ',
  'Ã ': 'Á', 'Ã‰': 'É', 'Ã ': 'Í', 'Ã“': 'Ó', 'Ãš': 'Ú', 'Ã‘': 'Ñ',
  'Â¡': '¡', 'Â¿': '¿', 'â€”': '—', 'â€“': '–'
};

for (let k in repl) {
  html = html.split(k).join(repl[k]);
}

fs.writeFileSync('zenda_sportswear_catalog_single_page.html', html);
console.log('Fixed encoding!');
