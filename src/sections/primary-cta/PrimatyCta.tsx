import './PrimaryCta.css'

export const PrimaryCta = ()=>{
    return(
        <section className='primary-cta'>
            <div className='primary-cta-title'>
                <h1>Garantia dos seus direitos previdenciários com agilidade</h1>
                <p>Especialista em Direito Previdenciário, oferecemos soluções completas para requerimentos de benefícios, ações contra o INSS, contagem de tempo de contribuição, planejamento de aposentadorias e revisões, assegurando o máximo de proteção para você.</p>
            </div>
            <div className='cta-profile'>
                <img className='profile-photo' src="img/profile.png" alt="" />
                <a href=""><i className="fab fa-whatsapp" style={{fontSize: '40px'}}></i>Preciso de um especialista !</a>
            </div>            
        </section>
    );
}