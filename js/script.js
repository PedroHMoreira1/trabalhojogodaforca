
//lista de palavras que podem ser sorteadas
	const ListaPal = ['caneca', 'garfo', 'janela', 'estojo', 
	'elefante', 'girafa', 'passarinho', 'peixe', 'amarelo', 'branco', 
	'nuvem', 'limonada', 'geleia', 'chocolate', 'brigadeiro', 'abacaxi', 'lasanha', 
	'biblioteca', 'aeroporto', 'montanha', 'deserto', 'caverna', 'museu',
	"Axioma", "Azulejo", "Balaustre", "Catarro", "Crespo", "Cripta", "Duplex", 
	"Fucsia", "Girar", "Gnostico", "Haicai", "Hidrofobico", "Hifen", "Ictericia", "Indigno", "Intrigante", 
	"Jazz", "Marfim", "Onix", "Orquidario", "Psique", "Quartzo", "Quiz", "Tonto", "Topazio", "Valsa" , 
	"Vaporizar", "Vertiginoso", "Vortice", "Xilofone", "Zirconi"];
	
//variaveis
	let PalEscol;
	let PalExib;
	let LetrasChut;
	let TentRest;
	let numErros;
	let chutePal;


function ComecarJogo() {
	document.getElementById('reiniciar').style.display = 'none';
	document.getElementById('advLet').disabled = false;
	document.getElementById('advPal').disabled = false;
	
	
	PalEscol = ListaPal[Math.floor(Math.random()*ListaPal.length)];
	console.log(PalEscol);
	PalExib = Array(PalEscol.length).fill('_');
	LetrasChut = [];
	chutePal = [];
	TentRest = 7;
	numErros = 0;
	
	Exibicao()
	
}

function Exibicao(){
	document.getElementById('exibirPal').innerText = PalExib.join(' ');
	document.getElementById('chutes').innerText = `${LetrasChut.join(', ')}`;
	
	document.getElementById('mensagem').innerText = '';
	document.getElementById('palCert').innerText = '';
	
	document.getElementById('imagem').src = `img/forca${numErros}.png`;
	
	if(TentRest === 0) {
		document.getElementById('imagem').src = `img/forca7.png`;
		encerrarJogo("Você Falhou em adivinhar a palavra!");
		palCert("A palavra certa era: ");
	} else if(!PalExib.includes('_')) {
		document.getElementById('imagem').src = `img/forca8.png`;
		encerrarJogo("Você Acertou a palavra!");
		palCert("A palavra era: ");
	}
	
	if(chutePal === true){
		document.getElementById('imagem').src = `img/forca8.png`;
		encerrarJogo("Você Acertou a palavra!");
		palCert("A palavra era: ");
	} else if(chutePal === false) {
		document.getElementById('imagem').src = `img/forca7.png`;
		encerrarJogo("Você ERROU a palavra!");
		palCert("A palavra certa era: ");
	}
}

function chutLet() {
	const letraEntr = document.getElementById('letraAdv');
	const letra = letraEntr.value.toLowerCase();
	
	if(!letra.match(/[a-zà-ùç]/i)) {
		alert('insira uma letra de verdade!');
	}
	
	if(LetrasChut.includes(letra)){
		alert('a letra ja foi tentada, digite outra letra!');
		return;
	}
	
	LetrasChut.push(letra);
	
	
	
	if(PalEscol.includes(letra)) {
		for (let i=0; i<PalEscol.length; i++) {
			if(PalEscol[i] === letra){
				PalExib[i] = letra;
			}
		}
	} else{
		TentRest--;
		numErros++;
		if(TentRest === 0){
		for (let i=0; i<PalEscol.length; i++) {
			PalExib[i] = PalEscol[i];
		}
	}
	}
	
	letraEntr.value = '';
	
	Exibicao();
	
	
}

function chutPal() {
	const palEntr = document.getElementById('palAdv');
	const palavra = palEntr.value.toLowerCase();
	
	document.getElementById('mensagem').innerText = '';
	
	if(PalEscol === palavra){
		chutePal=true;
	} else{
		chutePal=false;
		numErros=7;
	}
	
	for (let i=0; i<PalEscol.length; i++) {
			PalExib[i] = PalEscol[i];
	}

	palEntr.value = '';
	
	Exibicao();
	
	
}

function encerrarJogo(mensagem) {
	document.getElementById('advLet').disabled = true;
	document.getElementById('advPal').disabled = true;
	document.getElementById('mensagem').style.display = 'block';
	document.getElementById('mensagem').innerText = mensagem;
	
	document.getElementById('reiniciar').style.display = 'block';
	
	window.scrollTo({ top: 0, behavior: 'smooth' }) 
	
}

function palCert(mensagem2) {
	document.getElementById('palCert').style.display = 'block';
	document.getElementById('palCert').innerText = mensagem2;
}


window.load = ComecarJogo();