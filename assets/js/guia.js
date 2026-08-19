/* ==========================================================
                        GUIA ENSANA
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================================
                        ELEMENTOS
    ====================================================== */

    const guide =
        document.getElementById("ensanaGuide");

    const bubble =
        document.getElementById("ensanaGuideBubble");

    const text =
        document.getElementById("ensanaGuideText");

    const mascot =
        document.getElementById("ensanaGuideMascot");

    const mascotImage =
        document.getElementById("ensanaGuideImage");

    const close =
        document.getElementById("ensanaGuideClose");


    /* ======================================================
                        SEGURANÇA
    ====================================================== */

    if (
        !guide ||
        !bubble ||
        !text ||
        !mascot ||
        !mascotImage
    ) {

        console.warn(
            "Guia ENSANA: elementos não encontrados."
        );

        return;

    }


    /* ======================================================
                        MENSAGENS
    ====================================================== */

    const messages = {

        inicio:
            "Oi! Seja bem-vindo à ENSANA! 💚 Vou te acompanhar por aqui.",

        sobre:
            "Na ENSANA, cada criança recebe um cuidado pensado especialmente para ela.",

        especialidades:
            "Temos uma equipe preparada para acompanhar diferentes necessidades do desenvolvimento infantil.",

        historias:
            "Cada criança tem uma história. E cada evolução merece ser comemorada! ✨",

        programas:
            "Temos programas pensados para diferentes fases e necessidades da infância.",

        jornada:
            "Vem comigo! Vou mostrar como funciona a jornada de cuidado da ENSANA.",

        beneficios:
            "É por isso que eu gosto da ENSANA: aqui a família também faz parte do cuidado.",

        contato:
            "Pronto para começar essa jornada? Vamos conversar! 💚"

    };


    /* ======================================================
                    PERSONAGENS POR SEÇÃO
    ====================================================== */

    const characters = {

        inicio: {

            image:
                "assets/img/mascotes/guia.png",

            alt:
                "Mascote ENSANA"

        },


        sobre: {

            image:
                "assets/img/mascotes/guia2.png",

            alt:
                "Mascote ENSANA"

        },


        especialidades: {

            image:
                "assets/img/mascotes/guia-medico.png",

            alt:
                "Ursinho médico ENSANA"

        },


        historias: {

            image:
                "assets/img/mascotes/guia3.png",

            alt:
                "Mascote ENSANA"

        },


        programas: {

            image:
                "assets/img/mascotes/guia4.png",

            alt:
                "Mascote ENSANA"

        },


        jornada: {

            image:
                "assets/img/mascotes/guia5.png",

            alt:
                "Ursinho médico ENSANA"

        },


        beneficios: {

            image:
                "assets/img/mascotes/guia6.png",

            alt:
                "Mascote ENSANA"

        },


        contato: {

            image:
                "assets/img/mascotes/guia8.png",

            alt:
                "Mascote ENSANA"

        }

    };


    /* ======================================================
                    SEÇÕES OBSERVADAS
    ====================================================== */

    const sections = [

        "inicio",
        "sobre",
        "especialidades",
        "historias",
        "programas",
        "jornada",
        "beneficios",
        "contato"

    ];


    /* ======================================================
                        CONTROLE
    ====================================================== */

    let currentSection = null;

    let closedManually = false;

    let transitionTimer = null;

    let detectionTimer = null;

    let changeToken = 0;


    /* ======================================================
                    PRÉ-CARREGAR IMAGENS
    ====================================================== */

    Object.values(characters).forEach(character => {

        const image = new Image();

        image.src = character.image;

    });


    /* ======================================================
                    TROCAR PERSONAGEM
    ====================================================== */

    function changeCharacter(sectionId, token) {

        const character =
            characters[sectionId];


        if (!character) {

            return;

        }


        /*
         * Cancela qualquer animação anterior
         */

        mascot.classList.remove("entering");

        mascot.classList.add("changing");


        /*
         * Pequeno intervalo para fazer
         * o efeito de saída
         */

        setTimeout(() => {

            /*
             * Se já existe uma troca mais nova,
             * ignora esta.
             */

            if (token !== changeToken) {

                return;

            }


            mascotImage.onerror = () => {

                console.warn(
                    "Guia ENSANA: imagem não encontrada:",
                    character.image
                );

                mascotImage.src =
                    "assets/img/mascotes/guia.png";

                mascotImage.alt =
                    "Mascote ENSANA";

            };


            mascotImage.src =
                character.image;

            mascotImage.alt =
                character.alt;


            /*
             * Entrada do novo personagem
             */

            requestAnimationFrame(() => {

                if (token !== changeToken) {

                    return;

                }


                mascot.classList.remove(
                    "changing"
                );

                mascot.classList.add(
                    "entering"
                );


                setTimeout(() => {

                    mascot.classList.remove(
                        "entering"
                    );

                }, 650);

            });

        }, 250);

    }


    /* ======================================================
                    MOSTRAR MENSAGEM
    ====================================================== */

    function showMessage(sectionId) {

        /*
         * Não existe mensagem
         */

        if (!messages[sectionId]) {

            return;

        }


        /*
         * Já estamos nessa seção
         */

        if (
            currentSection === sectionId
        ) {

            return;

        }


        /*
         * Nova troca
         */

        currentSection =
            sectionId;


        /*
         * O usuário voltou a navegar,
         * então podemos mostrar novamente.
         */

        closedManually =
            false;


        /*
         * Novo token de animação.
         * Isso impede que uma troca antiga
         * sobrescreva uma troca nova.
         */

        changeToken++;

        const token =
            changeToken;


        /*
         * Cancela timer anterior
         */

        if (transitionTimer) {

            clearTimeout(
                transitionTimer
            );

        }


        /*
         * Fecha o balão atual
         */

        guide.classList.remove(
            "active"
        );

        guide.classList.add(
            "changing"
        );


        /*
         * Troca o personagem
         */

        changeCharacter(
            sectionId,
            token
        );


        /*
         * Depois abre o novo balão
         */

        transitionTimer =
            setTimeout(() => {

                if (
                    token !== changeToken
                ) {

                    return;

                }


                text.textContent =
                    messages[sectionId];


                guide.classList.remove(
                    "changing"
                );


                guide.classList.add(
                    "active"
                );


            }, 400);

    }


    /* ======================================================
                DETECTAR SEÇÃO PELO CENTRO DA TELA
    ====================================================== */

    function detectCurrentSection() {

        const viewportHeight =
            window.innerHeight;


        const viewportCenter =
            viewportHeight / 2;


        let closestSection = null;

        let closestDistance =
            Infinity;


        sections.forEach(sectionId => {

            const section =
                document.getElementById(
                    sectionId
                );


            if (!section) {

                return;

            }


            const rect =
                section.getBoundingClientRect();


            /*
             * Ignora seção que está totalmente
             * fora da tela.
             */

            if (
                rect.bottom <= 0 ||
                rect.top >= viewportHeight
            ) {

                return;

            }


            /*
             * Centro da seção
             */

            const sectionCenter =
                rect.top +
                (rect.height / 2);


            /*
             * Distância entre o centro
             * da seção e o centro da tela
             */

            const distance =
                Math.abs(
                    sectionCenter -
                    viewportCenter
                );


            if (
                distance <
                closestDistance
            ) {

                closestDistance =
                    distance;

                closestSection =
                    sectionId;

            }

        });


        if (!closestSection) {

            return;

        }


        /*
         * Se mudou de seção,
         * atualiza o guia.
         */

        if (
            closestSection !==
            currentSection
        ) {

            showMessage(
                closestSection
            );

        }

    }


    /* ======================================================
                    SCROLL — DESKTOP + MOBILE
    ====================================================== */

    function handleScroll() {

        /*
         * Evita executar centenas
         * de vezes por segundo.
         */

        if (detectionTimer) {

            return;

        }


        detectionTimer =
            setTimeout(() => {

                detectionTimer = null;

                detectCurrentSection();

            }, 80);

    }


    window.addEventListener(
        "scroll",
        handleScroll,
        {
            passive: true
        }
    );


    window.addEventListener(
        "resize",
        handleScroll
    );


    /* ======================================================
                    OBSERVER AUXILIAR
    ====================================================== */

    /*
     * O observer agora serve apenas para
     * ajudar quando uma seção entra na tela.
     *
     * A decisão principal continua sendo
     * feita pelo centro da tela.
     */

    const observer =
        new IntersectionObserver(
            () => {

                detectCurrentSection();

            },
            {

                threshold: [
                    0,
                    0.1,
                    0.25,
                    0.5
                ]

            }
        );


    sections.forEach(sectionId => {

        const section =
            document.getElementById(
                sectionId
            );


        if (section) {

            observer.observe(
                section
            );

        }

    });


    /* ======================================================
                    PRIMEIRA VERIFICAÇÃO
    ====================================================== */

    setTimeout(() => {

        detectCurrentSection();

    }, 300);


    /* ======================================================
                    FECHAR BALÃO
    ====================================================== */

    if (close) {

        close.addEventListener(
            "click",
            event => {

                event.stopPropagation();


                guide.classList.remove(
                    "active"
                );


                closedManually =
                    true;

            }
        );

    }


    /* ======================================================
                    CLICAR NO URSINHO
    ====================================================== */

    mascot.addEventListener(
        "click",
        () => {

            if (
                guide.classList.contains(
                    "active"
                )
            ) {

                guide.classList.remove(
                    "active"
                );


            } else {

                /*
                 * Reabre a mensagem
                 * da seção atual.
                 */

                if (currentSection) {

                    text.textContent =
                        messages[currentSection];

                }


                guide.classList.add(
                    "active"
                );


                closedManually =
                    false;

            }

        }
    );


});


/* ==========================================================
        TEXTO DINÂMICO DO HERO ENSANA
========================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const changingText =
            document.querySelector(
                ".hero-changing-text"
            );


        if (!changingText) {

            return;

        }


        const phrases = [

            `
                transformando
                <br>
                o futuro.
            `,

            `
                acolhendo cada
                <br>
                descoberta.
            `,

            `
                celebrando cada
                <br>
                conquista.
            `,

            `
                cuidando de cada
                <br>
                detalhe.
            `

        ];


        let currentIndex = 0;


        function changeHeroText() {

            changingText.classList.add(
                "text-out"
            );


            setTimeout(() => {

                currentIndex++;


                if (
                    currentIndex >=
                    phrases.length
                ) {

                    currentIndex = 0;

                }


                changingText.innerHTML =
                    phrases[currentIndex];


                changingText.classList.remove(
                    "text-out"
                );


                changingText.classList.add(
                    "text-in"
                );


                setTimeout(() => {

                    changingText.classList.remove(
                        "text-in"
                    );

                }, 500);


            }, 450);

        }


        setInterval(
            changeHeroText,
            4000
        );

    }
);