
//lista de palavras que podem ser sorteadas
	const ListaPal = ['caneca', 'garfo', 'janela', 'estojo', 
	'elefante', 'girafa', 'passarinho', 'peixe', 'amarelo', 'branco', 
	'nuvem', 'limonada', 'geleia', 'chocolate', 'brigadeiro', 'abacaxi', 'lasanha', 
	'biblioteca', 'aeroporto', 'montanha', 'deserto', 'caverna', 'museu'];
	
//variaveis
	let PalEscol;
	let PalExib;
	let LetrasChut;
	let TentRest;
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
	TentRest = 8;
	
	Exibicao()
	
}

function Exibicao(){
	document.getElementById('exibirPal').innerText = PalExib.join(' ');
	document.getElementById('chutes').innerText = `${LetrasChut.join(', ')}`;
	
	document.getElementById('mensagem').innerText = '';
	
	if(TentRest === 0) {
		encerrarJogo("Você Falhou!" + "\nA palavra era: " + PalEscol + "!");
	} else if(!PalExib.includes('_')) {
		encerrarJogo("Você Acertou a palavra!" + "\nA palavra era: " + PalEscol + "!");
	}
	
	if(chutePal === true){
		encerrarJogo("Você Acertou a palavra!" + "\nA palavra era: " + PalEscol + "!");
	} else if(chutePal === false) {
		encerrarJogo("Você errou a palavra!" + "\nA palavra era: " + PalEscol + "!");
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
}




window.load = ComecarJogo();