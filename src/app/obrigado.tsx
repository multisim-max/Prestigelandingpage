import { useEffect, useState } from "react";
import logoSvg from "../imports/logo-1-1.svg";
import asnLogo from "figma:asset/e2964d8b9101de647131788566e2793dc3bdd64a.png";

export default function Obrigado() {
  const [countdown, setCountdown] = useState(8);

  useEffect(() => {
    const whatsappMessage = encodeURIComponent(
      "Vim pelo site da Prestige e gostaria de receber mais informações"
    );
    const whatsappUrl = `https://wa.me/5522999017224?text=${whatsappMessage}`;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          window.location.href = whatsappUrl;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; background: #f7f4ef; }
        .obrigado-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #0d1b2a 0%, #1a2a4a 60%, #0d1b2a 100%);
          padding: 40px 20px;
        }
        .obrigado-card {
          background: #fff;
          border-radius: 16px;
          padding: 60px 48px;
          max-width: 520px;
          width: 100%;
          text-align: center;
          box-shadow: 0 30px 80px rgba(0,0,0,0.4);
        }
        .obrigado-logo { margin-bottom: 32px; }
        .obrigado-logo img { height: 48px; object-fit: contain; }
        .check-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #c9a84c, #e8c96e);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 28px;
          font-size: 40px;
          color: #fff;
          font-weight: bold;
        }
        .obrigado-title {
          font-family: 'Playfair Display', serif;
          color: #1a2a4a;
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 16px;
          line-height: 1.2;
        }
        .obrigado-subtitle {
          color: #666;
          font-size: 16px;
          line-height: 1.7;
          margin-bottom: 36px;
        }
        .progress-wrap {
          background: #e8e0d0;
          border-radius: 4px;
          height: 6px;
          overflow: hidden;
          margin-bottom: 12px;
        }
        .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #c9a84c, #e8c96e);
          border-radius: 4px;
          animation: progressFill 8s linear forwards;
        }
        @keyframes progressFill {
          from { width: 0%; }
          to { width: 100%; }
        }
        .countdown-text {
          color: #999;
          font-size: 13px;
          margin-bottom: 28px;
        }
        .whatsapp-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #25D366;
          color: #fff;
          text-decoration: none;
          padding: 14px 28px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 15px;
          transition: background 0.2s;
        }
        .whatsapp-btn:hover { background: #20b858; }
        .obrigado-footer {
          margin-top: 40px;
          text-align: center;
        }
        .obrigado-footer img { height: 32px; opacity: 0.7; }
        .obrigado-footer p {
          color: rgba(255,255,255,0.5);
          font-size: 12px;
          margin-top: 10px;
        }
        @media (max-width: 480px) {
          .obrigado-card { padding: 40px 24px; }
          .obrigado-title { font-size: 26px; }
        }
      `}</style>

      <div className="obrigado-page">
        <div className="obrigado-card">
          <div className="obrigado-logo">
            <img src={logoSvg} alt="Prestige Residences" />
          </div>
          <div className="check-icon">✓</div>
          <h1 className="obrigado-title">Cadastro realizado!</h1>
          <p className="obrigado-subtitle">
            Obrigado pelo seu interesse no <strong>Prestige Residences &amp; Club</strong>.
            Em instantes um de nossos corretores entrará em contato com você pelo WhatsApp.
          </p>
          <div className="progress-wrap">
            <div className="progress-bar" />
          </div>
          <p className="countdown-text">Redirecionando para o WhatsApp em {countdown} segundo{countdown !== 1 ? 's' : ''}...</p>
          <a
            href={`https://wa.me/5522999017224?text=${encodeURIComponent('Vim pelo site da Prestige e gostaria de receber mais informações')}`}
            className="whatsapp-btn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Falar agora no WhatsApp
          </a>
        </div>
        <div className="obrigado-footer">
          <img src={asnLogo} alt="ASN Imóveis" />
          <p>ASN Imóveis - CRECI RJ 7435 | Imobiliária parceira</p>
        </div>
      </div>
    </>
  );
}