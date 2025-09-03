import React from 'react';
import { Svg, Path, Circle, Line, Rect, G, Defs, LinearGradient, Stop } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
}

export const AntitabagismoIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Defs>
      <LinearGradient id="smokeFree" x1="0%" y1="0%" x2="100%" y2="100%">
        <Stop offset="0%" stopColor={color} stopOpacity="0.8" />
        <Stop offset="100%" stopColor={color} stopOpacity="1" />
      </LinearGradient>
    </Defs>
    
    {/* Círculo de fundo com gradiente suave */}
    <Circle cx="12" cy="12" r="11" fill="url(#smokeFree)" opacity="0.1" />
    
    {/* Pulmões estilizados */}
    <Path 
      d="M8 6C6.5 6 5 7.5 5 9.5V14C5 16 6.5 17.5 8 17.5C8.5 17.5 9 17 9 16.5V8C9 7 8.5 6 8 6Z" 
      fill={color} 
      opacity="0.9"
    />
    <Path 
      d="M16 6C17.5 6 19 7.5 19 9.5V14C19 16 17.5 17.5 16 17.5C15.5 17.5 15 17 15 16.5V8C15 7 15.5 6 16 6Z" 
      fill={color} 
      opacity="0.9"
    />
    
    {/* Coração no centro simbolizando saúde */}
    <Path 
      d="M12 14.5C12 14.5 10 12.5 10 11C10 10 10.5 9.5 11.5 9.5C12 9.5 12 10 12 10S12 9.5 12.5 9.5C13.5 9.5 14 10 14 11C14 12.5 12 14.5 12 14.5Z" 
      fill={color}
    />
    
    {/* Elementos de ar limpo */}
    <Circle cx="7" cy="4" r="1" fill={color} opacity="0.6" />
    <Circle cx="17" cy="4" r="1" fill={color} opacity="0.6" />
    <Circle cx="4" cy="8" r="0.8" fill={color} opacity="0.4" />
    <Circle cx="20" cy="8" r="0.8" fill={color} opacity="0.4" />
  </Svg>
);

export const AlcoolicosIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Defs>
      <LinearGradient id="recovery" x1="0%" y1="0%" x2="100%" y2="100%">
        <Stop offset="0%" stopColor={color} stopOpacity="0.8" />
        <Stop offset="100%" stopColor={color} stopOpacity="1" />
      </LinearGradient>
    </Defs>
    
    {/* Círculo de apoio */}
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" fill="none" opacity="0.3" />
    
    {/* Pessoas se apoiando - círculo de apoio */}
    <Circle cx="12" cy="8" r="2" fill={color} opacity="0.8" />
    <Path d="M12 10C10 10 8 11 8 13V16H16V13C16 11 14 10 12 10Z" fill={color} opacity="0.8" />
    
    {/* Mãos se conectando */}
    <Path d="M6 12C6 12 8 10 10 12" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none" />
    <Path d="M18 12C18 12 16 10 14 12" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none" />
    
    {/* Símbolo de renovação */}
    <Path 
      d="M12 18C12 18 10 19 10 20C10 21 11 22 12 22C13 22 14 21 14 20C14 19 12 18 12 18Z" 
      fill={color} 
      opacity="0.6"
    />
  </Svg>
);

export const SaudeIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Defs>
      <LinearGradient id="health" x1="0%" y1="0%" x2="100%" y2="100%">
        <Stop offset="0%" stopColor={color} stopOpacity="0.8" />
        <Stop offset="100%" stopColor={color} stopOpacity="1" />
      </LinearGradient>
    </Defs>
    
    {/* Cruz médica moderna */}
    <Rect x="10" y="4" width="4" height="16" rx="2" fill={color} />
    <Rect x="4" y="10" width="16" height="4" rx="2" fill={color} />
    
    {/* Círculo de fundo suave */}
    <Circle cx="12" cy="12" r="11" fill="url(#health)" opacity="0.1" />
    
    {/* Pulso cardíaco estilizado */}
    <Path 
      d="M3 12H7L9 8L11 16L13 8L15 12H21" 
      stroke={color} 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      fill="none"
      opacity="0.7"
    />
    
    {/* Coração pequeno no centro */}
    <Path 
      d="M12 14C12 14 10.5 12.5 10.5 11.5C10.5 11 11 10.5 11.5 10.5C12 10.5 12 11 12 11S12 10.5 12.5 10.5C13 10.5 13.5 11 13.5 11.5C13.5 12.5 12 14 12 14Z" 
      fill={color}
      opacity="0.8"
    />
  </Svg>
);

export const NotificacaoIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Defs>
      <LinearGradient id="notification" x1="0%" y1="0%" x2="100%" y2="100%">
        <Stop offset="0%" stopColor={color} stopOpacity="0.8" />
        <Stop offset="100%" stopColor={color} stopOpacity="1" />
      </LinearGradient>
    </Defs>
    
    {/* Sino moderno com cantos arredondados */}
    <Path 
      d="M12 2C9 2 6.5 4.5 6.5 7.5C6.5 10.5 5 13 4 15H20C19 13 17.5 10.5 17.5 7.5C17.5 4.5 15 2 12 2Z" 
      fill={color}
      opacity="0.9"
    />
    
    {/* Base do sino */}
    <Rect x="4" y="15" width="16" height="2" rx="1" fill={color} />
    
    {/* Ondas de som */}
    <Path d="M19 8C20 8 21 9 21 10" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
    <Path d="M20 6C22 6 24 8 24 11" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.4" />
    
    {/* Indicador de atividade */}
    <Circle cx="18" cy="6" r="2.5" fill="#FF4444" opacity="0.9" />
    <Circle cx="18" cy="6" r="1" fill="#FFFFFF" />
    
    {/* Som do sino */}
    <Path d="M10.5 19C10.5 20.4 11.1 21 12 21C12.9 21 13.5 20.4 13.5 19" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

