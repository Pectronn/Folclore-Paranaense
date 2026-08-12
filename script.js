/**
 * ESTRUTURA DE DADOS DAS HISTÓRIAS
 */
const storyData = {
    gritador: {
        bg: 'bg-gritador',
        lines: [
            { speaker: "Narrador", text: "Ah, o Gritador... Me arrepio só de lembrar." },
            { speaker: "Você", text: "Estou caminhando pelo limite da propriedade rural onde moro. A escuridão da noite engoliu os campos de forma repentina." },
            { speaker: "Você", text: "De repente, um som estarrecedor rasga o silêncio da mata. Um grito agoniado, impossível de decifrar, que faz o chão vibrar sob meus pés." },
            { speaker: "Você", text: "Não há vultos, não há sombras, nem movimentos entre as copas. Apenas aquele som avassalador que desperta um pavor primitivo em minha alma." },
            { speaker: "Você", text: "O clamor desconhecido ecoa novamente lá de dentro. O que eu devo fazer?" }
        ],
        choices: [
            { text: "Seguir o grito", target: "gritador_seguir" },
            { text: "Sair da floresta", target: "gritador_sair" },
            { text: "Gritar de volta", target: "gritador_gritar" }
        ]
    },
    gritador_seguir: {
        bg: 'bg-gritador',
        isFinal: true,
        finalTitle: "FINAL: O MISTÉRIO PERMANECE",
        lines: [
            { speaker: "Você", text: "Tomo coragem e guio meus passos rumo à origem do som, adentrando a noite fechada." },
            { speaker: "Você", text: "Caminho por hours guiado puramente pela audição. O som parece flutuar pelo ar, às vezes perto, às vezes distante, mudando de direção sem deixar rastros na vegetação." },
            { speaker: "Você", text: "De repente, o silêncio absoluto retorna à mata. Não há sinais, pegadas ou qualquer indício de quem ou o que causou aquele barulho." },
            { speaker: "Narrador", text: "A busca termina onde começou. O Gritador permanece um segredo indecifrável, uma força invisível oculta na imensidão rural." }
        ],
        choices: [{ text: "Voltar ao início", target: "menu" }]
    },
    gritador_sair: {
        bg: 'bg-gritador',
        isFinal: true,
        finalTitle: "FINAL: O CAMINHO SEGURO",
        lines: [
            { speaker: "Você", text: "O pavor do desconhecido fala mais alto. Dou as costas para a mata escura e corro sem olhar para trás." },
            { speaker: "Você", text: "Avisto os lampiões da minha casa e atravesso a porta de entrada, trancando-a firmemente." },
            { speaker: "Narrador", text: "Longe dos mistérios insondáveis e protegidos pelas paredes do seu lar, você escolheu a calmaria e a segurança da vida rotineira." }
        ],
        choices: [{ text: "Voltar ao início", target: "menu" }]
    },
    gritador_gritar: {
        bg: 'bg-gritador',
        isFinal: true,
        finalTitle: "FINAL: SONHO OU REALIDADE?",
        lines: [
            { speaker: "Você", text: "Em um impulso de desespero, encho os pulmões e grito de volta em direção ao breu, desafiando o invisível." },
            { speaker: "Você", text: "O contra-ataque sonoro é imediato. Um novo clamor ecoa absurdamente mais forte e mais próximo. Depois outro, e mais outro, cercando meus ouvidos!" },
            { speaker: "Você", text: "A vibração do som está tão perto que sinto meu peito tremer. A angústia consome minhas forças e minha visão apaga de repente..." },
            { speaker: "Você", text: "Desperto sob o vento suave do amanhecer, deitado aos pés de uma imensa araucária. Olho em volta e não há nada além da calmaria matinal." },
            { speaker: "Você", text: "Respiro aliviado achando que foi um pesadelo. Porém, um último eco sussurrado viaja de muito longe pelas colinas, plantando a dúvida para sempre." }
        ],
        choices: [{ text: "Voltar ao início", target: "menu" }]
    },
    gralha: {
        bg: 'bg-gralha',
        lines: [
            { speaker: "Narrador", text: "Uma excelente escolha. A Gralha Azul é uma das aves mais importantes do Paraná." },
            { speaker: "Você", text: "Estou trabalhando na manutenção dos cercados da fazenda quando uma ave de penugem azul belíssima pousa perto de mim." },
            { speaker: "Você", text: "Ela solta um canto singular e voa uma distância curta, parando na sequência e olhando em minha direção, como se me convidasse a segui-la." },
            { speaker: "Você", text: "Seus movimentos parecem calculados para me tirar do caminho usual." }
        ],
        choices: [
            { text: "Seguir a ave", target: "gralha_seguir" },
            { text: "Ignorar a ave", target: "gralha_ignorar" }
        ]
    },
    gralha_seguir: {
        bg: 'bg-gralha',
        isFinal: true,
        finalTitle: "FINAL: GUARDIÃO DAS ARAUCÁRIAS",
        lines: [
            { speaker: "Você", text: "Decido acompanhar o voo compassado da ave. Ela me conduz até um descampado no topo de uma colina esquecida." },
            { speaker: "Você", text: "No solo, encontro vários pinhões espalhados. Percebendo o propósito do bicho, passo a tarde ajudando a enterrar as sementes na terra rica." },
            { speaker: "Narrador", text: "Ao proteger as sementes, você se uniu ao ciclo sagrado da floresta. Com o passar dos anos, uma nova e grandiosa mata de araucárias cresce ali, consagrando você como um verdadeiro protetor da herança paranaense." }
        ],
        choices: [{ text: "Voltar ao início", target: "menu" }]
    },
    gralha_ignorar: {
        bg: 'bg-gralha',
        isFinal: true,
        finalTitle: "FINAL: OPORTUNIDADE PERDIDA",
        lines: [
            { speaker: "Você", text: "Balanço a cabeça negativamente e dou atenção apenas ao meu trabalho árduo na roça. Animais voam para onde querem." },
            { speaker: "Narrador", text: "A ave bate suas asas azuis e some no horizonte ensolarado. A rotina prossegue igual, mas restará a certeza de que você ignorou um chamado único da terra." }
        ],
        choices: [{ text: "Voltar ao início", target: "menu" }]
    },
    monge: {
        bg: 'bg-monge',
        lines: [
            { speaker: "Narrador", text: "João Maria é uma figura cercada por histórias e lendas no Paraná." },
            { speaker: "Você", text: "Enquanto compro provisões na pequena cooperativa rural, noto os colonos conversando em tom baixo e respeitoso." },
            { speaker: "Você", text: "Dizem que o Monge João Maria está repousando sob as árvores perto da antiga nascente d'água." },
            { speaker: "Você", text: "Tenho muitas tarefas pendentes no campo hoje, mas encontrar uma figura como ele é algo raro." }
        ],
        choices: [
            { text: "Procurar o monge", target: "monge_procurar" },
            { text: "Continuar trabalhando", target: "monge_trabalhar" }
        ]
    },
    monge_procurar: {
        bg: 'bg-monge',
        isFinal: true,
        finalTitle: "FINAL: O CONSELHO",
        lines: [
            { speaker: "Você", text: "Interrompo meus deveres e sigo a trilha até a nascente. Lá está ele: um senhor de semblante sereno e barbas longas, que me acolhe calorosamente." },
            { speaker: "Você", text: "Partilhamos um longo diálogo sobre a vida, onde escuto valiosas lições sobre a prática da honestidade, o poder da solidariedade e a devoção no respeito ao próximo." },
            { speaker: "Narrador", text: "Você se despede quando o sol se põe. As palavras do monge criam raízes profundas, mudando sua percepção e abençoando suas futuras escolhas no campo." }
        ],
        choices: [{ text: "Voltar ao início", target: "menu" }]
    },
    monge_trabalhar: {
        bg: 'bg-monge',
        isFinal: true,
        finalTitle: "FINAL: O CAMINHO NÃO SEGUIDO",
        lines: [
            { speaker: "Você", text: "Julgo que o trabalho não pode esperar por crendices e retorno imediatamente para terminar meus afazeres na lavoura." },
            { speaker: "Narrador", text: "O dia acaba e o monge segue viagem. Muitas colheitas se passam e, no silêncio dos invernos rigorosos, o arrependimento ressurge, lembrando do aprendizado que se perdeu para sempre naquele dia." }
        ],
        choices: [{ text: "Voltar ao início", target: "menu" }]
    }
};

