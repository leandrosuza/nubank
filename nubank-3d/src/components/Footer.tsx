'use client';

export default function Footer() {
  return (
    <footer className="w-full bg-[#09060D] border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#820AD1] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-white font-semibold text-lg">Nubank</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Uma nova experiência financeira, construída para acompanhar a sua evolução.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Produto</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-500 hover:text-[#820AD1] text-sm transition-colors duration-200">Conta</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#820AD1] text-sm transition-colors duration-200">Cartão</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#820AD1] text-sm transition-colors duration-200">Investimentos</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#820AD1] text-sm transition-colors duration-200">Empréstimo</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Empresa</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-500 hover:text-[#820AD1] text-sm transition-colors duration-200">Sobre</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#820AD1] text-sm transition-colors duration-200">Carreiras</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#820AD1] text-sm transition-colors duration-200">Blog</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#820AD1] text-sm transition-colors duration-200">Imprensa</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Suporte</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-500 hover:text-[#820AD1] text-sm transition-colors duration-200">Ajuda</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#820AD1] text-sm transition-colors duration-200">Segurança</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#820AD1] text-sm transition-colors duration-200">Privacidade</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#820AD1] text-sm transition-colors duration-200">Termos</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            © 2026 Nubank. Todos os direitos reservados.
          </p>
          <p className="text-gray-600 text-xs">
            Este é um projeto conceitual independente, não afiliado ao Nubank.
          </p>
        </div>
      </div>
    </footer>
  );
}