export const EducacaoIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Defs>
      <LinearGradient id="education" x1="0%" y1="0%" x2="100%" y2="100%">
        <Stop offset="0%" stopColor={color} stopOpacity="0.8" />
        <Stop offset="100%" stopColor={color} stopOpacity="1" />
      </LinearGradient>
    </Defs>
    
    {/* Livro aberto moderno */}
    <Path 
      d="M4 6C4 4.9 4.9 4 6 4H10C11.1 4 12 4.9 12 6V18C12 19.1 11.1 20 10 20H6C4.9 20 4 19.1 4 18V6Z" 
      fill={color} 
      opacity="0.8"
    />
    <Path 
      d="M20 6C20 4.9 19.1 4 18 4H14C12.9 4 12 4.9 12 6V18C12 19.1 12.9 20 14 20H18C19.1 20 20 19.1 20 18V6Z" 
      fill={color} 
      opacity="0.8"
    />
    
    {/* Páginas */}
    <Line x1="6" y1="8" x2="10" y2="8" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
    <Line x1="6" y1="10" x2="10" y2="10" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
    <Line x1="6" y1="12" x2="9" y2="12" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
    
    <Line x1="14" y1="8" x2="18" y2="8" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
    <Line x1="14" y1="10" x2="18" y2="10" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
    <Line x1="14" y1="12" x2="17" y2="12" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
    
    {/* Estrela de conhecimento */}
    <Path 
      d="M12 2L13 6L17 6L14 9L15 13L12 11L9 13L10 9L7 6L11 6L12 2Z" 
      fill={color} 
      opacity="0.9"
    />
  </Svg>
);

export const FinanceiroIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Defs>
      <LinearGradient id="finance" x1="0%" y1="0%" x2="100%" y2="100%">
        <Stop offset="0%" stopColor={color} stopOpacity="0.8" />
        <Stop offset="100%" stopColor={color} stopOpacity="1" />
      </LinearGradient>
    </Defs>
    
    {/* Carteira moderna */}
    <Rect x="4" y="8" width="16" height="10" rx="3" fill={color} opacity="0.9" />
    <Rect x="4" y="6" width="16" height="4" rx="2" fill={color} />
    
    {/* Cartões */}
    <Rect x="6" y="10" width="12" height="2" rx="1" fill="#FFFFFF" opacity="0.3" />
    <Rect x="6" y="13" width="8" height="1.5" rx="0.75" fill="#FFFFFF" opacity="0.5" />
    
    {/* Símbolo de moeda */}
    <Circle cx="16" cy="4" r="3" fill={color} />
    <Path d="M15 2V6M17 2V6M15.5 3H16.5M15.5 5H16.5" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
    
    {/* Gráfico de crescimento */}
    <Path d="M2 20L6 16L10 18L14 14L18 16" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.7" />
    <Circle cx="18" cy="16" r="1.5" fill={color} />
  </Svg>
);

export const CidadaoIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Defs>
      <LinearGradient id="citizen" x1="0%" y1="0%" x2="100%" y2="100%">
        <Stop offset="0%" stopColor={color} stopOpacity="0.8" />
        <Stop offset="100%" stopColor={color} stopOpacity="1" />
      </LinearGradient>
    </Defs>
    
    {/* Prédio moderno */}
    <Rect x="3" y="8" width="18" height="13" rx="2" fill={color} opacity="0.9" />
    
    {/* Telhado elegante */}
    <Path d="M2 8L12 3L22 8L20 8L12 4L4 8Z" fill={color} />
    
    {/* Janelas modernas */}
    <Rect x="6" y="11" width="2" height="3" rx="0.5" fill="#FFFFFF" opacity="0.7" />
    <Rect x="9" y="11" width="2" height="3" rx="0.5" fill="#FFFFFF" opacity="0.7" />
    <Rect x="13" y="11" width="2" height="3" rx="0.5" fill="#FFFFFF" opacity="0.7" />
    <Rect x="16" y="11" width="2" height="3" rx="0.5" fill="#FFFFFF" opacity="0.7" />
    
    {/* Entrada principal */}
    <Rect x="10" y="15" width="4" height="6" rx="2" fill="#FFFFFF" opacity="0.8" />
    <Circle cx="12" cy="17" r="0.5" fill={color} />
    
    {/* Base/escadas */}
    <Rect x="2" y="20" width="20" height="1" rx="0.5" fill={color} opacity="0.6" />
    <Rect x="4" y="19" width="16" height="1" rx="0.5" fill={color} opacity="0.4" />
    
    {/* Símbolo de serviço */}
    <Circle cx="12" cy="6" r="2" fill={color} />
    <Path d="M11 5H13M12 4V8" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
  </Svg>
);

