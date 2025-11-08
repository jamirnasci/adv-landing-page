import './Services.css'

export const ServicesSection = () => {
    return (
        <>
            <section className="services-section">
                <h1>Meus Serviços</h1>
                <div className='services-container'>
                    <div className="services-card">
                        <img src="/img/previdencia.jpg" alt="" />                        
                        <strong>Benefícios</strong>
                        <p>Pedido formal feito ao INSS para solicitar algum tipo de benefício, como aposentadoria, auxílio-doença, pensão por morte, entre outros.</p>
                    </div>
                    <div className="services-card">
                        <img src="/img/inss.jpg" alt="" />                        
                        <strong>Ações contra o INSS</strong>
                        <p>Uma ação contra o INSS pode ser movida quando um benefício é negado, não é analisado em até 45 dias ou quando há outras falhas na prestação de serviços</p>
                    </div>
                    <div className="services-card">
                        <img src="/img/bpc-loas.jpg" alt="" />                        
                        <strong>BPC / LOAS</strong>
                        <p>É destinado a idosos com 65 anos ou mais e pessoas com deficiência de qualquer idade. Um advogado pode ajudar a reverter negativas injustas do INSS e garantir o BPC/LOAS.</p>
                    </div>
                    <div className="services-card">
                        <img src="/img/aposentadoria.webp" alt="" />    
                        <strong>Planejamento de Aposentadorias</strong>
                        <p>O planejamento de aposentadorias envolve definir objetivos financeiros, calcular gastos futuros, criar uma estratégia de investimentos e entender o seu histórico previdenciário com antecedência.</p>
                    </div>
                </div>
            </section>
        </>
    )
}