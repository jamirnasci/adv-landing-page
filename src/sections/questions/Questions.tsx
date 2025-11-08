import './Questions.css'

export const Questions = () => {
    return (
        <section className='questions-section p-2 pt-5 pb-5'>
            <h1 className='text-center'>Perguntas Frequêntes</h1>
            <div className="questions-container container">
                <div className="accordion" id="accordionExample">
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                Oque é Direito previdenciário ?
                            </button>
                        </h2>
                        <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                            <div className="accordion-body">
                                <p>O Direito Previdenciário é o ramo do direito público que regulamenta as normas da Previdência Social, o sistema de proteção social que garante benefícios a trabalhadores e dependentes em situações de incapacidade, doença, velhice ou morte.</p>
                            </div>
                        </div>
                    </div>
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                Como posso saber se tenho direito a um benefício do INSS ?
                            </button>
                        </h2>
                        <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                            <div className="accordion-body">
                                <p>É necessário verificar o histórico de contribuições e cumprir os requisitos específicos de cada benefício. Um advogado previdenciário pode ajudar nessa análise.</p>
                            </div>
                        </div>
                    </div>
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                Quando posso entrar com uma ação contra o INSS ?
                            </button>
                        </h2>
                        <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                            <div className="accordion-body">
                                <p>Quando o benefício for negado indevidamente, demorar mais de 45 dias para ser analisado, ou houver erro no cálculo ou pagamento.</p>
                            </div>
                        </div>
                    </div>
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                Quando devo começar meu planejamento de aposentadoria ?
                            </button>
                        </h2>
                        <div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                            <div className="accordion-body">
                                <p>O ideal é começar anos antes de se aposentar, para ter tempo de ajustar contribuições e reunir documentos.</p>
                            </div>
                        </div>
                    </div>
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                                O INSS negou meu pedido de BPC, o que posso fazer ?
                            </button>
                        </h2>
                        <div id="collapseFive" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                            <div className="accordion-body">
                                <p>É possível recorrer administrativamente ou entrar com ação judicial para reverter a negativa.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}