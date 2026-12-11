import { NavLink, useNavigate } from 'react-router-dom';
import { MapPin, ChevronDown, LogOut } from 'lucide-react';
import { obterProdutorLogado, sairProdutor } from '../services/produtorService';
import type { Propriedade } from '../types/pluvia';

interface NavbarProps {
  propriedades: Propriedade[];
  propriedadeAtivaId: number | null;
  onSelecionarPropriedade: (id: number) => void;
}

export function Navbar({
  propriedades,
  propriedadeAtivaId,
  onSelecionarPropriedade,
}: NavbarProps) {
  const navigate = useNavigate();
  const produtor = obterProdutorLogado();
  const primeiroNome = produtor?.nome.split(' ')[0] || 'Produtor';
  const inicial = primeiroNome.charAt(0).toUpperCase();

  function handleSair() {
    sairProdutor();
    navigate('/');
  }

  return (
    <header className="bg-[#063B25] text-white px-6 py-3 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Marca + Links */}
        <div className="flex items-center gap-8">
          <NavLink
            to="/dashboard"
            className="flex items-center gap-2.5 font-bold text-xl tracking-tight"
          >
            <img
              src="/logo-pluvia.png"
              alt="Pluvia"
              className="w-9 h-9 rounded-full object-contain shrink-0"
            />
            <span>Pluvia</span>
          </NavLink>

          <nav className="flex items-center gap-2 text-sm font-medium">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive
                  ? 'bg-[#EAB308] text-[#063B25] font-semibold px-4 py-1.5 rounded-full transition'
                  : 'text-emerald-100 hover:text-white px-4 py-1.5 rounded-full transition'
              }
            >
              Visão geral
            </NavLink>
            <NavLink
              to="/propriedades"
              className={({ isActive }) =>
                isActive
                  ? 'bg-[#EAB308] text-[#063B25] font-semibold px-4 py-1.5 rounded-full transition'
                  : 'text-emerald-100 hover:text-white px-4 py-1.5 rounded-full transition'
              }
            >
              Propriedades
            </NavLink>
            <NavLink
              to="/historico"
              className={({ isActive }) =>
                isActive
                  ? 'bg-[#EAB308] text-[#063B25] font-semibold px-4 py-1.5 rounded-full transition'
                  : 'text-emerald-100 hover:text-white px-4 py-1.5 rounded-full transition'
              }
            >
              Histórico
            </NavLink>
          </nav>
        </div>

        {/* Seletor de Propriedade + Usuário */}
        <div className="flex items-center gap-3">
          {propriedades.length > 0 && (
            <div className="relative inline-flex items-center bg-white text-[#063B25] rounded-full pl-3.5 pr-8 py-1.5 text-sm font-medium shadow-xs">
              <MapPin size={16} className="text-emerald-700 mr-2 shrink-0" />
              <select
                aria-label="Selecionar propriedade"
                value={propriedadeAtivaId ?? ''}
                onChange={(e) => onSelecionarPropriedade(Number(e.target.value))}
                className="appearance-none bg-transparent pr-2 focus:outline-none cursor-pointer font-semibold text-[#063B25]"
              >
                {propriedades.map((prop) => (
                  <option key={prop.idPropriedade} value={prop.idPropriedade}>
                    {prop.nome}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-2.5 text-emerald-800"
              />
            </div>
          )}

          <div className="flex items-center gap-2 bg-[#0A4F33] border border-emerald-700/60 rounded-full pl-1.5 pr-3 py-1 text-sm">
            <span className="w-7 h-7 rounded-full bg-[#EAB308] text-[#063B25] font-bold flex items-center justify-center text-xs">
              {inicial}
            </span>
            <span className="font-medium">{primeiroNome}</span>
            <button
              type="button"
              onClick={handleSair}
              title="Sair da conta"
              className="ml-1 text-emerald-200 hover:text-white cursor-pointer"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;