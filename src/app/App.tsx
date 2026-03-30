import Obrigado from "./obrigado";
import logoSvg from "../imports/logo-1-1.svg";
import bgImage from "figma:asset/5a3e102c72567483807cf56a1bbb16c5f9612bb2.png";
import img1970 from "figma:asset/829b207cf4d1df94dc37045e49b976c94f235790.png";
import img2020 from "figma:asset/d7616e91390501987cf8a8e518ee017ea7cb7892.png";
import img2022 from "figma:asset/4c0653e7b8f6e09670f087f1fd2b4d568221e4b4.png";
import img2024 from "figma:asset/a0d0cfdcb1963ac5dd916a7a83a99e39506f3daf.png";
import img2025 from "figma:asset/25dd0059ab3f303af4bcedeb4f7ddd6de60c7af5.png";
import asnLogo from "figma:asset/e2964d8b9101de647131788566e2793dc3bdd64a.png";
import { useState, useEffect } from "react";
import { projectId, publicAnonKey } from "/utils/supabase/info";

export default function App() {
  const [formData, setFormData] = useState({
    nome: "",
    telefone: "",
    email: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Google Tag Manager
  useEffect(() => {
    // Script 1: gtag.js async
    const script1 = document.createElement('script');
    script1.async = true;
    script1.src = 'https://www.googletagmanager.com/gtag/js?id=AW-18009323101';
    document.head.appendChild(script1);

    // Script 2: gtag config
    const script2 = document.createElement('script');
    script2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'AW-18009323101');
    `;
    document.head.appendChild(script2);
  }, []);

  if (window.location.pathname === '/obrigado') return <Obrigado />;
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Enviar dados para o servidor Supabase
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-c78aa7de/leads`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            nome: formData.nome,
            telefone: formData.telefone,
            email: formData.email
          })
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
                            window.location.href = '/obrigado';
        } else {
        console.error("Erro ao salvar lead:", result);
        alert("Erro ao enviar formulário. Por favor, tente novamente.");
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error("Erro na requisição:", error);
      alert("Erro ao enviar formulário. Por favor, tente novamente.");
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Inter', sans-serif;
          color: #ffffff;
          overflow-x: hidden;
        }
        
        .header {
          background: #0D1B2A;
          padding: 20px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        }
        
        .header-left {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        
        .asn-logo-img {
          height: 50px;
          width: auto;
        }
        
        .asn-creci {
          font-size: 11px;
          color: #888888;
          margin-top: 5px;
          font-weight: 400;
        }
        
        .header-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .whatsapp-icon {
          width: 24px;
          height: 24px;
          fill: #25D366;
        }
        
        .header-phone {
          font-size: 18px;
          font-weight: 600;
          color: #ffffff;
          text-decoration: none;
          transition: color 0.3s;
        }
        
        .header-phone:hover {
          color: #25D366;
        }
        
        .whatsapp-float {
          position: fixed;
          bottom: 30px;
          right: 30px;
          background: #25D366;
          color: #ffffff;
          padding: 16px 24px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          font-weight: 600;
          font-size: 16px;
          box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
          transition: all 0.3s ease;
          z-index: 1000;
        }
        
        .whatsapp-float:hover {
          background: #20BA5A;
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 6px 30px rgba(37, 211, 102, 0.6);
        }
        
        .whatsapp-float-icon {
          width: 24px;
          height: 24px;
          fill: #ffffff;
        }
        
        .hero {
          background: #1a2a4a;
          background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><line x1="0" y1="0" x2="0" y2="40" stroke="%23c9a84c" stroke-width="0.5" opacity="0.1"/><line x1="0" y1="0" x2="40" y2="0" stroke="%23c9a84c" stroke-width="0.5" opacity="0.1"/></svg>');
          background-size: 40px 40px;
          background-position: center;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 60px 20px;
          position: relative;
        }
        
        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: url('${bgImage}');
          background-size: cover;
          background-position: center;
          opacity: 0.15;
          z-index: 0;
        }
        
        .hero-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
          width: 100%;
          position: relative;
          z-index: 1;
        }
        
        .hero-left {
          animation: fadeInLeft 1s ease-out;
        }
        
        .logo-image {
          width: 100%;
          max-width: 320px;
          height: auto;
          margin-bottom: 20px;
        }
        
        .logo-subtitle {
          font-family: 'Playfair Display', serif;
          font-size: 18px;
          color: #c9a84c;
          letter-spacing: 2px;
          margin-bottom: 40px;
          font-weight: 300;
        }
        
        .hero-text {
          font-family: 'Playfair Display', serif;
          font-size: 42px;
          line-height: 1.3;
          margin-bottom: 10px;
          color: #ffffff;
        }
        
        .hero-text-gold {
          font-family: 'Playfair Display', serif;
          font-size: 48px;
          font-style: italic;
          color: #c9a84c;
          margin-bottom: 20px;
        }
        
        .hero-subtitle {
          font-size: 16px;
          color: rgba(255, 255, 255, 0.8);
          font-weight: 300;
        }
        
        .form-card {
          background: #f5f0e8;
          padding: 40px;
          border-radius: 8px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: fadeInRight 1s ease-out;
        }
        
        .form-title {
          color: #1a2a4a;
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 30px;
          font-family: 'Playfair Display', serif;
        }
        
        .form-group {
          margin-bottom: 25px;
        }
        
        .form-input, .form-select {
          width: 100%;
          padding: 12px 0;
          border: none;
          border-bottom: 2px solid #d0c5b0;
          background: transparent;
          font-size: 16px;
          color: #1a2a4a;
          font-family: 'Inter', sans-serif;
          transition: border-color 0.3s;
        }
        
        .form-input:focus, .form-select:focus {
          outline: none;
          border-bottom-color: #c9a84c;
        }
        
        .form-input::placeholder {
          color: #8a7d6b;
        }
        
        .form-select {
          cursor: pointer;
        }
        
        .form-button {
          width: 100%;
          padding: 16px;
          background: #c9a84c;
          color: #ffffff;
          border: none;
          border-radius: 4px;
          font-size: 16px;
          font-weight: 600;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.3s;
          margin-top: 10px;
          text-transform: uppercase;
        }
        
        .form-button:hover {
          background: #b8973d;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(201, 168, 76, 0.3);
        }
        
        .callout {
          background: #1a2a4a;
          padding: 100px 20px;
          text-align: center;
        }
        
        .callout-text {
          font-family: 'Playfair Display', serif;
          font-size: 38px;
          line-height: 1.5;
          max-width: 900px;
          margin: 0 auto;
          color: #ffffff;
        }
        
        .callout-highlight {
          color: #c9a84c;
          font-style: italic;
        }
        
        .timeline {
          background: #1a2a4a;
          padding: 100px 20px;
          position: relative;
        }
        
        .timeline-container {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
        }
        
        .timeline-line {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          background: #c9a84c;
          transform: translateX(-50%);
        }
        
        .timeline-item {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          margin-bottom: 80px;
          position: relative;
          opacity: 0;
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .timeline-item:nth-child(1) { animation-delay: 0.1s; }
        .timeline-item:nth-child(2) { animation-delay: 0.2s; }
        .timeline-item:nth-child(3) { animation-delay: 0.3s; }
        .timeline-item:nth-child(4) { animation-delay: 0.4s; }
        .timeline-item:nth-child(5) { animation-delay: 0.5s; }
        .timeline-item:nth-child(6) { animation-delay: 0.6s; }
        
        .timeline-item-left .timeline-content {
          text-align: right;
          grid-column: 1;
        }
        
        .timeline-item-left .timeline-image {
          grid-column: 2;
        }
        
        .timeline-item-right .timeline-image {
          grid-column: 1;
        }
        
        .timeline-item-right .timeline-content {
          grid-column: 2;
        }
        
        .timeline-year {
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          font-weight: 700;
          color: #c9a84c;
          margin-bottom: 15px;
        }
        
        .timeline-text {
          font-size: 16px;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.9);
        }
        
        .timeline-text strong {
          color: #c9a84c;
          font-weight: 600;
        }
        
        .timeline-image {
          position: relative;
          height: 280px;
          border-radius: 8px;
          overflow: hidden;
        }
        
        .timeline-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.3));
        }
        
        .timeline-dot {
          position: absolute;
          left: 50%;
          top: 20px;
          width: 16px;
          height: 16px;
          background: #c9a84c;
          border: 4px solid #1a2a4a;
          border-radius: 50%;
          transform: translateX(-50%);
          z-index: 2;
        }
        
        .footer {
          background: #000000;
          padding: 60px 20px 40px;
          text-align: center;
        }
        
        .footer-logo-image {
          width: 100%;
          max-width: 280px;
          height: auto;
          margin: 0 auto 15px;
          display: block;
        }
        
        .footer-subtitle {
          font-family: 'Playfair Display', serif;
          font-size: 16px;
          color: #c9a84c;
          letter-spacing: 2px;
          margin-bottom: 40px;
        }
        
        .footer-legal {
          max-width: 800px;
          margin: 0 auto 20px;
          font-size: 12px;
          line-height: 1.6;
          color: #888888;
        }
        
        .footer-cnpj {
          font-size: 12px;
          color: #888888;
        }
        
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @media (max-width: 968px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 50px;
          }
          
          .logo {
            font-size: 48px;
          }
          
          .hero-text {
            font-size: 32px;
          }
          
          .hero-text-gold {
            font-size: 36px;
          }
          
          .timeline {
            padding: 60px 20px;
          }
          
          .timeline-container {
            padding-left: 0;
          }
          
          .timeline-line {
            display: none;
          }
          
          .timeline-item {
            grid-template-columns: 1fr;
            gap: 15px;
            margin-bottom: 60px;
            text-align: center;
          }
          
          .timeline-item-left .timeline-content,
          .timeline-item-right .timeline-content {
            text-align: center;
            grid-column: 1;
            grid-row: 2;
          }
          
          .timeline-item-left .timeline-image,
          .timeline-item-right .timeline-image {
            grid-column: 1;
            grid-row: 1;
            height: 200px;
            max-width: 400px;
            margin: 0 auto;
          }
          
          .timeline-dot {
            display: none;
          }
          
          .timeline-year {
            font-size: 26px;
            margin-bottom: 12px;
          }
          
          .timeline-text {
            font-size: 15px;
            line-height: 1.6;
            max-width: 500px;
            margin: 0 auto;
          }
          
          .callout {
            padding: 60px 20px;
          }
          
          .callout-text {
            font-size: 28px;
          }
          
          .header {
            padding: 15px 20px;
          }
          
          .asn-logo-img {
            height: 40px;
          }
          
          .header-phone {
            font-size: 16px;
          }
          
          .whatsapp-float {
            bottom: 20px;
            right: 20px;
            padding: 12px 20px;
            font-size: 14px;
          }
          
          .whatsapp-float-icon {
            width: 24px;
            height: 24px;
          }
          
          .form-card {
            padding: 30px 25px;
          }
          
          .form-title {
            font-size: 20px;
            margin-bottom: 25px;
          }
        }
        
        @media (max-width: 480px) {
          .hero-text {
            font-size: 26px;
          }
          
          .hero-text-gold {
            font-size: 30px;
          }
          
          .logo-image {
            max-width: 250px;
          }
          
          .timeline-image {
            height: 160px;
            max-width: 100%;
          }
          
          .timeline-year {
            font-size: 22px;
          }
          
          .timeline-text {
            font-size: 14px;
          }
          
          .callout-text {
            font-size: 22px;
          }
          
          .whatsapp-float span {
            display: none;
          }
          
          .whatsapp-float {
            padding: 14px;
            border-radius: 8px;
          }
        }
      `}</style>

      {/* Header */}
      <header className="header">
        <div className="header-left">
          <img src={asnLogo} alt="ASN Logo" className="asn-logo-img" />
          <div className="asn-creci text-center">CRECI RJ 7435</div>
        </div>
        <div className="header-right">
          <svg className="whatsapp-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          <a href="https://wa.me/5522999017224" className="header-phone">(22) 99901-7224</a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-left">
            <img src={logoSvg} alt="Prestige Logo" className="logo-image" />
            
            
            <div className="hero-text">Viva em um residencial</div>
            <div className="hero-text">fechado de alto padrão</div>
            <div className="hero-text-gold">em Macaé.</div>
            
            <div className="hero-subtitle">Lotes com total segurança, infraestrutura completa e máxima valorização</div>
          </div>
          
          <div className="form-card">
            <h2 className="form-title">Pré-cadastro: receba informações, novidades e dicas com a ASN Imóveis</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Nome completo" 
                  required 
                  name="nome"
                  value={formData.nome}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <input 
                  type="tel" 
                  className="form-input" 
                  placeholder="Telefone/Whatsapp" 
                  required 
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <input 
                  type="email" 
                  className="form-input" 
                  placeholder="E-mail" 
                  required 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
              <button type="submit" className="form-button" disabled={isSubmitting}>
                {isSubmitting ? "Enviando..." : "Quero receber informações"}
              </button>
              <p style={{ 
                marginTop: '20px', 
                textAlign: 'center', 
                color: '#8a7d6b', 
                fontSize: '10px',
                fontWeight: '400',
                lineHeight: '1.5',
                opacity: '0.85'
              }}>Este formulário é um pré-cadastro para receber informações. O empreendimento está em processo de aprovação e registro perante os órgãos municipais e o Cartório de Registro de Imóveis. A comercialização das unidades somente ocorrerá após o registro do loteamento, nos termos da Lei nº 6.766/1979.              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Callout Section */}
      <section className="callout">
        <p className="callout-text">
          Quando uma cidade alcança um <span className="callout-highlight">novo patamar</span>, ela merece um marco à <span className="callout-highlight">altura</span>.
        </p>
      </section>

      {/* Timeline Section */}
      <section className="timeline">
        <div className="timeline-container">
          <div className="timeline-line"></div>
          
          {/* 1970-2000 */}
          <div className="timeline-item timeline-item-left">
            <div className="timeline-content">
              <div className="timeline-dot"></div>
              <div className="timeline-year">1970–2000</div>
              <p className="timeline-text">
                Macaé se consolida como Capital Nacional do Petróleo
              </p>
            </div>
            <div className="timeline-image">
              <img src={img1970} alt="Plataforma de petróleo" style={{ objectFit: 'contain' }} />
            </div>
          </div>

          {/* 2020-2021 */}
          <div className="timeline-item timeline-item-right">
            <div className="timeline-image">
              <img src={img2020} alt="Orla de Macaé" style={{ objectFit: 'contain' }} />
            </div>
            <div className="timeline-content">
              <div className="timeline-dot"></div>
              <div className="timeline-year">2020–2021</div>
              <p className="timeline-text">
                Aumento significativo de empregos e crescimento do PIB municipal
              </p>
            </div>
          </div>

          {/* 2022-2023 */}
          <div className="timeline-item timeline-item-left">
            <div className="timeline-content">
              <div className="timeline-dot"></div>
              <div className="timeline-year">2022–2023</div>
              <p className="timeline-text">
                Macaé avança <strong>131 posições</strong> no ranking nacional e se torna a melhor cidade para negócios do estado
              </p>
            </div>
            <div className="timeline-image">
              <img src={img2022} alt="Cidade moderna" style={{ objectFit: 'contain' }} />
            </div>
          </div>

          {/* 2024 */}
          <div className="timeline-item timeline-item-right">
            <div className="timeline-image">
              <img src={img2024} alt="Hotel de luxo" style={{ objectFit: 'contain' }} />
            </div>
            <div className="timeline-content">
              <div className="timeline-dot"></div>
              <div className="timeline-year">2024</div>
              <p className="timeline-text">
                Classe A em turismo e <strong>2ª maior rede hoteleira do Rio de Janeiro</strong>
              </p>
            </div>
          </div>

          {/* 2025 */}
          <div className="timeline-item timeline-item-left">
            <div className="timeline-content">
              <div className="timeline-dot"></div>
              <div className="timeline-year">2025</div>
              <p className="timeline-text">
                <strong>1º lugar em Governança e Gestão Pública</strong>, investimentos de R$35 milhões em hospital e R$70 milhões no carnaval
              </p>
            </div>
            <div className="timeline-image">
              <img src={img2025} alt="Desenvolvimento urbano" style={{ objectFit: 'contain' }} />
            </div>
          </div>

          {/* 2026 */}
          <div className="timeline-item timeline-item-right">
            <div className="timeline-image">
              <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop" alt="Empreendimento de luxo" style={{ objectFit: 'contain' }} />
            </div>
            <div className="timeline-content">
              <div className="timeline-dot"></div>
              <div className="timeline-year">2026</div>
              <p className="timeline-text">
                R$123 bilhões investidos pela Petrobras, US$9 bilhões pela Equinor. A cidade <strong>cresceu e atraiu grandes investimentos</strong>. É neste cenário de prosperidade que <strong>nasce o Prestige Residences & Club</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <img src={logoSvg} alt="Prestige Logo" className="footer-logo-image" />
        
        
        <p className="footer-legal">
          ASN Imóveis - CRECI RJ 7435 | Imobiliária parceira
        </p>
        
        <p className="footer-legal">
          Empreendimento em processo de aprovação e registro perante os órgãos municipais e o Cartório de Registro de Imóveis. A comercialização das unidades somente ocorrerá após o registro do loteamento, nos termos da Lei nº 6.766/1979.
        </p>
        
        
      </footer>

      {/* WhatsApp Float */}
      <a href="https://wa.me/5522999017224" className="whatsapp-float">
        <svg className="whatsapp-float-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Fale com um corretor
      </a>
    </>
  );
}