const input = document.createElement("input");
input.disabled = true;
input.style.marginBottom = "15px";
input.style.padding = "10px";
input.style.textAlign = "right";
input.style.fontSize = "30px";
input.style.backgroundColor = "#1c1c1c"
input.style.width = "100%";
input.style.color = "#d3c5c5ff";
input.style.border = "none";
input.style.borderRadius = "20px";

function creatBTN(letra) {
    const btn = document.createElement("button");
    btn.innerText = letra;
    btn.style.padding = "15px";
    btn.style.fontSize = "20px";
    btn.style.cursor = "pointer";
    btn.style.border = "none";
    btn.style.width = "60px";
    btn.style.borderRadius = "8px";
    btn.style.background = "#585858ff";
    btn.style.color = "white";
    return btn;
};

//criando meus botoes

const C = creatBTN("C");
const voltar = creatBTN("<");
const divi = creatBTN("/");
const mult = creatBTN("*");
const soma = creatBTN("+");
const sub = creatBTN("-");
const igual = creatBTN("=");
const num = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0", "."].map(creatBTN);

const div = document.createElement("div");
div.style.display = "flex";
div.style.flexWrap = "wrap";
div.style.width = "280px";
div.style.gap = "10px";
div.style.padding = "20px";
div.style.borderRadius = "8px";
div.style.background = "#222";
div.style.boxShadow = "0 0 15px #0004";

document.body.style.display = "flex";
document.body.style.margin = "0";
document.body.style.padding = "0";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.height = "100vh";
document.body.style.backgroundColor = "#1c1c1c";

const nome = document.createElement("h1");
nome.innerText = "Valdemar Caculo";
nome.style.color="white";
nome.style.margin="auto";

const nome2 = document.createElement("h1");
nome2.innerText = "Itata Academy";
nome2.style.color="white";
nome2.style.margin="auto";


//adicionando elementos sobre elementos

div.appendChild(input);

div.appendChild(C);
div.appendChild(voltar);
div.appendChild(divi);
div.appendChild(mult);

num.slice(0, 3).forEach(n => div.appendChild(n))
div.appendChild(sub);

num.slice(3, 6).forEach(n => div.appendChild(n))
div.appendChild(soma);

num.slice(6, 9).forEach(n => div.appendChild(n))
div.appendChild(igual);

div.appendChild(num[9]);
div.appendChild(num[10]);

document.body.appendChild(nome2);
document.body.appendChild(div);
document.body.appendChild(nome);


function addvalores(valor) {
    input.value += valor;
};

num.forEach(n => n.onclick = () => addvalores(n.innerText));
C.onclick = () => input.value = "";
voltar.onclick = () => input.value = input.value.slice(0, -1);
soma.onclick = () => input.value += "+";
sub.onclick = () => input.value += "-";
divi.onclick = () => input.value += "/";
mult.onclick = () => input.value += "*";

igual.onclick = () => {
    try {
        input.value = eval(input.value)
    } catch {
        input.value = "Que doidera!"
    }
};