/**
 * ESTADO DO JOGO
 */
let currentSection = null;
let currentLineIndex = 0;
let isTyping = false;
let typewritingTimeout = null;
let currentTextBeingTyped = "";

// Elementos da Interface DOM
const container = document.getElementById('game-container');
const menuScreen = document.getElementById('menu-screen');
const gameScreen = document.getElementById('game-screen');
const menuText = document.getElementById('menu-text');
const menuChoices = document.getElementById('menu-choices');
const dialogueText = document.getElementById('dialogue-text');
const speakerName = document.getElementById('speaker-name');
const spacePrompt = document.getElementById('space-prompt');
const gameChoices = document.getElementById('game-choices');

/**
 * INICIALIZAÇÃO
 */
window.addEventListener('DOMContentLoaded', () => {
    initMenu();
    
    window.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            handleSpaceBar();
        }
    });
});

/**
 * TELA INICIAL
 */
function initMenu() {
    currentSection = "menu";
    currentLineIndex = 0;
    
    const existingFinalTitle = gameScreen.querySelector('.final-title');
    if (existingFinalTitle) existingFinalTitle.remove();
    
    container.className = "bg-menu";
    menuScreen.classList.add('active');
    gameScreen.classList.remove('active');
    menuChoices.classList.add('hidden');
    
    const introText = "O folclore paranaense é muito interessante. Qual história você quer vivenciar?";
    typewriter(menuText, introText, () => {
        menuChoices.classList.remove('hidden');
    });
}

