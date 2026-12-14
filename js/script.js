
//lista de palavras que podem ser sorteadas
	const ListaPal = ['caneca', 'garfo', 'janela', 'estojo', 
	'elefante', 'girafa', 'passarinho', 'peixe', 'amarelo', 'branco', 
	'nuvem', 'limonada', 'geleia', 'chocolate', 'brigadeiro', 'abacaxi', 'lasanha', 
	'biblioteca', 'aeroporto', 'montanha', 'deserto', 'caverna', 'museu', 'axioma', 'azulejo', 'balaustre', 'catarro', 'crespo', 'cripta', 'duplex', 
	'fucsia', 'girar', 'gnostico', 'haicai', 'hidrofobico', 'hifen', 'ictericia', 'indigno', 'intrigante', 
	'jazz', 'marfim', 'onix', 'orquidario', 'psique', 'quartzo', 'quiz', 'tonto', 'topazio', 'valsa' , 
	'vaporizar', 'vertiginoso', 'vortice', 'xilofone', 'zirconi'];
	
//variaveis
	let PalEscol;
	let PalExib;
	let LetrasChut;
	let TentRest;
	let numErros;
	let chutePal;

//função para começar e recomeçar o jogo
function ComecarJogo() {
	
	//habilitar campos de advPal e advLet, desabilitar botão de reiniciar
	document.getElementById('reiniciar').style.display = 'none';
	document.getElementById('advLet').disabled = false;
	document.getElementById('advPal').disabled = false;
	
	//escolher palavra aleatoria
	PalEscol = ListaPal[Math.floor(Math.random()*ListaPal.length)];
	
	//limpar variaveis
	PalExib = Array(PalEscol.length).fill('_');
	LetrasChut = [];
	chutePal = [];
	TentRest = 7;
	numErros = 0;
	
	//executar função de exibicao
	Exibicao()
	
}
//função para exibir as letras chutadas e o resultado do jogo
function Exibicao(){
	//exibir palavra na tela(começando apenas com '_' ate completar a palavra)
	document.getElementById('exibirPal').innerText = PalExib.join(' ');
	
	//exibir as letras ja chutadas
	document.getElementById('chutes').innerText = `${LetrasChut.join(', ')}`;
	
	//exibir mensagem de perda ou vitória e dar a palavra correta
	document.getElementById('mensagem').innerText = '';
	document.getElementById('palCert').innerText = '';
	
	//ditar que a imagem mude com o numero de erros
	document.getElementById('imagem').src = `img/forca${numErros}.png`;
	
	//definir quando mostras mensagem de vitória ou derrota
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

//definir vitória ou derrota ao chutar letras
function chutLet() {
	
	//pegar letra chutada
	const letraEntr = document.getElementById('letraAdv');
	const letra = letraEntr.value.toLowerCase();

	//garantir que o digito dado seja uma letra
	if(!letra.match(/[a-zà-ùç]/i)) {
		alert('insira uma letra de verdade!');
	}
	
	//ver se a letra ja foi chutada
	if(LetrasChut.includes(letra)){
		alert('a letra ja foi tentada, digite outra letra!');
		return;
	}
	
	LetrasChut.push(letra);
	
	//verificar se a letra esta presente na palavra e alterar a exibição
	if(PalEscol.includes(letra)) {
		for (let i=0; i<PalEscol.length; i++) {
			if(PalEscol[i] === letra){
				PalExib[i] = letra;
			}
		}
	} else{
		//salvar quantia de erros e tentativas restantes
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

//definir vitória ou derrota ao chutar palavras
function chutPal() {
	//pegar palavra chutada
	const palEntr = document.getElementById('palAdv');
	const palavra = palEntr.value.toLowerCase();
	
	document.getElementById('mensagem').innerText = '';
	
	//verificar se a palavra esta certa
	if(PalEscol === palavra){
		chutePal=true;
	} else{
		chutePal=false;
		numErros=7;
	}
	
	//alterar a exibição
	for (let i=0; i<PalEscol.length; i++) {
			PalExib[i] = PalEscol[i];
	}

	palEntr.value = '';
	
	Exibicao();
	
	
}
//função para encerrar o jogo
function encerrarJogo(mensagem) {
	//desabilitar campos do formulario e habilitar o botão de reinicio
	document.getElementById('advLet').disabled = true;
	document.getElementById('advPal').disabled = true;
	document.getElementById('mensagem').style.display = 'block';
	document.getElementById('mensagem').innerText = mensagem;
	
	document.getElementById('reiniciar').style.display = 'block';
	
	window.scrollTo({ top: 0, behavior: 'smooth' }) 
	
}
//função para mostrar a palavra certa
function palCert(mensagem2) {
	document.getElementById('palCert').style.display = 'block';
	document.getElementById('palCert').innerText = mensagem2;
}

//carregar a funçao de começar o jogo ao iniciar a pagina
window.load = ComecarJogo();