/**
 * SELEÇÃO DE HISTÓRIA
 */
function selectStory(storyKey) {
    menuScreen.classList.remove('active');
    gameScreen.classList.add('active');
    
    currentSection = storyKey;
    currentLineIndex = 0;
    container.className = storyData[storyKey].bg;
    
    playCurrentLine();
}

/**
 * RENDERIZAÇÃO DA FALA
 */
function playCurrentLine() {
    const section = storyData[currentSection];
    const currentLine = section.lines[currentLineIndex];
    
    speakerName.textContent = currentLine.speaker;
    currentTextBeingTyped = currentLine.text;
    
    spacePrompt.style.visibility = 'hidden';
    gameChoices.classList.add('hidden');
    
    const existingFinalTitle = gameScreen.querySelector('.final-title');
    if (existingFinalTitle) existingFinalTitle.remove();
    
    typewriter(dialogueText, currentTextBeingTyped, () => {
        spacePrompt.style.visibility = 'visible';
        
        if (currentLineIndex === section.lines.length - 1) {
            spacePrompt.style.visibility = 'hidden';
            showChoices(section.choices, section.isFinal, section.finalTitle);
        }
    });
}

/**
 * MAQUINA DE ESCREVER
 */
function typewriter(element, text, onComplete) {
    isTyping = true;
    element.textContent = "";
    let i = 0;
    const speed = 20;

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            typewritingTimeout = setTimeout(type, speed);
        } else {
            isTyping = false;
            if (onComplete) onComplete();
        }
    }
    type();
}

/**
 * CONTROLE DO ESPAÇO
 */
function handleSpaceBar() {
    if (currentSection === "menu") {
        if (isTyping) {
            clearTimeout(typewritingTimeout);
            menuText.textContent = "O folclore paranaense é muito interessante. Qual história você quer vivenciar?";
            isTyping = false;
            menuChoices.classList.remove('hidden');
        }
        return;
    }

    const section = storyData[currentSection];

    if (isTyping) {
        clearTimeout(typewritingTimeout);
        dialogueText.textContent = currentTextBeingTyped;
        isTyping = false;
        
        if (currentLineIndex === section.lines.length - 1) {
            showChoices(section.choices, section.isFinal, section.finalTitle);
        } else {
            spacePrompt.style.visibility = 'visible';
        }
    } else {
        if (currentLineIndex < section.lines.length - 1) {
            currentLineIndex++;
            playCurrentLine();
        }
    }
}

/**
 * COMPONENTIZAÇÃO DE ESCOLHAS E FINAIS
 */
function showChoices(choices, isFinal = false, finalTitle = "") {
    gameChoices.innerHTML = ""; 
    
    if (isFinal && finalTitle) {
        const titleElement = document.createElement('div');
        titleElement.className = 'final-title';
        titleElement.textContent = finalTitle;
        dialogueText.parentNode.insertBefore(titleElement, dialogueText);
    }
    
    choices.forEach(choice => {
        const button = document.createElement('button');
        button.className = 'btn-choice';
        
        if (isFinal) {
            button.classList.add('btn-final');
        }
        
        button.textContent = choice.text;
        
        button.addEventListener('click', () => {
            if (choice.target === "menu") {
                initMenu();
            } else {
                currentSection = choice.target;
                currentLineIndex = 0;
                container.className = storyData[currentSection].bg;
                playCurrentLine();
            }
        });
        
        gameChoices.appendChild(button);
    });
    
    gameChoices.classList.remove('hidden');
}